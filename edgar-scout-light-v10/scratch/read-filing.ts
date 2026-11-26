import { fetchFilingContent } from "../lib/edgar/fetchFilings";
import * as fs from "fs";

async function main() {
  const cik = "0001819658"; // Block CIK or the company's CIK
  const accNo = "0001950047-26-004976"; // Accession number from log
  
  // Note: the CIK in SEC URL path is the company CIK
  // Let's try downloading this filing.
  console.log("Fetching filing content...");
  const content = await fetchFilingContent("0001950047", accNo);
  
  if (content) {
    console.log("Filing content downloaded. Length:", content.length);
    fs.writeFileSync("scratch/filing-sample.txt", content);
    console.log("Filing sample saved to scratch/filing-sample.txt");
    
    // Let's print the first 2000 characters
    console.log("\n--- Start of Filing ---");
    console.log(content.slice(0, 2000));
    console.log("--- End of Sample ---");
  } else {
    console.log("Failed to download filing content.");
  }
}

main();
