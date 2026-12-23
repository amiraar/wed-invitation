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

/** Invited guests next to attending people for each event (shadcn/ui chart on Recharts). */
export default function EventAttendanceChart({ data }: { data: EventAttendance[] }) {
  return (
    <ChartContainer config={chartConfig} className="aspect-auto h-64 w-full">
      <BarChart accessibilityLayer data={data}>
        <CartesianGrid vertical={false} />
        <XAxis dataKey="event" tickLine={false} axisLine={false} tickMargin={10} />
        <YAxis allowDecimals={false} tickLine={false} axisLine={false} width={32} />
        {/* Wider than the default 8rem so "Attending (people)" doesn't touch its value. */}
        <ChartTooltip content={<ChartTooltipContent className="min-w-[12rem]" />} />
        <ChartLegend content={<ChartLegendContent />} />
        <Bar dataKey="invited" fill="var(--color-invited)" radius={4} />
        <Bar dataKey="attending" fill="var(--color-attending)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
