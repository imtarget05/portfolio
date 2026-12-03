import { Hero3D } from '@/components/Hero3D';
import { CVTimeline } from '@/components/CVTimeline';
import { About } from '@/components/About';
import { LicensesCertifications } from '@/components/LicensesCertifications';
import { Expertise } from '@/components/Expertise';
import { FeaturedProjects } from '@/components/FeaturedProjects';
import { TechStack } from '@/components/TechStack';
import { Services } from '@/components/Services';
import { Experience } from '@/components/Experience';
import { Contact } from '@/components/Contact';
import { ApplyCTA } from '@/components/ApplyCTA';
import { Footer } from '@/components/Footer';
import { ChatWidget } from '@/components/ChatWidget';
import { EngineeringStats } from '@/components/EngineeringStats';

export default function Home() {
  return (
    <>
      <main className="flex-grow">
          <Hero3D />
          <EngineeringStats />
          <CVTimeline />
          <About />
          <LicensesCertifications />
          <Expertise />
          <FeaturedProjects />
          <TechStack />
          <Services />
          <Experience />
          <Contact />
          <ApplyCTA />
          <ChatWidget />
      </main>
      <Footer />
    </>
  );
}
