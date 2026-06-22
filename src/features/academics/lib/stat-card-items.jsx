import { Building2, CalendarRange, FileCheck2, Layers, } from "lucide-react";
const iconConfig = {
    departments: {
        icon: <Building2 className="size-6 text-accent-green" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-green",
    },
    sessions: {
        icon: <CalendarRange className="size-6 text-accent-purple" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-purple",
    },
    batches: {
        icon: <Layers className="size-6 text-primary-blue" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-blue",
    },
    integrity: {
        icon: <FileCheck2 className="size-6 text-accent-orange" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-orange",
    },
};
export function getAcademicsStatCardItems(stats) {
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
            href: stat.href,
        };
    });
}
