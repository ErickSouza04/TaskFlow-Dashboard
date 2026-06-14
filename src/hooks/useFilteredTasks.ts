import { useMemo } from 'react';
import type { Task, TaskFilters } from '@/types';
import { PRIORITY_WEIGHT } from '@/utils/constants';

/** Apply search, status/priority filters and sorting to a task list. */
export function useFilteredTasks(
  tasks: Task[],
  filters: TaskFilters,
  debouncedSearch: string,
): Task[] {
  return useMemo(() => {
    const term = debouncedSearch.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (filters.status !== 'all' && task.status !== filters.status)
        return false;
      if (filters.priority !== 'all' && task.priority !== filters.priority)
        return false;
      if (term) {
        const haystack = `${task.title} ${task.description}`.toLowerCase();
        if (!haystack.includes(term)) return false;
      }
      return true;
    });

    const dir = filters.sortDirection === 'asc' ? 1 : -1;
    const sorted = [...filtered].sort((a, b) => {
      switch (filters.sortKey) {
        case 'title':
          return a.title.localeCompare(b.title) * dir;
        case 'priority':
          return (
            (PRIORITY_WEIGHT[a.priority] - PRIORITY_WEIGHT[b.priority]) * dir
          );
        case 'dueDate': {
          const av = a.dueDate ? new Date(a.dueDate).getTime() : Infinity;
          const bv = b.dueDate ? new Date(b.dueDate).getTime() : Infinity;
          return (av - bv) * dir;
        }
        case 'createdAt':
        default:
          return (
            (new Date(a.createdAt).getTime() -
              new Date(b.createdAt).getTime()) *
            dir
          );
      }
    });

    return sorted;
  }, [tasks, filters, debouncedSearch]);
}
