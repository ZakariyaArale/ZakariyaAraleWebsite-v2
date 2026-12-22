# Glasswave Engineer Portfolio

Build the foundation of a premium portfolio website for a mobile software engineer named [YOUR NAME]. Stack: React, TypeScript, Tailwind CSS, Framer Motion. The vibe is sleek and futuristic, "liquid chrome": black and silver only, no other accent colors.

DESIGN SYSTEM (set these up as Tailwind theme tokens and CSS variables so I can reuse them)

- Background #0A0A0B, surfaces #111113 and #18181B, borders rgba(255,255,255,0.08)

- Silver gradient for headings and accents: linear-gradient(135deg, #F5F5F7, #B8B8C2 45%, #6E6E78)

- Fonts: Space Grotesk for headings, Inter for body, JetBrains Mono for small labels and tags

- Subtle film-grain overlay, soft radial silver glow behind key elements, 1px gradient borders on cards

- A cursor-following spotlight on the background (disabled on touch devices)

- Mobile-first and responsive, respects prefers-reduced-motion, WCAG AA contrast, visible focus states, semantic HTML

BUILD ONLY THESE TWO PIECES FOR NOW

1. Sticky glass navbar: blur backdrop, thin bottom border, smooth-scroll links (Projects, Skills, Experience, Contact) and a "Contact" button.

2. Hero section:

   - Small mono label: "Software Engineer · Android / Mobile"

   - Huge silver-gradient headline: "I build mobile apps people love." with a slow shimmer animation

   - Two buttons: "View Projects" (solid silver) and "Download Résumé" (outlined)

   - On the right, a CSS-built phone mockup with a metallic bezel, a slow floating animation, a soft glow behind it, and a placeholder screen I can swap for a looping video

   - Page-load sequence: navbar, then headline, then phone

Use placeholder content. Keep components modular (Navbar.tsx, Hero.tsx, PhoneMockup.tsx) so I can add sections later. Do not build any other sections yet.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/00b8daf6-4135-465f-946e-8abc34ee91c7).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```

## Contact Form

The contact form sends messages through EmailJS, using the same browser SDK and
field names as Zakariya-Website. Copy `.env.example` to `.env.local` and set
`VITE_EMAILJS_SERVICE_ID`, `VITE_EMAILJS_TEMPLATE_ID`, and
`VITE_EMAILJS_PUBLIC_KEY` from the EmailJS account. The template should use
`name`, `email`, and `message` variables. Restart the dev server after changing
environment variables.
