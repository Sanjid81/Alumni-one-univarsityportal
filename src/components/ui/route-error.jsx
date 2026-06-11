/**
 * @typedef {object} RouteErrorProps
 * @property {Error & { digest?: string }} error
 * @property {() => void} reset
 */

"use client";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { logger } from "@/lib/logger";
export function RouteError({ error, reset }) {
    useEffect(() => {
        logger.error("Route error boundary caught an error", {
            message: error.message,
            digest: error.digest,
        });
    }, [error]);
    return (<div className="flex min-h-[320px] flex-col items-center justify-center gap-4 px-6 py-16 text-center">
      <h2 className="text-card-title-1 text-gray-10">Something went wrong</h2>
      <p className="max-w-md text-body-1 text-gray-5">
        An unexpected error occurred while loading this page. Please try again.
      </p>
      <Button type="button" onClick={reset}>
        Try again
      </Button>
    </div>);
}
