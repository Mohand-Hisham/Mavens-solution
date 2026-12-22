import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";
import { buildEmail, checkLead, cleanLead } from "./lead.ts";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));
const FROM = Deno.env.get("CONTACT_FROM") ?? "Mavens Solution <onboarding@resend.dev>";
const TO = Deno.env.get("CONTACT_TO") ?? "mavenssolution@gmail.com";

const MAX_BODY = 10_000;
const MAX_PER_HOUR = 5;
const HOUR = 60 * 60 * 1000;

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

const reply = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });

// Held in memory per function instance: enough to slow down a script, not a full rate limiter.
const recent = new Map<string, number[]>();
const isOverLimit = (ip: string) => {
  const now = Date.now();
  const times = (recent.get(ip) ?? []).filter((time) => now - time < HOUR);
  times.push(now);
  if (recent.size > 5000) recent.clear();
  recent.set(ip, times);
  return times.length > MAX_PER_HOUR;
};

serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });
  if (req.method !== "POST") return reply(405, { error: "Use POST" });

  const raw = await req.text();
  if (raw.length > MAX_BODY) return reply(413, { error: "That message is too long" });

  let body: Record<string, unknown>;
  try {
    body = JSON.parse(raw);
  } catch {
    return reply(400, { error: "That request isn't valid" });
  }

  // People can't see this field, so only bots fill it in. Say yes and send nothing.
  if (body?.website) return reply(200, { success: true });

  const lead = cleanLead(body);
  const errors = checkLead(lead);
  if (Object.keys(errors).length) return reply(422, { errors });

  const ip = req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "unknown";
  if (isOverLimit(ip)) return reply(429, { error: "Too many requests. Please call us instead." });

  try {
    // Resend reports most failures in `error` instead of throwing, so check both.
    const { error } = await resend.emails.send({
      from: FROM,
      to: [TO],
      reply_to: lead.email,
      ...buildEmail(lead),
    });
    if (error) throw new Error(error.message);
    return reply(200, { success: true });
  } catch (error) {
    console.error("Contact email failed:", error instanceof Error ? error.message : error);
    return reply(502, { error: "The email could not be sent" });
  }
});
