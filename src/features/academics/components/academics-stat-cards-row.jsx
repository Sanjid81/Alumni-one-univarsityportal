/**
 * @typedef {object} AcademicsStatCardsRowProps
 * @property {AcademicsStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getAcademicsStatCardItems } from "@/features/academics/lib/stat-card-items";
export function AcademicsStatCardsRow({ stats }) {
    return <StatCardsGrid stats={getAcademicsStatCardItems(stats)}/>;
}
