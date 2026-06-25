"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/cn";

export function DashboardStatCard({
  label,
  value,
  trend,
  trendDirection,
  icon,
  theme = "green",
  href,
  description,
  className
}) {
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    const strVal = String(value).trim();
    const match = strVal.match(/^([^\d]*)([\d,]+(?:\.\d+)?)([^\d]*)$/);

    if (!match) {
      const numericVal = parseInt(strVal.replace(/[^0-9]/g, ""), 10);
      if (isNaN(numericVal)) {
        const timer = setTimeout(() => setDisplayValue(strVal), 0);
        return () => clearTimeout(timer);
      }
      let start = 0;
      const duration = 1200;
      const startTime = performance.now();
      const animate = (currentTime) => {
        const elapsedTime = currentTime - startTime;
        const progress = Math.min(elapsedTime / duration, 1);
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
      return;
    }

    const [_, prefix, numberPart, suffix] = match;
    const hasDecimal = numberPart.includes(".");
    const decimalPlaces = hasDecimal ? numberPart.split(".")[1].length : 0;
    const numericVal = parseFloat(numberPart.replace(/,/g, ""));

    if (isNaN(numericVal)) {
      setDisplayValue(strVal);
      return;
    }

    const duration = 1200; // 1.2 seconds
    const startTime = performance.now();

    const animate = (currentTime) => {
      const elapsedTime = currentTime - startTime;
      const progress = Math.min(elapsedTime / duration, 1);
      
      // Ease out quad
      const easeProgress = progress * (2 - progress);
      const currentVal = easeProgress * numericVal;
      
      let formattedVal = "";
      if (hasDecimal) {
        formattedVal = currentVal.toFixed(decimalPlaces);
      } else {
        formattedVal = Math.floor(currentVal).toLocaleString();
      }
      
      setDisplayValue(`${prefix}${formattedVal}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(animate);
      } else {
        setDisplayValue(strVal);
      }
    };

    requestAnimationFrame(animate);
  }, [value]);

  // Define theme-specific styling mappings
  const themeClasses = {
    green: {
      borderHover: "hover:border-accent-green/30",
      bgHover: "group-hover:bg-gradient-to-br group-hover:from-accent-green/[0.03] group-hover:to-transparent",
      iconBg: "bg-icon-bg-green",
      iconColor: "text-accent-green",
      glowColor: "rgba(34,197,94,0.12)",
    },
    purple: {
      borderHover: "hover:border-accent-purple/30",
      bgHover: "group-hover:bg-gradient-to-br group-hover:from-accent-purple/[0.03] group-hover:to-transparent",
      iconBg: "bg-icon-bg-purple",
      iconColor: "text-accent-purple",
      glowColor: "rgba(139,92,246,0.12)",
    },
    orange: {
      borderHover: "hover:border-accent-orange/30",
      bgHover: "group-hover:bg-gradient-to-br group-hover:from-accent-orange/[0.03] group-hover:to-transparent",
      iconBg: "bg-icon-bg-orange",
      iconColor: "text-accent-orange",
      glowColor: "rgba(245,158,11,0.12)",
    },
    blue: {
      borderHover: "hover:border-primary-blue/30",
      bgHover: "group-hover:bg-gradient-to-br group-hover:from-primary-blue/[0.03] group-hover:to-transparent",
      iconBg: "bg-icon-bg-blue",
      iconColor: "text-primary-blue",
      glowColor: "rgba(17,88,229,0.12)",
    },
  }[theme] || {
    borderHover: "hover:border-gray-300",
    bgHover: "group-hover:bg-gray-50",
    iconBg: "bg-gray-100",
    iconColor: "text-gray-600",
    glowColor: "rgba(0,0,0,0.05)",
  };

  const cardStyle = {
    "--glow-color": themeClasses.glowColor,
  };

  return (
    <Link
      href={href}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-lg border border-border bg-white p-5 transition-all duration-300 ease-out",
        themeClasses.borderHover,
        className
      )}
      style={cardStyle}
    >
      {/* Interactive Background Gradient Glow */}
      <div 
        className={cn(
          "absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none",
          themeClasses.bgHover
        )}
      />
      
      {/* Light Radial Glow Effect at Mouse Position / Center */}
      <div 
        className="absolute -right-20 -top-20 size-40 rounded-full blur-[60px] opacity-0 transition-all duration-500 pointer-events-none group-hover:opacity-100"
        style={{ backgroundColor: themeClasses.glowColor }}
      />

      <div className="relative z-10 flex flex-col lg:flex-row gap-2 lg:gap-4">
        {/* Top bar: Icon and Arrow */}
        <div className="flex items-start justify-between">
          <div className={cn("size-12 items-center justify-center rounded-sm p-3 transition-transform duration-300", themeClasses.iconBg)}>
            {icon}
          </div>
          
          {/* Subtle Navigation indicator */}
          {/* <div className="flex size-6 items-center justify-center rounded-full bg-transparent text-gray-300 transition-all duration-300 group-hover:bg-surface group-hover:text-gray-10 group-hover:translate-x-0.5">
            <ArrowUpRight className="size-4 opacity-0 transition-all duration-300 group-hover:opacity-100" strokeWidth={2} />
          </div> */}
        </div>

        {/* Info Area */}
        <div className="flex flex-col gap-1">
          <span className="text-caption-2 text-gray-5 group-hover:text-gray-10 transition-colors duration-300 font-semibold tracking-wider">
            {label}
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-display-1 font-bold text-gray-10 leading-none">
              {displayValue}
            </span>
            {trend && (
              <span className={cn(
                "text-body-3 font-medium",
                trendDirection === "up" ? "text-accent-green" : "text-accent-red"
              )}>
                {trend}
              </span>
            )}
          </div>
          {/* {description && (
            <p className="text-body-3 text-gray-5 mt-1 transition-colors duration-300">
              {description}
            </p>
          )} */}
        </div>
      </div>
      
      {/* Bottom Subtle Bar
      <div className="relative z-10 mt-4 pt-3 border-t border-border flex items-center justify-between text-body-3 font-medium text-gray-5 group-hover:text-gray-10 transition-colors duration-300">
        <span>Explore Module</span>
        <span className="text-xs transition-transform duration-300 group-hover:translate-x-1">→</span>
      </div> */}
    </Link>
  );
}
