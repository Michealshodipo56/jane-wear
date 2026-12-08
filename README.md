# Jane Wears — The Living Atelier

A Nigerian fashion design and tailoring website built with Next.js App Router, TypeScript, and GSAP.

## Local development

```bash
npm install
npm run dev
npm run typecheck
npm run build
```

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
