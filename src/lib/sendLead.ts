import type { Lead } from "../../supabase/functions/send-contact-email/lead";

const url = import.meta.env.VITE_SUPABASE_URL;
const key = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

/**
 * Calls the Edge Function directly. One request doesn't need the whole Supabase client.
 *
 * The function is deployed apart from this page, so an older one may be answering. It knows nothing
 * of the trade, the area or the bot trap, and says "success" when the email failed. That is why
 * the first two travel inside the message, and the other two are checked here.
 */
export const sendLead = async ({ website, trade, area, message, ...lead }: Lead & { website: string }) => {
  // People can't see this field, so only bots fill it in. Say yes and send nothing.
  if (website) return;

  const details = [trade && `Trade: ${trade}.`, area && `Service area: ${area}.`].filter(Boolean).join(" ");
  const response = await fetch(`${url}/functions/v1/send-contact-email`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: key, Authorization: `Bearer ${key}` },
    body: JSON.stringify({ ...lead, message: [details, message].filter(Boolean).join("\n\n") }),
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) throw new Error(`Contact request failed (${response.status})`);

  const result = await response.json();
  if (!result.success || result.data?.error) throw new Error("The email could not be sent");
};
