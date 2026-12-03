# Next.js on Cloudflare Workers — Compatibility Test

## Current Status
| Item | Value |
|------|-------|
| Next.js version | 14.2.25 |
| Deployment adapter in source | `@cloudflare/next-on-pages@^1.0.0` (removed: resolved 1.13.16 rejects Next.js 14.2.25 peer range) |
| Cloudflare recommendation (2026-11-28) | vinext for Next.js on Workers; beta, run compatibility checks before production |
| Existing app alternative | OpenNext adapter supports App Router, route handlers and SSR; migrate and test before deploy |
| Decision | Keep Next.js standalone on Render for MVP; no verified Cloudflare deployment or adapter build |

## Test Procedure (when ready to migrate)

### Option A: Evaluate Cloudflare's current Next.js path
```bash
npx vinext check
# Review compatibility findings, add it alongside Next.js, then run local
# Workers preview and Playwright before configuring any production deployment.
```

### Option B: vinext migration
```bash
# 1. Add vinext to existing app
npx vinext init

# 2. Run compatibility check
npx vinext check

# 3. Deploy to Workers
npx wrangler deploy
```

## Files for Workers Deployment
- `workers/portfolio-api/wrangler.jsonc` — Worker API config
- `immersive/wrangler.jsonc` — Workers Static Assets config
- `workers/portfolio-api/src/index.ts` — Serverless API implementation

## Render (Fallback)
- `render.yaml` — Docker web service, autoDeploy: false
- `Dockerfile` — Multi-stage build with Vite immersive included

## Evidence
- Official Cloudflare guide recommends vinext (beta) for Next.js Workers deployments: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
- Official OpenNext guide documents App Router, route handlers, SSR and manual adapter configuration: https://developers.cloudflare.com/workers/framework-guides/web-apps/opennext/
- Local `npm ci` at handoff failed because resolved `@cloudflare/next-on-pages@1.13.16` requires Next `>=14.3.0`, while this repository pins `14.2.25`.
