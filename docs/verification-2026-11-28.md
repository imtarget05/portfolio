# Engineering Evidence Portfolio — verification snapshot

Date: 2026-11-28 / 2026-11-30 / 2026-12-03 (Asia/Ho_Chi_Minh). PASS requires command output or provider/runtime evidence. Configuration and dry-runs do not prove production deployment.

## Source and production mapping

| Diagram block / flow | Source/configuration | Observed evidence | Status |
| --- | --- | --- | --- |
| Hybrid Next.js portfolio | `src/app`, `Dockerfile`, `render.yaml` | Next.js standalone build passes locally; Render production `https://portfolio-67sm.onrender.com` serves HTTP 200 for `/`, all six `/roles/*`, `/immersive`, `/architecture`, `/cv`, `/sitemap.xml`, `/robots.txt` (deploy `dep-dc8jm9cipgvc73c3v38g`, merge commit `0e5a6f9`, 2026-12-03) | PASS (Render) |
| Six role pages | `src/app/roles/[role]/page.tsx` | All 6 role routes (`/roles/backend`, `devops`, `ai`, `network`, `bank`, `erp`) + 404 verified in Playwright (desktop & mobile) | PASS (local) / BLOCKED (Render) |
| Vite / Three.js Immersive | `immersive/`, `immersive/wrangler.jsonc` | Vite build & Vitest (1/1) pass; deployed to Cloudflare Workers Static Assets at `https://immersive-3d.tanmainguyenbinh.workers.dev` (Version `922280db-461f-4753-b76c-a367b93cb791`), HTTP/2 200 on `/` and JS bundle | PASS |
| API Worker | `workers/portfolio-api/src/index.ts`, `workers/portfolio-api/wrangler.jsonc` | Live Cloudflare Workers deployment `https://portfolio-api.tanmainguyenbinh.workers.dev` (Version `312d79bc-4867-4efe-944a-3d49be4f8681`): `/api/health`, `/api/projects`, `/api/projects/flashsale`, `/api/roles/backend`, `/api/evidence/flashsale`, `/api/stats` all HTTP 200; `/api/unknown` 404; `POST /api/health` 405; `POST /api/contact` HTTP 400 (invalid) / 202 (valid) with `X-RateLimit-*` | PASS |
| Cloudflare custom-domain edge routing `/immersive/*`, `/api/*`, `/*` | Intended in architecture docs | Workers live on `*.workers.dev`, but no custom domain DNS/WAF/route binds `/*` Next.js SSR + `/api/*` + `/immersive/*` under one hostname | BLOCKED (custom domain / Next.js edge host) |
| Contact API and rate limiting | `workers/portfolio-api/src/index.ts`, `src/components/Contact.tsx` | `POST /api/contact` validates payload, enforces per-isolate rate limiting (`X-RateLimit-Limit: 5`), and returns `202` (or `200` with `CONTACT_WEBHOOK_URL`); UI keeps `mailto:` fallback | PASS (per-isolate MVP) |
| CI installation and quality gates | `.github/workflows/ci.yml` | Local `npm ci`, lint, typecheck, Next.js build, Vite build, Vitest, Gitleaks, Playwright E2E, and Lighthouse CI pass; GitHub Actions `quality-gates` and SonarCloud pass on PR #21 | PASS (CI) |
| Preview → smoke → production → monitoring/rollback | `docs/architecture/13-rollback-runbook.md` | Cloudflare Workers `workers.dev` previews deployed & smoke-tested over HTTPS; Render auto-deploys `main` and production is live at `https://portfolio-67sm.onrender.com` | PASS (CF Workers + Render) |
| Neon credential revocation | `docs/NEON_CREDENTIAL_REVOCATION.md` | Checklist only; no Neon provider confirmation | BLOCKED |
| Public numeric claims | `src/components/EngineeringStats.tsx`, `workers/portfolio-api/src/index.ts` | Removed unverified `'60'` and `'1,460+'` fallbacks from `EngineeringStats.tsx`; verified by Playwright test | PASS |

## Git and live URLs

- `git fetch origin --prune`: succeeded.
- Base commit `origin/main`: `0e5a6f9157094a29410dbdd4cd9fcebc0477496c` (merge of PR #21).
- Implementation branch `codex/complete-evidence-portfolio-mvp`: merged into `main` on 2026-12-03.
- Render production `https://portfolio-67sm.onrender.com`: HTTP 200 for `/`, `/roles/{backend,devops,ai,network,bank,erp}`, `/immersive`, `/architecture`, `/cv`, `/evidence/{flashsale,aks-sre,creditflow,incidentiq}`, `/sitemap.xml`, `/robots.txt`. The legacy host `portfolio-of-mainguyenbinhtan.onrender.com` is not the assigned Render subdomain and returns `404 x-render-routing: no-server`; docs/sitemap now use the correct host (or `NEXT_PUBLIC_SITE_URL`).
- Cloudflare API Worker: `https://portfolio-api.tanmainguyenbinh.workers.dev` (Version ID `f6fff6e2-0010-4078-b7cd-fb7d59643348`).
- Cloudflare Immersive Static Assets: `https://immersive-3d.tanmainguyenbinh.workers.dev` (Version ID `922280db-461f-4753-b76c-a367b93cb791`).

## Local and live checks

| Check | Status | Evidence |
| --- | --- | --- |
| Root `npm run lint` & `npx tsc --noEmit` | PASS | Exit 0, zero ESLint warnings/errors, zero TS errors |
| Root `npm run build` | PASS | Next.js `15.5.29` standalone build exit 0 (12/12 static pages + dynamic routes) |
| `npm run lint --prefix immersive` & `tsc --noEmit` | PASS | Exit 0 |
| `npm run build --prefix immersive` | PASS | Vite `6.4.6` production build exit 0 |
| `npm test --prefix immersive` | PASS | Vitest `1/1` passed |
| `npm audit --prefix immersive --audit-level=high` | PASS | `0 vulnerabilities` |
| Root `npm audit --audit-level=high` | FAIL (dev/Next advisories) | 18 advisories (2 low, 2 moderate, 14 high, 0 critical) after `wrangler@^4.169.0` & `npm audit fix`, remaining in `@lhci/cli` and `next@15.5.29` transitive `postcss` |
| Secret scan (`gitleaks detect --source . --redact --no-banner`) | PASS (allowlisted) | 2 generic-api-key false positives on prose line 332 of `src/content/data.ts` & backup allowlisted in `.gitleaks.toml` |
| Playwright E2E (`npx playwright test`) | PASS | `44 passed (8.0s)` across `chromium` and `mobile-chrome`, including `reducedMotion` fallback and unverified-claims check |
| Lighthouse CI (`npm run lighthouse`) | PASS | `/` (perf 1.00/0.88, a11y 0.96, bp 0.96, seo 1.00), `/roles/backend` (1.00, 1.00, 1.00, 0.91), `/immersive` (1.00, 1.00, 1.00, 1.00) |
| Docker build/run | BLOCKED | `docker info` unavailable locally |
| Cloudflare Workers HTTPS smoke | PASS | `portfolio-api.tanmainguyenbinh.workers.dev` & `immersive-3d.tanmainguyenbinh.workers.dev` verified via `curl` |

## Required external actions

1. In Neon, revoke/rotate any historically exposed credential and update the Render `DATABASE_URL` secret directly; retain provider confirmation without sharing the value. (Still pending — see `docs/NEON_CREDENTIAL_REVOCATION.md`.)
2. ~~Restore or re-link the Render web service~~ DONE 2026-12-03: PR #21 merged to `main`, Render auto-deploy `dep-dc8jm9cipgvc73c3v38g` reached `live`, and `https://portfolio-67sm.onrender.com` returns HTTP 200 for the verified routes above.
3. Optionally bind a custom domain in Cloudflare to unify `/*` (Next.js), `/immersive/*` (`immersive-3d`), and `/api/*` (`portfolio-api`) under a single hostname. (Still pending — requires Cloudflare DNS/Zone access.)
