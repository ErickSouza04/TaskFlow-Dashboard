import { motion } from 'framer-motion';
import type { LucideIcon } from 'lucide-react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { cn } from '@/utils/cn';

export interface KpiCardProps {
  label: string;
  value: string | number;
  icon: LucideIcon;
  accent?: string; // tailwind gradient e.g. 'from-indigo-500 to-violet-500'
  iconBg?: string;
  trend?: { value: number; label?: string };
  hint?: string;
  delay?: number;
}

export function KpiCard({
  label,
  value,
  icon: Icon,
  accent = 'from-brand-500 to-violet-500',
  trend,
  hint,
  delay = 0,
}: KpiCardProps) {
  const positive = (trend?.value ?? 0) >= 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="group relative overflow-hidden rounded-2xl border border-border bg-surface p-5 shadow-card transition-shadow duration-300 hover:shadow-glow-sm dark:shadow-card-dark"
    >
      {/* ambient accent glow */}
      <div
        className={cn(
          'pointer-events-none absolute -right-8 -top-8 h-28 w-28 rounded-full bg-gradient-to-br opacity-[0.12] blur-2xl transition-opacity duration-300 group-hover:opacity-25',
          accent,
        )}
      />

      <div className="flex items-start justify-between">
        <div
          className={cn(
            'flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-sm',
            accent,
          )}
        >
          <Icon className="h-5 w-5" />
        </div>
        {trend && (
          <span
            className={cn(
              'inline-flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold',
              positive
                ? 'bg-emerald-500/10 text-emerald-500'
                : 'bg-rose-500/10 text-rose-500',
            )}
          >
            {positive ? (
              <ArrowUpRight className="h-3 w-3" />
            ) : (
              <ArrowDownRight className="h-3 w-3" />
            )}
            {Math.abs(trend.value)}%
          </span>
        )}
      </div>

      <div className="mt-4">
        <p className="text-3xl font-bold tracking-tight text-foreground">
          {value}
        </p>
        <p className="mt-1 text-sm font-medium text-muted">{label}</p>
        {hint && <p className="mt-0.5 text-xs text-muted/80">{hint}</p>}
      </div>
    </motion.div>
  );
}
