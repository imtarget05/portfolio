import { ArchitectureDiagram } from './types';

export const quanlykhoArchitecture: ArchitectureDiagram = {
  id: 'quanlykho-system',
  title: {
    en: 'QuanLyKho — System Architecture',
    vi: 'QuanLyKho — Kiến trúc Hệ thống',
  },
  nodes: [
    { id: 'mobile', label: 'Flutter Mobile', tech: 'Flutter', type: 'client', status: 'implemented', x: 100, y: 150 },
    { id: 'api', label: 'FastAPI Backend', tech: 'Python FastAPI', type: 'service', status: 'implemented', x: 300, y: 150 },
    { id: 'auth', label: 'RBAC Auth', tech: 'Role-Based Access', type: 'service', status: 'implemented', x: 300, y: 300 },
    { id: 'pg', label: 'PostgreSQL', tech: 'PostgreSQL', type: 'store', status: 'implemented', x: 550, y: 150 },
    { id: 'audit', label: 'Audit Log', tech: 'Audit Trail', type: 'store', status: 'implemented', x: 550, y: 300 },
    { id: 'gl', label: 'General Ledger', tech: 'Double-Entry', type: 'store', status: 'implemented', x: 550, y: 420 },
    { id: 'approval', label: 'Maker-Checker', tech: 'Approval Flow', type: 'service', status: 'implemented', x: 800, y: 300 },
    { id: 'docker', label: 'Docker', tech: 'Docker', type: 'tool', status: 'implemented', x: 800, y: 150 },
  ],
  edges: [
    { from: 'mobile', to: 'api', label: 'REST API', type: 'http', numbered: 1 },
    { from: 'api', to: 'auth', label: 'Check permission', type: 'data', numbered: 2 },
    { from: 'api', to: 'pg', label: 'Transaction', type: 'data', numbered: 3 },
    { from: 'pg', to: 'audit', label: 'Write audit trail', type: 'data', numbered: 4 },
    { from: 'pg', to: 'gl', label: 'Double-entry', type: 'data', numbered: 5 },
    { from: 'api', to: 'approval', label: 'Submit for approval', type: 'data', numbered: 6 },
    { from: 'approval', to: 'pg', label: 'Approve/Reject', type: 'data', numbered: 7 },
    { from: 'api', to: 'docker', label: 'Containerize', type: 'deploy', numbered: 8 },
  ],
  keyFeatures: {
    en: [
      'Maker-Checker approval workflow with RBAC',
      'Double-entry bookkeeping for financial consistency',
      'Append-only audit controls in source; no compliance certification claimed',
      'Flutter mobile with controlled API access',
    ],
    vi: [
      'Quy trình duyệt Người tạo–Người duyệt với RBAC',
      'Sổ cái kép cho tính nhất quán tài chính',
      'Kiểm soát audit chỉ thêm trong mã nguồn; không khẳng định chứng nhận tuân thủ',
      'Flutter mobile với quyền truy cập API được kiểm soát',
    ],
  },
  techStack: ['Python', 'FastAPI', 'PostgreSQL', 'Flutter', 'Docker'],
  status: 'implemented',
  evidenceUrl: 'https://github.com/imtarget05/QuanLyKho/blob/363dcfdeba837d25d44058ac78e63016059a2e28/README.md',
};
