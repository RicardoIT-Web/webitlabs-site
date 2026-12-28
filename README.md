# WebITLabs website

Marketing site for [webitlabs.eu](https://webitlabs.eu), built with React and Vite.

- Every page is its own address, in English and Portuguese. Addresses are listed in `src/routes.js`, page layouts are in `src/pages.jsx`, and the menu and footer are in `src/App.jsx`.
- All text lives in `src/content.js`.
- The QuadraLabs promo video is in `public/media/`.
- `npm install`, then `npm run dev` to work locally, or `npm run build` to produce `dist/`.

Hosted as a free Render static site: build command `npm ci && npm run build`, publish directory `dist`.
