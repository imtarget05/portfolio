/**
 * Portfolio API - Cloudflare Workers
 * 
 * Edge serverless API for serving project data, evidence, and role-based filtering.
 * Runs on Cloudflare Workers global network (~100k free requests/day).
 */

import { projects } from '../../../src/content/data';
import { projectEvidence } from '../../../src/content/projectEvidence';

type RoleKey = 'backend' | 'devops' | 'ai' | 'network' | 'bank' | 'erp';

interface Env {
  CLOUDFLARE_ACCOUNT_ID?: string;
  CLOUDFLARE_API_TOKEN?: string;
  CONTACT_WEBHOOK_URL?: string;
}

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Content-Type': 'application/json',
};

const RATE_LIMIT_WINDOW_MS = 60_000;
const RATE_LIMIT_MAX = 5;
const rateLimitStore = new Map<string, number[]>();

function checkRateLimit(clientKey: string): { allowed: boolean; remaining: number; retryAfterSec: number } {
  const now = Date.now();
  const timestamps = (rateLimitStore.get(clientKey) || []).filter((t) => now - t < RATE_LIMIT_WINDOW_MS);
  if (timestamps.length >= RATE_LIMIT_MAX) {
    const oldest = timestamps[0];
    const retryAfterSec = Math.max(1, Math.ceil((RATE_LIMIT_WINDOW_MS - (now - oldest)) / 1000));
    rateLimitStore.set(clientKey, timestamps);
    return { allowed: false, remaining: 0, retryAfterSec };
  }
  timestamps.push(now);
  rateLimitStore.set(clientKey, timestamps);
  return { allowed: true, remaining: RATE_LIMIT_MAX - timestamps.length, retryAfterSec: 0 };
}

function json(data: unknown, status = 200, extraHeaders: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(data), { status, headers: { ...corsHeaders, ...extraHeaders } });
}

function notFound(message = 'Not found'): Response {
  return json({ error: message }, 404);
}

function methodNotAllowed(): Response {
  return json({ error: 'Method not allowed' }, 405);
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/$/, '');
    const method = request.method;

    if (method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders });
    }

    if (path === '/api/contact') {
      if (method !== 'POST') {
        return methodNotAllowed();
      }
      const clientIp =
        request.headers.get('CF-Connecting-IP') ||
        request.headers.get('X-Forwarded-For')?.split(',')[0]?.trim() ||
        'unknown';
      const rl = checkRateLimit(clientIp);
      const rlHeaders = {
        'X-RateLimit-Limit': String(RATE_LIMIT_MAX),
        'X-RateLimit-Remaining': String(rl.remaining),
      };
      if (!rl.allowed) {
        return json(
          { error: 'Too many requests. Please try again later.' },
          429,
          { ...rlHeaders, 'Retry-After': String(rl.retryAfterSec) }
        );
      }

      let body: Record<string, unknown>;
      try {
        body = (await request.json()) as Record<string, unknown>;
      } catch {
        return json({ error: 'Invalid JSON payload' }, 400, rlHeaders);
      }

      const name = typeof body.name === 'string' ? body.name.trim() : '';
      const email = typeof body.email === 'string' ? body.email.trim() : '';
      const message = typeof body.message === 'string' ? body.message.trim() : '';
      const errors: Record<string, string> = {};

      if (name.length < 2 || name.length > 100) {
        errors.name = 'Name must be between 2 and 100 characters.';
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
        errors.email = 'A valid email address is required.';
      }
      if (message.length < 10 || message.length > 2000) {
        errors.message = 'Message must be between 10 and 2000 characters.';
      }

      if (Object.keys(errors).length > 0) {
        return json({ error: 'Validation failed', fields: errors }, 400, rlHeaders);
      }

      if (env.CONTACT_WEBHOOK_URL) {
        const webhookRes = await fetch(env.CONTACT_WEBHOOK_URL, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, message, receivedAt: new Date().toISOString() }),
        });
        if (!webhookRes.ok) {
          return json({ error: 'Upstream contact delivery failed' }, 502, rlHeaders);
        }
        return json({ ok: true, status: 'delivered' }, 200, rlHeaders);
      }

      return json(
        {
          ok: true,
          status: 'accepted',
          note: 'Validated and rate-limited at Cloudflare Edge. Configure CONTACT_WEBHOOK_URL for automated forwarding or use mailto fallback.',
        },
        202,
        rlHeaders
      );
    }

    if (method !== 'GET') {
      return methodNotAllowed();
    }

    if (path === '/api/health') {
      return json({ status: 'ok', service: 'portfolio-api', timestamp: new Date().toISOString() });
    }

    if (path === '/api/projects') {
      const role = url.searchParams.get('role') as RoleKey | null;
      let filtered = projects;

      if (role && ['backend', 'devops', 'ai', 'network', 'bank', 'erp'].includes(role)) {
        filtered = projects.filter(
          (p) => (p.roleFit as Record<string, number>)[role] >= 3
        );
      }

      if (role) {
        filtered.sort(
          (a, b) =>
            (b.roleFit as Record<string, number>)[role] -
            (a.roleFit as Record<string, number>)[role]
        );
      } else {
        filtered = filtered.filter((p) => p.featured).sort(
          (a, b) => (a.order ?? 999) - (b.order ?? 999)
        );
      }

      return json({
        count: filtered.length,
        role,
        projects: filtered.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          roleFit: p.roleFit,
          description: p.description,
          tech: p.tech,
          featured: p.featured,
          order: p.order,
          githubUrl: p.githubUrl,
          status: p.status,
        })),
      });
    }

    const projectMatch = path.match(/^\/api\/projects\/([a-z0-9-]+)$/);
    if (projectMatch) {
      const projectId = projectMatch[1];
      const project = projects.find((p) => p.id === projectId);
      const evidence = projectEvidence[projectId];

      if (!project) {
        return notFound('Project not found');
      }

      return json({
        ...project,
        evidence: evidence || null,
      });
    }

    const roleMatch = path.match(/^\/api\/roles\/([a-z]+)$/);
    if (roleMatch) {
      const role = roleMatch[1] as RoleKey;
      if (!['backend', 'devops', 'ai', 'network', 'bank', 'erp'].includes(role)) {
        return notFound('Invalid role');
      }

      const filtered = projects
        .filter((p) => (p.roleFit as Record<string, number>)[role] >= 3)
        .sort(
          (a, b) =>
            (b.roleFit as Record<string, number>)[role] -
            (a.roleFit as Record<string, number>)[role]
        );

      return json({
        role,
        label: {
          backend: 'Backend / Software Engineer',
          devops: 'DevOps / Cloud Engineer',
          ai: 'AI / GenAI Engineer',
          network: 'Network / Infrastructure Engineer',
          bank: 'Banking Technology Engineer',
          erp: 'ERP / Manufacturing IT',
        }[role],
        count: filtered.length,
        projects: filtered.map((p) => ({
          id: p.id,
          title: p.title,
          category: p.category,
          roleFit: p.roleFit[role],
          description: p.description,
          tech: p.tech.slice(0, 5),
          githubUrl: p.githubUrl,
          status: p.status,
        })),
      });
    }

    const evidenceMatch = path.match(/^\/api\/evidence\/([a-z0-9-]+)$/);
    if (evidenceMatch) {
      const projectId = evidenceMatch[1];
      const evidence = projectEvidence[projectId];

      if (!evidence) {
        return notFound('Evidence not found');
      }

      return json({
        projectId,
        scope: evidence.scope,
        proof: evidence.proof,
        boundary: evidence.boundary,
      });
    }

    if (path === '/api/stats') {
      const featured = projects.filter((p) => p.featured);

      return json({
        publicRepos: null,
        flagshipProjects: featured.length,
        engineeringDomains: 6,
        totalTestsPassing: null,
        roles: ['backend', 'devops', 'ai', 'network', 'bank', 'erp'],
        lastUpdated: new Date().toISOString(),
      });
    }

    return notFound();
  },
} satisfies ExportedHandler<Env>;
