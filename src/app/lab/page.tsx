import { LAB_EXPERIMENTS } from '@/data/portfolio';
import { LabWorkbench } from '@/components/lab/LabWorkbench';

export default function LabPage() {
  return <LabWorkbench experiments={LAB_EXPERIMENTS} />;
}
