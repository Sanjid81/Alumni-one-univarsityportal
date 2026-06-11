import {
  Activity,
  LayoutGrid,
  Scale,
  Users,
} from "lucide-react";
import type { StatCardItem } from "@/components/ui/stat-cards-row";
import type { SpaceStat } from "@/features/space-management/types";

const iconConfig: Record<
  SpaceStat["iconKey"],
  { icon: React.ReactNode; bg: string }
> = {
  active: {
    icon: <LayoutGrid className="size-6 text-accent-green" strokeWidth={1.5} />,
    bg: "bg-icon-bg-green",
  },
  members: {
    icon: <Users className="size-6 text-accent-purple" strokeWidth={1.5} />,
    bg: "bg-icon-bg-purple",
  },
  governance: {
    icon: <Scale className="size-6 text-primary-blue" strokeWidth={1.5} />,
    bg: "bg-icon-bg-blue",
  },
  engagement: {
    icon: <Activity className="size-6 text-accent-orange" strokeWidth={1.5} />,
    bg: "bg-icon-bg-orange",
  },
};

export function getSpaceStatCardItems(stats: SpaceStat[]): StatCardItem[] {
  return stats.map((stat) => {
    const config = iconConfig[stat.iconKey];
    return {
      label: stat.label,
      value: stat.value,
      trend: stat.trend,
      trendDirection: stat.trendDirection,
      icon: config.icon,
      iconBgClass: config.bg,
      trendColorClass: stat.trendColorClass,
      sparklineSrc: stat.sparklineSrc,
    };
  });
}
