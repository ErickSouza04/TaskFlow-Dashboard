import {
  Bar,
  BarChart,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useChartTheme } from '../chartTheme';
import { ChartTooltip } from '../ChartTooltip';
import type { PriorityDatum } from '@/utils/stats';

export function PriorityBarChart({ data }: { data: PriorityDatum[] }) {
  const t = useChartTheme();
  return (
    <ResponsiveContainer width="100%" height={220}>
      <BarChart
        data={data}
        layout="vertical"
        margin={{ top: 4, right: 16, left: 8, bottom: 0 }}
        barCategoryGap={18}
      >
        <XAxis type="number" hide allowDecimals={false} />
        <YAxis
          type="category"
          dataKey="name"
          stroke={t.axis}
          fontSize={12}
          tickLine={false}
          axisLine={false}
          tick={{ fill: t.text }}
          width={56}
        />
        <Tooltip
          content={<ChartTooltip />}
          cursor={{ fill: t.grid }}
        />
        <Bar dataKey="value" name="Tarefas" radius={[0, 8, 8, 0]} maxBarSize={26}>
          {data.map((entry) => (
            <Cell key={entry.key} fill={entry.color} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
