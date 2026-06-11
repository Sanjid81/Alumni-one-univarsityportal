import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getDashboardStatCardItems } from "@/features/dashboard/lib/stat-card-items";
import type { DashboardStat } from "@/features/dashboard/types";

interface StatCardsRowProps {
  stats: DashboardStat[];
}

export function StatCardsRow({ stats }: StatCardsRowProps) {
  return <StatCardsGrid stats={getDashboardStatCardItems(stats)} />;
}
