"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";

const yearlyData = {
    "2026": [
        { label: "Jan", value: 350 },
        { label: "Feb", value: 410 },
        { label: "Mar", value: 520 },
        { label: "Apr", value: 680 },
        { label: "May", value: 740 },
        { label: "Jun", value: 610 },
        { label: "Jul", value: 0 },
        { label: "Aug", value: 0 },
        { label: "Sep", value: 0 },
        { label: "Oct", value: 0 },
        { label: "Nov", value: 0 },
        { label: "Dec", value: 0 }
    ],
    "2025": [
        { label: "Jan", value: 310 },
        { label: "Feb", value: 280 },
        { label: "Mar", value: 450 },
        { label: "Apr", value: 520 },
        { label: "May", value: 610 },
        { label: "Jun", value: 480 },
        { label: "Jul", value: 320 },
        { label: "Aug", value: 450 },
        { label: "Sep", value: 280 },
        { label: "Oct", value: 550 },
        { label: "Nov", value: 480 },
        { label: "Dec", value: 620 }
    ],
    "2024": [
        { label: "Jan", value: 220 },
        { label: "Feb", value: 250 },
        { label: "Mar", value: 310 },
        { label: "Apr", value: 400 },
        { label: "May", value: 480 },
        { label: "Jun", value: 410 },
        { label: "Jul", value: 280 },
        { label: "Aug", value: 350 },
        { label: "Sep", value: 240 },
        { label: "Oct", value: 420 },
        { label: "Nov", value: 390 },
        { label: "Dec", value: 500 }
    ]
};

export function ActivityChart({ chartData, periodOptions }) {
    const [period, setPeriod] = useState("2026");
    const [hoveredIndex, setHoveredIndex] = useState(null);

    // Helper to calculate percentage height based on the non-linear Y-axis scale
    const valueToPercentage = (val) => {
        if (val <= 0) return 0;
        if (val <= 600) {
            // 0 to 600 maps to 0% to 85.71% of chart area
            return (val / 600) * 85.71;
        }
        // 600 to 800 maps to 85.71% to 100% of chart area
        return 85.71 + ((val - 600) / 200) * 14.29;
    };

    const currentData = yearlyData[period] || yearlyData["2026"];

    // Define Y-ticks and their corresponding percentage positions (evenly spaced intervals)
    const Y_TICKS = [
        { value: 800, bottom: 100 },
        { value: 600, bottom: 85.71 },
        { value: 500, bottom: 71.43 },
        { value: 400, bottom: 57.14 },
        { value: 300, bottom: 42.86 },
        { value: 200, bottom: 28.57 },
        { value: 100, bottom: 14.29 },
    ];

    // SVG coordinates setup (virtual coordinate system 1000x240)
    const chartWidth = 1000;
    const chartHeight = 240;
    const paddingX = 50;

    const points = currentData.map((point, index) => {
        const x = paddingX + index * ((chartWidth - paddingX * 2) / 11);
        const y = chartHeight - (valueToPercentage(point.value) / 100) * chartHeight;
        return { x, y, label: point.label, value: point.value };
    });

    // Compute smooth cubic bezier path
    let pathD = `M ${points[0].x} ${points[0].y}`;
    for (let i = 0; i < points.length - 1; i++) {
        const p1 = points[i];
        const p2 = points[i + 1];
        const cp1x = p1.x + (p2.x - p1.x) / 3;
        const cp1y = p1.y;
        const cp2x = p2.x - (p2.x - p1.x) / 3;
        const cp2y = p2.y;
        pathD += ` C ${cp1x} ${cp1y}, ${cp2x} ${cp2y}, ${p2.x} ${p2.y}`;
    }

    const areaD = `${pathD} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

    const hoverZoneWidth = (chartWidth - paddingX * 2) / 11;

    return (
        <Card className="flex h-full flex-col gap-8 p-2 sm:p-6">
            <CardHeader 
                title="Alumni Activity Trend" 
                description="Monthly alumni registration overview" 
                action={<SegmentedControl options={periodOptions} value={period} onChange={setPeriod}/>}
                className="flex-col gap-4 items-start sm:flex-row sm:items-center sm:justify-between p-2"
            />

            <div className="flex flex-1 flex-col gap-2 min-w-0">
                <div className="flex gap-4">
                    {/* Y-Axis Labels - Pinned */}
                    <div className="relative w-8 shrink-0 h-[240px] text-caption-1 text-gray-5">
                        {Y_TICKS.map((tick) => (
                            <span 
                                key={tick.value} 
                                className="absolute right-0 -translate-y-1/2"
                                style={{ bottom: `${tick.bottom}%` }}
                            >
                                {tick.value}
                            </span>
                        ))}
                    </div>

                    {/* SVG Chart & Grid Container */}
                    <div className="flex-1 overflow-x-auto pb-2 scrollbar-thin">
                        <div className="min-w-[500px] sm:min-w-full flex flex-col gap-2 relative">
                            {/* Grid & SVG Draw Area */}
                            <div className="relative h-[240px]">
                                {/* Horizontal Grid lines */}
                                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                                    {Y_TICKS.map((tick) => (
                                        <div 
                                            key={tick.value} 
                                            className="absolute left-0 right-0 border-t border-dashed border-border/80"
                                            style={{ bottom: `${tick.bottom}%` }}
                                        />
                                    ))}
                                </div>

                                {/* Floating Tooltip */}
                                {hoveredIndex !== null && points[hoveredIndex].value > 0 && (
                                    <div 
                                        className="absolute z-20 rounded-md bg-gray-10 text-white px-3 py-1.5 text-xs shadow-lg pointer-events-none transition-all duration-150 flex flex-col gap-0.5"
                                        style={{
                                            left: `${points[hoveredIndex].x / 10}%`,
                                            top: `${(points[hoveredIndex].y / chartHeight) * 100 - 12}%`,
                                            transform: "translate(-50%, -100%)"
                                        }}
                                    >
                                        <span className="font-semibold text-gray-4">{points[hoveredIndex].label} {period}</span>
                                        <span className="font-bold text-sm text-white">{points[hoveredIndex].value.toLocaleString()} Joined</span>
                                    </div>
                                )}

                                {/* Interactive SVG Line and Area */}
                                <svg 
                                    className="absolute inset-0 w-full h-full overflow-visible" 
                                    viewBox={`0 0 ${chartWidth} ${chartHeight}`} 
                                    preserveAspectRatio="none"
                                >
                                    <defs>
                                        <linearGradient id="area-gradient" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="var(--primary-blue)" stopOpacity="0.16" />
                                            <stop offset="100%" stopColor="var(--primary-blue)" stopOpacity="0.0" />
                                        </linearGradient>
                                    </defs>

                                    {/* Hover Guideline */}
                                    {hoveredIndex !== null && (
                                        <line
                                            x1={points[hoveredIndex].x}
                                            y1={0}
                                            x2={points[hoveredIndex].x}
                                            y2={chartHeight}
                                            stroke="var(--border)"
                                            strokeWidth="2"
                                            strokeDasharray="4 4"
                                            pointerEvents="none"
                                        />
                                    )}

                                    {/* Area Fill */}
                                    <path 
                                        d={areaD} 
                                        fill="url(#area-gradient)" 
                                        className="transition-all duration-300 ease-out"
                                    />

                                    {/* Smooth Curve Line */}
                                    <path 
                                        d={pathD} 
                                        fill="none" 
                                        stroke="var(--primary-blue)" 
                                        strokeWidth="3.5" 
                                        strokeLinecap="round"
                                        className="transition-all duration-300 ease-out"
                                    />

                                    {/* Interactive Glowing Dots */}
                                    {points.map((p, index) => {
                                        const isHovered = hoveredIndex === index;
                                        return (
                                            <g key={index} className="pointer-events-none">
                                                {isHovered && p.value > 0 && (
                                                    <circle
                                                        cx={p.x}
                                                        cy={p.y}
                                                        r="10"
                                                        fill="var(--primary-blue)"
                                                        fillOpacity="0.2"
                                                        className="transition-all duration-150"
                                                    />
                                                )}
                                                <circle
                                                    cx={p.x}
                                                    cy={p.y}
                                                    r={isHovered && p.value > 0 ? "6" : "4"}
                                                    fill="var(--white)"
                                                    stroke={p.value > 0 ? "var(--primary-blue)" : "var(--border)"}
                                                    strokeWidth={isHovered && p.value > 0 ? "3" : "2"}
                                                    className="transition-all duration-150"
                                                />
                                            </g>
                                        );
                                    })}

                                    {/* Full Height Transparent Hover Hotspots */}
                                    {points.map((p, index) => (
                                        <rect
                                            key={index}
                                            x={p.x - hoverZoneWidth / 2}
                                            y={0}
                                            width={hoverZoneWidth}
                                            height={chartHeight}
                                            fill="transparent"
                                            className="cursor-pointer"
                                            onMouseEnter={() => setHoveredIndex(index)}
                                            onMouseLeave={() => setHoveredIndex(null)}
                                        />
                                    ))}
                                </svg>
                            </div>

                            {/* X-Axis Labels */}
                            <div 
                                className="flex justify-between text-center text-caption-1 text-gray-5 mt-2"
                                style={{ paddingLeft: "5%", paddingRight: "5%" }}
                            >
                                {currentData.map((point, index) => (
                                    <div key={`${point.label}-lbl-${index}`} className="flex-1 text-center">
                                        <span className="whitespace-nowrap text-[10px] sm:text-xs">
                                            {point.label}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Legend */}
            <div className="flex justify-center gap-6">
                <div className="flex items-center gap-2">
                    <span className="w-6 h-1 rounded-full bg-primary-blue" aria-hidden/>
                    <span className="text-body-3 text-gray-5">Alumni Joined</span>
                </div>
            </div>
        </Card>
    );
}
