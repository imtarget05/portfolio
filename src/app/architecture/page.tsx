import { Metadata } from 'next';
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
import dynamic from 'next/dynamic';

const ArchitecturePageContent = dynamic(
  () => import('./_content').then((mod) => mod.ArchitecturePageContent),
  { ssr: false }
);

export const metadata: Metadata = {
  title: 'Architecture Showcase',
  description: 'Engineering architecture diagrams for FlashSale, AKS-SRE, QuanLyKho, IncidentIQ, and portfolio infrastructure.',
};

export default function ArchitecturePage() {
  return <ArchitecturePageContent />;
}
