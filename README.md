# gastownnc.com

The Gastown website. One page, built with React, TypeScript, Vite and Tailwind.

**Anything pushed to `main` goes live on https://gastownnc.com in a few minutes.** GitHub builds and publishes it (see the Actions tab). If the build fails, the live site stays as it was.

This repo is public, so never put passwords, customer details or private notes in it.

## Where things are

| To change | Edit |
| --- | --- |
| Phone, fax, address, hours, email, truck count | `src/data/site.ts` |
| Search and link-preview text (repeats the contact details) | `index.html` |
| Top photo and headline | `src/components/Hero.tsx` |
| Family story and the four generations | `src/components/Family.tsx` |
| Service points and truck photos | `src/components/Service.tsx` |
| Who we deliver to | `src/components/Deliver.tsx` |
| Service area map | `src/components/ServiceArea.tsx` |
| Contact section | `src/components/Contact.tsx` |
| Footer | `src/components/Footer.tsx` |
| Colors and type styles | `src/index.css` |
| Photos and logos | `public/assets/` |

If a phone number, address, email or the hours change, update both `src/data/site.ts` and `index.html`.

## Making a change

1. Pull the latest `main` first, so nobody's work gets overwritten.
2. Make the edit and preview it: `npm install`, then `npm run dev`.
3. Run `npm run build`. It has to finish without errors.
4. Commit and push to `main`, then check the live site.

To undo a change, revert its commit and push.

## Rules for copy and design

- Only use facts the family has confirmed. Never make up numbers, dates, customers or services.
- No em dashes in the site's wording.
- Colors come from the logo: yellow `#FEF206`, black and red `#F1070F`. Use the ones already in `src/index.css`.
- Photos are `.webp` in a few widths. Never save one larger than the original.
- Check changes at phone size (390px wide) and desktop size (1440px wide).
- Don't edit `dist/`, or `src/data/ncMap.ts` by hand. Both are generated.
