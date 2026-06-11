import { cn } from "@/lib/cn";

interface DetailRowProps {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
  className?: string;
  isLast?: boolean;
}

export function DetailRow({
  icon,
  label,
  children,
  className,
  isLast = false,
}: DetailRowProps) {
  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4 pb-4",
        !isLast && "border-b border-border",
        className,
      )}
    >
      <div className="flex w-[220px] shrink-0 items-center gap-1.5 text-menu-2 text-gray-5">
        <span className="shrink-0" aria-hidden>
          {icon}
        </span>
        <span>{label}</span>
      </div>
      <div className="min-w-0 flex-1 text-body-2 text-gray-10">{children}</div>
    </div>
  );
}
