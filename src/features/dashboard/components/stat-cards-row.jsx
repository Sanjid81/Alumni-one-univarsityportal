/**
 * @typedef {object} StatCardsRowProps
 * @property {DashboardStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getDashboardStatCardItems } from "@/features/dashboard/lib/stat-card-items";
export function StatCardsRow({ stats }) {
    return <StatCardsGrid stats={getDashboardStatCardItems(stats)}/>;
}
