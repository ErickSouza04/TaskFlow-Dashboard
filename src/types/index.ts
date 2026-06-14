// ---------------------------------------------------------------------------
// Domain types for the TaskFlow application.
// These mirror the contract of TaskFlow-API. Where the API response shape may
// vary, the service layer (see src/services) normalizes raw payloads into the
// canonical shapes declared here.
// ---------------------------------------------------------------------------

export type TaskStatus = 'pending' | 'in_progress' | 'completed';

export type TaskPriority = 'low' | 'medium' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface TaskInput {
  title: string;
  description?: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate?: string | null;
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt?: string;
  avatarColor?: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  name: string;
  email: string;
  password: string;
}

// ---- UI-facing helper types -----------------------------------------------

export type Theme = 'light' | 'dark';

export type ToastVariant = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
  id: string;
  title: string;
  description?: string;
  variant: ToastVariant;
  duration?: number;
}

export type SortKey = 'createdAt' | 'dueDate' | 'priority' | 'title';
export type SortDirection = 'asc' | 'desc';

export interface TaskFilters {
  search: string;
  status: TaskStatus | 'all';
  priority: TaskPriority | 'all';
  sortKey: SortKey;
  sortDirection: SortDirection;
}

export interface TaskStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  completionRate: number;
  highPriority: number;
  overdue: number;
  dueToday: number;
  completedThisWeek: number;
  completedThisMonth: number;
  weeklyGoal: number;
  weeklyGoalProgress: number;
}
