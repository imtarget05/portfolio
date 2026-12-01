'use client';

import { useState } from 'react';
import { useLang } from '@/components/LanguageProvider';
import { ArchitectureDiagram } from './ArchitectureDiagram';
import { ArchitectureLegend } from './ArchitectureLegend';
import { ArchitectureEvidence } from './ArchitectureEvidence';
import type { ArchitectureDiagram as DiagramType } from './types';
import { Layers, Server, Activity, Code, Monitor } from 'lucide-react';

const DIAGRAM_TYPES = [
  { key: 'system', label: { en: 'System Flow', vi: 'Luồng Hệ thống' }, icon: Layers },
  { key: 'infrastructure', label: { en: 'Infrastructure', vi: 'Hạ tầng' }, icon: Server },
  { key: 'cicd', label: { en: 'CI/CD Pipeline', vi: 'Pipeline CI/CD' }, icon: Activity },
  { key: 'observability', label: { en: 'Observability', vi: 'Quan sát' }, icon: Monitor },
  { key: 'serverless', label: { en: 'Serverless', vi: 'Serverless' }, icon: Code },
];

interface ArchitectureExplorerProps {
  diagrams: Record<string, DiagramType>;
  className?: string;
}

export function ArchitectureExplorer({ diagrams, className }: ArchitectureExplorerProps) {
  const { lang } = useLang();
  const [selectedKey, setSelectedKey] = useState('system');
  const keys = Object.keys(diagrams);
  const activeDiagram = diagrams[selectedKey] ? selectedKey : keys[0];
  const diagram = diagrams[activeDiagram];
  if (!diagram) return <p role="status">{lang === 'en' ? 'No architecture diagrams available.' : 'Chưa có sơ đồ kiến trúc.'}</p>;

  return (
    <div className={`w-full ${className ?? ''}`}>
      {/* Header with diagram type selector */}
      <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between mb-6 border-b border-border pb-4">
        <div>
          <h2 className="text-2xl font-bold text-foreground mb-2">{diagram.title[lang]}</h2>
          <p className="text-muted-foreground text-sm">
            {diagram.keyFeatures[lang].slice(0, 2).join(' • ')}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {keys.length > 1 && keys.map((key) => {
            const dt = DIAGRAM_TYPES.find((type) => type.key === key);
            const label = dt?.label[lang] ?? diagrams[key].title[lang];
            const isActive = activeDiagram === key;
            const Icon = dt?.icon ?? Layers;
            return (
              <button
                key={key}
                onClick={() => setSelectedKey(key)}
                aria-pressed={isActive}
                aria-label={label}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? 'bg-primary text-primary-foreground border border-primary'
                    : 'bg-background text-muted-foreground border border-border/60 hover:border-border'
                }`}
              >
                <Icon size={14} />
                <span>{label}</span>
              </button>
            );
          })}

        </div>
      </div>

      {/* Diagram content */}
      <div className="grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 min-w-0">
          <ArchitectureDiagram
            key={diagram.id}
            diagramTitle={diagram.title[lang]}
            nodes={diagram.nodes}
            edges={diagram.edges}
            highlightPath={diagram.status === 'production-verified' ? diagram.edges.map((e) => e.from).filter(Boolean) : undefined}
          />
        </div>

        <div className="lg:col-span-4 space-y-6">
          {/* Key Features */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              {lang === 'en' ? 'Key Features' : 'Tính năng chính'}
            </h3>
            <ul className="space-y-3 text-sm text-muted-foreground">
              {diagram.keyFeatures[lang].map((f, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-primary shrink-0 mt-0.5">•</span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
              {lang === 'en' ? 'Tech Stack' : 'Công nghệ'}
            </h3>
            <div className="flex flex-wrap gap-2">
              {diagram.techStack.map((t) => (
                <span key={t} className="px-2.5 py-1 rounded border border-border/60 bg-background text-xs font-medium">
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Evidence */}
          <ArchitectureEvidence
            status={diagram.status}
            evidenceUrl={diagram.evidenceUrl}
          />
        </div>
      </div>

      {/* Legend */}
      <ArchitectureLegend />
    </div>
  );
}
