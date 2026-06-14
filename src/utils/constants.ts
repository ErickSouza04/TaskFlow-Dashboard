import type { TaskPriority, TaskStatus } from '@/types';

export const STORAGE_KEYS = {
  token: 'taskflow-token',
  user: 'taskflow-user',
  weeklyGoal: 'taskflow-weekly-goal',
} as const;

export const DEFAULT_WEEKLY_GOAL = 12;

interface MetaConfig {
  label: string;
  /** Tailwind utility classes for badges / accents. */
  badge: string;
  dot: string;
  /** Hex used by Recharts (which can't read CSS vars easily). */
  color: string;
}

export const STATUS_META: Record<TaskStatus, MetaConfig> = {
  pending: {
    label: 'Pendente',
    badge:
      'bg-amber-500/10 text-amber-600 dark:text-amber-400 ring-1 ring-inset ring-amber-500/20',
    dot: 'bg-amber-500',
    color: '#f59e0b',
  },
  in_progress: {
    label: 'Em andamento',
    badge:
      'bg-sky-500/10 text-sky-600 dark:text-sky-400 ring-1 ring-inset ring-sky-500/20',
    dot: 'bg-sky-500',
    color: '#0ea5e9',
  },
  completed: {
    label: 'Concluída',
    badge:
      'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 ring-1 ring-inset ring-emerald-500/20',
    dot: 'bg-emerald-500',
    color: '#10b981',
  },
};

export const PRIORITY_META: Record<TaskPriority, MetaConfig> = {
  low: {
    label: 'Baixa',
    badge:
      'bg-slate-500/10 text-slate-600 dark:text-slate-300 ring-1 ring-inset ring-slate-500/20',
    dot: 'bg-slate-400',
    color: '#94a3b8',
  },
  medium: {
    label: 'Média',
    badge:
      'bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 ring-1 ring-inset ring-indigo-500/20',
    dot: 'bg-indigo-500',
    color: '#6366f1',
  },
  high: {
    label: 'Alta',
    badge:
      'bg-rose-500/10 text-rose-600 dark:text-rose-400 ring-1 ring-inset ring-rose-500/20',
    dot: 'bg-rose-500',
    color: '#f43f5e',
  },
};

export const STATUS_OPTIONS: { value: TaskStatus; label: string }[] = (
  Object.keys(STATUS_META) as TaskStatus[]
).map((value) => ({ value, label: STATUS_META[value].label }));

export const PRIORITY_OPTIONS: { value: TaskPriority; label: string }[] = (
  Object.keys(PRIORITY_META) as TaskPriority[]
).map((value) => ({ value, label: PRIORITY_META[value].label }));

export const PRIORITY_WEIGHT: Record<TaskPriority, number> = {
  high: 3,
  medium: 2,
  low: 1,
};
