const SEC_USER_AGENT = "EDGAR Insider Scout contact@yourdomain.com";
const { XMLParser } = require("fast-xml-parser");

async function main() {
  const cik = "0001519061"; // Trinseo PLC
  const type = "4";
  const url = `https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=${cik}&type=${type}&count=100&output=atom`;
  
  console.log("Fetching:", url);
  const response = await fetch(url, {
    headers: { "User-Agent": SEC_USER_AGENT }
  });
  
  console.log("Status:", response.status);
  const text = await response.text();
  
  const parser = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "@_" });
  const result = parser.parse(text);
  const entries = result.feed?.entry || [];
  const entriesList = Array.isArray(entries) ? entries : [entries];
  console.log("Number of entries found:", entriesList.length);
  if (entriesList.length > 0) {
    console.log("First entry title:", entriesList[0].title);
    console.log("First entry category:", JSON.stringify(entriesList[0].category));
  }
}

main().catch(console.error);
