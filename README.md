# Product Management

A simple product management application built with Next.js App Router, TypeScript, and Tailwind CSS.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## API routes

- `GET /api/products` returns all products.
- `POST /api/products` validates and adds a product.
- `DELETE /api/products/[id]` deletes a product by ID.

Product data is stored in memory for this evaluation. It resets when the server restarts and may not persist reliably across serverless requests in production.

## Deploy to Vercel

Push the project to GitHub, import it in Vercel, and set `product-management` as the Root Directory if this folder remains inside another repository. Vercel detects Next.js automatically; no environment variables are needed.
