import type { TooltipProps } from 'recharts';
import type {
  NameType,
  ValueType,
} from 'recharts/types/component/DefaultTooltipContent';

/** Styled tooltip shared across all charts for a consistent premium look. */
export function ChartTooltip({
  active,
  payload,
  label,
}: TooltipProps<ValueType, NameType>) {
  if (!active || !payload || payload.length === 0) return null;

  return (
    <div className="rounded-xl border border-border bg-surface/95 px-3.5 py-2.5 shadow-card-dark backdrop-blur-xl">
      {label !== undefined && label !== '' && (
        <p className="mb-1.5 text-xs font-medium text-muted">{label}</p>
      )}
      <div className="space-y-1">
        {payload.map((entry, index) => (
          <div
            key={index}
            className="flex items-center gap-2 text-sm text-foreground"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color ?? entry.payload?.color }}
            />
            <span className="text-muted">{entry.name}:</span>
            <span className="font-semibold">{entry.value}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
