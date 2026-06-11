"use client";
import { RouteError } from "@/components/ui/route-error";
export default function SegmentError({ error, reset, }) {
    return <RouteError error={error} reset={reset}/>;
}
