import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Textarea } from '@/components/ui/Textarea';
import { Select } from '@/components/ui/Select';
import { Button } from '@/components/ui/Button';
import { PRIORITY_OPTIONS, STATUS_OPTIONS } from '@/utils/constants';
import type { Task, TaskInput, TaskPriority, TaskStatus } from '@/types';

interface FormValues {
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string;
}

export interface TaskFormModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (input: TaskInput) => Promise<void>;
  /** When provided the modal acts as an editor. */
  task?: Task | null;
}

function toDateInput(value: string | null | undefined): string {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return '';
  return d.toISOString().slice(0, 10);
}

export function TaskFormModal({
  open,
  onClose,
  onSubmit,
  task,
}: TaskFormModalProps) {
  const isEditing = Boolean(task);
  const [submitting, setSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>({
    defaultValues: {
      title: '',
      description: '',
      status: 'pending',
      priority: 'medium',
      dueDate: '',
    },
  });

  useEffect(() => {
    if (open) {
      reset({
        title: task?.title ?? '',
        description: task?.description ?? '',
        status: task?.status ?? 'pending',
        priority: task?.priority ?? 'medium',
        dueDate: toDateInput(task?.dueDate),
      });
    }
  }, [open, task, reset]);

  const submit = async (values: FormValues) => {
    try {
      setSubmitting(true);
      await onSubmit({
        title: values.title.trim(),
        description: values.description.trim(),
        status: values.status,
        priority: values.priority,
        dueDate: values.dueDate
          ? new Date(values.dueDate).toISOString()
          : null,
      });
      onClose();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      open={open}
      onClose={submitting ? () => {} : onClose}
      title={isEditing ? 'Editar tarefa' : 'Nova tarefa'}
      description={
        isEditing
          ? 'Atualize os detalhes da sua tarefa.'
          : 'Adicione uma nova tarefa ao seu fluxo.'
      }
      footer={
        <>
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={submitting}
            type="button"
          >
            Cancelar
          </Button>
          <Button
            type="submit"
            form="task-form"
            isLoading={submitting}
          >
            {isEditing ? 'Salvar alterações' : 'Criar tarefa'}
          </Button>
        </>
      }
    >
      <form
        id="task-form"
        onSubmit={handleSubmit(submit)}
        className="space-y-4"
        noValidate
      >
        <Input
          label="Título"
          placeholder="Ex.: Finalizar proposta comercial"
          error={errors.title?.message}
          autoFocus
          {...register('title', {
            required: 'Informe um título',
            maxLength: { value: 120, message: 'Máximo de 120 caracteres' },
          })}
        />

        <Textarea
          label="Descrição"
          placeholder="Detalhes, contexto, links..."
          {...register('description')}
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Select
            label="Status"
            options={STATUS_OPTIONS}
            {...register('status')}
          />
          <Select
            label="Prioridade"
            options={PRIORITY_OPTIONS}
            {...register('priority')}
          />
        </div>

        <Input label="Prazo" type="date" {...register('dueDate')} />
      </form>
    </Modal>
  );
}
