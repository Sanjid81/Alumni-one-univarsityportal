import { Calendar, Clock, GraduationCap, Users } from "lucide-react";
const iconConfig = {
    alumni: {
        icon: <GraduationCap className="size-6 text-accent-green" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-green",
        sparklineSrc: "/images/sparkline-green.png",
    },
    active: {
        icon: <Users className="size-6 text-accent-purple" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-purple",
        sparklineSrc: "/images/sparkline-purple.png",
    },
    pending: {
        icon: <Clock className="size-6 text-accent-blue" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-blue",
        sparklineSrc: "/images/sparkline-blue.png",
    },
    events: {
        icon: <Calendar className="size-6 text-accent-orange" strokeWidth={1.5}/>,
        bg: "bg-icon-bg-orange",
        sparklineSrc: "/images/sparkline-orange.png",
    },
};
export function getDashboardStatCardItems(stats) {
    return stats.map((stat) => {
        const config = iconConfig[stat.iconKey];
        return {
            label: stat.label,
            value: stat.value,
            trend: stat.trend,
            trendDirection: stat.trendDirection,
            icon: config.icon,
            iconBgClass: config.bg,
            sparklineSrc: config.sparklineSrc,
            trendColorClass: stat.trendColor === "green" ? "text-accent-green" : "text-accent-red",
            href: stat.href,
        };
    });
}
