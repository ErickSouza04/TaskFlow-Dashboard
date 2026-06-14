import { ArrowDownUp, Search, X } from 'lucide-react';
import { Select } from '@/components/ui/Select';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/utils/constants';
import type { SortKey, TaskFilters as Filters } from '@/types';
import { cn } from '@/utils/cn';

export interface TaskFiltersProps {
  filters: Filters;
  onChange: (patch: Partial<Filters>) => void;
  resultCount: number;
}

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: 'createdAt', label: 'Data de criação' },
  { value: 'dueDate', label: 'Prazo' },
  { value: 'priority', label: 'Prioridade' },
  { value: 'title', label: 'Título' },
];

export function TaskFilters({ filters, onChange }: TaskFiltersProps) {
  const hasActiveFilters =
    filters.search !== '' ||
    filters.status !== 'all' ||
    filters.priority !== 'all';

  return (
    <div className="flex flex-col gap-3 lg:flex-row lg:items-center">
      {/* Search */}
      <div className="relative flex-1">
        <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="text"
          value={filters.search}
          onChange={(e) => onChange({ search: e.target.value })}
          placeholder="Buscar tarefas por título ou descrição..."
          className="input-base pl-10 pr-9"
        />
        {filters.search && (
          <button
            onClick={() => onChange({ search: '' })}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-foreground"
            aria-label="Limpar busca"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      {/* Filters */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:flex lg:w-auto">
        <Select
          aria-label="Filtrar por status"
          value={filters.status}
          onChange={(e) =>
            onChange({ status: e.target.value as Filters['status'] })
          }
          options={[{ value: 'all', label: 'Todos status' }, ...STATUS_OPTIONS]}
          className="min-w-[7.5rem]"
        />
        <Select
          aria-label="Filtrar por prioridade"
          value={filters.priority}
          onChange={(e) =>
            onChange({ priority: e.target.value as Filters['priority'] })
          }
          options={[
            { value: 'all', label: 'Toda prioridade' },
            ...PRIORITY_OPTIONS,
          ]}
          className="min-w-[7.5rem]"
        />
        <Select
          aria-label="Ordenar por"
          value={filters.sortKey}
          onChange={(e) =>
            onChange({ sortKey: e.target.value as SortKey })
          }
          options={SORT_OPTIONS}
          className="min-w-[7.5rem]"
        />
        <button
          onClick={() =>
            onChange({
              sortDirection:
                filters.sortDirection === 'asc' ? 'desc' : 'asc',
            })
          }
          className={cn(
            'flex h-[42px] items-center justify-center gap-1.5 rounded-xl border border-border bg-surface-2 px-3 text-sm text-muted transition-colors hover:text-foreground',
          )}
          title={
            filters.sortDirection === 'asc' ? 'Crescente' : 'Decrescente'
          }
          aria-label="Inverter ordenação"
        >
          <ArrowDownUp className="h-4 w-4" />
          <span className="hidden xl:inline">
            {filters.sortDirection === 'asc' ? 'Asc' : 'Desc'}
          </span>
        </button>
      </div>

      {hasActiveFilters && (
        <button
          onClick={() =>
            onChange({ search: '', status: 'all', priority: 'all' })
          }
          className="inline-flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-2 text-sm font-medium text-brand-500 transition-colors hover:bg-brand-500/10"
        >
          <X className="h-4 w-4" /> Limpar
        </button>
      )}
    </div>
  );
}
