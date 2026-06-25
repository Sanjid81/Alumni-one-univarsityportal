"use client";

import { useState, useEffect, useRef } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import { Search, ChevronDown } from "lucide-react";
import { cn } from "@/lib/cn";

const yearlyData = {
    "2026": [
        { label: "Jan", value: 350 },
        { label: "Feb", value: 410 },
        { label: "Mar", value: 520 },
        { label: "Apr", value: 680 },
        { label: "May", value: 740 },
        { label: "Jun", value: 610 },
        { label: "Jul", value: 500 },
        { label: "Aug", value: 0 },
        { label: "Sep", value: 0 },
        { label: "Oct", value: 0 },
        { label: "Nov", value: 0 },
        { label: "Dec", value: 800 }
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
    ],
    "2023": [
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
    ],
    "2022": [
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
    ],
    "2020": [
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

function YearSearchDropdown({ options, value, onChange }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchQuery, setSearchQuery] = useState("");
    const dropdownRef = useRef(null);

    // Close when clicking outside
    useEffect(() => {
        function handleClickOutside(event) {
            if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const selectedOption = options.find((opt) => opt.value === value) || options[0];

    const filteredOptions = options.filter((opt) =>
        opt.label.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <div className="relative inline-block text-left" ref={dropdownRef}>
            <button
                type="button"
                onClick={() => {
                    setIsOpen(!isOpen);
                    setSearchQuery("");
                }}
                className="inline-flex w-full items-center justify-between gap-x-2 rounded-md border border-border bg-white px-3.5 py-2 text-body-1 font-medium text-gray-10 shadow-sm hover:bg-surface transition-colors cursor-pointer"
            >
                <span>{selectedOption ? selectedOption.label : "Select Year"}</span>
                <ChevronDown className="h-4 w-4 text-gray-5" strokeWidth={2} />
            </button>

            {isOpen && (
                <div className="absolute right-0 z-50 mt-2 w-48 origin-top-right rounded-lg border border-border bg-white shadow-lg p-1.5 flex flex-col gap-1.5">
                    <div className="relative flex items-center">
                        <Search className="absolute left-2.5 h-4 w-4 text-gray-5" strokeWidth={2} />
                        <input
                            type="text"
                            placeholder="Search year..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            className="w-full rounded-md border border-border bg-white pl-8 pr-2.5 py-1.5 text-body-2 text-gray-10 placeholder:text-gray-5 focus:outline-none focus:ring-2 focus:ring-accent-blue/30"
                            autoFocus
                        />
                    </div>
                    <div className="max-h-48 overflow-y-auto scrollbar-thin flex flex-col gap-0.5">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => {
                                const isSelected = option.value === value;
                                return (
                                    <button
                                        key={option.value}
                                        type="button"
                                        onClick={() => {
                                            onChange(option.value);
                                            setIsOpen(false);
                                        }}
                                        className={cn(
                                            "w-full text-left rounded-md px-3 py-2 text-body-2 transition-all duration-200 cursor-pointer block",
                                            isSelected
                                                ? "bg-primary-blue/10 text-primary-blue font-semibold"
                                                : "text-gray-10 hover:bg-surface"
                                        )}
                                    >
                                        {option.label}
                                    </button>
                                );
                            })
                        ) : (
                            <div className="px-3 py-2 text-body-3 text-gray-5 italic">No year found</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

export function ActivityChart({ chartData, periodOptions }) {
    const activeYears = Object.keys(yearlyData).sort((a, b) => a - b);
    const dynamicPeriodOptions = activeYears.map((year) => {
        const existing = periodOptions?.find((opt) => opt.value === year);
        return existing || { id: `period-${year}`, value: year, label: year };
    });

    const [prevOptions, setPrevOptions] = useState(dynamicPeriodOptions);
    const [period, setPeriod] = useState(() => {
        return dynamicPeriodOptions && dynamicPeriodOptions.length > 0 
            ? dynamicPeriodOptions[dynamicPeriodOptions.length - 1].value 
            : "2026";
    });

    if (
        dynamicPeriodOptions.length !== prevOptions.length || 
        !dynamicPeriodOptions.every((opt, i) => opt.value === prevOptions[i]?.value)
    ) {
        setPrevOptions(dynamicPeriodOptions);
        const lastYear = dynamicPeriodOptions && dynamicPeriodOptions.length > 0 
            ? dynamicPeriodOptions[dynamicPeriodOptions.length - 1].value 
            : "2026";
        setPeriod(lastYear);
    }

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

    // If the year is not hardcoded, generate mock data dynamically based on the year
    let currentData = yearlyData[period];
    if (!currentData) {
        const seed = parseInt(period) || 2026;
        currentData = Array.from({ length: 12 }, (_, i) => {
            const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
            // Formula to generate semi-realistic values between 150 and 750
            const val = 150 + ((seed * (i + 1) * 37) % 600);
            return { label: months[i], value: val };
        });
    }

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
    const paddingX = 10;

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

    let action = null;
    if (dynamicPeriodOptions && dynamicPeriodOptions.length > 1) {
        if (dynamicPeriodOptions.length <= 3) {
            action = (
                <SegmentedControl 
                    options={dynamicPeriodOptions} 
                    value={period} 
                    onChange={setPeriod}
                />
            );
        } else {
            action = (
                <YearSearchDropdown 
                    options={dynamicPeriodOptions} 
                    value={period} 
                    onChange={setPeriod}
                />
            );
        }
    }

    return (
        <Card className="flex h-full flex-col gap-8 p-2 sm:p-6">
            <CardHeader 
                title="Alumni Activity Trend" 
                description="Monthly alumni registration overview" 
                action={action}
                className="flex-col gap-4 items-start sm:flex-row sm:items-center sm:justify-between"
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

                                {/* Interactive Glowing Dots (HTML Overlays to keep them perfectly circular and responsive) */}
                                <div className="absolute inset-0 pointer-events-none">
                                    {points.map((p, index) => {
                                        const isHovered = hoveredIndex === index;
                                        const leftPercent = (p.x / chartWidth) * 100;
                                        const topPercent = (p.y / chartHeight) * 100;
                                        return (
                                            <div
                                                key={index}
                                                className="absolute -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-150"
                                                style={{
                                                    left: `${leftPercent}%`,
                                                    top: `${topPercent}%`,
                                                }}
                                            >
                                                {isHovered && p.value > 0 && (
                                                    <div className="absolute w-5 h-5 rounded-full bg-primary-blue/20 transition-all duration-150" />
                                                )}
                                                <div
                                                    className={cn(
                                                        "rounded-full bg-white border transition-all duration-150",
                                                        p.value > 0 ? "border-primary-blue" : "border-border"
                                                    )}
                                                    style={{
                                                        width: isHovered && p.value > 0 ? "12px" : "8px",
                                                        height: isHovered && p.value > 0 ? "12px" : "8px",
                                                        borderWidth: isHovered && p.value > 0 ? "3px" : "2px",
                                                    }}
                                                />
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* X-Axis Labels */}
                            <div className="relative h-6 mt-2 w-full">
                                {currentData.map((point, index) => {
                                    const xPercent = (points[index].x / chartWidth) * 100;
                                    let translateClass = "-translate-x-1/2";
                                    if (index === 0) {
                                        translateClass = "translate-x-0";
                                    } else if (index === currentData.length - 1) {
                                        translateClass = "-translate-x-full";
                                    }
                                    return (
                                        <div 
                                            key={`${point.label}-lbl-${index}`} 
                                            className={cn("absolute text-center transition-all duration-300", translateClass)}
                                            style={{ left: `${xPercent}%` }}
                                        >
                                            <span className="whitespace-nowrap text-[10px] sm:text-xs text-caption-1 text-gray-5">
                                                {point.label}
                                            </span>
                                        </div>
                                    );
                                })}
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
