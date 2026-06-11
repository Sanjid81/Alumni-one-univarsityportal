import Link from "next/link";
import { cn } from "@/lib/cn";

type ButtonVariant = "primary" | "secondary" | "ghost";

function buttonClassName(variant: ButtonVariant, className?: string) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md px-4 py-3 text-button-1 transition-colors",
    variant === "primary" && "bg-gray-10 text-white hover:bg-gray-10/90",
    variant === "secondary" &&
      "border border-border bg-surface text-gray-10 hover:bg-neutral-grey",
    variant === "ghost" &&
      "border border-border bg-surface text-gray-10 hover:bg-neutral-grey",
    className,
  );
}

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type="button"
      className={buttonClassName(variant, className)}
      {...props}
    >
      {children}
    </button>
  );
}

interface ButtonLinkProps {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
}

export function ButtonLink({
  href,
  variant = "primary",
  className,
  children,
}: ButtonLinkProps) {
  return (
    <Link href={href} className={buttonClassName(variant, className)}>
      {children}
    </Link>
  );
}

interface SplitButtonProps {
  label: string;
  href?: string;
  onPrimaryClick?: () => void;
  onDropdownClick?: () => void;
  className?: string;
}

export function SplitButton({
  label,
  href,
  onPrimaryClick,
  onDropdownClick,
  className,
}: SplitButtonProps) {
  return (
    <div
      className={cn(
        "inline-flex items-stretch overflow-hidden rounded-md bg-gray-10",
        className,
      )}
    >
      {href ? (
        <Link
          href={href}
          className="px-4 py-3 text-button-1 text-white hover:bg-gray-10/90"
        >
          {label}
        </Link>
      ) : (
        <button
          type="button"
          onClick={onPrimaryClick}
          className="px-4 py-3 text-button-1 text-white hover:bg-gray-10/90"
        >
          {label}
        </button>
      )}
      <div className="w-px self-stretch bg-gray-5/60" aria-hidden />
      <button
        type="button"
        onClick={onDropdownClick}
        className="flex items-center justify-center px-3 py-3 text-white hover:bg-gray-10/90"
        aria-label={`${label} options`}
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 18 18"
          fill="none"
          aria-hidden
        >
          <path
            d="M4.5 7.5L9 12L13.5 7.5"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>
    </div>
  );
}
