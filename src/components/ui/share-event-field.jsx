/**
 * @typedef {object} ShareEventFieldProps
 * @property {string} url
 */

"use client";
import Swal from "sweetalert2";
import { Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";
export function ShareEventField({ url }) {
    function handleCopy() {
        void navigator.clipboard.writeText(url).then(() => {
            Swal.fire({
                title: "Copied!",
                text: "Event link copied to clipboard.",
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });
        }).catch((error) => {
            logger.warn("Clipboard copy failed", { error });
            Swal.fire({
                title: "Error!",
                text: "Failed to copy event link.",
                icon: "error",
                timer: 1500,
                showConfirmButton: false
            });
        });
    }
    return (<div className="flex items-center gap-2">
      <div className="flex min-w-0 flex-1 items-center rounded-md border border-border bg-surface px-4 py-3">
        <p className="truncate text-menu-2 text-gray-5">{url}</p>
      </div>
      <Button variant="secondary" className="shrink-0 border bg-surface" onClick={handleCopy}>
        Copy
        <Copy className="size-icon-md" strokeWidth={1.5}/>
      </Button>
    </div>);
}
