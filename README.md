# Rohan Sudheer — Portfolio

Personal portfolio site built with Next.js, TypeScript, Tailwind CSS, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Editing content

All resume-derived content lives in `src/lib/data/` as plain typed arrays — edit these directly, no component changes needed:

- `projects.ts` — the 9 project cards (order = display order; `featured: true` shows the "Featured" badge)
- `skills.ts` — skill category pills
- `experience.ts` — Positions of Responsibility
- `education.ts` — schools/degrees
- `certifications.ts` — certification badges

Site-wide name/tagline/social links/nav items are in `src/lib/constants.ts`.

Each project currently links to `https://github.com/Rohan-sudheer` and a `#` placeholder demo link — replace `links.github` / `links.demo` per project in `src/lib/data/projects.ts` with real repo/live URLs whenever you have them.

## Contact form setup (required for the enquiry form to send real email)

The contact form uses [EmailJS](https://www.emailjs.com) — free, client-side, no backend server needed. It won't send real email until you complete this setup:

1. Sign up at [emailjs.com](https://www.emailjs.com) (free tier: 200 emails/month).
2. **Add an Email Service**: Dashboard → Email Services → Add New Service → choose Gmail → connect `rohansudheer05@gmail.com`. Copy the generated **Service ID**.
3. **Create an Email Template**: Dashboard → Email Templates → Create New Template. Add these variables to the template body: `{{from_name}}`, `{{from_email}}`, `{{project_type}}`, `{{message}}`. Set the template's "To email" field to `rohansudheer05@gmail.com` directly in the dashboard (not passed from the client). Copy the **Template ID**.
4. **Get your Public Key**: Dashboard → Account → General → API Keys.
5. Copy `.env.example` to `.env.local` and paste in the three values:
   ```bash
   cp .env.example .env.local
   ```
6. Restart `npm run dev`.
7. (Recommended) In the EmailJS dashboard, restrict the Public Key's allowed origins to `localhost:3000` and your production domain once deployed, since the key will be visible in your public site's source.

Until this is configured, submitting the form will show a clear inline error — that's expected, not a bug.

## Swapping the downloadable resume

`public/resume.pdf` is served by the "Resume" button in the hero section. Replace that single file to update it.

## Build

```bash
npm run build && npm run start
```

## Deploy

Deploy-ready for [Vercel](https://vercel.com/new) — just remember to add the three `NEXT_PUBLIC_EMAILJS_*` environment variables in the Vercel project settings too.
