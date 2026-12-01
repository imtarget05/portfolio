import { Metadata } from 'next';
import { ArchitectureClient } from './_client';

export const metadata: Metadata = {
  title: 'Architecture Showcase',
  description:
    'Engineering architecture diagrams for FlashSale, AKS-SRE, QuanLyKho, IncidentIQ, and portfolio infrastructure.',
};

export default function ArchitecturePage() {
  return <ArchitectureClient />;
}
