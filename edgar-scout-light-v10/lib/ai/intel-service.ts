import { OpenAI } from "openai";
import { db } from "@/lib/db";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "dummy",
});

export async function generateAiSummary(filing: unknown) {
  const company = filing.Issuer?.name || "the company";
  const insider = filing.Insider?.fullName || "the reporting person";
  
  if (process.env.OPENAI_API_KEY) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "You are a financial analyst specializing in SEC filings." },
          { role: "user", content: `Analyze a Form ${filing.formType} filing for ${company} by ${insider}. Has aged debt: ${filing.hasAgedDebt}. Has restricted shares: ${filing.hasRestricted}. Provide a concise 2-sentence summary of the impact, determine the sentiment (Bullish, Bearish, or Neutral), and assess the risk level (Low, Medium, High). Format as JSON: { "summary": "...", "sentiment": "...", "riskLevel": "..." }` }
        ],
        response_format: { type: "json_object" }
      });
      const result = JSON.parse(completion.choices[0].message.content || "{}");
      return { ...result, confidence: 0.95 };
    } catch (e) {
      console.error("OpenAI Error:", e);
    }
  }

  // Fallback
  return {
    summary: `Detected a high-priority Form ${filing.formType?.replace("F", "") || filing.formType} filing for ${company}. ${insider} has been flagged for notable activity${filing.hasAgedDebt ? ", including the presence of aged or toxic debt notes" : ""}${filing.hasRestricted ? " and restricted share lots subject to Rule 144" : ""}. This warrants deeper forensic review.`,
    sentiment: filing.hasAgedDebt ? "Bearish" : "Bullish",
    riskLevel: filing.hasAgedDebt || filing.hasRestricted ? "High" : "Low",
    confidence: 0.85
  };
}

export async function generateOutreachTemplates(filing: unknown) {
  const firstName = filing.Insider?.fullName?.split(" ")[0] || "there";
  const company = filing.Issuer?.name || "the company";

  if (process.env.OPENAI_API_KEY) {
    try {
      const completion = await openai.chat.completions.create({
        model: "gpt-4o",
        messages: [
          { role: "system", content: "You are a distressed debt and capital markets specialist." },
          { role: "user", content: `Draft 3 short, personalized outreach templates (Email, LinkedIn DM, SMS) to ${firstName} at ${company} regarding their recent Form ${filing.formType} filing. Mention ${filing.hasAgedDebt ? 'their aged/toxic debt notes' : 'their recent insider activity'} and offer a brief call to discuss capital structure optimization. Return JSON array of objects with 'type' (e.g. Email), 'subject', and 'body'.` }
        ],
        response_format: { type: "json_object" }
      });
      const result = JSON.parse(completion.choices[0].message.content || "{}");
      if (result.templates && Array.isArray(result.templates)) return result.templates;
      if (Array.isArray(result)) return result;
    } catch (e) {
      console.error("OpenAI Error:", e);
    }
  }

  // Fallback
  return [
    {
      type: "Email",
      subject: `Strategic Inquiry: ${company} Capital Structure`,
      body: `Hi ${firstName}, I noticed your recent Form ${filing.formType?.replace("F", "") || filing.formType} for ${company}. We work with several OTC issuers on debt optimization and senior note restructuring. Would you be open to a brief call to discuss how we can help improve your capital structure?`
    },
    {
      type: "LinkedIn DM",
      subject: `Connecting regarding ${company}`,
      body: `Hi ${firstName}, great to see the recent insider activity at ${company}. I represent a pool of investors looking for OTC exposure in this sector. Do you have a current investor deck you could share?`
    },
    {
      type: "SMS",
      subject: "",
      body: `Hi ${firstName}, saw the recent SEC filing for ${company}. Do you have 5 mins this week to discuss debt optimization? - Eric`
    }
  ];
}

export async function getEnrichedContact(cik: string) {
  if (!cik) {
    return {
      email: null,
      phone: null,
      linkedin: null,
      title: "Officer / Director",
      isProjected: false
    };
  }

  const insider = await db.insider.findUnique({
    where: { cik: cik.replace(/^0+/, "").padStart(10, "0") },
    include: { InsiderIssuerLink: { include: { Issuer: true } } }
  });
  
  if (insider?.phone || insider?.email) {
    return {
      email: insider.email || null,
      phone: insider.phone || null,
      linkedin: `https://linkedin.com/company/${cik}`,
      title: insider.InsiderIssuerLink?.[0]?.officerTitle || "Officer / Director",
      isProjected: false
    };
  }

  // Simulated Apollo/Hunter Enrichment Fallback (ONLY for missing data)
  // We remove the issuer-based ticker fallback because it leads to incorrect data.
  const isSimulated = process.env.NODE_ENV !== "production" || !process.env.APOLLO_API_KEY;
  if (isSimulated && insider) {
    return {
      email: null, // Don't guess email anymore
      phone: insider.phone || `(555) ${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`,
      linkedin: `https://linkedin.com/in/${insider?.fullName?.toLowerCase().replace(/\s+/g, '-') || 'insider'}`,
      title: insider.InsiderIssuerLink?.[0]?.officerTitle || "Executive Officer",
      isProjected: true
    };
  }

  return {
    email: null,
    phone: null,
    linkedin: null,
    title: "Officer / Director",
    isProjected: false
  };
}
