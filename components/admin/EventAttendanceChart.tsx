'use client';

import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig
} from '@/components/ui/chart';

export type EventAttendance = {
  event: string;
  invited: number;
  attending: number;
};

const chartConfig = {
  invited: { label: 'Invited guests', color: 'var(--adm-accent-strong)' },
  attending: { label: 'Attending (people)', color: 'var(--adm-success)' }
} satisfies ChartConfig;

const AXIS_TICK = { fill: 'var(--adm-text-muted)' };

/**
 * Whole-number y-axis ticks from 0 that end at or just above the tallest bar, at most 4 even steps (1, 2, 5, 10, 20, ...).
 * Recharts' own ticks always fill its tickCount (5), so a tallest bar of 1 got an axis up to 4.
 */
export function yAxisTicks(max: number): number[] {
  const top = Math.max(max, 1);
  let step = 1;
  for (let magnitude = 1; ; magnitude *= 10) {
    const nice = [1, 2, 5].map((n) => n * magnitude).find((s) => Math.ceil(top / s) <= 4);
    if (nice) {
      step = nice;
      break;
    }
  }
  return Array.from({ length: Math.ceil(top / step) + 1 }, (_, i) => i * step);
}

/** Invited guests next to attending people for each event (shadcn/ui chart on Recharts). */
export default function EventAttendanceChart({ data }: { data: EventAttendance[] }) {
  const ticks = yAxisTicks(Math.max(0, ...data.flatMap((item) => [item.invited, item.attending])));
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        {/* Recharts v3 sets the tick colour as an inline style, so CSS on the container can't reach it. */}
        <XAxis dataKey="event" tickLine={false} axisLine={false} tickMargin={10} tick={AXIS_TICK} />
        <YAxis
          tick={AXIS_TICK}
          allowDecimals={false}
          domain={[0, ticks[ticks.length - 1]]}
          ticks={ticks}
          tickLine={false}
          axisLine={false}
          width={32}
        />
        {/* Wider than the default 8rem so "Attending (people)" doesn't touch its value. */}
        <ChartTooltip content={<ChartTooltipContent className="min-w-[12rem]" />} />
        {/* Recharts v3 sorts legend items by label by default; keep them in the bars' order. */}
        <ChartLegend
          content={<ChartLegendContent />}
          itemSorter={(item) => Object.keys(chartConfig).indexOf(String(item.dataKey))}
        />
        <Bar dataKey="invited" fill="var(--color-invited)" radius={4} />
        <Bar dataKey="attending" fill="var(--color-attending)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
