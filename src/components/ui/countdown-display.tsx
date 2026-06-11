import { cn } from "@/lib/cn";

export interface CountdownSegment {
  value: string;
  label: string;
}

interface CountdownDisplayProps {
  segments: CountdownSegment[];
  className?: string;
}

export function CountdownDisplay({ segments, className }: CountdownDisplayProps) {
  return (
    <div
      className={cn(
        "flex items-end justify-between gap-2",
        className,
      )}
      role="timer"
      aria-live="polite"
    >
      {segments.map((segment, index) => (
        <div key={segment.label} className="flex items-end gap-2">
          {index > 0 && (
            <div className="mb-3 h-11 w-px shrink-0 bg-border" aria-hidden />
          )}
          <div className="flex flex-col gap-2.5">
            <span className="text-display-1 text-gray-10">{segment.value}</span>
            <span className="text-body-1 text-gray-5">{segment.label}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
