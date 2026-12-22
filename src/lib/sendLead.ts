import type { Lead } from "../../supabase/functions/send-contact-email/lead";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/** Calls the Edge Function directly. One request doesn't need the whole Supabase client. */
export const sendLead = async (lead: Lead & { website: string }) => {
  const response = await fetch(`${url}/functions/v1/send-contact-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify(lead),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Contact request failed (${response.status})`);
};
