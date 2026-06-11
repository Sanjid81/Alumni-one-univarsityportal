import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getSpaceStatCardItems } from "@/features/space-management/lib/stat-card-items";
import type { SpaceStat } from "@/features/space-management/types";

interface SpaceStatCardsRowProps {
  stats: SpaceStat[];
}

export function SpaceStatCardsRow({ stats }: SpaceStatCardsRowProps) {
  return <StatCardsGrid stats={getSpaceStatCardItems(stats)} />;
}
