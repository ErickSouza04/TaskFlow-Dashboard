import { create } from 'zustand';
import { tasksService } from '@/services/tasks.service';
import { getApiErrorMessage } from '@/services/api';
import type { Task, TaskInput } from '@/types';

interface TasksState {
  tasks: Task[];
  isLoading: boolean;
  isLoaded: boolean;
  error: string | null;
  fetchTasks: (opts?: { silent?: boolean }) => Promise<void>;
  createTask: (input: TaskInput) => Promise<Task>;
  updateTask: (id: string, input: TaskInput) => Promise<Task>;
  deleteTask: (id: string) => Promise<void>;
  reset: () => void;
}

export const useTasksStore = create<TasksState>((set, get) => ({
  tasks: [],
  isLoading: false,
  isLoaded: false,
  error: null,

  fetchTasks: async (opts) => {
    if (!opts?.silent) set({ isLoading: true });
    set({ error: null });
    try {
      const tasks = await tasksService.list();
      set({ tasks, isLoaded: true });
    } catch (error) {
      set({ error: getApiErrorMessage(error) });
      throw error;
    } finally {
      set({ isLoading: false });
    }
  },

  createTask: async (input) => {
    const created = await tasksService.create(input);
    set((state) => ({ tasks: [created, ...state.tasks] }));
    return created;
  },

  updateTask: async (id, input) => {
    const updated = await tasksService.update(id, input);
    set((state) => ({
      tasks: state.tasks.map((t) => (t.id === id ? updated : t)),
    }));
    return updated;
  },

  deleteTask: async (id) => {
    // Optimistic removal with rollback on failure.
    const previous = get().tasks;
    set({ tasks: previous.filter((t) => t.id !== id) });
    try {
      await tasksService.remove(id);
    } catch (error) {
      set({ tasks: previous });
      throw error;
    }
  },

  reset: () => set({ tasks: [], isLoaded: false, error: null }),
}));
