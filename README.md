# Medi Dent — Modern Dental & Medical Catalog

A modernized version of the original Medi Dent website, rebuilt with **React, TypeScript, Vite and Tailwind CSS**, with the original Medi Dent branding, product photographs and catalog data.

## Run locally on macOS / Windows / Linux

Install Node.js (20.19+ or 22.12+), extract the ZIP, and open this folder in VS Code. In the terminal:

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

For a production build:

```bash
npm run build
npm run preview
```

A prebuilt `dist/` folder is included. Serve that folder with a static web server or deploy it to a static hosting provider. Do not double-click the HTML file directly: the JavaScript is a browser module and needs an HTTP server.

## تشغيل المشروع

1. فك الضغط وافتح مجلد `MediDent-Modern` في VS Code.
2. تأكد من تثبيت Node.js.
3. افتح Terminal واكتب `npm install` ثم `npm run dev`.
4. افتح الرابط الذي يظهر في Terminal.

لا يحتاج المشروع إلى Firebase أو Backend أو حساب خارجي. يعمل الموقع والبيانات محلياً، والسلة تحفظ في المتصفح نفسه.

## Features

- 110 product records migrated from the original active catalog, across Dental Clinics, Dental Labs, Medical Supplies and Dental Devices.
- Original images, white/blue color palette, Cairo font, watermark and floating-particle hero that fills the initial viewport; the original browse button and separate down arrow scroll to the product sections.
- Responsive product grids, accessible navigation, search, and navigation to the original product sections from the Products menu.
- Reusable product cards, quantity controls, cart dialog, persistent local cart and WhatsApp order inquiry.
- Quote-only products: original zero-priced items are displayed as "Contact for price" and are excluded from the priced subtotal.
- Original numerical prices are preserved. Misleading sale badges are not rendered when the original price is not greater than the current price.
- One broken absolute image path from the original computer was converted to its local relative image path. Image filenames were normalized to portable filenames so static hosts can resolve them reliably.

## Project structure

```
MediDent-Modern/
├── public/images/         # Original Medi Dent product images and logo
├── src/
│   ├── components/        # Header, Hero, Catalog, ProductCard, CartDialog, Contact
│   ├── data/products.json # Local structured catalog (110 products)
│   ├── hooks/             # Local-storage hook
│   ├── lib/               # TypeScript models and business logic
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── tests/catalog.test.ts  # Unit tests for the catalog and cart
├── package.json
├── package-lock.json
├── vite.config.ts
└── dist/                  # Generated production output
```

## Catalog and order settings

- Edit `src/data/products.json` to update products, categories, prices and image filenames. Place new images in `public/images/`.
- Keep unique product IDs. A price of `0` means a price quotation is required.
- The original WhatsApp ordering number is retained. Verify it and the product prices before publishing. Optional: create a local `.env` file from `.env.example` to change the order recipient.
- The WhatsApp button prepares a message; it does not process payments, send the message automatically, maintain live inventory or save sales orders to a server.
- This is a front-end site, not a database-backed store. Catalog edits are made in the JSON file and deployed with the next build. Cart contents are stored only in the user's browser.

## Tests

```bash
npm test
```

The unit tests validate migrated data and image files, search, category navigation, quantity handling, totals and quotation messaging.
