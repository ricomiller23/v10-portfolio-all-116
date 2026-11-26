import { NextRequest, NextResponse } from "next/server";
import { dealroomStore } from "@/lib/db/store";
import { execFile } from "child_process";
import { promisify } from "util";

const execFileAsync = promisify(execFile);

export async function POST(req: NextRequest) {
  try {
    const payload = await req.json();
    const { 
      to, 
      toName = "", 
      from = "ricomiller@gmail.com", 
      subject = "CONFIDENTIAL: ZIRO Health (OTC: TWSI) — Private Diligence Room & Term Sheet", 
      body: customBody,
      packageLink, 
      packageName = "Institutional Diligence Package",
      contactId 
    } = payload;

    if (!to) {
      return NextResponse.json({ error: "Recipient email is required" }, { status: 400 });
    }

    const defaultBody = `Dear ${toName || "Investor"},

Following our discussion regarding ZIRO Health (OTC: TWSI), our 20:1 reverse split reset, and our exclusive territorial rights for sublingual peptide delivery in the UK and Ireland, I have prepared your confidential, watermarked diligence package.

Your private deal room access link:
${packageLink || "https://ziro-dealroom.vercel.app"}

Included Diligence Materials:
• Consumer Product Pitch Deck (Final v6)
• Institutional Investor Executive Deck & Pitch Book (Final v6)
• 5-Year Pro Forma Financial Model (Peptides & Testing 2026–2031)
• TWSI Corporate Restructuring & Financial Audit
• Convertible Promissory Note Agreement Form ($1,000,000 Offering)

This link is cryptographically signed and configured with dynamic watermarking for your review. Please let me know if you have any questions or when you would like to connect with Chairman Gareth Sheridan and CEO Kelly Kirchhoff.

Best regards,

Eric Miller
ZIRO Health / TWSI Restructuring
${from}`;

    const finalBody = customBody || defaultBody;

    // Generate web compose URLs for immediate client launch
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(finalBody)}`;
    const mailtoUrl = `mailto:${encodeURIComponent(to)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(finalBody)}`;

    let sentViaAppleMail = false;
    let appleMailError = null;

    // If running in local macOS environment, attempt direct Mail.app automation
    if (process.platform === "darwin") {
      try {
        const appleScript = `
tell application "Mail"
  set theMessage to make new outgoing message with properties {subject:"${subject.replace(/"/g, "\\\"")}", content:"${finalBody.replace(/"/g, "\\\"").replace(/\n/g, "\\n")}", visible:false}
  tell theMessage
    set sender to "${from}"
    make new to recipient at end of to recipients with properties {address:"${to}", name:"${toName.replace(/"/g, "\\\"")}"}
    send
  end tell
end tell
`;
        await execFileAsync("osascript", ["-e", appleScript]);
        sentViaAppleMail = true;
      } catch (err: any) {
        appleMailError = err.message;
        console.warn("Apple Mail direct transmission note:", err.message);
      }
    }

    // Resolve target contact in CRM
    let targetContactId = contactId;
    if (!targetContactId) {
      const allContacts = dealroomStore.getContacts();
      const matched = allContacts.find(c => c.email.toLowerCase() === to.toLowerCase());
      if (matched) targetContactId = matched.id;
    }

    // Record activity and update stage in CRM
    if (targetContactId) {
      try {
        dealroomStore.addActivity(
          targetContactId,
          "email_sent",
          `Diligence package link (${packageName}) dispatched to ${to} via ${from}.`,
          "Eric Miller"
        );
        dealroomStore.updateContactStage(targetContactId, "Package sent", "Package link dispatched via email");
      } catch (crmErr) {
        console.warn("CRM logging error:", crmErr);
      }
    }

    return NextResponse.json({
      success: true,
      sentViaAppleMail,
      gmailUrl,
      mailtoUrl,
      to,
      from,
      subject,
      body: finalBody,
      message: sentViaAppleMail 
        ? `Package email sent directly to ${to} via Mail.app (${from})!` 
        : `Email prepared for ${to} from ${from}. Ready to transmit via Gmail or Apple Mail.`
    });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Failed to dispatch email" }, { status: 500 });
  }
}
