"use client";

import {
  AlignCenter,
  Bold,
  Info,
  Italic,
  Link2,
  List,
  Redo2,
  Smile,
  Underline,
  Undo2,
} from "lucide-react";
import { cn } from "@/lib/cn";
import { FieldLabel } from "@/components/ui/form-field";

interface RichTextEditorProps {
  label?: string;
  required?: boolean;
  value: string;
  onChange?: (value: string) => void;
  className?: string;
}

const toolbarItems = [
  { icon: Bold, label: "Bold" },
  { icon: Italic, label: "Italic" },
  { icon: Underline, label: "Underline" },
  { icon: Smile, label: "Emoji" },
  { icon: Link2, label: "Link" },
  { icon: List, label: "Bullet list" },
  { icon: AlignCenter, label: "Align center" },
] as const;

export function RichTextEditor({
  label = "About this Event",
  required = false,
  value,
  onChange,
  className,
}: RichTextEditorProps) {
  return (
    <div className={cn("flex flex-col gap-3", className)}>
      <div className="flex items-center gap-1">
        <FieldLabel required={required}>{label}</FieldLabel>
        <Info className="size-4 text-gray-5" strokeWidth={1.5} aria-hidden />
      </div>

      <div className="overflow-hidden rounded-lg border-2 border-border">
        <div className="flex items-center justify-between bg-neutral-grey p-3">
          <div className="flex items-center gap-6">
            {toolbarItems.map(({ icon: Icon, label: itemLabel }) => (
              <button
                key={itemLabel}
                type="button"
                className="text-gray-5 transition-colors hover:text-gray-10"
                aria-label={itemLabel}
              >
                <Icon className="size-5" strokeWidth={1.5} />
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              className="text-gray-5 transition-colors hover:text-gray-10"
              aria-label="Undo"
            >
              <Undo2 className="size-icon-md" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              className="text-gray-5 transition-colors hover:text-gray-10"
              aria-label="Redo"
            >
              <Redo2 className="size-icon-md" strokeWidth={1.5} />
            </button>
          </div>
        </div>
        <textarea
          value={value}
          onChange={(event) => onChange?.(event.target.value)}
          className="min-h-28 w-full resize-y bg-surface p-3 text-body-3 text-gray-10 placeholder:text-gray-5 focus:outline-none"
          aria-label={label}
        />
      </div>
    </div>
  );
}
