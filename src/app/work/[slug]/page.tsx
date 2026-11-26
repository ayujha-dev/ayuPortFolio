import React from 'react';
import { notFound } from 'next/navigation';
import { getMergedPortfolioProjects } from '@/lib/github';
import { ProjectHero } from '@/components/work/ProjectHero';

export const revalidate = 3600;

interface WorkSlugPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const projects = await getMergedPortfolioProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function WorkSlugPage({ params }: WorkSlugPageProps) {
  const { slug } = await params;
  const projects = await getMergedPortfolioProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const prevSlug = projects[(index - 1 + projects.length) % projects.length].slug;
  const nextSlug = projects[(index + 1) % projects.length].slug;

  return <ProjectHero project={project} prevSlug={prevSlug} nextSlug={nextSlug} />;
}
