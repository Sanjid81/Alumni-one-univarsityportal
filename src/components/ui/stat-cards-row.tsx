import { StatCard } from "@/components/ui/stat-card";

type TrendDirection = "up" | "down";

export interface StatCardItem {
  label: string;
  value: string;
  trend: string;
  trendDirection: TrendDirection;
  trendColorClass: string;
  sparklineSrc?: string;
  icon: React.ReactNode;
  iconBgClass: string;
  href?: string;
}

interface StatCardsRowProps {
  stats: StatCardItem[];
}

export function StatCardsRow({ stats }: StatCardsRowProps) {
  return (
    <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat) => (
        <StatCard
          key={stat.label}
          label={stat.label}
          value={stat.value}
          trend={stat.trend}
          trendDirection={stat.trendDirection}
          icon={stat.icon}
          iconBgClass={stat.iconBgClass}
          trendColorClass={stat.trendColorClass}
          sparklineSrc={stat.sparklineSrc}
          href={stat.href}
        />
      ))}
    </div>
  );
}
