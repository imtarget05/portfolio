import { ArchitectureDiagram } from './types';

// Source snapshot: README, wrangler.toml and api/src/main.py at d7e3e57.
// These are implemented paths, not proof of live Cloudflare deployment.
export const incidentiqArchitecture: ArchitectureDiagram = {
  id: 'incidentiq-system',
  title: {
    en: 'IncidentIQ — Document-Grounded Incident Triage',
    vi: 'IncidentIQ — Phân loại Sự cố dựa trên Tài liệu',
  },
  nodes: [
    { id: 'browser', label: 'Browser / Documents', tech: 'Lightweight web interface', type: 'client', status: 'implemented', x: 120, y: 100, width: 180, height: 64 },
    { id: 'api', label: 'Python Worker API', tech: 'FastAPI / tenant checks', type: 'service', status: 'implemented', x: 400, y: 100, width: 180, height: 64 },
    { id: 'd1', label: 'D1 Metadata + FTS', tech: 'Documents / tenant data', type: 'store', status: 'implemented', x: 700, y: 100, width: 180, height: 64 },
    { id: 'etl', label: 'Document ETL', tech: 'Inline / queue mode', type: 'service', status: 'implemented', x: 400, y: 260, width: 180, height: 64 },
    { id: 'ai', label: 'Workers AI', tech: 'Embeddings / responses', type: 'cloud', status: 'implemented', x: 700, y: 260, width: 180, height: 64 },
    { id: 'vectorize', label: 'Vectorize Index', tech: 'Optional semantic search', type: 'store', status: 'implemented', x: 1000, y: 260, width: 180, height: 64 },
    { id: 'retrieval', label: 'Hybrid Retrieval', tech: 'Lexical + vector / fallback', type: 'service', status: 'implemented', x: 700, y: 440, width: 180, height: 64 },
    { id: 'tools', label: 'TypeScript Tools', tech: 'Tenant-bound API adapter', type: 'tool', status: 'implemented', x: 120, y: 440, width: 180, height: 64 },
  ],
  edges: [
    { from: 'browser', to: 'api', label: 'Upload / question', type: 'http', numbered: 1 },
    { from: 'api', to: 'd1', label: 'Metadata and text', type: 'data', numbered: 2 },
    { from: 'api', to: 'etl', label: 'Ingest document', type: 'data', numbered: 3 },
    { from: 'etl', to: 'ai', label: 'Embed chunks', type: 'data', numbered: 4 },
    { from: 'ai', to: 'vectorize', label: 'Index vectors', type: 'data', numbered: 5 },
    { from: 'api', to: 'retrieval', label: 'Ask with tenant scope', type: 'http', numbered: 6 },
    { from: 'retrieval', to: 'd1', label: 'Lexical search', type: 'data', numbered: 7 },
    { from: 'retrieval', to: 'vectorize', label: 'Vector search', type: 'data', numbered: 8 },
    { from: 'retrieval', to: 'ai', label: 'Grounded response', type: 'data', numbered: 9 },
    { from: 'tools', to: 'api', label: 'Authenticated tool calls', type: 'http', numbered: 10 },
  ],
  keyFeatures: {
    en: [
      'Python Worker API with D1 metadata and full-text search',
      'Workers AI embeddings and optional Vectorize retrieval with fallback paths',
      'Inline document ETL by default; queue consumer available when configured',
      'TypeScript tool endpoint binds API credentials to a tenant',
      'Implemented source only: live retrieval quality and production deployment are not established',
    ],
    vi: [
      'API Python Worker với metadata D1 và tìm kiếm toàn văn',
      'Workers AI embeddings và Vectorize tùy chọn với luồng dự phòng',
      'ETL tài liệu mặc định chạy inline; có consumer khi cấu hình queue',
      'Endpoint công cụ TypeScript gắn thông tin API với một tenant',
      'Đã có mã nguồn; chưa xác lập chất lượng truy xuất thực tế hoặc triển khai production',
    ],
  },
  techStack: ['Python', 'FastAPI', 'Cloudflare Workers', 'D1', 'Workers AI', 'Vectorize', 'TypeScript'],
  status: 'implemented',
  evidenceUrl: 'https://github.com/imtarget05/incidentiq/blob/d7e3e57e653950437bc08a730f3fd9f8c6289012/README.md',
};
