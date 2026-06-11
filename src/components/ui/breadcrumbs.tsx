import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { cn } from "@/lib/cn";

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  className?: string;
}

export function Breadcrumbs({ items, className }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" className={cn("flex flex-wrap items-center gap-1", className)}>
      {items.map((item, index) => {
        const isLast = index === items.length - 1;
        return (
          <div key={item.label} className="flex items-center gap-1">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-body-1 text-gray-5 transition-colors hover:text-gray-10"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={cn(
                  "text-body-1",
                  isLast ? "text-gray-10" : "text-gray-5",
                )}
                aria-current={isLast ? "page" : undefined}
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight
                className="size-icon-md text-gray-5"
                strokeWidth={1.5}
                aria-hidden
              />
            )}
          </div>
        );
      })}
    </nav>
  );
}
