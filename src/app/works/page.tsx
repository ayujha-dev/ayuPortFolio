import { getMergedPortfolioProjects } from '@/lib/github';
import { WorksIndexView } from '@/components/work/WorksIndexView';

export const revalidate = 3600;

export default async function WorksPage() {
  const projects = await getMergedPortfolioProjects();
  return <WorksIndexView projects={projects} />;
}
