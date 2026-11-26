import { NextResponse } from "next/server";
import { db } from "@/lib/db";
import { google } from "googleapis";

function getSendAsEmail() {
  return process.env.SEND_AS_EMAIL ?? "ricomiller@gmail.com";
}

function getBccEmail() {
  return process.env.BCC_EMAIL ?? "ricomiller@gmail.com";
}

function getGmailLabel() {
  return process.env.GMAIL_LABEL ?? "AntiGravity/Filings-Outreach";
}

function cleanContactName(name: string): string {
  if (!name) return "there";
  let cleaned = name.split(/\s*[\/\-]\s*/)[0].trim();
  return cleaned;
}

function formatDate(dateStr: string | Date): string {
  if (!dateStr) return "recently";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "recently";
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { templateSubject, templateBody, leads = [], isDryRun = false } = body;

    if (!templateSubject || !templateBody) {
      return NextResponse.json({ success: false, error: "Subject and Body templates are required." }, { status: 400 });
    }

    if (leads.length === 0) {
      return NextResponse.json({ success: false, error: "No leads selected." }, { status: 400 });
    }

    const clientId = process.env.GOOGLE_CLIENT_ID;
    const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
    const refreshToken = process.env.GOOGLE_REFRESH_TOKEN;

    if (!isDryRun && (!clientId || !clientSecret || !refreshToken)) {
      return NextResponse.json({
        success: false,
        error: "Gmail API is not authorized. Google credentials and refresh token must be set."
      }, { status: 400 });
    }

    // Initialize OAuth2 client if not a dry run
    let oauth2Client: any = null;
    let gmail: any = null;
    if (!isDryRun) {
      oauth2Client = new google.auth.OAuth2(
        clientId,
        clientSecret,
        "http://localhost:4321/oauth2callback"
      );
      oauth2Client.setCredentials({ refresh_token: refreshToken });
      gmail = google.gmail({ version: "v1", auth: oauth2Client });
    }

    let sentCount = 0;
    let failedCount = 0;
    const details: any[] = [];

    const sendAsEmail = getSendAsEmail();
    const bccEmail = getBccEmail();
    const gmailLabel = getGmailLabel();

    for (const lead of leads) {
      const tickerText = lead.ticker || "N/A";
      const cleanName = cleanContactName(lead.contact_person);
      const formattedFilingDate = formatDate(lead.filing_date);

      // Personalize subject & body
      const subject = templateSubject
        .replace(/{Company Name}/g, lead.issuer_name)
        .replace(/{Ticker}/g, tickerText);

      const emailBody = templateBody
        .replace(/{Contact Name}/g, cleanName)
        .replace(/{Company Name}/g, lead.issuer_name)
        .replace(/{Ticker}/g, tickerText)
        .replace(/{Filing Type}/g, lead.form_type)
        .replace(/{Filing Date}/g, formattedFilingDate);

      if (isDryRun) {
        details.push({
          email: lead.email,
          contact: cleanName,
          company: lead.issuer_name,
          subject,
          bodySample: emailBody.substring(0, 150) + "..."
        });
        sentCount++;
      } else {
        try {
          // Construct RFC 2822 MIME message
          const fromHeader = `Eric Miller <${sendAsEmail}>`;
          const bccHeader = bccEmail !== lead.email ? `Bcc: ${bccEmail}\r\n` : "";

          const rawMessage = [
            `From: ${fromHeader}`,
            `To: ${lead.email}`,
            `Subject: ${subject}`,
            `${bccHeader}MIME-Version: 1.0`,
            `Content-Type: text/plain; charset=UTF-8`,
            `Content-Transfer-Encoding: 7bit`,
            "",
            emailBody,
          ].join("\r\n");

          const encoded = Buffer.from(rawMessage)
            .toString("base64")
            .replace(/\+/g, "-")
            .replace(/\//g, "_")
            .replace(/=+$/, "");

          const res = await gmail.users.messages.send({
            userId: "me",
            requestBody: { raw: encoded },
          });

          const messageId = res.data.id ?? null;
          const threadId = res.data.threadId ?? null;

          // Apply Label
          if (messageId) {
            try {
              const labelsRes = await gmail.users.labels.list({ userId: "me" });
              let labelId = labelsRes.data.labels?.find((l: any) => l.name === gmailLabel)?.id;

              if (!labelId) {
                const created = await gmail.users.labels.create({
                  userId: "me",
                  requestBody: {
                    name: gmailLabel,
                    labelListVisibility: "labelShow",
                    messageListVisibility: "show",
                  },
                });
                labelId = created.data.id ?? undefined;
              }

              if (labelId) {
                await gmail.users.messages.modify({
                  userId: "me",
                  id: messageId,
                  requestBody: { addLabelIds: [labelId] },
                });
              }
            } catch (labelErr) {
              console.warn("[campaign_api] Could not apply label:", labelErr);
            }
          }

          // Record in DB
          await db.$executeRawUnsafe(`
            INSERT INTO outreach_crm (
              seed_id, target_company, contact_person, email,
              issuer_name, ticker, filing_date, form_type, score,
              outreach_angle, email_subject, email_body,
              sent_at, gmail_message_id, gmail_thread_id,
              delivery_status, reply_status, owner
            ) VALUES (
              $1, $2, $3, $4, $5, $6, $7, $8, 100,
              'summer_doldrums_followup', $9, $10,
              NOW(), $11, $12, 'sent', 'awaiting', 'ricomiller@gmail.com'
            )
            ON CONFLICT (email, issuer_name, filing_date) DO UPDATE SET
              sent_at = NOW(),
              outreach_angle = EXCLUDED.outreach_angle,
              email_subject = EXCLUDED.email_subject,
              email_body = EXCLUDED.email_body,
              gmail_message_id = EXCLUDED.gmail_message_id,
              gmail_thread_id = EXCLUDED.gmail_thread_id,
              delivery_status = EXCLUDED.delivery_status,
              reply_status = EXCLUDED.reply_status
          `, 
            lead.seed_id,
            lead.issuer_name,
            lead.contact_person,
            lead.email,
            lead.issuer_name,
            lead.ticker,
            lead.filing_date ? new Date(lead.filing_date) : null,
            lead.form_type,
            subject,
            emailBody,
            messageId,
            threadId
          );

          sentCount++;
          details.push({ email: lead.email, success: true, messageId });

          // Add a small 2-second delay between live sends to respect rate limits
          await new Promise((r) => setTimeout(r, 2000));
        } catch (sendErr: any) {
          failedCount++;
          console.error(`[campaign_api] Failed to send to ${lead.email}:`, sendErr);
          details.push({ email: lead.email, success: false, error: sendErr.message });
        }
      }
    }

    return NextResponse.json({
      success: true,
      sentCount,
      failedCount,
      isDryRun,
      details
    });

  } catch (error: any) {
    console.error("[OUTREACH_SEND_POST]", error);
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
