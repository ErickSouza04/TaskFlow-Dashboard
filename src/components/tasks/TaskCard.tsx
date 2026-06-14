import { motion } from 'framer-motion';
import {
  Calendar,
  CheckCircle2,
  Circle,
  Clock,
  MoreVertical,
  Pencil,
  Timer,
  Trash2,
} from 'lucide-react';
import { useState, useRef, useEffect } from 'react';
import type { Task, TaskStatus } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { PRIORITY_META, STATUS_META } from '@/utils/constants';
import { formatDueLabel, isOverdue } from '@/utils/format';
import { cn } from '@/utils/cn';

export interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
  onView: (task: Task) => void;
  onToggleStatus: (task: Task) => void;
}

const STATUS_ICON: Record<TaskStatus, typeof Circle> = {
  pending: Circle,
  in_progress: Timer,
  completed: CheckCircle2,
};

export function TaskCard({
  task,
  onEdit,
  onDelete,
  onView,
  onToggleStatus,
}: TaskCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handler = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [menuOpen]);

  const status = STATUS_META[task.status];
  const priority = PRIORITY_META[task.priority];
  const StatusIcon = STATUS_ICON[task.status];
  const completed = task.status === 'completed';
  const overdue = !completed && isOverdue(task.dueDate);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.25 }}
      className="group relative flex flex-col rounded-2xl border border-border bg-surface p-4 shadow-card transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-500/30 hover:shadow-glow-sm dark:shadow-card-dark"
    >
      <div className="flex items-start gap-3">
        <button
          onClick={() => onToggleStatus(task)}
          className={cn(
            'mt-0.5 shrink-0 transition-colors',
            completed
              ? 'text-emerald-500'
              : 'text-muted hover:text-brand-500',
          )}
          aria-label="Alternar status"
          title="Avançar status"
        >
          <StatusIcon className="h-5 w-5" />
        </button>

        <button
          onClick={() => onView(task)}
          className="min-w-0 flex-1 text-left"
        >
          <h3
            className={cn(
              'truncate font-semibold text-foreground transition-colors group-hover:text-brand-500',
              completed && 'text-muted line-through',
            )}
          >
            {task.title}
          </h3>
          {task.description && (
            <p className="mt-1 line-clamp-2 text-sm text-muted">
              {task.description}
            </p>
          )}
        </button>

        <div className="relative shrink-0" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className="rounded-lg p-1.5 text-muted opacity-0 transition-all hover:bg-surface-2 hover:text-foreground focus:opacity-100 group-hover:opacity-100"
            aria-label="Mais ações"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
          {menuOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -4 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="absolute right-0 top-9 z-20 w-40 overflow-hidden rounded-xl border border-border bg-surface p-1 shadow-card-dark"
            >
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onEdit(task);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface-2"
              >
                <Pencil className="h-4 w-4" /> Editar
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(task);
                }}
                className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-rose-500 transition-colors hover:bg-rose-500/10"
              >
                <Trash2 className="h-4 w-4" /> Excluir
              </button>
            </motion.div>
          )}
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-2 pl-8">
        <Badge className={status.badge} dot={status.dot}>
          {status.label}
        </Badge>
        <Badge className={priority.badge} dot={priority.dot}>
          {priority.label}
        </Badge>
        <span
          className={cn(
            'inline-flex items-center gap-1 text-xs',
            overdue ? 'font-medium text-rose-500' : 'text-muted',
          )}
        >
          {overdue ? (
            <Clock className="h-3 w-3" />
          ) : (
            <Calendar className="h-3 w-3" />
          )}
          {formatDueLabel(task.dueDate)}
        </span>
      </div>
    </motion.div>
  );
}
