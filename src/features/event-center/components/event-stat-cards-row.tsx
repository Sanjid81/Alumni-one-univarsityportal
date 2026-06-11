import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getEventStatCardItems } from "@/features/event-center/lib/stat-card-items";
import type { EventStat } from "@/features/event-center/types";

interface EventStatCardsRowProps {
  stats: EventStat[];
}

export function EventStatCardsRow({ stats }: EventStatCardsRowProps) {
  return <StatCardsGrid stats={getEventStatCardItems(stats)} />;
}
