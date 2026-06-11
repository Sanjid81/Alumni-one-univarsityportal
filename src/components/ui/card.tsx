import Link from "next/link";
import { cn } from "@/lib/cn";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-md bg-white p-5",
        className,
      )}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  title: string;
  titleHref?: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}

export function CardHeader({
  title,
  titleHref,
  description,
  action,
  className,
}: CardHeaderProps) {
  const titleElement = (
    <h2 className="text-card-title-1 text-gray-10">{title}</h2>
  );

  return (
    <div
      className={cn(
        "flex items-start justify-between gap-4",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        {titleHref ? (
          <Link
            href={titleHref}
            className="w-fit transition-colors hover:text-gray-10/80"
          >
            {titleElement}
          </Link>
        ) : (
          titleElement
        )}
        {description && (
          <p className="text-body-3 text-gray-5">{description}</p>
        )}
      </div>
      {action}
    </div>
  );
}
