import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getAcademicsStatCardItems } from "@/features/academics/lib/stat-card-items";
import type { AcademicsStat } from "@/features/academics/types";

interface AcademicsStatCardsRowProps {
  stats: AcademicsStat[];
}

export function AcademicsStatCardsRow({ stats }: AcademicsStatCardsRowProps) {
  return <StatCardsGrid stats={getAcademicsStatCardItems(stats)} />;
}
