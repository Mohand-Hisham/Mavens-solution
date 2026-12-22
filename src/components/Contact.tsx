import { type FormEvent, useEffect, useRef, useState } from "react";
import { contact, goals, trades } from "@/content";
import { sendLead } from "@/lib/sendLead";
import {
  checkLead,
  cleanLead,
  type Lead,
  type LeadErrors,
} from "../../supabase/functions/send-contact-email/lead";
import { Field, SelectField } from "./Field";

const empty = cleanLead({});

export function Contact({ note }: { note: string }) {
  const [lead, setLead] = useState<Lead>(empty);
  const [website, setWebsite] = useState("");
  const [errors, setErrors] = useState<LeadErrors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "failed">("idle");
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (note) setLead((current) => ({ ...current, message: note }));
  }, [note]);

  useEffect(() => {
    if (status === "sent") done.current?.focus();
  }, [status]);

  const bind = (name: keyof Lead) => ({
    name,
    value: lead[name],
    error: errors[name],
    onValue: (value: string) => {
      setLead((current) => ({ ...current, [name]: value }));
      setErrors((current) => ({ ...current, [name]: undefined }));
    },
  });

  const submit = async (event: FormEvent) => {
    event.preventDefault();
    const clean = cleanLead(lead);
    const found = checkLead(clean);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      form.current?.querySelector<HTMLInputElement>(`[name=${first}]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      await sendLead({ ...clean, website });
      setStatus("sent");
      setLead(empty);
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="bg-frost">
      <div className="page grid gap-12 py-20 lg:grid-cols-[1fr_1.35fr] lg:gap-20 lg:py-28">
        <div>
          <h2 className="title">Book a strategy call</h2>
          <p className="mt-5 max-w-md text-lg">
            Thirty minutes about your business: the jobs you want, the areas you cover and what a
            qualified lead looks like to you. We reply within 24 hours.
          </p>
          <p className="mt-8">Would you rather talk now?</p>
          <a
            href={contact.phoneLink}
            className="mt-1 inline-block py-1 text-3xl font-bold tracking-tight underline decoration-chimney decoration-2 underline-offset-8"
          >
            {contact.phone}
          </a>
          <p className="mt-4">
            <a href={`mailto:${contact.email}`} className="inline-block py-2 font-semibold underline underline-offset-4">
              {contact.email}
            </a>
          </p>
        </div>

        {status === "sent" ? (
          <div
            ref={done}
            tabIndex={-1}
            role="status"
            className="self-start rounded-2xl bg-white p-8 outline-none sm:p-12"
          >
            <h3 className="text-3xl font-bold tracking-tight">We got your request</h3>
            <p className="mt-4 text-lg">
              Someone from our team will contact you within 24 hours to set a time.
            </p>
            <button onClick={() => setStatus("idle")} className="btn mt-8 border border-navy hover:bg-frost">
              Send another request
            </button>
          </div>
        ) : (
          <form
            ref={form}
            noValidate
            onSubmit={submit}
            className="grid gap-5 rounded-2xl bg-white p-6 sm:grid-cols-2 sm:p-10"
          >
            <Field label="First name" autoComplete="given-name" {...bind("firstName")} />
            <Field label="Last name" autoComplete="family-name" {...bind("lastName")} />
            <Field label="Phone" type="tel" autoComplete="tel" {...bind("phone")} />
            <Field label="Email" type="email" autoComplete="email" {...bind("email")} />
            <Field label="Company" autoComplete="organization" className="sm:col-span-2" {...bind("company")} />
            <SelectField label="Trade" options={trades} optional {...bind("trade")} />
            <Field label="Service area" placeholder="City, county or zip codes" optional {...bind("area")} />
            <SelectField label="Monthly goal" options={goals} optional className="sm:col-span-2" {...bind("volume")} />
            <Field label="Anything else we should know?" multiline optional className="sm:col-span-2" {...bind("message")} />

            {/* A trap for bots. Hidden from people and from screen readers. */}
            <div aria-hidden className="absolute -left-[9999px]">
              <label>
                Leave this empty
                <input tabIndex={-1} autoComplete="off" value={website} onChange={(event) => setWebsite(event.target.value)} />
              </label>
            </div>

            <div className="sm:col-span-2">
              {status === "failed" && (
                <p role="alert" className="mb-4 rounded-lg bg-alert/10 p-4 font-medium text-alert">
                  Your request didn't go through and nothing was lost. Try again, or call us on{" "}
                  <a href={contact.phoneLink} className="underline">
                    {contact.phone}
                  </a>
                  .
                </p>
              )}
              <button disabled={status === "sending"} className="btn btn-main min-h-14 w-full text-lg">
                {status === "sending" ? "Sending…" : "Request my call"}
              </button>
              <p className="mt-4 text-[0.9375rem]">
                By sending this form you agree that Mavens Solution can call or email you about it.
              </p>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
