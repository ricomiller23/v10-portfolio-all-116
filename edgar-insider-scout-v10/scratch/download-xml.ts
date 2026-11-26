import { fetchFilingContent } from "../lib/edgar/fetchFilings";
import * as fs from "fs";

async function main() {
  const cik = "0001512673"; // CIK of the company
  const accNo = "0001950047-26-004976"; // Accession number
  
  console.log("Fetching filing content...");
  const content = await fetchFilingContent(cik, accNo);
  
  if (content) {
    console.log("Filing content downloaded. Length:", content.length);
    fs.writeFileSync("scratch/filing-sample-1512673.txt", content);
    console.log("Filing sample saved to scratch/filing-sample-1512673.txt");
  } else {
    console.log("Failed to download filing.");
  }
}

main();
