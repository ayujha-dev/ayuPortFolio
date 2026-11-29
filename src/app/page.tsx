import { getMergedPortfolioProjects } from '@/lib/github';
import { HeroSection } from '@/components/sections/HeroSection';
import { SectionWaveBanner } from '@/components/sections/SectionWaveBanner';
import { SelectedWorksSection } from '@/components/sections/SelectedWorksSection';
import { LabPreviewSection } from '@/components/sections/LabPreviewSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ToolboxSection } from '@/components/sections/ToolboxSection';
import { ContactSection } from '@/components/sections/ContactSection';

export const revalidate = 3600;

export default async function HomePage() {
  const initialProjects = await getMergedPortfolioProjects();

  return (
    <>
      <HeroSection />
      <div style={{ position: 'relative', zIndex: 2 }}>
        <SectionWaveBanner />
        <SelectedWorksSection initialProjects={initialProjects} />
        <LabPreviewSection />
        <AboutSection />
        <ToolboxSection />
        <ContactSection />
      </div>
    </>
  );
}
