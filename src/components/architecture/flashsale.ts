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
    { id: 'idempotency', label: 'Idempotency Check', tech: 'Redis Lua', type: 'store', status: 'implemented', x: 300, y: 280 },
    { id: 'pg', label: 'PostgreSQL', tech: 'PostgreSQL 15', type: 'store', status: 'implemented', x: 500, y: 150 },
    { id: 'outbox', label: 'Outbox Table', tech: 'PostgreSQL', type: 'store', status: 'implemented', x: 500, y: 280 },
    { id: 'redis', label: 'Redis Cache', tech: 'Redis', type: 'store', status: 'implemented', x: 700, y: 150 },
    { id: 'rabbitmq', label: 'RabbitMQ', tech: 'RabbitMQ', type: 'bus', status: 'implemented', x: 700, y: 280 },
    { id: 'worker', label: 'Worker Service', tech: 'Java Spring Boot', type: 'service', status: 'implemented', x: 900, y: 280 },
    { id: 'dlq', label: 'Dead Letter Queue', tech: 'RabbitMQ DLQ', type: 'bus', status: 'implemented', x: 1100, y: 280 },
  ],
  edges: [
    { from: 'client', to: 'api', label: 'HTTP', type: 'http', numbered: 1 },
    { from: 'api', to: 'idempotency', label: 'Check key', type: 'data', numbered: 2 },
    { from: 'api', to: 'pg', label: 'TX + Outbox', type: 'data', numbered: 3 },
    { from: 'pg', to: 'outbox', label: 'Insert event', type: 'data', numbered: 4 },
    { from: 'api', to: 'redis', label: 'Cache', type: 'data', numbered: 5 },
    { from: 'pg', to: 'rabbitmq', label: 'Publish event', type: 'event', numbered: 6 },
    { from: 'rabbitmq', to: 'worker', label: 'Consume', type: 'event', numbered: 7 },
    { from: 'worker', to: 'dlq', label: 'Failed → DLQ', type: 'event', numbered: 8 },
    { from: 'worker', to: 'pg', label: 'Update state', type: 'data', numbered: 9 },
  ],
  keyFeatures: {
    en: [
      'Atomic inventory with Redis Lua scripts',
      'Transactional Outbox pattern for event reliability',
      'Idempotency keys prevent duplicate processing',
      'DLQ with retry and reconciliation',
    ],
    vi: [
      'Tồn kho nguyên tử với Redis Lua scripts',
      'Mẫu Transactional Outbox cho độ tin cậy sự kiện',
      'Idempotency keys ngăn xử lý trùng lặp',
      'DLQ với thử lại và đối soát',
    ],
  },
  techStack: ['Java', 'Spring Boot', 'PostgreSQL', 'Redis', 'RabbitMQ', 'Docker'],
  status: 'implemented',
  evidenceUrl: 'https://github.com/imtarget05/FlashSale-Backend/blob/main/docs/RECRUITER-EVIDENCE.md',
};
