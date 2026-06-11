"use client";

import { Upload } from "lucide-react";
import { cn } from "@/lib/cn";

interface FileUploadDropzoneProps {
  title?: string;
  className?: string;
  onFileSelect?: (file: File) => void;
}

export function FileUploadDropzone({
  title = "Upload Logo",
  className,
  onFileSelect,
}: FileUploadDropzoneProps) {
  return (
    <section
      className={cn(
        "rounded-md border border-border bg-white p-5",
        className,
      )}
    >
      <h2 className="mb-6 text-card-title-1 text-gray-10">{title}</h2>
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-[10px] border border-dashed border-primary-blue/40 bg-neutral-grey px-6 py-12 text-center transition-colors hover:bg-surface">
        <input
          type="file"
          accept="image/jpeg,image/png"
          className="sr-only"
          onChange={(event) => {
            const file = event.target.files?.[0];
            if (file) {
              onFileSelect?.(file);
            }
          }}
        />
        <Upload
          className="mb-5 size-icon-lg text-primary-blue"
          strokeWidth={1.5}
          aria-hidden
        />
        <p className="text-card-title-1 text-gray-10">
          Drag &amp; drop file here, or Click to select files
        </p>
        <p className="mt-2 text-body-1 text-gray-5">
          Supported file types: JPG, PNG (Max 10MB)
        </p>
      </label>
    </section>
  );
}
