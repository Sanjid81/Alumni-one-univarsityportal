"use client";

import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";

interface ShareEventFieldProps {
  url: string;
}

export function ShareEventField({ url }: ShareEventFieldProps) {
  function handleCopy() {
    void navigator.clipboard.writeText(url).catch((error: unknown) => {
      logger.warn("Clipboard copy failed", { error });
    });
  }

  return (
    <div className="flex items-center gap-2">
      <div className="flex min-w-0 flex-1 items-center rounded-md border border-border bg-surface px-4 py-3">
        <p className="truncate text-menu-2 text-gray-5">{url}</p>
      </div>
      <Button
        variant="secondary"
        className="shrink-0 border bg-surface"
        onClick={handleCopy}
      >
        Copy
        <Copy className="size-icon-md" strokeWidth={1.5} />
      </Button>
    </div>
  );
}
