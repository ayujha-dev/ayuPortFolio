import { NextResponse } from 'next/server';
import { getMergedPortfolioProjects } from '@/lib/github';

export async function GET() {
  const projects = await getMergedPortfolioProjects();
  return NextResponse.json({ projects });
}
