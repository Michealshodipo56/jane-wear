# Jane Wears — The Living Atelier

Next.js App Router, TypeScript, Tailwind CSS and GSAP. Requires Next.js server hosting for booking email delivery.

Run `npm install`, then `npm run dev`. Production: `npm run build`. TypeScript: `npm run typecheck`. Start production with `npx next start`.

The hero is an AI editorial concept. Lookbook images are licensed stock inspiration; credits live in `assets/images/SOURCES.md`. Replace them with authentic work before presenting a commissioned portfolio. Garment entries are maintained in `app/data.ts`.

Outfit requests submit to `/api/request` and email the atelier using Resend. Set `RESEND_API_KEY`, `BOOKING_FROM_EMAIL` (verified sender), and optionally `BOOKING_TO_EMAIL` (defaults to Janetibukuk@gmail.com) in server environment variables. Reference images are limited to four and 3 MB total. Contact and appointment forms still export drafts. Dates are preferences, not confirmed availability.

Designer biography, portrait, phone, email, address, and social links are pending business input.

Production static build and TypeScript checks passed. Browser interactions checked: collection switching, category-linked filtering, guided request review. Screenshot capture is unavailable in the connected browser; visual screenshot QA remains outstanding.
