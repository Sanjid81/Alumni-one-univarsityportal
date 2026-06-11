/**
 * @typedef {object} ClientBoundaryProps
 * @property {ReactNode} children
 * @property {ReactNode} fallback [optional]
 */

import { Suspense } from "react";
function DefaultFallback() {
    return (<div className="rounded-md border border-border bg-white p-6 text-body-2 text-gray-5">
      Loading...
    </div>);
}
export function ClientBoundary({ children, fallback = <DefaultFallback />, }) {
    return <Suspense fallback={fallback}>{children}</Suspense>;
}
