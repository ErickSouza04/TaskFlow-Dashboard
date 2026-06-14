import { api } from './api';
import type { Task, TaskInput, TaskPriority, TaskStatus } from '@/types';

type RawTask = Record<string, unknown>;

function pickString(...values: unknown[]): string {
  for (const v of values) {
    if (typeof v === 'string' && v.length > 0) return v;
    if (typeof v === 'number') return String(v);
  }
  return '';
}

/** Map any reasonable status representation to our canonical union. */
function normalizeStatus(value: unknown): TaskStatus {
  const s = String(value ?? '')
    .toLowerCase()
    .trim()
    .replace(/[\s-]+/g, '_');
  if (['completed', 'done', 'concluida', 'concluída', 'finished'].includes(s))
    return 'completed';
  if (
    [
      'in_progress',
      'inprogress',
      'doing',
      'progress',
      'em_andamento',
      'andamento',
      'started',
    ].includes(s)
  )
    return 'in_progress';
  // Booleans: some APIs model completion as `completed: true`.
  if (value === true) return 'completed';
  return 'pending';
}

function normalizePriority(value: unknown): TaskPriority {
  const s = String(value ?? '')
    .toLowerCase()
    .trim();
  if (['high', 'alta', 'urgent', 'urgente', '3'].includes(s)) return 'high';
  if (['low', 'baixa', '1'].includes(s)) return 'low';
  return 'medium';
}

function normalizeTask(raw: RawTask): Task {
  const id = pickString(raw.id, raw._id, raw.taskId, raw.uuid);
  const createdAt = pickString(
    raw.createdAt,
    raw.created_at,
    raw.created,
    new Date().toISOString(),
  );
  return {
    id,
    title: pickString(raw.title, raw.name) || 'Sem título',
    description: pickString(raw.description, raw.desc, raw.details),
    status: normalizeStatus(raw.status ?? raw.completed ?? raw.done),
    priority: normalizePriority(raw.priority ?? raw.level),
    dueDate:
      pickString(raw.dueDate, raw.due_date, raw.deadline, raw.dueAt) || null,
    createdAt,
    updatedAt: pickString(raw.updatedAt, raw.updated_at, raw.updated) || createdAt,
  };
}

/** Unwrap list responses that may be bare arrays or wrapped under a key. */
function extractList(data: unknown): RawTask[] {
  if (Array.isArray(data)) return data as RawTask[];
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    for (const key of ['tasks', 'data', 'items', 'results', 'rows']) {
      if (Array.isArray(obj[key])) return obj[key] as RawTask[];
    }
  }
  return [];
}

function extractOne(data: unknown): RawTask {
  if (data && typeof data === 'object') {
    const obj = data as Record<string, unknown>;
    if (obj.task && typeof obj.task === 'object') return obj.task as RawTask;
    if (obj.data && typeof obj.data === 'object') return obj.data as RawTask;
    return obj;
  }
  return {};
}

/** Convert our canonical input into a payload the API accepts. */
function toPayload(input: TaskInput): Record<string, unknown> {
  return {
    title: input.title,
    description: input.description ?? '',
    status: input.status,
    priority: input.priority,
    dueDate: input.dueDate ?? null,
  };
}

export const tasksService = {
  async list(): Promise<Task[]> {
    const { data } = await api.get('/tasks');
    return extractList(data).map(normalizeTask);
  },

  async get(id: string): Promise<Task> {
    const { data } = await api.get(`/tasks/${id}`);
    return normalizeTask(extractOne(data));
  },

  async create(input: TaskInput): Promise<Task> {
    const { data } = await api.post('/tasks', toPayload(input));
    return normalizeTask(extractOne(data));
  },

  async update(id: string, input: TaskInput): Promise<Task> {
    const { data } = await api.put(`/tasks/${id}`, toPayload(input));
    return normalizeTask(extractOne(data));
  },

  async remove(id: string): Promise<void> {
    await api.delete(`/tasks/${id}`);
  },
};
