import { Navbar } from '@/components/landing/Navbar';
import { HeroSection } from '@/components/landing/HeroSection';
import { ProblemComparisonSection } from '@/components/landing/ProblemComparisonSection';
import { ServicesSection } from '@/components/landing/ServicesSection';
import { ProcessSection } from '@/components/landing/ProcessSection';
import TeamSection from '@/components/landing/TeamSection';
import TestimonialsSection from '@/components/landing/TestimonialsSection';
import CaseStudyBentoSection from '@/components/landing/CaseStudyBentoSection';
import PricingSection from '@/components/landing/PricingSection';
import FaqInsightsSection from '@/components/landing/FaqInsightsSection';
import ContactCtaSection from '@/components/landing/ContactCtaSection';
import FooterSection from '@/components/landing/FooterSection';
import { SectionTransition } from '@/components/landing/shared';

export function LandingPage() {
  return (
    <div id="top" className="min-h-screen scroll-mt-24 overflow-x-clip bg-[#FFFFFF] text-[#0A0A0A]">
      <Navbar />
      <main>
        <SectionTransition disableIntro>
          <HeroSection />
        </SectionTransition>
        <SectionTransition>
          <ProblemComparisonSection />
        </SectionTransition>
        <SectionTransition>
          <ServicesSection />
        </SectionTransition>
        <SectionTransition>
          <ProcessSection />
        </SectionTransition>
        <SectionTransition>
          <TeamSection />
        </SectionTransition>
        <SectionTransition>
          <TestimonialsSection />
        </SectionTransition>
        <SectionTransition>
          <CaseStudyBentoSection />
        </SectionTransition>
        <SectionTransition>
          <PricingSection />
        </SectionTransition>
        <SectionTransition>
          <FaqInsightsSection />
        </SectionTransition>
        <SectionTransition>
          <ContactCtaSection />
        </SectionTransition>
      </main>
      <SectionTransition disableOutro>
        <FooterSection />
      </SectionTransition>
    </div>
  );
}

export default LandingPage;
