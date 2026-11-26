import { Pool } from "pg";
import * as dotenv from "dotenv";
import { sendEmail, validateSendReadiness, resetRunCounter } from "../lib/gmail/sender";

// Load environment variables from the web app's .env.local
dotenv.config({ path: "/Users/ericmiller/Projects/edgar-insider-scout/.env.local" });
process.env.MAX_EMAILS_PER_RUN = "500";

const TEMPLATE_SUBJECT = "Liquidity options for your position in {Company Name} ({Ticker})";
const TEMPLATE_BODY = `Dear {Contact Name},

The doldrums of summer will be coming to an end, and as the market shifts back into high gear for the fall, I wanted to reach out regarding your position in {Company Name} ({Ticker}) following the {Filing Type} filed on {Filing Date}. 

A Key Regulatory Update on Rule 144:
As you look to navigate the monetization of these shares, it's worth noting that the SEC's recently published Spring 2026 Regulatory Flexibility Agenda has officially targeted October 2026 for reproposing amendments to the Rule 144 Safe Harbor. While these proposed changes aim to modernize public resales, the practical reality today is that clearing firms and brokerages are tightening their compliance and deposit reviews in anticipation of these shifts. Easing restriction legends is becoming more complex, not less.

The Challenges You May Be Facing:
*   Volume limitations under Rule 144 that prevent meaningful, timely sales.
*   Deposit roadblocks at standard retail brokerage firms that refuse to clear micro-cap or OTC certificates.
*   Thin trading volume making block liquidations on the open market highly difficult without deflating the share price.
*   Overhanging positions that tie up capital you want to deploy elsewhere as the summer ends.

The Solution We Offer:
I specialize in facilitating block trades that take restricted and thinly traded securities off holders' books—quickly, efficiently, and with total certainty of execution. We purchase:
*   Rule 144 shares with volume limitations
*   Section 4(a)(1) control positions
*   Section 3(a)(10) shares from debt-settlement transactions
*   Convertible debentures that are difficult to monetize

Instead of fighting the market's thin daily volume, we can evaluate your position quickly and buy the entire block directly from you in a single transaction.

My Background:
I have been active in the restricted securities space since the late 1980s, specializing in sourcing, evaluating, and closing transactions involving thinly traded and restricted positions. I understand the specific legal, clearing, and operational hurdles that come with these structures, and I prioritize speed and certainty of execution.

Next Step:
If you have a position you would like to monetize before the fall market rush, I would welcome a brief, confidential call to explore whether a block trade makes sense. 

Would you be available for a call this week or next? You can reach me directly at 480.287.2227 or simply reply to this email.

Best regards,

Eric Miller
480.287.2227
ricomiller@gmail.com`;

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

async function main() {
  const isLive = process.argv.includes("--live");
  console.log(`[campaign] Running in ${isLive ? "LIVE" : "DRY RUN"} mode...`);

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    console.error("DATABASE_URL is not set.");
    process.exit(1);
  }

  // Validate Gmail readiness if running live
  if (isLive) {
    console.log("[campaign] Validating Gmail send readiness...");
    const readinessError = await validateSendReadiness();
    if (readinessError) {
      console.error(`[campaign] Gmail Readiness Check Failed:\n${readinessError}`);
      process.exit(1);
    }
    console.log("[campaign] Gmail send readiness verified!");
    resetRunCounter();
  }

  const pool = new Pool({ connectionString, ssl: { rejectUnauthorized: false } });
  const client = await pool.connect();

  try {
    // Select the latest outreach record for each unique email address that has NOT yet received the summer doldrums campaign
    const query = `
      SELECT DISTINCT ON (email)
        outreach_id,
        seed_id,
        contact_person,
        email,
        issuer_name,
        ticker,
        filing_date,
        form_type,
        sent_at
      FROM outreach_crm o
      WHERE email IS NOT NULL 
        AND email != ''
        AND filing_date IS NOT NULL
        AND email NOT LIKE '%@example.com'
        AND email NOT LIKE '%@invalid'
        AND NOT EXISTS (
          SELECT 1 FROM outreach_crm f
          WHERE f.email = o.email
            AND f.outreach_angle = 'summer_doldrums_followup'
        )
      ORDER BY email, sent_at DESC
    `;

    const res = await client.query(query);
    const leads = res.rows;
    console.log(`[campaign] Found ${leads.length} unique leads to email.`);

    if (leads.length === 0) {
      console.log("[campaign] No unsent leads found. Exiting.");
      return;
    }

    let sentCount = 0;
    let failedCount = 0;

    for (let i = 0; i < leads.length; i++) {
      const lead = leads[i];
      const tickerText = lead.ticker || "N/A";
      const cleanName = cleanContactName(lead.contact_person);
      const formattedFilingDate = formatDate(lead.filing_date);

      // Personalize subject & body
      const subject = TEMPLATE_SUBJECT
        .replace(/{Company Name}/g, lead.issuer_name)
        .replace(/{Ticker}/g, tickerText);

      const body = TEMPLATE_BODY
        .replace(/{Contact Name}/g, cleanName)
        .replace(/{Company Name}/g, lead.issuer_name)
        .replace(/{Ticker}/g, tickerText)
        .replace(/{Filing Type}/g, lead.form_type)
        .replace(/{Filing Date}/g, formattedFilingDate);

      console.log(`\n[lead ${i + 1}/${leads.length}] Preparing email for ${lead.email} (${cleanName}) regarding ${lead.issuer_name}...`);
      
      if (!isLive) {
        console.log(`Subject: ${subject}`);
        console.log(`Body Sample:\n${body.substring(0, 150)}...\n[Truncated]`);
      } else {
        // Send email live
        console.log(`[live] Sending email to ${lead.email}...`);
        const result = await sendEmail({
          to: lead.email,
          subject,
          body,
        });

        if (result.success) {
          sentCount++;
          console.log(`[live] Successfully sent email to ${lead.email}!`);
          
          // Log the follow-up record to the database, updating the existing one on conflict
          await client.query(`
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
          `, [
            lead.seed_id,
            lead.issuer_name,
            lead.contact_person,
            lead.email,
            lead.issuer_name,
            lead.ticker,
            lead.filing_date,
            lead.form_type,
            subject,
            body,
            result.messageId || null,
            result.threadId || null
          ]);
        } else {
          failedCount++;
          console.error(`[live] Failed to send to ${lead.email}: ${result.error}`);
        }
      }
    }

    console.log(`\n[campaign] Campaign Execution Completed!`);
    if (isLive) {
      console.log(`[campaign] Total Sent: ${sentCount}, Total Failed: ${failedCount}`);
    } else {
      console.log(`[campaign] Dry run completed. Re-run with '--live' to send.`);
    }

  } catch (err) {
    console.error("[campaign] Error during campaign run:", err);
  } finally {
    client.release();
    await pool.end();
  }
}

main().catch(console.error);
