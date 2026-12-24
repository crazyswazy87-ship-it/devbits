# Devbits

Devbits is a React + TypeScript component library by Block Seven. Browse interactive previews, inspect actual showcase source, customize supported props live, copy generated usage examples, and save components.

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

### Appwrite metrics
Create one component metrics collection with document ID = component slug and numeric integer attributes `saves` and `copies` (both default to 0). The server creates documents as needed and increments the counters atomically. Keep collection permissions closed to anonymous clients. Set `APPWRITE_ENDPOINT`, `APPWRITE_PROJECT_ID`, `APPWRITE_API_KEY`, `APPWRITE_DATABASE_ID`, and `APPWRITE_COMPONENT_METRICS_COLLECTION_ID`. Give the API key only the document read/write scopes required by these endpoints.

## Component previews and props
Preview frames use fixed dimensions and center their contents. Components marked as fill previews occupy the available frame. The detail page exposes only simple, preview-safe string, number, boolean, and literal-union props; complex content, callbacks, data collections, and React nodes remain documented but are not exposed as generic controls. The generated usage snippet always reflects the current supported prop settings.

## Caching
Off-screen previews are deferred, save and copy totals are cached in browser storage, built assets use HTTP caching, and a small service worker caches static assets. API responses are excluded from service-worker caching.

## Deployment
Vercel SPA routing and API routes are configured. Configure the Appwrite server environment variables before deploying metrics.
