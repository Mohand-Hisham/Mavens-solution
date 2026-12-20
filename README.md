# Mavens Solution

A responsive marketing website for Mavens Solution, a lead-generation and appointment-setting service that connects homeowners with trusted local contractors. The site explains the service and lets contractors send an inquiry through a contact form that delivers an email.

**Live demo:** https://mavens-solution.vercel.app/

## Features

- **Landing page sections:** hero, services overview, how-it-works process, FAQ and call to action.
- **Contact form:** collects name, email, phone, company, monthly volume and a message, with client-side validation and success and error feedback.
- **Email delivery:** the form calls a Supabase Edge Function (`supabase/functions/send-contact-email`) that sends the inquiry by email through Resend.
- **Responsive design** with entrance animations.
- **404 page** for unknown routes.

## How it is built

| Area | Technology |
| --- | --- |
| Framework | React 18 with Vite 5 |
| Language | TypeScript |
| Styling | Tailwind CSS 3 and shadcn/ui (Radix UI) |
| Routing | React Router |
| Backend | Supabase Edge Function (Deno) with Resend for email |
| Testing | Vitest and Testing Library |
| Hosting | Vercel |

## Project structure

```
src/
  components/
    layout/      Header, footer, page layout
    sections/    Hero, services, process, FAQ and CTA sections
    ui/          shadcn/ui components
  pages/         Index (landing page and contact form), NotFound
  integrations/  Supabase client
supabase/
  functions/send-contact-email/   Edge Function that sends the inquiry email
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
| `VITE_SUPABASE_PROJECT_ID` | Supabase project id |

The Edge Function also needs a `RESEND_API_KEY` secret, set in Supabase (`supabase secrets set RESEND_API_KEY=...`). Never commit that key.

### Scripts

- `npm run build` creates a production build.
- `npm run preview` serves the production build.
- `npm test` runs the unit tests.

## Author

Mohanad Hisham: [LinkedIn](https://www.linkedin.com/in/mohand-hisham) | [GitHub](https://github.com/Mohand-Hisham)
