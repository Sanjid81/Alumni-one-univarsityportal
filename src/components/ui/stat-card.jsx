"use client";

/**
 * @typedef {"up" | "down"} TrendDirection
 */

/**
 * @typedef {object} StatCardProps
 * @property {string} label
 * @property {string} value
 * @property {string} trend
 * @property {TrendDirection} trendDirection
 * @property {import('react').ReactNode} icon
 * @property {string} iconBgClass
 * @property {string} trendColorClass
 * @property {string} sparklineSrc [optional]
 * @property {string} href [optional]
 * @property {string} className [optional]
 */

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/cn";

export function StatCard({ label, value, trend, trendDirection, icon, iconBgClass, trendColorClass, sparklineSrc, href, className, }) {
    const TrendIcon = trendDirection === "up" ? ArrowUp : ArrowDown;
    const [displayValue, setDisplayValue] = useState("0");

    useEffect(() => {
        const numericVal = parseInt(value.replace(/[^0-9]/g, ""), 10);
        if (isNaN(numericVal)) {
            setDisplayValue(value);
            return;
        }

        let start = 0;
        const duration = 1200; // 1.2 seconds
        const startTime = performance.now();

        const animate = (currentTime) => {
            const elapsedTime = currentTime - startTime;
            const progress = Math.min(elapsedTime / duration, 1);
            
            // Ease out quad
            const easeProgress = progress * (2 - progress);
            const currentVal = Math.floor(easeProgress * numericVal);
            
            setDisplayValue(currentVal.toLocaleString());

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                setDisplayValue(numericVal.toLocaleString());
            }
        };

        requestAnimationFrame(animate);
    }, [value]);

    const content = (<>
      <div className="flex flex-1 items-start justify-between gap-8">
        <div className="flex flex-1 items-start gap-3">
          <div className={cn("flex size-12 shrink-0 items-center justify-center rounded-sm p-3", iconBgClass)}>
            {icon}
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-body-2 text-gray-10">{label}</p>
            <p className="text-title-1 text-gray-10">{displayValue}</p>
          </div>
        </div>
        {sparklineSrc && (<div className="relative h-12 w-16 shrink-0">
            <Image src={sparklineSrc} alt={`${label} trend chart`} fill className="object-contain"/>
          </div>)}
      </div>
      <div className="flex items-center gap-2">
        <span className="flex size-3.5 items-center justify-center rounded-full bg-border">
          <TrendIcon className="size-2 text-gray-5" strokeWidth={2.5}/>
        </span>
        <p className="text-body-3 whitespace-nowrap">
          <span className={trendColorClass}>{trend}</span>
          <span className="ml-2 text-gray-5">vs last 7 days</span>
        </p>
      </div>
    </>);

    const cardClassName = cn(
        "flex h-full flex-col gap-4 rounded-md bg-white p-5", 
        href && "transition-colors hover:bg-neutral-grey", 
        className
    );

    if (href) {
        return (<Link href={href} className={cardClassName}>
        {content}
      </Link>);
    }
    return <div className={cardClassName}>{content}</div>;
}

