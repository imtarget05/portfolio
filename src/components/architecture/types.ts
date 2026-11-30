export type ArchitectureStatus =
  | 'implemented'
  | 'locally-verified'
  | 'production-verified'
  | 'proposed';

export interface ArchitectureNode {
  id: string;
  label: string;
  tech: string;
  type: 'client' | 'service' | 'store' | 'bus' | 'infra' | 'cloud' | 'tool' | 'monitor';
  status: ArchitectureStatus;
  x: number;
  y: number;
  width?: number;
  height?: number;
  evidence?: string;
}

export interface ArchitectureEdge {
  from: string;
  to: string;
  label?: string;
  type: 'http' | 'event' | 'data' | 'sync' | 'deploy';
  numbered?: number;
}

export interface ArchitectureDiagram {
  id: string;
  title: { en: string; vi: string };
  nodes: ArchitectureNode[];
  edges: ArchitectureEdge[];
  keyFeatures: { en: string[]; vi: string[] };
  techStack: string[];
  status: ArchitectureStatus;
  evidenceUrl?: string;
}

export const STATUS_LABELS: Record<ArchitectureStatus, { en: string; vi: string; color: string }> = {
  implemented: { en: 'Implemented', vi: 'Đã triển khai', color: 'bg-green-100 text-green-800 border-green-200' },
  'locally-verified': { en: 'Locally Verified', vi: 'Xác minh cục bộ', color: 'bg-blue-100 text-blue-800 border-blue-200' },
  'production-verified': { en: 'Production Verified', vi: 'Xác minh production', color: 'bg-emerald-100 text-emerald-800 border-emerald-200' },
  proposed: { en: 'Proposed', vi: 'Đề xuất', color: 'bg-amber-100 text-amber-800 border-amber-200' },
};

export const NODE_TYPE_STYLES: Record<string, string> = {
  client: 'fill:#e2dbce,stroke:#a14731,color:#1b2020',
  service: 'fill:#f3eee5,stroke:#a14731,color:#1b2020',
  store: 'fill:#d6cec0,stroke:#a14731,color:#1b2020',
  bus: 'fill:#deb997,stroke:#a14731,color:#1b2020',
  infra: 'fill:#d6cec0,stroke:#a14731,color:#1b2020',
  cloud: 'fill:#deb997,stroke:#a14731,color:#1b2020',
  tool: 'fill:#d9d2c6,stroke:#a14731,color:#1b2020',
  monitor: 'fill:#cfc9be,stroke:#a14731,color:#1b2020',
};
