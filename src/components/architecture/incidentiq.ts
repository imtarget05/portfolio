import { ArchitectureDiagram } from './types';

export const incidentiqArchitecture: ArchitectureDiagram = {
  id: 'incidentiq-system',
  title: {
    en: 'IncidentIQ — AI Incident Triage',
    vi: 'IncidentIQ — Phân loại Sự cố AI',
  },
  nodes: [
    { id: 'ingest', label: 'Incident Ingestion', tech: 'FastAPI', type: 'service', status: 'implemented', x: 100, y: 150 },
    { id: 'retrieval', label: 'Hybrid Retrieval', tech: 'Keyword + Vector', type: 'service', status: 'implemented', x: 300, y: 150 },
    { id: 'qdrant', label: 'Qdrant Vector Store', tech: 'Qdrant', type: 'store', status: 'implemented', x: 300, y: 300 },
    { id: 'embedding', label: 'Workers AI Embeddings', tech: 'Cloudflare Workers AI', type: 'cloud', status: 'locally-verified', x: 550, y: 150 },
    { id: 'rag', label: 'RAG Pipeline', tech: 'LangGraph', type: 'service', status: 'implemented', x: 550, y: 300 },
    { id: 'mcp', label: 'MCP Servers', tech: 'MCP', type: 'bus', status: 'implemented', x: 800, y: 220 },
    { id: 'analysis', label: 'Incident Analysis', tech: 'LLM', type: 'service', status: 'implemented', x: 800, y: 360 },
    { id: 'dashboard', label: 'Incident Dashboard', tech: 'React', type: 'client', status: 'implemented', x: 1050, y: 220 },
  ],
  edges: [
    { from: 'ingest', to: 'retrieval', label: 'Incident data', type: 'http', numbered: 1 },
    { from: 'retrieval', to: 'qdrant', label: 'Vector search', type: 'data', numbered: 2 },
    { from: 'retrieval', to: 'embedding', label: 'Generate embeddings', type: 'data', numbered: 3 },
    { from: 'embedding', to: 'qdrant', label: 'Store vectors', type: 'data', numbered: 4 },
    { from: 'qdrant', to: 'rag', label: 'Retrieve context', type: 'data', numbered: 5 },
    { from: 'rag', to: 'mcp', label: 'Tool integration', type: 'event', numbered: 6 },
    { from: 'mcp', to: 'analysis', label: 'Observability data', type: 'data', numbered: 7 },
    { from: 'analysis', to: 'dashboard', label: 'Triage results', type: 'http', numbered: 8 },
  ],
  keyFeatures: {
    en: [
      'Hybrid retrieval: keyword + vector search',
      'RAG pipeline with LangGraph orchestration',
      'MCP for extensible tool integration',
      'Human-in-the-loop approval workflow',
      'Cloudflare Workers AI for embeddings',
    ],
    vi: [
      'Truy xuất lai: từ khóa + vector search',
      'Pipeline RAG với điều phối LangGraph',
      'MCP cho tích hợp công cụ mở rộng',
      'Quy trình duyệt con người vào luồng',
      'Cloudflare Workers AI cho embeddings',
    ],
  },
  techStack: ['Python', 'FastAPI', 'RAG', 'MCP', 'LangGraph', 'Qdrant', 'Docker'],
  status: 'locally-verified',
  evidenceUrl: 'https://github.com/imtarget05/incidentiq/blob/main/README.md',
};
