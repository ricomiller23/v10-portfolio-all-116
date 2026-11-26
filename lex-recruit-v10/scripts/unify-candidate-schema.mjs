import fs from "fs";

const dataFilePath = "/Users/ericmiller/.gemini/antigravity-ide/scratch/lex-recruit/data/lawyer-candidates.json";
const candidates = JSON.parse(fs.readFileSync(dataFilePath, "utf8"));

for (const c of candidates) {
  // 1. estimatedBook and estimatedBookRaw
  if (!c.estimatedBookRaw) {
    c.estimatedBookRaw = c.portableRevenueEstimate || 2500000;
  }
  if (!c.portableRevenueEstimate) {
    c.portableRevenueEstimate = c.estimatedBookRaw;
  }
  if (!c.estimatedBook) {
    c.estimatedBook = c.bookSize || `$${(c.estimatedBookRaw / 1000000).toFixed(1)}M`;
  }
  if (!c.bookSize) {
    c.bookSize = c.estimatedBook;
  }

  // 2. Unify dripSequences (stage1 .. stage5) and dripCampaign array
  if (!c.dripSequences) {
    c.dripSequences = {};
    const firstName = c.name.split(",")[0].replace("Esq.", "").trim();
    for (let st = 1; st <= 5; st++) {
      const stageKey = `stage${st}`;
      const day = st === 1 ? "Day 1" : st === 2 ? "Day 4" : st === 3 ? "Day 8" : st === 4 ? "Day 14" : "Day 21";
      const subject = `CONFIDENTIAL // Strategic Lateral Expansion Inquiry: ${c.firm} (${c.primaryPractice || "Capital Markets"})`;
      const body = `Dear ${firstName},\n\nI am reaching out to you on a strictly confidential basis regarding your corporate & securities practice at ${c.firm}. Our national firm is actively expanding our Capital Markets group and offering a highly competitive formula comp model (+45% to +60% origination credit) with dedicated associate staffing and zero conflicts on middle-market public company engagements.\n\nWe would welcome an introductory confidential discussion.\n\nRespectfully,\nEric Miller\nManaging Principal\nricomiller@icloud.com • (480) 287-2227`;
      
      c.dripSequences[stageKey] = {
        step: st,
        day,
        subject,
        body
      };
    }
  }

  // Also ensure dripCampaign array exists
  if (!c.dripCampaign || c.dripCampaign.length === 0) {
    c.dripCampaign = [1, 2, 3, 4, 5].map(st => {
      const s = c.dripSequences[`stage${st}`];
      return {
        step: st,
        day: s.day,
        channel: "Direct Confidential Email",
        subject: s.subject,
        preview: s.body
      };
    });
  }

  // 3. Unify callScript
  const firstName = c.name.split(",")[0].replace("Esq.", "").trim();
  if (!c.callScript || !c.callScript.gatekeeper) {
    c.callScript = {
      coldCallScript: `Hello ${firstName}, my name is Eric Miller calling confidentially. I am reaching out to select senior capital markets partners regarding a targeted lateral expansion with our national corporate practice. We offer a transparent 50%+ formula origination model, dedicated public company associates, and active institutional capital deal flow. Are you open to a brief 10-minute confidential discussion this Thursday?`,
      gatekeeper: `Hello, this is Eric Miller's office placing a private, personal call for ${firstName}. He is expecting my desk inquiry regarding a mutual client transaction.`,
      voicemail: `Hello ${firstName}, this is Eric Miller calling on a confidential desk line at (480) 287-2227. I am reaching out regarding a partner-level corporate & securities transition inquiry with our national practice. I will follow up via private email, or you may reach me directly at (480) 287-2227.`,
      opening: `Hello ${firstName}, my name is Eric Miller calling confidentially. I am reaching out to senior capital markets partners regarding a targeted lateral expansion with our national corporate practice.`,
      objectionHappy: `Understood—most high-performing partners aren't actively searching until they see the net distribution delta. Under our formula model, an attorney originating a book of your scale retains substantially higher realizations than traditional lockstep firms. May I send our confidential 2-page lateral term sheet?`,
      objectionClientsWontMove: `Our partnership agreement strictly adheres to ABA Model Rule 5.6, ensuring zero transition delays, clean conflicts clearance within 48 hours, and dedicated onboarding staff for SEC EDGAR filer codes and corporate minute books.`,
      objectionCompModel: `We operate on a pure transparent formula: 45% to 60% of all originated collections paid monthly, eliminating backroom compensation committees and lockstep compression.`
    };
  }

  // 4. Ensure lateralVulnerability string exists
  if (!c.lateralVulnerability) {
    c.lateralVulnerability = `High potential lateral candidate at ${c.firm}. Significant client concentration in SEC public reporting and offerings. Firm lockstep structure creates substantial compensation drag compared to a 45%+ formula platform.`;
  }
}

fs.writeFileSync(dataFilePath, JSON.stringify(candidates, null, 2), "utf8");
console.log(`Successfully unified schema for all ${candidates.length} candidates.`);
