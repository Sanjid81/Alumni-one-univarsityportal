import { cn } from "@/lib/cn";

type BadgeVariant = "pending" | "active" | "rejected" | "count";

interface BadgeProps {
  variant: BadgeVariant;
  children: React.ReactNode;
  className?: string;
  appearance?: "dot" | "pill";
}

const variantStyles: Record<BadgeVariant, string> = {
  pending: "text-accent-orange",
  active: "text-accent-green",
  rejected: "text-accent-red",
  count: "rounded-full border border-border bg-white px-2 py-0.5 text-caption-2 text-gray-10 normal-case tracking-normal",
};

const pillStyles: Record<Exclude<BadgeVariant, "count">, string> = {
  pending: "rounded-[10px] bg-icon-bg-orange px-[7px] py-1 text-accent-orange",
  active: "rounded-[10px] bg-icon-bg-green px-[7px] py-1 text-accent-green",
  rejected: "rounded-[10px] bg-surface px-[7px] py-1 text-accent-red",
};

const dotColors: Record<Exclude<BadgeVariant, "count">, string> = {
  pending: "bg-accent-orange",
  active: "bg-accent-green",
  rejected: "bg-accent-red",
};

export function Badge({
  variant,
  children,
  className,
  appearance = "dot",
}: BadgeProps) {
  if (variant === "count") {
    return (
      <span className={cn(variantStyles.count, className)}>{children}</span>
    );
  }

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 text-tag-1",
        appearance === "pill" ? pillStyles[variant] : variantStyles[variant],
        className,
      )}
    >
      <span
        className={cn(
          "shrink-0 rounded-full",
          appearance === "pill" ? "size-2" : "size-1.5",
          dotColors[variant],
        )}
        aria-hidden
      />
      {children}
    </span>
  );
}
