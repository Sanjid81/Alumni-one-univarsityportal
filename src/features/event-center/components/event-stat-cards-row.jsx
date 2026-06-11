/**
 * @typedef {object} EventStatCardsRowProps
 * @property {EventStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getEventStatCardItems } from "@/features/event-center/lib/stat-card-items";
export function EventStatCardsRow({ stats }) {
    return <StatCardsGrid stats={getEventStatCardItems(stats)}/>;
}
