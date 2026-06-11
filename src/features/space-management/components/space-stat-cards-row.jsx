/**
 * @typedef {object} SpaceStatCardsRowProps
 * @property {SpaceStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getSpaceStatCardItems } from "@/features/space-management/lib/stat-card-items";
export function SpaceStatCardsRow({ stats }) {
    return <StatCardsGrid stats={getSpaceStatCardItems(stats)}/>;
}
