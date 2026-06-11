import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getAlumniStatCardItems } from "@/features/alumni/lib/stat-card-items";
import type { AlumniStat } from "@/features/alumni/types";

interface AlumniStatCardsRowProps {
  stats: AlumniStat[];
}

export function AlumniStatCardsRow({ stats }: AlumniStatCardsRowProps) {
  return <StatCardsGrid stats={getAlumniStatCardItems(stats)} />;
}
