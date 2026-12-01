# ADR 015: MVP deployment and evidence boundaries

Date: 2026-11-28  
Status: Accepted for this MVP

## Context

The source contains a Next.js App Router application with server route handlers and a database-backed chat path, a separate Vite/Three.js application, and a Cloudflare Worker API. Render is configured to serve Next.js and copy the Vite build under `/universe/`. The repository does not contain a verified Cloudflare route connecting the public hostname to those services. The configured URL currently returns Render's `404` `x-render-routing: no-server` response.

`npm ci` fails because the declared `@cloudflare/next-on-pages` range resolves to 1.13.16, whose peer range rejects the pinned Next.js 14.2.25. Cloudflare's current documentation recommends vinext (beta) for Next.js on Workers and documents OpenNext as an existing-app alternative. No adapter will be introduced into production without compatibility checks and a real preview.

## Decision

- Keep Render's standalone Docker configuration as the deployable Next.js fallback.
- Keep Vite Immersive and the Worker as separately configured services; do not imply that `/immersive`, `/api/*`, DNS, WAF, TLS policy or edge routing are live until runtime evidence exists.
- Make CI installation reproducible, run security checks and browser tests, and make Lighthouse thresholds blocking on a live local server.
- Production deployment remains manual and gated on an accessible Render preview, credentials, passed quality checks, and a reviewed promotion.
- Contact uses an edge-validated `POST /api/contact` endpoint on `portfolio-api` (with per-isolate rate limiting and optional `CONTACT_WEBHOOK_URL` forwarding) alongside the `mailto:` fallback. Global distributed rate limiting (KV/Durable Objects) and email provider delivery remain optional post-MVP.
- Do not claim Neon revocation without provider-side proof. Do not print or commit credentials.

## Consequences

The MVP is a hybrid codebase, not a verified hybrid production deployment. Cloudflare preview/deploy, custom hostname routing and Neon credential rotation require account access. The public diagrams must label target architecture separately from verified source/runtime topology.

## Verification evidence at decision time

- GitHub `origin/main` and local `HEAD` both equal `85fa248b7de5149603ad957adfd101b85d89e9c2`.
- GitHub Actions run 46162450667 failed at root dependency installation.
- Render returned HTTP 404, `x-render-routing: no-server` for `/`, `/roles/backend` and `/immersive`.
- Official Cloudflare docs: [Next.js](https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/) and [OpenNext](https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/).
