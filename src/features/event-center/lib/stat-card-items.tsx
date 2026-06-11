import {
  Calendar,
  CalendarCheck,
  CalendarDays,
  CalendarX,
} from "lucide-react";
import type { StatCardItem } from "@/components/ui/stat-cards-row";
import type { EventStat } from "@/features/event-center/types";

const iconConfig: Record<
  EventStat["iconKey"],
  { icon: React.ReactNode; bg: string }
> = {
  total: {
    icon: <Calendar className="size-6 text-accent-green" strokeWidth={1.5} />,
    bg: "bg-icon-bg-green",
  },
  active: {
    icon: (
      <CalendarCheck className="size-6 text-accent-purple" strokeWidth={1.5} />
    ),
    bg: "bg-icon-bg-purple",
  },
  cancelled: {
    icon: <CalendarX className="size-6 text-accent-red" strokeWidth={1.5} />,
    bg: "bg-icon-bg-red",
  },
  upcoming: {
    icon: (
      <CalendarDays className="size-6 text-accent-orange" strokeWidth={1.5} />
    ),
    bg: "bg-icon-bg-orange",
  },
};

export function getEventStatCardItems(stats: EventStat[]): StatCardItem[] {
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
