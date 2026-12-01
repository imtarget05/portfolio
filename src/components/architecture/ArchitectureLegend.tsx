'use client';

import { useLang } from '@/components/LanguageProvider';
import { Server, Database, Cloud, ArrowRight, Shield, Activity, Layers } from 'lucide-react';
import { STATUS_LABELS, NODE_TYPE_STYLES, ArchitectureStatus } from './types';

const NODE_ICONS: Record<string, React.ReactNode> = {
  client: <ArrowRight size={14} />,
  service: <Layers size={14} />,
  store: <Database size={14} />,
  bus: <Activity size={14} />,
  infra: <Server size={14} />,
  cloud: <Cloud size={14} />,
  tool: <Shield size={14} />,
  monitor: <Activity size={14} />,
};

interface ArchitectureLegendProps {
  className?: string;
}

export function ArchitectureLegend({ className }: ArchitectureLegendProps) {
  const { lang } = useLang();

  const types = [
    { key: 'client', label: { en: 'Client', vi: 'Khách hàng' } },
    { key: 'service', label: { en: 'Service', vi: 'Dịch vụ' } },
    { key: 'store', label: { en: 'Data Store', vi: 'Kho dữ liệu' } },
    { key: 'bus', label: { en: 'Message Bus', vi: 'Xe bus tin nhắn' } },
    { key: 'infra', label: { en: 'Infrastructure', vi: 'Hạ tầng' } },
    { key: 'cloud', label: { en: 'Cloud', vi: 'Đám mây' } },
    { key: 'tool', label: { en: 'Tool', vi: 'Công cụ' } },
    { key: 'monitor', label: { en: 'Monitoring', vi: 'Giám sát' } },
  ];

  const statuses: ArchitectureStatus[] = ['implemented', 'locally-verified', 'production-verified', 'proposed'];

  return (
    <div className={`bg-card border border-border rounded-xl p-6 mb-6 ${className ?? ''}`}>
      <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-4">
        {lang === 'en' ? 'Diagram Legend' : 'Chú thích sơ đồ'}
      </h3>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        {types.map((t) => (
          <div key={t.key} className="flex items-center gap-2">
            <div className={`w-6 h-6 rounded border border-border/60 flex items-center justify-center text-[10px] ${NODE_TYPE_STYLES[t.key]}`}>
              {NODE_ICONS[t.key]}
            </div>
            <span className="text-xs text-muted-foreground">{t.label[lang]}</span>
          </div>
        ))}
      </div>
      <div className="space-y-2">
        {statuses.map((s) => {
          const label = STATUS_LABELS[s];
          return (
            <div key={s} className="flex items-center gap-2">
              <span
                className={`px-2 py-0.5 rounded text-[10px] font-medium border ${label.color}`}
              >
                •
              </span>
              <span className="text-xs text-muted-foreground">{label[lang]}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
