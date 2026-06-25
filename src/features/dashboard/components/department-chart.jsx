"use client";

import { useState, useEffect } from "react";
import { Card, CardHeader } from "@/components/ui/card";

export function DepartmentChart({ departments }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const [isMounted, setIsMounted] = useState(false);
  const maxCount = Math.max(...departments.map((d) => d.count));

  useEffect(() => {
    const timer = setTimeout(() => setIsMounted(true), 0);
    return () => clearTimeout(timer);
  }, []);

  return (
    <Card className="flex h-full flex-col gap-8 p-6">
      <CardHeader
        title="Alumni Distribution by Spaces"
        description="Alumni distribution by space"
      />

      <div className="flex flex-1 flex-col justify-between gap-2">
        {departments.map((item, index) => {
          const widthPercent = (item.count / maxCount) * 100;
          const isHovered = hoveredIndex === index;

          return (
            <div
              key={item.id}
              className="relative flex flex-col items-start gap-1.5 sm:flex-row sm:items-center sm:gap-4 group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <div className="flex flex-col gap-1.5 items-left sm:w-[158px] sm:shrink-0 sm:text-right text-left ">
                <span className="w-full text-left sm:w-[158px] sm:shrink-0 sm:text-right text-caption-1 text-gray-5 transition-colors duration-200 group-hover:text-gray-10 truncate">
                  {item.department}
                </span>
                <span className="text-caption-1 font-semibold text-gray-10">
                  {item.count}
                </span>
              </div>

              <div className="relative flex-1 w-full">
                <div
                  className="h-[32px] sm:h-[42px] rounded-sm bg-chart-new transition-all duration-1000 ease-out group-hover:opacity-90"
                  style={{ width: isMounted ? `${widthPercent}%` : "0%" }}
                />
                {isHovered && (
                  <div className="absolute left-4 sm:left-[66px] top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-sm bg-white px-2.5 py-1 shadow-md border border-border/50 z-10 pointer-events-none whitespace-nowrap animate-in fade-in zoom-in-95 duration-150">
                    <span className="text-caption-1 text-gray-10">
                      {item.department}
                    </span>
                    <span className="text-caption-1 font-semibold text-gray-10">
                      {item.count}
                    </span>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </Card>
  );
}
