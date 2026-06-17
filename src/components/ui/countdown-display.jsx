"use client";

import { useState, useEffect } from "react";
import { cn } from "@/lib/cn";

export function CountdownDisplay({ segments, className }) {
    // Parse initial segments
    const getInitialVal = (label) => parseInt(segments.find(s => s.label === label)?.value || "0", 10);

    const [days, setDays] = useState(() => getInitialVal("Days"));
    const [hours, setHours] = useState(() => getInitialVal("Hours"));
    const [minutes, setMinutes] = useState(() => getInitialVal("Minutes"));
    const [seconds, setSeconds] = useState(() => getInitialVal("Seconds"));

    // Reset countdown states if prop segments change
    useEffect(() => {
        setDays(getInitialVal("Days"));
        setHours(getInitialVal("Hours"));
        setMinutes(getInitialVal("Minutes"));
        setSeconds(getInitialVal("Seconds"));
    }, [segments]);

    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds((prevSec) => {
                if (prevSec > 0) {
                    return prevSec - 1;
                } else {
                    let updated = false;
                    setMinutes((prevMin) => {
                        if (prevMin > 0) {
                            updated = true;
                            return prevMin - 1;
                        } else {
                            setHours((prevHour) => {
                                if (prevHour > 0) {
                                    updated = true;
                                    setMinutes(59);
                                    return prevHour - 1;
                                } else {
                                    setDays((prevDay) => {
                                        if (prevDay > 0) {
                                            updated = true;
                                            setHours(23);
                                            setMinutes(59);
                                            return prevDay - 1;
                                        } else {
                                            clearInterval(interval);
                                            return 0;
                                        }
                                    });
                                    return 0;
                                }
                            });
                            return 0;
                        }
                    });
                    return updated ? 59 : 0;
                }
            });
        }, 1000);

        return () => clearInterval(interval);
    }, [segments]);

    const pad = (num) => String(num).padStart(2, "0");

    const currentSegments = [
        { value: pad(days), label: "Days" },
        { value: pad(hours), label: "Hours" },
        { value: pad(minutes), label: "Minutes" },
        { value: pad(seconds), label: "Seconds" }
    ];

    return (
        <div className={cn("flex items-end justify-between gap-2", className)} role="timer" aria-live="polite">
            <style>{`
                @keyframes countTick {
                    0% { transform: translateY(-5px); opacity: 0.3; }
                    100% { transform: translateY(0); opacity: 1; }
                }
                .animate-tick {
                    display: inline-block;
                    animation: countTick 0.18s cubic-bezier(0.34, 1.56, 0.64, 1);
                }
            `}</style>
            
            {currentSegments.map((segment, index) => (
                <div key={segment.label} className="flex items-end gap-2">
                    {index > 0 && (<div className="mb-3 h-11 w-px shrink-0 bg-border" aria-hidden/>)}
                    <div className="flex flex-col gap-2.5">
                        <span key={segment.value} className="text-display-1 text-gray-10 animate-tick font-semibold tracking-tight">
                            {segment.value}
                        </span>
                        <span className="text-body-1 text-gray-5">{segment.label}</span>
                    </div>
                </div>
            ))}
        </div>
    );
}
