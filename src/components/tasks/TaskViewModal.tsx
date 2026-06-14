import { Pencil, Trash2 } from 'lucide-react';
import { Modal } from '@/components/ui/Modal';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import type { Task } from '@/types';
import { PRIORITY_META, STATUS_META } from '@/utils/constants';
import { formatDate, formatDateTime, formatDueLabel } from '@/utils/format';

export interface TaskViewModalProps {
  task: Task | null;
  open: boolean;
  onClose: () => void;
  onEdit: (task: Task) => void;
  onDelete: (task: Task) => void;
}

function Field({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-muted">
        {label}
      </p>
      <div className="mt-1 text-sm text-foreground">{value}</div>
    </div>
  );
}

export function TaskViewModal({
  task,
  open,
  onClose,
  onEdit,
  onDelete,
}: TaskViewModalProps) {
  if (!task) return null;
  const status = STATUS_META[task.status];
  const priority = PRIORITY_META[task.priority];

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={task.title}
      footer={
        <>
          <Button
            variant="danger"
            onClick={() => onDelete(task)}
            leftIcon={<Trash2 className="h-4 w-4" />}
          >
            Excluir
          </Button>
          <Button
            onClick={() => onEdit(task)}
            leftIcon={<Pencil className="h-4 w-4" />}
          >
            Editar
          </Button>
        </>
      }
    >
      <div className="space-y-5">
        <div className="flex flex-wrap gap-2">
          <Badge className={status.badge} dot={status.dot}>
            {status.label}
          </Badge>
          <Badge className={priority.badge} dot={priority.dot}>
            Prioridade {priority.label.toLowerCase()}
          </Badge>
        </div>

        <Field
          label="Descrição"
          value={
            task.description ? (
              <p className="whitespace-pre-wrap leading-relaxed text-muted">
                {task.description}
              </p>
            ) : (
              <span className="text-muted">Sem descrição.</span>
            )
          }
        />

        <div className="grid grid-cols-2 gap-4">
          <Field label="Prazo" value={formatDueLabel(task.dueDate)} />
          <Field label="Criada em" value={formatDate(task.createdAt)} />
        </div>

        <Field
          label="Última atualização"
          value={
            <span className="text-muted">{formatDateTime(task.updatedAt)}</span>
          }
        />
      </div>
    </Modal>
  );
}
