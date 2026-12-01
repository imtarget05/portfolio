import { LanguageProvider } from '@/components/LanguageProvider';
import type { Metadata } from 'next';
import CareerCenter from './_content';

export const metadata: Metadata = {
  title: 'Career Center — CV & Certifications',
  description: 'Preview the CV, view certifications and education for Mai Nguyen Binh Tan.',
};

export default function CareerCenterPage() {
  return <LanguageProvider><CareerCenter /></LanguageProvider>;
}
