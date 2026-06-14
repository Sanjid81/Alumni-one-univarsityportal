/**
 * @typedef {object} StatusBannerProps
 * @property {StatusBannerItem[]} items
 */

import { ArrowRight, Calendar, CheckCircle2, Hourglass, Info } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
const iconMap = {
    approval: {
        icon: <Info className="size-icon-md" strokeWidth={1.5}/>,
        color: "text-accent-green",
    },
    import: {
        icon: <Hourglass className="size-icon-md" strokeWidth={1.5}/>,
        color: "text-accent-purple",
    },
    health: {
        icon: <CheckCircle2 className="size-icon-md" strokeWidth={1.5}/>,
        color: "text-accent-green",
    },
    events: {
        icon: <Calendar className="size-icon-md" strokeWidth={1.5}/>,
        color: "text-accent-blue",
    },
};
function BannerItemContent({ item, config, }) {
    return (<>
      <span className={config.color}>{config.icon}</span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-card-title-2 text-gray-10">{item.title}</p>
        <p className="text-body-3 text-gray-5">{item.description}</p>
      </div>
    </>);
}
export function StatusBanner({ items }) {
    return (<div className="flex flex-col gap-6 rounded-md bg-white p-5 xl:flex-row xl:items-center xl:justify-between xl:py-3">
      {/* 
        This is a responsive grid. You can easily edit the columns:
        - grid-cols-1: 1 column on mobile
        - sm:grid-cols-2: 2 columns on tablet
        - xl:grid-cols-4: 4 columns on desktop
      */}
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 xl:grid-cols-4 xl:flex-1">
        {items.map((item) => {
            const config = iconMap[item.iconKey];
            return (
              <div key={item.id} className="flex min-w-0 flex-1 items-center">
                {item.href ? (<Link href={item.href} className="flex min-w-0 flex-1 items-center gap-2.5 rounded-sm sm:px-4 py-2 transition-colors hover:bg-surface">
                    <BannerItemContent item={item} config={config}/>
                  </Link>) : (<div className="flex min-w-0 flex-1 items-center gap-2.5 sm:px-4 py-2">
                    <BannerItemContent item={item} config={config}/>
                  </div>)}
              </div>
            );
        })}
      </div>
      
      <ButtonLink href="/alumni-directory?tab=pending" variant="secondary" className="w-full sm:w-auto shrink-0 self-center xl:self-auto">
        Review Tasks
        <ArrowRight className="size-icon-md" strokeWidth={1.5}/>
      </ButtonLink>
    </div>);
}
