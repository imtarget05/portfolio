'use client';

import dynamic from 'next/dynamic';

const ArchitecturePageContent = dynamic(
  () => import('./_content').then((mod) => mod.ArchitecturePageContent),
  { ssr: false }
);

export function ArchitectureClient() {
  return <ArchitecturePageContent />;
}
