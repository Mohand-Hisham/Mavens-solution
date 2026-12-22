# Mavens Solution

A responsive marketing website for Mavens Solution, a lead-generation and appointment-setting service that connects homeowners with trusted local contractors. The site explains the service and lets contractors send an inquiry through a contact form that delivers an email.

**Live demo:** https://mavens-solution.vercel.app/

## Features

- **Booking calendar in the hero:** a contractor's example week. Pick a visit to see what was checked before it was booked.
- **Estimate:** three sliders turn appointments, close rate and job value into monthly revenue. The result can be sent to the contact form.
- **Contact form:** inline errors, autofill, a clear confirmation, and nothing is lost if sending fails.
- **Email delivery:** a Supabase Edge Function (`supabase/functions/send-contact-email`) sends the request through Resend, with the visitor as the reply address.
- **Form security:** the same rules run in the browser and on the server (`lead.ts`), HTML is escaped, sizes are limited, and a hidden field and a per-visitor limit slow down bots.
- **Tap to call:** the phone number is a link in the header, menu, contact section and footer.
- **Accessible:** real links and labels, keyboard focus, announced results and reduced motion support.

## How it is built

| Area | Technology |
| --- | --- |
| Framework | React 18 with Vite 5 |
| Language | TypeScript (strict) |
| Styling | Tailwind CSS 3, colours taken from the logo |
| Backend | Supabase Edge Function (Deno) with Resend for email |
| Tests | Vitest and Testing Library: form rules, email content, sending and failure |
| Hosting | Vercel |

## Project structure

```
src/
  content.ts     All business text: services, steps, questions, contact details
  components/    One file per section, plus the form fields
  lib/           Estimate maths and the contact request
supabase/
  functions/send-contact-email/
    lead.ts      Validation and email text, shared with the form
    index.ts     The Edge Function
tests/           Vitest
```

## Run it locally

```bash
git clone https://github.com/Mohand-Hisham/Mavens-solution.git
cd Mavens-solution
npm install
cp .env.example .env   # then add your Supabase values
npm run dev
```

The dev server runs on http://localhost:8080.

### Environment variables

| Variable | Purpose |
| --- | --- |
| `VITE_SUPABASE_URL` | Supabase project URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | Supabase public (anon) key |

The Edge Function also needs a `RESEND_API_KEY` secret, set in Supabase (`supabase secrets set RESEND_API_KEY=...`). `CONTACT_TO` and `CONTACT_FROM` are optional and change the inbox and the sender. Never commit the key.

### Scripts

- `npm run build` creates a production build.
- `npm run preview` serves the production build.
- `npm test` runs the unit tests.

## Author

Mohanad Hisham: [LinkedIn](https://www.linkedin.com/in/mohand-hisham) | [GitHub](https://github.com/Mohand-Hisham)
