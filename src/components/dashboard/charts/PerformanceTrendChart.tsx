import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useChartTheme } from '../chartTheme';
import { ChartTooltip } from '../ChartTooltip';
import type { TrendDatum } from '@/utils/stats';

export function PerformanceTrendChart({ data }: { data: TrendDatum[] }) {
  const t = useChartTheme();
  return (
    <ResponsiveContainer width="100%" height={280}>
      <LineChart data={data} margin={{ top: 8, right: 12, left: -18, bottom: 0 }}>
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
        <Tooltip content={<ChartTooltip />} />
        <Legend
          iconType="circle"
          wrapperStyle={{ fontSize: 12, color: t.text, paddingTop: 8 }}
        />
        <Line
          type="monotone"
          dataKey="completed"
          name="Concluídas"
          stroke="#10b981"
          strokeWidth={2.5}
          dot={{ r: 3, strokeWidth: 0, fill: '#10b981' }}
          activeDot={{ r: 5, strokeWidth: 0 }}
        />
        <Line
          type="monotone"
          dataKey="created"
          name="Criadas"
          stroke="#8b5cf6"
          strokeWidth={2.5}
          strokeDasharray="5 4"
          dot={{ r: 3, strokeWidth: 0, fill: '#8b5cf6' }}
          activeDot={{ r: 5, strokeWidth: 0 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
