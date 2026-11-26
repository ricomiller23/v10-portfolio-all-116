import { serve } from "inngest/next";
import { inngest } from "@/inngest/client";
import { 
  processDailyFilings, 
  handleNewFiling, 
  refreshIssuerVolume, 
  updateOtcUniverse 
} from "@/inngest/functions";
import { handleNewFilingV4 } from "@/inngest/v4-functions";

export const dynamic = 'force-dynamic';

export const { GET, POST, PUT } = serve({
  client: inngest,
  functions: [
    processDailyFilings,
    handleNewFiling,
    handleNewFilingV4,
    refreshIssuerVolume,
    updateOtcUniverse
  ],
});
