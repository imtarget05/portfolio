'use client';

import { useLang } from '@/components/LanguageProvider';
import { ShieldCheck, Github, ExternalLink, Clock, Database } from 'lucide-react';
import { STATUS_LABELS, ArchitectureStatus } from './types';

interface ArchitectureEvidenceProps {
  status: ArchitectureStatus;
  evidenceUrl?: string;
  commitSha?: string;
  className?: string;
}

export function ArchitectureEvidence({
  status,
  evidenceUrl,
  commitSha,
  className,
}: ArchitectureEvidenceProps) {
  const { lang } = useLang();
  const label = STATUS_LABELS[status];

  return (
    <div className={`bg-card border border-border rounded-xl p-6 mb-6 ${className ?? ''}`}>
      <div className="flex items-start gap-3 mb-4">
        <ShieldCheck size={18} className="text-muted-foreground shrink-0" />
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            {lang === 'en' ? 'Verification Status' : 'Trạng thái xác minh'}
          </h3>
          <span data-evidence-status={status} className={`px-2 py-0.5 rounded text-[10px] font-medium border ${label.color}`}>
            {label[lang]}
          </span>
          {commitSha && (
            <p className="text-[10px] text-muted-foreground mt-1">
              {lang === 'en' ? 'Commit: ' : 'Commit: '}{commitSha}
            </p>
          )}
        </div>
      </div>

      {evidenceUrl && (
        <a
          href={evidenceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 text-sm text-primary hover:underline"
        >
          <ExternalLink size={14} />
          {lang === 'en' ? 'View evidence on GitHub' : 'Xem bằng chứng trên GitHub'}
        </a>
      )}
    </div>
  );
}
