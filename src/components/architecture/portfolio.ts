import { ArchitectureDiagram } from './types';

export const portfolioProductionArchitecture: ArchitectureDiagram = {
  id: 'portfolio-production',
  title: {
    en: 'Portfolio — Current Production Architecture',
    vi: 'Portfolio — Kiến trúc Production Hiện tại',
  },
  nodes: [
    { id: 'user', label: 'End User', tech: 'Browser', type: 'client', status: 'production-verified', x: 100, y: 200 },
    { id: 'render', label: 'Render Web Service', tech: 'Docker + Next.js Standalone', type: 'cloud', status: 'production-verified', x: 350, y: 200 },
    { id: 'github', label: 'GitHub Repo', tech: 'GitHub', type: 'tool', status: 'production-verified', x: 100, y: 380 },
    { id: 'actions', label: 'GitHub Actions CI', tech: 'GitHub Actions', type: 'tool', status: 'production-verified', x: 350, y: 380 },
    { id: 'db', label: 'Neon PostgreSQL', tech: 'Serverless Postgres', type: 'store', status: 'production-verified', x: 600, y: 200 },
    { id: 'cf', label: 'Cloudflare Workers AI', tech: 'Workers AI', type: 'cloud', status: 'production-verified', x: 600, y: 380 },
  ],
  edges: [
    { from: 'user', to: 'render', label: 'HTTPS', type: 'http', numbered: 1 },
    { from: 'render', to: 'db', label: 'Serverless queries', type: 'data', numbered: 2 },
    { from: 'render', to: 'cf', label: 'AI embeddings', type: 'data', numbered: 3 },
    { from: 'github', to: 'actions', label: 'Push triggers CI', type: 'sync', numbered: 4 },
    { from: 'actions', to: 'render', label: 'Auto-deploy (Docker)', type: 'deploy', numbered: 5 },
  ],
  keyFeatures: {
    en: [
      'Next.js 14 standalone output on Render',
      'Docker containerized deployment',
      'Neon serverless PostgreSQL for chat sessions',
      'Cloudflare Workers AI for RAG chatbot',
      'GitHub Actions CI with quality gates',
    ],
    vi: [
      'Next.js 14 standalone output trên Render',
      'Triển khai container hóa Docker',
      'Neon PostgreSQL serverless cho session chat',
      'Cloudflare Workers AI cho chatbot RAG',
      'GitHub Actions CI với cổng chất lượng',
    ],
  },
  techStack: ['Next.js', 'Docker', 'Render', 'Neon', 'Cloudflare', 'GitHub Actions'],
  status: 'production-verified',
  evidenceUrl: 'https://github.com/imtarget05/portfolio/blob/main/render.yaml',
};

export const portfolioLocalArchitecture: ArchitectureDiagram = {
  id: 'portfolio-local',
  title: {
    en: 'Portfolio — Local Development Architecture',
    vi: 'Portfolio — Kiến trúc Phát triển Cục bộ',
  },
  nodes: [
    { id: 'dev-machine', label: 'Developer Machine', tech: 'macOS + Node 20', type: 'client', status: 'implemented', x: 100, y: 200 },
    { id: 'next-dev', label: 'Next.js dev server', tech: 'next dev (port 3000)', type: 'service', status: 'implemented', x: 350, y: 200 },
    { id: 'pg-local', label: 'PostgreSQL (local)', tech: 'Docker Compose', type: 'store', status: 'implemented', x: 350, y: 380 },
    { id: 'vite', label: 'Vite dev server', tech: 'Immersive 3D (port 5173)', type: 'service', status: 'implemented', x: 600, y: 200 },
    { id: 'immersive', label: 'Immersive 3D app', tech: 'Three.js + R3F', type: 'service', status: 'implemented', x: 600, y: 380 },
  ],
  edges: [
    { from: 'dev-machine', to: 'next-dev', label: 'npm run dev', type: 'http', numbered: 1 },
    { from: 'next-dev', to: 'pg-local', label: 'DATABASE_URL', type: 'data', numbered: 2 },
    { from: 'dev-machine', to: 'vite', label: 'npm run dev (immersive)', type: 'http', numbered: 3 },
    { from: 'vite', to: 'immersive', label: 'Serve static', type: 'data', numbered: 4 },
  ],
  keyFeatures: {
    en: [
      'Next.js dev with hot reload',
      'Local PostgreSQL via Docker Compose',
      'Separate Vite dev server for immersive 3D',
      'DATABASE_URL env var for local DB',
    ],
    vi: [
      'Next.js dev với hot reload',
      'PostgreSQL cục bộ qua Docker Compose',
      'Vite dev server riêng cho immersive 3D',
      'Biến môi trường DATABASE_URL cho DB cục bộ',
    ],
  },
  techStack: ['Next.js', 'Docker', 'PostgreSQL', 'Vite', 'Three.js'],
  status: 'implemented',
};

export const portfolioCICDArchitecture: ArchitectureDiagram = {
  id: 'portfolio-cicd',
  title: {
    en: 'Portfolio — CI/CD & Deployment Pipeline',
    vi: 'Portfolio — Pipeline CI/CD & Triển khai',
  },
  nodes: [
    { id: 'push', label: 'git push', tech: 'GitHub', type: 'client', status: 'production-verified', x: 100, y: 150 },
    { id: 'lint', label: 'ESLint', tech: 'next lint', type: 'tool', status: 'production-verified', x: 300, y: 150 },
    { id: 'tsc', label: 'TypeScript', tech: 'tsc --noEmit', type: 'tool', status: 'production-verified', x: 300, y: 300 },
    { id: 'build', label: 'Next.js Build', tech: 'next build (standalone)', type: 'tool', status: 'production-verified', x: 550, y: 220 },
    { id: 'e2e', label: 'Playwright E2E', tech: 'npx playwright test', type: 'tool', status: 'production-verified', x: 550, y: 360 },
    { id: 'render', label: 'Render Deploy', tech: 'Docker web service', type: 'cloud', status: 'production-verified', x: 800, y: 260 },
  ],
  edges: [
    { from: 'push', to: 'lint', label: 'Trigger CI', type: 'sync', numbered: 1 },
    { from: 'lint', to: 'tsc', label: 'Pass →', type: 'data', numbered: 2 },
    { from: 'tsc', to: 'build', label: 'Pass →', type: 'data', numbered: 3 },
    { from: 'build', to: 'e2e', label: 'Build →', type: 'data', numbered: 4 },
    { from: 'e2e', to: 'render', label: 'All pass → Deploy', type: 'deploy', numbered: 5 },
  ],
  keyFeatures: {
    en: [
      'Lint → Typecheck → Build → E2E → Deploy',
      'Docker standalone output',
      'Render health check on /',
      'Auto-deploy on main branch push',
    ],
    vi: [
      'Kiểm tra mã → Kiểm tra kiểu → Build → Kiểm tra E2E → Triển khai',
      'Đầu ra Docker standalone',
      'Kiểm tra sức khỏe Render trên /',
      'Tự động triển khai khi push nhánh main',
    ],
  },
  techStack: ['GitHub Actions', 'Next.js', 'ESLint', 'TypeScript', 'Playwright', 'Docker', 'Render'],
  status: 'production-verified',
  evidenceUrl: 'https://github.com/imtarget05/portfolio/blob/main/.github/workflows/ci.yml',
};

export const portfolioServerlessArchitecture: ArchitectureDiagram = {
  id: 'portfolio-serverless',
  title: {
    en: 'Portfolio — Proposed Serverless Architecture',
    vi: 'Portfolio — Kiến trúc Serverless Đề xuất',
  },
  nodes: [
    { id: 'user', label: 'End User', tech: 'Browser', type: 'client', status: 'proposed', x: 100, y: 200 },
    { id: 'cf-pages', label: 'Cloudflare Pages', tech: 'Static + Edge Functions', type: 'cloud', status: 'proposed', x: 350, y: 200 },
    { id: 'cf-kv', label: 'Cloudflare KV', tech: 'Key-Value Store', type: 'store', status: 'proposed', x: 600, y: 200 },
    { id: 'cf-ai', label: 'Cloudflare Workers AI', tech: 'LLM Inference', type: 'cloud', status: 'proposed', x: 600, y: 380 },
    { id: 'cf-vectorize', label: 'Cloudflare Vectorize', tech: 'Vector Database', type: 'store', status: 'proposed', x: 600, y: 500 },
  ],
  edges: [
    { from: 'user', to: 'cf-pages', label: 'HTTPS via CDN', type: 'http', numbered: 1 },
    { from: 'cf-pages', to: 'cf-kv', label: 'Session data', type: 'data', numbered: 2 },
    { from: 'cf-pages', to: 'cf-ai', label: 'RAG query', type: 'data', numbered: 3 },
    { from: 'cf-ai', to: 'cf-vectorize', label: 'Vector search', type: 'data', numbered: 4 },
  ],
  keyFeatures: {
    en: [
      'Cloudflare Pages for static hosting',
      'Edge functions for API routes',
      'Cloudflare KV for session storage',
      'Workers AI for LLM inference',
      'Vectorize for RAG vector search',
    ],
    vi: [
      'Cloudflare Pages cho lưu trữ tĩnh',
      'Edge functions cho API routes',
      'Cloudflare KV cho lưu trữ session',
      'Workers AI cho suy luận LLM',
      'Vectorize cho tìm kiếm vector RAG',
    ],
  },
  techStack: ['Cloudflare Pages', 'Cloudflare KV', 'Workers AI', 'Vectorize'],
  status: 'proposed',
};
