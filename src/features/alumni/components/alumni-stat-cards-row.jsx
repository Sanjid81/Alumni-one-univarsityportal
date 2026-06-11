/**
 * @typedef {object} AlumniStatCardsRowProps
 * @property {AlumniStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getAlumniStatCardItems } from "@/features/alumni/lib/stat-card-items";
export function AlumniStatCardsRow({ stats }) {
    return <StatCardsGrid stats={getAlumniStatCardItems(stats)}/>;
}
