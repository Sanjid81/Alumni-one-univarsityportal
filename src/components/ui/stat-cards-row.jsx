/**
 * @typedef {"up" | "down"} TrendDirection
 */

/**
 * @typedef {object} StatCardItem
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {TrendDirection} trendDirection
 * @property {string} trendColorClass
 * @property {string} sparklineSrc [optional]
 * @property {import('react').ReactNode} icon
 * @property {string} iconBgClass
 * @property {string} href [optional]
 */

/**
 * @typedef {object} StatCardsRowProps
 * @property {StatCardItem[]} stats
 */

import { StatCard } from "@/components/ui/stat-card";
export function StatCardsRow({ stats }) {
    return (<div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {/* {stats.map((stat) => (<StatCard key={stat.label} label={stat.label} value={stat.value} trend={stat.trend} trendDirection={stat.trendDirection} icon={stat.icon} iconBgClass={stat.iconBgClass} trendColorClass={stat.trendColorClass} sparklineSrc={stat.sparklineSrc} href={stat.href}/>))} */}
    </div>);
}
