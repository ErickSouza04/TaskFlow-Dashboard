import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useChartTheme } from '../chartTheme';
import { ChartTooltip } from '../ChartTooltip';
import type { TrendDatum } from '@/utils/stats';

export function ProductivityChart({ data }: { data: TrendDatum[] }) {
  const t = useChartTheme();
  return (
    <ResponsiveContainer width="100%" height={280}>
      <AreaChart data={data} margin={{ top: 8, right: 8, left: -18, bottom: 0 }}>
        <defs>
          <linearGradient id="gradCreated" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#6366f1" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
          </linearGradient>
          <linearGradient id="gradCompleted" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity={0.4} />
            <stop offset="100%" stopColor="#10b981" stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid
          strokeDasharray="3 3"
          stroke={t.grid}
          vertical={false}
        />
        <XAxis
          dataKey="label"
          stroke={t.axis}
          fontSize={11}
          tickLine={false}
          axisLine={false}
          tick={{ fill: t.text }}
          interval="preserveStartEnd"
          minTickGap={20}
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
        <Tooltip content={<ChartTooltip />} />
        <Area
          type="monotone"
          dataKey="created"
          name="Criadas"
          stroke="#6366f1"
          strokeWidth={2.5}
          fill="url(#gradCreated)"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 0 }}
        />
        <Area
          type="monotone"
          dataKey="completed"
          name="Concluídas"
          stroke="#10b981"
          strokeWidth={2.5}
          fill="url(#gradCompleted)"
          dot={false}
          activeDot={{ r: 4, strokeWidth: 0 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
