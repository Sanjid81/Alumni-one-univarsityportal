import { Users, LayoutGrid, Calendar, Briefcase } from "lucide-react";
import { DashboardStatCard } from "./dashboard-stat-card";

const cardThemeConfig = {
    alumni: {
        icon: <Users className="size-6 text-accent-green" strokeWidth={1.5}/>,
        theme: "green",
    },
    spaces: {
        icon: <LayoutGrid className="size-6 text-accent-purple" strokeWidth={1.5}/>,
        theme: "purple",
    },
    events: {
        icon: <Calendar className="size-6 text-accent-orange" strokeWidth={1.5}/>,
        theme: "orange",
    },
    careers: {
        icon: <Briefcase className="size-6 text-primary-blue" strokeWidth={1.5}/>,
        theme: "blue",
    },
};

export function StatCardsRow({ stats }) {
    return (
        <div className="grid grid-cols-1 items-stretch gap-3 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
                const config = cardThemeConfig[stat.iconKey] || {
                    icon: <Users className="size-6 text-gray-5" strokeWidth={1.5}/>,
                    theme: "green",
                };
                return (
                    <DashboardStatCard
                        key={stat.id || stat.label}
                        label={stat.label}
                        value={stat.value}
                        trend={stat.trend}
                        trendDirection={stat.trendDirection}
                        icon={config.icon}
                        theme={config.theme}
                        href={stat.href}
                        description={stat.description}
                    />
                );
            })}
        </div>
    );
}
