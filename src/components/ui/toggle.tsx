import { cn } from "@/lib/cn";

interface ToggleProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
  className?: string;
  id?: string;
  "aria-label"?: string;
}

export function Toggle({
  checked,
  onChange,
  className,
  id,
  "aria-label": ariaLabel,
}: ToggleProps) {
  return (
    <button
      type="button"
      id={id}
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      className={cn(
        "relative flex h-6 w-12 shrink-0 items-center rounded-full p-0.5 transition-colors",
        checked ? "justify-end bg-accent-blue" : "justify-start bg-surface",
        className,
      )}
    >
      <span
        className="size-5 rounded-full bg-white shadow-toggle"
        aria-hidden
      />
    </button>
  );
}

interface ToggleRowProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  showDivider?: boolean;
}

export function ToggleRow({
  label,
  checked,
  onChange,
  showDivider = true,
}: ToggleRowProps) {
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between gap-4">
        <p className="text-body-1 text-gray-10">{label}</p>
        <Toggle
          checked={checked}
          onChange={onChange}
          aria-label={label}
        />
      </div>
      {showDivider && <hr className="border-border" />}
    </div>
  );
}
