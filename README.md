# Node + React — URL Shortener

Minimal URL shortener with a TypeScript + Express backend and a React + Vite frontend.

## Prerequisites

- Node.js (v22+ recommended)
- npm

## Quick start

### 1. Backend

```sh
cd backend
npm install
npm run dev
```

- The backend reads its configuration from `backend/src/config/env.ts` (default base URL: http://localhost:3000).
- API endpoints:
  - POST /api/shorten — create a short URL
  - GET /:id — resolve and redirect to the original URL

### 2. Frontend

```sh
cd frontend
npm install
npm run dev
```

- The frontend runs with Vite (default: http://localhost:5173) and communicates with the backend at `/api/shorten`.

## Example API request

```sh
curl -X POST http://localhost:3000/api/shorten \
  -H "Content-Type: application/json" \
  -d '{"url":"https://example.com","expiryDays":7}'
```

## Project structure (key files)

- backend/
  - src/main.ts — Express app entry
  - src/config/env.ts — environment / port / base URL
  - src/application/ShortenUrl.ts — shortening logic
  - src/application/ResolveUrl.ts — resolution logic
  - src/infrastructure/web/controllers/UrlController.ts — HTTP handlers
- frontend/
  - src/main.tsx, src/App.tsx — React entry
  - src/components/UrlForm.tsx — form to create short URLs
  - src/services/api.ts — frontend API calls

## Notes

- The backend is written in TypeScript. Use the included dev scripts (ts-node/ts-node-dev) for development, or compile with `npx tsc` and run the emitted JavaScript.
- CORS is configured for the Vite dev origin (http://localhost:5173) in development.
- Default ports: frontend 5173 (Vite), backend 3000 (configurable in env.ts).