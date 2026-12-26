# NORTHLINE — React + Vite E-Commerce Landing Page

A responsive e-commerce landing page built with **React 19** and **Vite**. It includes a product catalog with category filtering, an interactive shopping cart drawer, quantity controls, a free-shipping progress message, and a newsletter signup form.

## Features

- Hero section with calls to action and store highlights
- Category filter chips (`All`, `Home`, `Lighting`, `Accessories`)
- Product grid backed by local data in `src/data/products.js`
- Add-to-cart, quantity +/-, remove, and live subtotal
- Newsletter form with client-side confirmation state
- Responsive layout for desktop, tablet, and mobile

## Getting Started

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (usually `http://localhost:5173`).

## Scripts

| Script | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server with hot reload |
| `npm run build` | Create an optimized production build in `dist/` |
| `npm run preview` | Preview the production build locally |

## Project Structure

```text
index.html              # Vite entry HTML
vite.config.js          # Vite + React plugin configuration
src/main.jsx            # React entry point
src/App.jsx             # Main page and interactive state
src/data/products.js    # Product catalog and categories
src/styles.css          # Global styles
```

All cart and newsletter state is kept in React component state (no backend or persistence).
