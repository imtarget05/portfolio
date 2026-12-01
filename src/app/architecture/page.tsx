import { LanguageProvider } from '@/components/LanguageProvider';
import type { Metadata } from 'next';
import { ArchitecturePageContent } from './_content';

export const metadata: Metadata = {
  title: 'Architecture Showcase',
  description: 'Engineering architecture diagrams for FlashSale, AKS-SRE, QuanLyKho, IncidentIQ, and portfolio infrastructure.',
};

export default function ArchitecturePage() {
  return <LanguageProvider><ArchitecturePageContent /></LanguageProvider>;
}
