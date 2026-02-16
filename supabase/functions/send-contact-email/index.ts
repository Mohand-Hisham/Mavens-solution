import { serve } from "https://deno.land/std@0.190.0/http/server.ts";
import { Resend } from "npm:resend@2.0.0";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

interface ContactRequest {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  company: string;
  volume?: string;
  message?: string;
}

const handler = async (req: Request): Promise<Response> => {
  // Handle CORS preflight requests
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { firstName, lastName, email, phone, company, volume, message }: ContactRequest = await req.json();

    // Validate required fields
    if (!firstName || !lastName || !email || !phone || !company) {
      throw new Error("Missing required fields");
    }

    console.log("Sending contact email for:", email);

    const emailResponse = await resend.emails.send({
      from: "Mavens Solution <onboarding@resend.dev>",
      to: ["mavenssolution@gmail.com"],
      subject: `New Strategy Call Request from ${firstName} ${lastName}`,
      html: `
        <h1>New Strategy Call Request</h1>
        <h2>Contact Information</h2>
        <p><strong>Name:</strong> ${firstName} ${lastName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Company:</strong> ${company}</p>
        ${volume ? `<p><strong>Monthly Lead Volume Goal:</strong> ${volume}</p>` : ""}
        ${message ? `<h2>Message</h2><p>${message}</p>` : ""}
        <hr />
        <p><em>This request was submitted through the Mavens Solution website.</em></p>
      `,
    });

    console.log("Email sent successfully:", emailResponse);

    return new Response(JSON.stringify({ success: true, data: emailResponse }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        ...corsHeaders,
      },
    });
  } catch (error: any) {
    console.error("Error in send-contact-email function:", error);
    return new Response(
      JSON.stringify({ success: false, error: error.message }),
      {
        status: 500,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      }
    );
  }
};

serve(handler);
