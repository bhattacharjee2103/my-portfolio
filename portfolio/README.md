# Pronob Bhattacharjee Portfolio

React + Vite portfolio with responsive pages, 3D visuals, and visitor analytics.

## Run Locally

```bash
npm install
npm run dev -- --host
```

## Build

```bash
npm run build
```

## Worldwide Visitor Counter

The portfolio includes a `/api/visits` endpoint for real worldwide visit totals. It is designed for Vercel serverless functions and stores counts in Upstash Redis through REST, so no extra npm package is required.

Create an Upstash Redis database, then add these environment variables to your hosting project:

```bash
UPSTASH_REDIS_REST_URL=your_upstash_rest_url
UPSTASH_REDIS_REST_TOKEN=your_upstash_rest_token
```

When those variables exist in production, the visitor section shows worldwide totals. On Vercel, the API also reads geolocation headers and marks visitor cities on the 3D globe. During local Vite development, it falls back to browser-local stats and a demo marker.
