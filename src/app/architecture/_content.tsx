'use client';

import type { ArchitectureDiagram } from '@/components/architecture/types';
import { useLang } from '@/components/LanguageProvider';
import {
  ArchitectureExplorer,
  flashsaleArchitecture,
  aksSreArchitecture,
  quanlykhoArchitecture,
  incidentiqArchitecture,
  portfolioProductionArchitecture,
  portfolioLocalArchitecture,
  portfolioCICDArchitecture,
  portfolioServerlessArchitecture,
} from '@/components/architecture';
import Link from 'next/link';

export function ArchitecturePageContent() {
  const { lang } = useLang();

  const projectDiagrams: Record<string, ArchitectureDiagram> = {
    flashsale: flashsaleArchitecture,
    'aks-sre': aksSreArchitecture,
    quanlykho: quanlykhoArchitecture,
    incidentiq: incidentiqArchitecture,
  };

  return (
    <section className="section" id="architecture">
      <div className="container-custom">
        <div className="mb-12">
          <p className="eyebrow">10 / {lang === 'en' ? 'ARCHITECTURE SHOWCASE' : 'TRƯNG BÀY KIẾN TRÚC'}</p>
          <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-foreground mb-6">
            {lang === 'en' ? <>Engineering<br /><span className="gradient-text">Architecture.</span></> : <>Kiến trúc<br /><span className="gradient-text">Kỹ thuật.</span></>}
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl">
            {lang === 'en'
              ? 'Interactive architecture diagrams showing system flow, infrastructure, CI/CD, and observability. Evidence labels distinguish implemented code, local checks, and proposed deployment.'
              : 'Các sơ đồ kiến trúc tương tác hiển thị luồng hệ thống, hạ tầng, CI/CD và quan sát. Nhãn bằng chứng phân biệt mã đã triển khai, kiểm tra cục bộ và phương án triển khai đề xuất.'}
          </p>
        </div>

        {/* Project Architecture Section */}
        <div className="mb-16">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-2xl font-bold text-foreground mb-2">
                {lang === 'en' ? 'Project Architecture' : 'Kiến trúc Dự án'}
              </h2>
              <p className="text-muted-foreground text-sm">
                {lang === 'en' ? 'Flow and infrastructure diagrams for flagship projects.' : 'Sơ đồ luồng và hạ tầng cho các dự án chủ lực.'}
              </p>
            </div>
            <Link href="/#projects" className="text-sm font-medium text-primary hover:underline">
              {lang === 'en' ? 'View all case studies →' : 'Xem tất cả case study →'}
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {Object.entries(projectDiagrams).map(([id, diagram]) => (
              <div key={id} className="bg-card border border-border rounded-xl p-6 hover:border-primary/50 transition-colors">
                <div className="flex items-center gap-2 mb-3">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-medium ${
                    diagram.status === 'implemented'
                      ? 'bg-green-100 text-green-800 border-green-200'
                      : diagram.status === 'locally-verified'
                        ? 'bg-blue-100 text-blue-800 border-blue-200'
                        : 'bg-amber-100 text-amber-800 border-amber-200'
                  }`}>
                    {diagram.status === 'implemented' ? 'Implemented' : diagram.status === 'locally-verified' ? 'Local Verified' : 'Proposed'}
                  </span>
                </div>
                <h3 className="text-lg font-bold text-foreground mb-2">{diagram.title[lang]}</h3>
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{diagram.keyFeatures[lang][0]}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {diagram.techStack.slice(0, 4).map((t: string) => (
                    <span key={t} className="px-2 py-1 rounded border border-border/60 bg-background text-[10px] font-medium">{t}</span>
                  ))}
                </div>
                <Link href={`/projects/${id}`} className="w-full inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:underline">
                  {lang === 'en' ? 'Open Explorer →' : 'Mở Khám phá →'}
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* Portfolio Infrastructure Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-foreground mb-8">
            {lang === 'en' ? 'Portfolio Infrastructure' : 'Hạ tầng Portfolio'}
          </h2>
          <div className="space-y-8">
            {[portfolioProductionArchitecture, portfolioLocalArchitecture, portfolioCICDArchitecture, portfolioServerlessArchitecture].map((diagram) => (
              <div key={diagram.id} className="border border-border rounded-xl overflow-hidden">
                <div className="p-6">
                  <ArchitectureExplorer diagrams={{ [diagram.id]: diagram }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
