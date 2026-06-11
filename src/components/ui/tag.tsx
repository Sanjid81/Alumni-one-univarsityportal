import { cn } from "@/lib/cn";

type TagVariant = "career" | "urgency";

interface TagProps {
  variant: TagVariant;
  children: React.ReactNode;
  className?: string;
}

const variantStyles: Record<TagVariant, string> = {
  career: "bg-icon-bg-orange text-accent-orange",
  urgency: "bg-icon-bg-purple text-accent-purple",
};

export function Tag({ variant, children, className }: TagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-[7px] py-1 text-caption-2 uppercase tracking-wide",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
