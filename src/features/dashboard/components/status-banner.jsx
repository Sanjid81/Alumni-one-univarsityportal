/**
 * @typedef {object} StatusBannerProps
 * @property {StatusBannerItem[]} items
 */

import { ArrowRight, Calendar, CheckCircle2, Hourglass, Info } from "lucide-react";
import Link from "next/link";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";

const iconMap = {
    approval: {
        icon: <Info className="size-5" strokeWidth={2}/>,
        color: "text-accent-green",
        bg: "bg-icon-bg-green",
    },
    import: {
        icon: <Hourglass className="size-5" strokeWidth={2}/>,
        color: "text-accent-purple",
        bg: "bg-icon-bg-purple",
    },
    health: {
        icon: <CheckCircle2 className="size-5" strokeWidth={2}/>,
        color: "text-accent-green",
        bg: "bg-icon-bg-green",
    },
    events: {
        icon: <Calendar className="size-5" strokeWidth={2}/>,
        color: "text-accent-blue",
        bg: "bg-icon-bg-blue",
    },
};

function BannerItemContent({ item, config }) {
    const isDownloadInvoice = item.description === "Download Invoice";
    return (<>
      <div className={cn("flex size-10 shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-105", config.bg, config.color)}>
        {config.icon}
      </div>
      <div className="flex min-w-0 flex-col gap-0.5">
        <p className="text-body-2 font-semibold text-gray-10">{item.title}</p>
        <p className={cn(
            "text-body-3",
            isDownloadInvoice ? "underline text-accent-purple font-medium hover:text-accent-purple/80 transition-colors" : "text-gray-5"
        )}>
            {item.description}
        </p>
      </div>
    </>);
}

export function StatusBanner({ items }) {
    return (
        <div className="flex flex-col gap-4 rounded-xl border border-border bg-white p-3 shadow-sm xl:flex-row xl:items-center xl:justify-between">
            <div className="grid grid-cols-1 divide-y divide-border/60 sm:grid-cols-2 sm:divide-y-0 xl:grid-cols-4 xl:divide-x xl:divide-y-0 xl:flex-1">
                {items.map((item) => {
                    const config = iconMap[item.iconKey];
                    return (
                        <div key={item.id} className="flex min-w-0 flex-1 items-center py-2 xl:py-1">
                            {item.href ? (
                                <Link 
                                    href={item.href} 
                                    className="flex min-w-0 flex-1 items-center gap-3.5 rounded-lg px-4 py-2.5 transition-all duration-300 hover:bg-surface group"
                                >
                                    <BannerItemContent item={item} config={config}/>
                                </Link>
                            ) : (
                                <div className="flex min-w-0 flex-1 items-center gap-3.5 px-4 py-2.5">
                                    <BannerItemContent item={item} config={config}/>
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
            
            {/* <div className="px-4 py-2 xl:py-1 shrink-0 self-center xl:self-auto">
                <ButtonLink href="/financials" variant="secondary" className="w-full sm:w-auto hover:bg-neutral-grey hover:border-gray-300 transition-colors">
                    Make Payment
                    <ArrowRight className="size-4" strokeWidth={2}/>
                </ButtonLink>
            </div> */}
        </div>
    );
}
