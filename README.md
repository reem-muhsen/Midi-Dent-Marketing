# Medi Dent — Dental & Medical Products Website

A modernized version of the original Medi Dent website, rebuilt using React, TypeScript, Vite, and Tailwind CSS while preserving the original branding, product images, and catalog.

## Technologies Used

- React
- TypeScript
- Tailwind CSS
- Vite
- LocalStorage
- Vitest

## Features

- Product catalog containing 110 dental and medical products.
- Four product categories: Dental Clinics, Dental Labs, Medical Supplies, and Dental Devices.
- Responsive design for desktop and mobile devices.
- Product search and category navigation.
- Interactive shopping cart with quantity controls.
- Persistent cart using LocalStorage.
- WhatsApp order integration.
- Reusable React components and custom hooks.
- Unit testing for catalog and cart functionality.

## Getting Started

Make sure Node.js is installed before running the project.

```bash
git clone https://github.com/reem-muhsen/Midi-Dent-Marketing.git
cd Midi-Dent-Marketing
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## Production Build

```bash
npm run build
npm run preview
```

## Running Tests

```bash
npm test
```

## Project Structure

```text
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── data/
│   ├── hooks/
│   ├── lib/
│   ├── App.tsx
│   ├── main.tsx
│   └── styles.css
├── tests/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Data Management

Product information is stored in a local JSON file. Shopping cart data is stored in the browser using LocalStorage.

The project operates without a backend or external database.
