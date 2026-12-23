# Zakariya Website

My personal portfolio, highlighting my projects, professional experience, and work as an Android and mobile software engineer. Built with React, TypeScript, TanStack Start, Tailwind CSS, and Framer Motion.

If you reuse or deploy this project, replace the testimonials, photos, and resum with your own content or make sure you have permission to use them.

---

## Key Components

- **public** — Logos and static assets used by the website
- **src**
  - **components** — Navbar, hero, projects, featured artifact, testimonials, contact form, and footer
  - **components/ui** — Shared UI components
  - **lib** — Shared utilities and artifact playback behavior
  - **routes** — TanStack Start routes; `index.tsx` composes the portfolio sections

---

## Running Locally

```bash
npm install
npm run dev
```

Open the local URL printed by the development server.

## EmailJS Contact Form

The contact form uses EmailJS. Create an EmailJS service and template, then get the service ID, template ID, and public key from your account.

Copy `.env.example` to `.env.local` and set:

```env
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Keep `.env.local` out of version control; it is ignored by Git.

## Checks

```bash
npm test
npm run lint
npm run build
```

## Deployment

Production builds use the Cloudflare preset through Nitro. Build with `npm run build`, then deploy the prebuilt output with `npx nitro deploy --prebuilt` after configuring Cloudflare credentials.
