"use client";

import { useState } from "react";
import { Card, CardHeader } from "@/components/ui/card";
import { SegmentedControl } from "@/components/ui/segmented-control";
import type {
  ActivityChartPoint,
  ActivityPeriodOption,
} from "@/features/dashboard/types";

const MAX_VALUE = 800;

interface ActivityChartProps {
  chartData: ActivityChartPoint[];
  periodOptions: ActivityPeriodOption[];
}

export function ActivityChart({ chartData, periodOptions }: ActivityChartProps) {
  const [period, setPeriod] = useState("monthly");

  return (
    <Card className="flex h-full flex-col gap-8 p-6">
      <CardHeader
        title="Alumni Activity Trend"
        description="Weekly new and exiting alumni activity"
        action={
          <SegmentedControl
            options={periodOptions}
            value={period}
            onChange={setPeriod}
          />
        }
      />

      <div className="flex flex-1 flex-col gap-2">
        <div className="flex gap-3">
          <div className="flex w-5 shrink-0 flex-col justify-between py-1 text-caption-1 text-gray-5">
            {[800, 600, 500, 400, 300, 200, 100].map((v) => (
              <span key={v}>{v}</span>
            ))}
          </div>
          <div className="relative flex-1">
            <div className="absolute inset-0 flex flex-col justify-between">
              {Array.from({ length: 7 }).map((_, i) => (
                <div key={i} className="border-t border-border/60" />
              ))}
            </div>
            <div className="relative flex h-[240px] items-end gap-chart px-1">
              {chartData.map((point) => {
                const total = point.exiting + point.newUsers;
                const exitingHeight = (point.exiting / MAX_VALUE) * 100;
                const newHeight = (point.newUsers / MAX_VALUE) * 100;
                return (
                  <div
                    key={point.id}
                    className="flex flex-1 flex-col justify-end"
                    title={`${point.label}: ${total}`}
                  >
                    <div
                      className="w-full bg-chart-new"
                      style={{ height: `${newHeight}%` }}
                    />
                    <div
                      className="w-full bg-chart-exiting"
                      style={{ height: `${exitingHeight * 0.4}%` }}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>
        <div className="ml-8 flex justify-between text-caption-1 text-gray-5">
          {chartData
            .filter((_, i) => i % 2 === 0)
            .map((point) => (
              <span key={point.id}>{point.label}</span>
            ))}
        </div>
      </div>

      <div className="flex justify-center gap-6">
        <div className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-chart-exiting" aria-hidden />
          <span className="text-body-3 text-gray-5">Exiting User</span>
        </div>
        <div className="flex items-center gap-1">
          <span className="size-3 rounded-sm bg-chart-new" aria-hidden />
          <span className="text-body-3 text-gray-5">New User</span>
        </div>
      </div>
    </Card>
  );
}
