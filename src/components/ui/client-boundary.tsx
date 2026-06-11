import { Suspense, type ReactNode } from "react";

interface ClientBoundaryProps {
  children: ReactNode;
  fallback?: ReactNode;
}

function DefaultFallback() {
  return (
    <div className="rounded-md border border-border bg-white p-6 text-body-2 text-gray-5">
      Loading...
    </div>
  );
}

export function ClientBoundary({
  children,
  fallback = <DefaultFallback />,
}: ClientBoundaryProps) {
  return <Suspense fallback={fallback}>{children}</Suspense>;
}
