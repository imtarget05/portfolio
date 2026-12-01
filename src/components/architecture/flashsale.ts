import { ArchitectureDiagram } from './types';

export const flashsaleArchitecture: ArchitectureDiagram = {
  id: 'flashsale-system',
  title: {
    en: 'FlashSale Backend — System Architecture',
    vi: 'FlashSale Backend — Kiến trúc Hệ thống',
  },
  nodes: [
    { id: 'client', label: 'Client', tech: 'Web/Mobile App', type: 'client', status: 'implemented', x: 100, y: 150 },
    { id: 'api', label: 'Spring Boot API', tech: 'Java 17', type: 'service', status: 'implemented', x: 300, y: 150 },
    { id: 'idempotency', label: 'Idempotency / Replay', tech: 'PostgreSQL unique key', type: 'store', status: 'implemented', x: 300, y: 280 },
    { id: 'pg', label: 'PostgreSQL', tech: 'PostgreSQL 15', type: 'store', status: 'implemented', x: 500, y: 150 },
    { id: 'outbox', label: 'Outbox Table', tech: 'PostgreSQL', type: 'store', status: 'implemented', x: 500, y: 280 },
    { id: 'redis', label: 'Redis Cache', tech: 'Redis', type: 'store', status: 'implemented', x: 700, y: 150 },
    { id: 'rabbitmq', label: 'RabbitMQ', tech: 'RabbitMQ', type: 'bus', status: 'implemented', x: 700, y: 280 },
    { id: 'worker', label: 'Payment Consumer', tech: 'Same Spring Boot service', type: 'service', status: 'implemented', x: 900, y: 280 },
    { id: 'dlq', label: 'Dead Letter Queue', tech: 'RabbitMQ DLQ', type: 'bus', status: 'implemented', x: 1100, y: 280 },
  ],
  edges: [
    { from: 'client', to: 'api', label: 'HTTP', type: 'http', numbered: 1 },
    { from: 'api', to: 'idempotency', label: 'Check key', type: 'data', numbered: 2 },
    { from: 'api', to: 'pg', label: 'TX + Outbox', type: 'data', numbered: 3 },
    { from: 'pg', to: 'outbox', label: 'Insert event', type: 'data', numbered: 4 },
    { from: 'api', to: 'redis', label: 'Cache', type: 'data', numbered: 5 },
    { from: 'outbox', to: 'rabbitmq', label: 'Polling relay + confirms', type: 'event', numbered: 6 },
    { from: 'rabbitmq', to: 'worker', label: 'Consume', type: 'event', numbered: 7 },
    { from: 'worker', to: 'dlq', label: 'Failed → DLQ', type: 'event', numbered: 8 },
    { from: 'worker', to: 'pg', label: 'Update state', type: 'data', numbered: 9 },
  ],
  keyFeatures: {
    en: [
      'Payment idempotency and payload-conflict checks backed by PostgreSQL',
      'Payment and outbox rows commit in one transaction; a polling relay publishes events',
      'Redis look-aside cache with database fallback',
      'RabbitMQ retry / DLQ paths; simulated payment providers, no live bank-rail claim',
    ],
    vi: [
      'Idempotency thanh toán và kiểm tra payload xung đột dựa trên PostgreSQL',
      'Bản ghi thanh toán và outbox chung giao dịch; polling relay phát sự kiện',
      'Redis look-aside cache với dự phòng cơ sở dữ liệu',
      'Luồng thử lại / DLQ RabbitMQ; nhà cung cấp thanh toán mô phỏng, chưa xác minh kết nối ngân hàng thật',
    ],
  },
  techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
  status: 'implemented',
  evidenceUrl: 'https://github.com/imtarget05/FlashSale-Backend/blob/4327f4c3557536c40b7ebdc278bed132f8ad58b7/README.md',
};
