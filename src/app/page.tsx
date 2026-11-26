import React from 'react';
import { getMergedPortfolioProjects } from '@/lib/github';
import { HeroSection } from '@/components/hero/HeroSection';
import { WorkSection } from '@/components/work/WorkSection';
import { ServiceSection } from '@/components/services/ServiceSection';
import { AboutSection } from '@/components/about/AboutSection';
import { ContactSection } from '@/components/contact/ContactSection';

export const revalidate = 3600;

export default async function HomePage() {
  const initialProjects = await getMergedPortfolioProjects();

  return (
    <>
      <HeroSection />
      <WorkSection initialProjects={initialProjects} />
      <ServiceSection />
      <AboutSection />
      <ContactSection />
    </>
  );
}
