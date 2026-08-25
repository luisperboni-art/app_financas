"use client";

import { Cell, Pie, PieChart } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import { CATEGORY_COLORS, type Category } from "@/lib/categories";
import { formatCurrency } from "@/lib/format";

export function CategoryPieChart({
  data,
  emptyMessage = "Nenhum lançamento registrado neste mês.",
}: {
  data: { category: string; total: number }[];
  emptyMessage?: string;
}) {
  if (data.length === 0) {
    return (
      <div className="flex aspect-video items-center justify-center text-sm text-muted-foreground">
        {emptyMessage}
      </div>
    );
  }

  const config = data.reduce<ChartConfig>((acc, item) => {
    acc[item.category] = {
      label: item.category,
      color: CATEGORY_COLORS[item.category as Category] ?? "#94a3b8",
    };
    return acc;
  }, {});

  const total = data.reduce((sum, item) => sum + item.total, 0);

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
      <ChartContainer config={config} className="mx-auto size-56 shrink-0 sm:mx-0">
        <PieChart>
          <ChartTooltip
            content={
              <ChartTooltipContent
                nameKey="category"
                formatter={(value) => formatCurrency(Number(value))}
              />
            }
          />
          <Pie
            data={data}
            dataKey="total"
            nameKey="category"
            innerRadius={55}
            outerRadius={90}
            paddingAngle={2}
          >
            {data.map((entry) => (
              <Cell
                key={entry.category}
                fill={CATEGORY_COLORS[entry.category as Category] ?? "#94a3b8"}
              />
            ))}
          </Pie>
        </PieChart>
      </ChartContainer>

      <ul className="flex-1 space-y-2">
        {data.map((item) => (
          <li
            key={item.category}
            className="flex items-center justify-between gap-3 text-sm"
          >
            <span className="flex items-center gap-2">
              <span
                className="size-2.5 shrink-0 rounded-full"
                style={{
                  backgroundColor:
                    CATEGORY_COLORS[item.category as Category] ?? "#94a3b8",
                }}
              />
              {item.category}
            </span>
            <span className="flex items-center gap-2 text-muted-foreground">
              {formatCurrency(item.total)}
              <span className="w-10 text-right text-xs">
                {total > 0 ? Math.round((item.total / total) * 100) : 0}%
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
