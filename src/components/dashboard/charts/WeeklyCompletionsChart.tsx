import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useChartTheme } from '../chartTheme';
import { ChartTooltip } from '../ChartTooltip';
import type { WeeklyDatum } from '@/utils/stats';

export function WeeklyCompletionsChart({ data }: { data: WeeklyDatum[] }) {
  const t = useChartTheme();
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart data={data} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
        <defs>
          <linearGradient id="gradWeekly" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#6366f1" />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke={t.grid} vertical={false} />
        <XAxis
          dataKey="label"
          stroke={t.axis}
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tick={{ fill: t.text }}
        />
        <YAxis
          stroke={t.axis}
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tick={{ fill: t.text }}
          allowDecimals={false}
          width={32}
        />
        <Tooltip content={<ChartTooltip />} cursor={{ fill: t.grid }} />
        <Bar
          dataKey="completed"
          name="Concluídas"
          fill="url(#gradWeekly)"
          radius={[6, 6, 0, 0]}
          maxBarSize={40}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}
