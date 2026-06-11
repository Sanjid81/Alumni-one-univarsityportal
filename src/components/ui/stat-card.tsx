import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

type TrendDirection = "up" | "down";

interface StatCardProps {
  label: string;
  value: string;
  trend: string;
  trendDirection: TrendDirection;
  icon: React.ReactNode;
  iconBgClass: string;
  trendColorClass: string;
  sparklineSrc?: string;
  href?: string;
  className?: string;
}

export function StatCard({
  label,
  value,
  trend,
  trendDirection,
  icon,
  iconBgClass,
  trendColorClass,
  sparklineSrc,
  href,
  className,
}: StatCardProps) {
  const TrendIcon = trendDirection === "up" ? ArrowUp : ArrowDown;

  const content = (
    <>
      <div className="flex flex-1 items-start justify-between gap-8">
        <div className="flex flex-1 items-start gap-3">
          <div
            className={cn(
              "flex size-12 shrink-0 items-center justify-center rounded-sm p-3",
              iconBgClass,
            )}
          >
            {icon}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-body-2 text-gray-10">{label}</p>
            <p className="text-title-1 text-gray-10">{value}</p>
          </div>
        </div>
        {sparklineSrc && (
          <div className="relative h-12 w-16 shrink-0">
            <Image
              src={sparklineSrc}
              alt={`${label} trend chart`}
              fill
              className="object-contain"
            />
          </div>
        )}
      </div>
      <div className="flex items-center gap-2">
        <span className="flex size-3.5 items-center justify-center rounded-full bg-border">
          <TrendIcon className="size-2 text-gray-5" strokeWidth={2.5} />
        </span>
        <p className="text-body-3 whitespace-nowrap">
          <span className={trendColorClass}>{trend}</span>
          <span className="ml-2 text-gray-5">vs last 7 days</span>
        </p>
      </div>
    </>
  );

  const cardClassName = cn(
    "flex h-full flex-col gap-4 rounded-md bg-white p-5",
    href && "transition-colors hover:bg-neutral-grey",
    className,
  );

  if (href) {
    return (
      <Link href={href} className={cardClassName}>
        {content}
      </Link>
    );
  }

  return <div className={cardClassName}>{content}</div>;
}
