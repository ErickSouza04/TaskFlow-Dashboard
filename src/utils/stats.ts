import {
  eachDayOfInterval,
  endOfWeek,
  format,
  isWithinInterval,
  parseISO,
  startOfWeek,
  subDays,
  subMonths,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';
import type { Task, TaskPriority, TaskStats, TaskStatus } from '@/types';
import { isOverdue } from './format';
import { PRIORITY_META, STATUS_META } from './constants';

function safeDate(value: string | null | undefined): Date | null {
  if (!value) return null;
  const date = parseISO(value);
  return Number.isNaN(date.getTime()) ? null : date;
}

export function computeStats(tasks: Task[], weeklyGoal: number): TaskStats {
  const total = tasks.length;
  const pending = tasks.filter((t) => t.status === 'pending').length;
  const inProgress = tasks.filter((t) => t.status === 'in_progress').length;
  const completed = tasks.filter((t) => t.status === 'completed').length;
  const highPriority = tasks.filter(
    (t) => t.priority === 'high' && t.status !== 'completed',
  ).length;

  const overdue = tasks.filter(
    (t) => t.status !== 'completed' && isOverdue(t.dueDate),
  ).length;

  const today = new Date();
  const dueToday = tasks.filter((t) => {
    const d = safeDate(t.dueDate);
    return (
      t.status !== 'completed' &&
      d &&
      d.toDateString() === today.toDateString()
    );
  }).length;

  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const monthAgo = subMonths(today, 1);

  const completedThisWeek = tasks.filter((t) => {
    if (t.status !== 'completed') return false;
    const d = safeDate(t.updatedAt);
    return d && isWithinInterval(d, { start: weekStart, end: weekEnd });
  }).length;

  const completedThisMonth = tasks.filter((t) => {
    if (t.status !== 'completed') return false;
    const d = safeDate(t.updatedAt);
    return d && isWithinInterval(d, { start: monthAgo, end: today });
  }).length;

  const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);
  const weeklyGoalProgress =
    weeklyGoal === 0
      ? 0
      : Math.min(100, Math.round((completedThisWeek / weeklyGoal) * 100));

  return {
    total,
    pending,
    inProgress,
    completed,
    completionRate,
    highPriority,
    overdue,
    dueToday,
    completedThisWeek,
    completedThisMonth,
    weeklyGoal,
    weeklyGoalProgress,
  };
}

export interface StatusDatum {
  name: string;
  value: number;
  color: string;
  key: TaskStatus;
}

export function statusDistribution(tasks: Task[]): StatusDatum[] {
  return (Object.keys(STATUS_META) as TaskStatus[]).map((key) => ({
    key,
    name: STATUS_META[key].label,
    value: tasks.filter((t) => t.status === key).length,
    color: STATUS_META[key].color,
  }));
}

export interface PriorityDatum {
  name: string;
  value: number;
  color: string;
  key: TaskPriority;
}

export function priorityDistribution(tasks: Task[]): PriorityDatum[] {
  return (Object.keys(PRIORITY_META) as TaskPriority[]).map((key) => ({
    key,
    name: PRIORITY_META[key].label,
    value: tasks.filter((t) => t.priority === key).length,
    color: PRIORITY_META[key].color,
  }));
}

export interface TrendDatum {
  label: string;
  created: number;
  completed: number;
}

/**
 * Daily evolution over the last `days` days. Created uses createdAt; completed
 * uses updatedAt for tasks currently marked completed (best-effort given the
 * API doesn't expose a dedicated completion timestamp).
 */
export function productivityTrend(tasks: Task[], days = 14): TrendDatum[] {
  const end = new Date();
  const start = subDays(end, days - 1);
  const range = eachDayOfInterval({ start, end });

  return range.map((day) => {
    const dayStr = day.toDateString();
    const created = tasks.filter((t) => {
      const d = safeDate(t.createdAt);
      return d && d.toDateString() === dayStr;
    }).length;
    const completed = tasks.filter((t) => {
      if (t.status !== 'completed') return false;
      const d = safeDate(t.updatedAt);
      return d && d.toDateString() === dayStr;
    }).length;
    return {
      label: format(day, 'dd/MM', { locale: ptBR }),
      created,
      completed,
    };
  });
}

export interface WeeklyDatum {
  label: string;
  completed: number;
}

/** Conclusions grouped by ISO weekday for the current week. */
export function weeklyCompletions(tasks: Task[]): WeeklyDatum[] {
  const today = new Date();
  const weekStart = startOfWeek(today, { weekStartsOn: 1 });
  const weekEnd = endOfWeek(today, { weekStartsOn: 1 });
  const days = eachDayOfInterval({ start: weekStart, end: weekEnd });

  return days.map((day) => {
    const dayStr = day.toDateString();
    const completed = tasks.filter((t) => {
      if (t.status !== 'completed') return false;
      const d = safeDate(t.updatedAt);
      return d && d.toDateString() === dayStr;
    }).length;
    return {
      label: format(day, 'EEEEEE', { locale: ptBR }),
      completed,
    };
  });
}

/** Trend score (0-100) blending completion rate and recent momentum. */
export function performanceTrend(tasks: Task[], weeks = 6): TrendDatum[] {
  const result: TrendDatum[] = [];
  const today = new Date();
  for (let i = weeks - 1; i >= 0; i -= 1) {
    const ref = subDays(today, i * 7);
    const wStart = startOfWeek(ref, { weekStartsOn: 1 });
    const wEnd = endOfWeek(ref, { weekStartsOn: 1 });
    const created = tasks.filter((t) => {
      const d = safeDate(t.createdAt);
      return d && isWithinInterval(d, { start: wStart, end: wEnd });
    }).length;
    const completed = tasks.filter((t) => {
      if (t.status !== 'completed') return false;
      const d = safeDate(t.updatedAt);
      return d && isWithinInterval(d, { start: wStart, end: wEnd });
    }).length;
    result.push({
      label: format(wStart, "dd 'de' MMM", { locale: ptBR }),
      created,
      completed,
    });
  }
  return result;
}
