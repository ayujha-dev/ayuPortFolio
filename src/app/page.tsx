import { HeroSection } from '@/components/hero/HeroSection';
import { AboutSection } from '@/components/about/AboutSection';
import { CyclingSection } from '@/components/cycling/CyclingSection';
import { WorkSection } from '@/components/work/WorkSection';
import { ContactSection } from '@/components/contact/ContactSection';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <CyclingSection />
      <WorkSection />
      <ContactSection />
    </>
  );
}
