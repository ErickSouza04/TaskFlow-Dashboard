import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { AlertCircle, ListTodo, Plus, SearchX } from 'lucide-react';
import { useTasksStore } from '@/store/tasks.store';
import { toast } from '@/store/toast.store';
import { getApiErrorMessage } from '@/services/api';
import { useDebounce } from '@/hooks/useDebounce';
import { useFilteredTasks } from '@/hooks/useFilteredTasks';
import type { Task, TaskFilters as Filters, TaskInput } from '@/types';
import { Button } from '@/components/ui/Button';
import { Skeleton } from '@/components/ui/Skeleton';
import { EmptyState } from '@/components/ui/EmptyState';
import { Pagination } from '@/components/ui/Pagination';
import { ConfirmDialog } from '@/components/ui/ConfirmDialog';
import { TaskCard } from '@/components/tasks/TaskCard';
import { TaskFilters } from '@/components/tasks/TaskFilters';
import { TaskFormModal } from '@/components/tasks/TaskFormModal';
import { TaskViewModal } from '@/components/tasks/TaskViewModal';

const PAGE_SIZE = 9;

const INITIAL_FILTERS: Filters = {
  search: '',
  status: 'all',
  priority: 'all',
  sortKey: 'createdAt',
  sortDirection: 'desc',
};

function nextStatus(task: Task): TaskInput {
  const order = { pending: 'in_progress', in_progress: 'completed', completed: 'pending' } as const;
  return {
    title: task.title,
    description: task.description,
    priority: task.priority,
    dueDate: task.dueDate,
    status: order[task.status],
  };
}

export function Tasks() {
  const { tasks, isLoading, isLoaded, error, fetchTasks, createTask, updateTask, deleteTask } =
    useTasksStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [filters, setFilters] = useState<Filters>(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const debouncedSearch = useDebounce(filters.search, 300);

  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [viewingTask, setViewingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);

  useEffect(() => {
    if (!isLoaded) void fetchTasks().catch(() => undefined);
  }, [isLoaded, fetchTasks]);

  // Open the create modal when navigated with ?new=1 (from the dashboard).
  useEffect(() => {
    if (searchParams.get('new') === '1') {
      setEditingTask(null);
      setFormOpen(true);
      searchParams.delete('new');
      setSearchParams(searchParams, { replace: true });
    }
  }, [searchParams, setSearchParams]);

  const filtered = useFilteredTasks(tasks, filters, debouncedSearch);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginated = useMemo(
    () =>
      filtered.slice(
        (currentPage - 1) * PAGE_SIZE,
        currentPage * PAGE_SIZE,
      ),
    [filtered, currentPage],
  );

  const patchFilters = (patch: Partial<Filters>) => {
    setFilters((prev) => ({ ...prev, ...patch }));
    setPage(1);
  };

  // ---- CRUD handlers -------------------------------------------------------
  const handleCreate = async (input: TaskInput) => {
    try {
      await createTask(input);
      toast.success('Tarefa criada', 'Sua tarefa foi adicionada com sucesso.');
    } catch (e) {
      toast.error('Erro ao criar', getApiErrorMessage(e));
      throw e;
    }
  };

  const handleUpdate = async (input: TaskInput) => {
    if (!editingTask) return;
    try {
      await updateTask(editingTask.id, input);
      toast.success('Tarefa atualizada', 'As alterações foram salvas.');
    } catch (e) {
      toast.error('Erro ao salvar', getApiErrorMessage(e));
      throw e;
    }
  };

  const handleToggle = async (task: Task) => {
    try {
      await updateTask(task.id, nextStatus(task));
    } catch (e) {
      toast.error('Erro ao atualizar status', getApiErrorMessage(e));
    }
  };

  const handleDelete = async () => {
    if (!deletingTask) return;
    const title = deletingTask.title;
    try {
      await deleteTask(deletingTask.id);
      setDeletingTask(null);
      setViewingTask(null);
      toast.success('Tarefa excluída', `"${title}" foi removida.`);
    } catch (e) {
      toast.error('Erro ao excluir', getApiErrorMessage(e));
    }
  };

  const openCreate = () => {
    setEditingTask(null);
    setFormOpen(true);
  };
  const openEdit = (task: Task) => {
    setViewingTask(null);
    setEditingTask(task);
    setFormOpen(true);
  };

  // ---- Render --------------------------------------------------------------
  const renderBody = () => {
    if (isLoading && !isLoaded) {
      return (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-[150px] rounded-2xl" />
          ))}
        </div>
      );
    }

    if (error && !isLoaded) {
      return (
        <EmptyState
          icon={AlertCircle}
          title="Falha ao carregar tarefas"
          description={error}
          action={<Button onClick={() => void fetchTasks()}>Tentar novamente</Button>}
        />
      );
    }

    if (tasks.length === 0) {
      return (
        <EmptyState
          icon={ListTodo}
          title="Nenhuma tarefa ainda"
          description="Crie sua primeira tarefa e comece a organizar seu trabalho."
          action={
            <Button onClick={openCreate} leftIcon={<Plus className="h-4 w-4" />}>
              Criar tarefa
            </Button>
          }
        />
      );
    }

    if (filtered.length === 0) {
      return (
        <EmptyState
          icon={SearchX}
          title="Nenhum resultado"
          description="Tente ajustar a busca ou os filtros para encontrar suas tarefas."
          action={
            <Button
              variant="secondary"
              onClick={() =>
                patchFilters({ search: '', status: 'all', priority: 'all' })
              }
            >
              Limpar filtros
            </Button>
          }
        />
      );
    }

    return (
      <>
        <motion.div
          layout
          className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {paginated.map((task) => (
              <TaskCard
                key={task.id}
                task={task}
                onEdit={openEdit}
                onView={setViewingTask}
                onDelete={setDeletingTask}
                onToggleStatus={handleToggle}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-8">
          <Pagination
            page={currentPage}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </div>
      </>
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Suas tarefas
          </h2>
          <p className="mt-1 text-sm text-muted">
            {filtered.length}{' '}
            {filtered.length === 1
              ? 'tarefa encontrada'
              : 'tarefas encontradas'}
          </p>
        </div>
        <Button onClick={openCreate} leftIcon={<Plus className="h-4 w-4" />}>
          Nova tarefa
        </Button>
      </div>

      {tasks.length > 0 && (
        <div className="rounded-2xl border border-border bg-surface p-4 shadow-card dark:shadow-card-dark">
          <TaskFilters
            filters={filters}
            onChange={patchFilters}
            resultCount={filtered.length}
          />
        </div>
      )}

      {renderBody()}

      {/* Modals */}
      <TaskFormModal
        open={formOpen}
        task={editingTask}
        onClose={() => setFormOpen(false)}
        onSubmit={editingTask ? handleUpdate : handleCreate}
      />

      <TaskViewModal
        open={Boolean(viewingTask)}
        task={viewingTask}
        onClose={() => setViewingTask(null)}
        onEdit={openEdit}
        onDelete={(task) => {
          setDeletingTask(task);
        }}
      />

      <ConfirmDialog
        open={Boolean(deletingTask)}
        title="Excluir tarefa?"
        description={`Esta ação não pode ser desfeita. "${deletingTask?.title ?? ''}" será removida permanentemente.`}
        confirmLabel="Excluir"
        onConfirm={handleDelete}
        onCancel={() => setDeletingTask(null)}
      />
    </div>
  );
}
