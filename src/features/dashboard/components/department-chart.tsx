import { Card, CardHeader } from "@/components/ui/card";
import type { DepartmentDistribution } from "@/features/dashboard/types";

interface DepartmentChartProps {
  departments: DepartmentDistribution[];
}

export function DepartmentChart({ departments }: DepartmentChartProps) {
  const maxCount = Math.max(...departments.map((d) => d.count));

  return (
    <Card className="flex h-full flex-col gap-8 p-6">
      <CardHeader
        title="Alumni Distribution by Departments"
        description="Alumni distribution by department"
      />

      <div className="flex flex-1 flex-col justify-between gap-2">
        {departments.map((item, index) => {
          const widthPercent = (item.count / maxCount) * 100;
          const isHighlighted = index === 1;

          return (
            <div key={item.id} className="relative flex items-center gap-4">
              <span className="w-[158px] shrink-0 text-right text-caption-1 text-gray-5">
                {item.department}
              </span>
              <div className="relative flex-1">
                <div
                  className="h-[42px] rounded-sm bg-chart-new"
                  style={{ width: `${widthPercent}%` }}
                />
                {isHighlighted && (
                  <div className="absolute left-[66px] top-1/2 flex -translate-y-1/2 items-center gap-1 rounded-sm bg-white px-1.5 py-1 shadow-sm">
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
