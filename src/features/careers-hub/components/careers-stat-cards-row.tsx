import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getCareersStatCardItems } from "@/features/careers-hub/lib/stat-card-items";
import type { CareersStat } from "@/features/careers-hub/types";

interface CareersStatCardsRowProps {
  stats: CareersStat[];
}

export function CareersStatCardsRow({ stats }: CareersStatCardsRowProps) {
  return <StatCardsGrid stats={getCareersStatCardItems(stats)} />;
}
