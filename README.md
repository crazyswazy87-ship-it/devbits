# Devbits

Devbits is a React + TypeScript component library by Block Seven. Browse interactive previews, inspect actual showcase source, copy usage examples, and save or download components.

## Stack
React 19, TypeScript, Vite, Tailwind CSS 4, Framer Motion, GSAP, Three.js, React Three Fiber, OGL, React Router and Appwrite.

## Development
```bash
npm install
npm run dev
```

## Quality checks
```bash
npm run lint
npm run typecheck
npm run build
npm run check
```

## Server environment
Copy `.env.example` and configure values in Vercel. Never expose server API keys through `VITE_*` variables.

### Appwrite
Create two collections in your database: component metrics (document ID = component slug; numeric `saves` field) and purchases (server-only writes). Add a query index on `providerCheckoutId` in the purchases collection so Daraja callbacks can locate their purchase record. Keep collection permissions closed to anonymous clients. Set `APPWRITE_ENDPOINT`, `APPWRITE_PROJECT_ID`, `APPWRITE_API_KEY`, `APPWRITE_DATABASE_ID`, `APPWRITE_COMPONENT_METRICS_COLLECTION_ID`, and `APPWRITE_PURCHASES_COLLECTION_ID`. Give the API key only the document read/write scopes required by these endpoints.

### M-Pesa
Configure Daraja credentials, a public HTTPS callback URL and a PayBill shortcode with the `MPESA_*` variables in `.env.example`. The current STK request uses `CustomerPayBillOnline`. Test in sandbox before production. Downloads unlock only after the callback is checked against the STK Query API.

### Stripe
Set `STRIPE_SECRET_KEY` and `STRIPE_WEBHOOK_SECRET`; register `/api/stripe-webhook` and subscribe to `checkout.session.completed`. Stripe is optional.

Set positive integer prices using `COMPONENT_PRICE_KES` and `COMPONENT_PRICE_USD_CENTS`. `VITE_COMPONENT_PRICE_LABEL` is display-only; server-side prices are authoritative.

## Public source-code limitation
This GitHub repository is public. Its source files remain accessible through GitHub regardless of the in-app payment screen. Payment can gate the site's convenient download flow, but cannot make public source confidential. To sell exclusive source, move paid components into a private repository or private object storage and serve them only after verified purchase.

## Caching
Off-screen previews are deferred, save counts are cached in browser storage, built assets use HTTP caching, and a small service worker caches static assets. API responses are excluded from service-worker caching.

## Deployment
Vercel SPA routing and API routes are configured. Set server environment variables and test Daraja callbacks and Stripe webhooks end-to-end before live payments.
