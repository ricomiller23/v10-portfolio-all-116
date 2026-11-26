import { createClient } from "@supabase/supabase-js";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.SUPABASE_SERVICE_ROLE_KEY!
);

async function checkScores() {
  const { data, error } = await supabase
    .from("contacts")
    .select("outreach_score")
    .order("outreach_score", { ascending: false })
    .limit(10);

  if (error) {
    console.error("Error fetching scores:", error);
    return;
  }

  console.log("Top 10 outreach scores:", data.map(d => d.outreach_score));

  const { count } = await supabase
    .from("contacts")
    .select("*", { count: "exact", head: true })
    .gte("outreach_score", 80);

  console.log("Contacts with score >= 80:", count);
}

checkScores();
