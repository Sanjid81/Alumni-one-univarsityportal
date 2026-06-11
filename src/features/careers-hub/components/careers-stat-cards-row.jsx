/**
 * @typedef {object} CareersStatCardsRowProps
 * @property {CareersStat[]} stats
 */

import { StatCardsRow as StatCardsGrid } from "@/components/ui/stat-cards-row";
import { getCareersStatCardItems } from "@/features/careers-hub/lib/stat-card-items";
export function CareersStatCardsRow({ stats }) {
    return <StatCardsGrid stats={getCareersStatCardItems(stats)}/>;
}
