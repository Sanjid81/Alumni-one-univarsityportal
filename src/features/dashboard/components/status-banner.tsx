import { ArrowRight, Calendar, CheckCircle2, Hourglass, Info } from "lucide-react";
import Link from "next/link";
import { Fragment } from "react";
import { ButtonLink } from "@/components/ui/button";
import { cn } from "@/lib/cn";
import type { StatusBannerItem } from "@/features/dashboard/types";

const iconMap: Record<
  StatusBannerItem["iconKey"],
  { icon: React.ReactNode; color: string }
> = {
  approval: {
    icon: <Info className="size-icon-md" strokeWidth={1.5} />,
    color: "text-accent-green",
  },
  import: {
    icon: <Hourglass className="size-icon-md" strokeWidth={1.5} />,
    color: "text-accent-purple",
  },
  health: {
    icon: <CheckCircle2 className="size-icon-md" strokeWidth={1.5} />,
    color: "text-accent-green",
  },
  events: {
    icon: <Calendar className="size-icon-md" strokeWidth={1.5} />,
    color: "text-accent-blue",
  },
};

interface StatusBannerProps {
  items: StatusBannerItem[];
}

function BannerItemContent({
  item,
  config,
}: {
  item: StatusBannerItem;
  config: (typeof iconMap)[StatusBannerItem["iconKey"]];
}) {
  return (
    <>
      <span className={config.color}>{config.icon}</span>
      <div className="flex min-w-0 flex-col gap-1">
        <p className="text-card-title-2 text-gray-10">{item.title}</p>
        <p className="text-body-3 text-gray-5">{item.description}</p>
      </div>
    </>
  );
}

export function StatusBanner({ items }: StatusBannerProps) {
  return (
    <div className="flex flex-col gap-4 rounded-md bg-white px-4 py-3 lg:flex-row lg:items-center">
      <div className="flex min-w-0 flex-1 flex-col gap-4 lg:flex-row lg:items-center">
        {items.map((item, index) => {
          const config = iconMap[item.iconKey];
          return (
            <Fragment key={item.id}>
              {index > 0 && (
                <div
                  className="hidden h-[52px] w-px shrink-0 bg-border lg:block"
                  aria-hidden
                />
              )}
              {item.href ? (
                <Link
                  href={item.href}
                  className={cn(
                    "flex min-w-0 flex-1 items-center gap-2.5 rounded-sm px-4 py-2 transition-colors hover:bg-surface",
                  )}
                >
                  <BannerItemContent item={item} config={config} />
                </Link>
              ) : (
                <div className="flex min-w-0 flex-1 items-center gap-2.5 px-4 py-2">
                  <BannerItemContent item={item} config={config} />
                </div>
              )}
            </Fragment>
          );
        })}
      </div>
      <ButtonLink
        href="/alumni-directory?tab=pending"
        variant="secondary"
        className="shrink-0 self-center"
      >
        Review Tasks
        <ArrowRight className="size-icon-md" strokeWidth={1.5} />
      </ButtonLink>
    </div>
  );
}
