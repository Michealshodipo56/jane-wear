<div align="center">
  <a href="https://jane-wear.vercel.app/"><img src="public/social-preview.jpg" alt="Jane Wears project preview" width="900"></a>

# Jane Wears

**Tailored to belong.**

[![Open live site](https://img.shields.io/badge/Open%20live%20site-A17B5B?style=for-the-badge&logo=vercel&logoColor=121212)](https://jane-wear.vercel.app/)

</div>

**Live website:** [jane-wear.vercel.app](https://jane-wear.vercel.app/)

Bespoke Nigerian fashion and tailoring website with a category-based lookbook and outfit inquiries by WhatsApp or email.

## At a glance

| Explore | What it does |
| --- | --- |
| **Lookbook** | Browse Ankara, native wear and occasion styles. |
| **Outfit details** | Find inspiration and share the selected look with the designer. |
| **Direct inquiries** | Ask about fabrics and tailoring through WhatsApp or email. |

## Technology and local development

Next.js App Router, React, TypeScript, GSAP/ScrollTrigger, Motion and Tailwind CSS tooling. The site includes a responsive atelier hero, scroll-driven cutting-table details, lookbook filtering and direct contact routes.

```bash
npm ci
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

```bash
npm run typecheck
npm run build
npx next start
```

The site is deployed on Vercel. The dedicated 1200 × 630 share artwork is at `public/social-preview.jpg`; Open Graph and Twitter metadata are defined in `app/layout.tsx`.

## Project structure

- `app/` — pages, shared navigation, animation and responsive styles.
- `app/data.ts` — lookbook and outfit information.
- `public/` — brand assets, photography and share artwork.
- [DESIGN.md](DESIGN.md) — creative direction and design notes.
- [Image sources](assets/images/SOURCES.md) — photography provenance and licensing.

## Customer journey

Jane Wears specializes primarily in women's wear. Customers browse a substantial inspiration gallery containing Ankara, native, Aso Oke, lace/Aso Ebi, evening, occasion, skirt-and-blouse, and men's styles. The gallery defaults to women's outfits, with women's, men's and all-styles selectors.

Selecting a look leads to its details page with a prefilled **WhatsApp outfit inquiry** or an **email inquiry**. A customer can mention their own fabric and desired style directly to the designer.

The site **does not require a booking calendar, dedicated appointment form, or guided request form**. Legacy `/appointment` and `/request` routes redirect to `/contact` so old links remain useful. Backend request code may remain in the repository but is not part of the active customer experience.

WhatsApp and email values currently in code should be confirmed by the business owner before public handover.

## Authenticity of photography

The hero is an AI editorial concept. Lookbook images are independent stock **style inspiration**, not designs produced by Jane Wears. Clear labels in the gallery and detail pages distinguish them from completed commissions.

Photo sources and licensing are documented in `assets/images/SOURCES.md`. Outfit metadata is maintained in `app/data.ts`. Replace references with authenticated work when actual photos are supplied and approved.

## Handover checklist

- Confirm WhatsApp number and email recipient with the owner.
- Open and test outfit inquiry URLs on Android and desktop.
- Visually review mobile and desktop rendering, especially hero, filters and outfit photography.
- Check license/availability of externally hosted stock photos.
- Obtain actual photographs and service descriptions when available.
