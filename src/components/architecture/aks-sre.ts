import { ArchitectureDiagram } from './types';

export const aksSreArchitecture: ArchitectureDiagram = {
  id: 'aks-sre-infrastructure',
  title: {
    en: 'AKS SRE Platform — Infrastructure',
    vi: 'AKS SRE Platform — Hạ tầng',
  },
  nodes: [
    { id: 'dev', label: 'Developer', tech: 'Git', type: 'client', status: 'implemented', x: 100, y: 100 },
    { id: 'github', label: 'GitHub', tech: 'GitHub', type: 'tool', status: 'implemented', x: 300, y: 100 },
    { id: 'argocd', label: 'Argo CD', tech: 'Argo CD', type: 'tool', status: 'implemented', x: 300, y: 280 },
    { id: 'aks', label: 'AKS Cluster', tech: 'Azure AKS', type: 'cloud', status: 'locally-verified', x: 550, y: 200 },
    { id: 'vnet', label: 'Virtual Network', tech: 'Azure VNet', type: 'infra', status: 'proposed', x: 550, y: 100 },
    { id: 'tf', label: 'Terraform', tech: 'Terraform', type: 'tool', status: 'implemented', x: 550, y: 340 },
    { id: 'opa', label: 'OPA Gatekeeper', tech: 'OPA Gatekeeper', type: 'infra', status: 'proposed', x: 800, y: 200 },
    { id: 'otel', label: 'OpenTelemetry', tech: 'OpenTelemetry', type: 'tool', status: 'implemented', x: 800, y: 340 },
    { id: 'monitor', label: 'Azure Monitor', tech: 'Azure Monitor', type: 'monitor', status: 'proposed', x: 1050, y: 280 },
    { id: 'kind', label: 'Kind (Local)', tech: 'kind clusters', type: 'infra', status: 'locally-verified', x: 1050, y: 100 },
  ],
  edges: [
    { from: 'dev', to: 'github', label: 'git push', type: 'sync', numbered: 1 },
    { from: 'github', to: 'argocd', label: 'GitOps sync', type: 'sync', numbered: 2 },
    { from: 'argocd', to: 'aks', label: 'Deploy Helm', type: 'deploy', numbered: 3 },
    { from: 'aks', to: 'vnet', label: 'Networking', type: 'data', numbered: 4 },
    { from: 'tf', to: 'aks', label: 'Provision', type: 'deploy', numbered: 5 },
    { from: 'aks', to: 'opa', label: 'Policy check', type: 'data', numbered: 6 },
    { from: 'aks', to: 'otel', label: 'Traces/Metrics', type: 'data', numbered: 7 },
    { from: 'otel', to: 'monitor', label: 'Alerting', type: 'data', numbered: 8 },
    { from: 'kind', to: 'aks', label: 'Local validation →', type: 'data', numbered: 9 },
  ],
  keyFeatures: {
    en: [
      'Infrastructure as Code with Terraform',
      'Argo CD GitOps for declarative delivery',
      'OPA Gatekeeper for policy-as-code',
      'OpenTelemetry for observability',
      'Kind local validation before cloud apply',
    ],
    vi: [
      'Hạ tầng dưới dạng mã với Terraform',
      'Argo CD GitOps cho triển khai khai báo',
      'OPA Gatekeeper cho chính sách dưới dạng mã',
      'OpenTelemetry cho quan sát',
      'Kiểm tra local với kind trước khi deploy cloud',
    ],
  },
  techStack: ['Kubernetes', 'Terraform', 'Argo CD', 'Azure', 'OpenTelemetry'],
  status: 'locally-verified',
  evidenceUrl: 'https://github.com/imtarget05/AKS-SRE-Platform/blob/main/docs/evidence/phase7a/phase7a-FINAL-PASS.md',
};
