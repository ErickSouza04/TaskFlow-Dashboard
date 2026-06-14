import { api } from './api';
import type {
  AuthResponse,
  LoginCredentials,
  RegisterCredentials,
  User,
} from '@/types';

// The API may return the token/user under different keys; normalize defensively.
type RawAuth = Record<string, unknown> & {
  token?: string;
  accessToken?: string;
  access_token?: string;
  jwt?: string;
  user?: Record<string, unknown>;
  data?: Record<string, unknown>;
};

function pickString(...values: unknown[]): string {
  for (const v of values) {
    if (typeof v === 'string' && v.length > 0) return v;
  }
  return '';
}

function normalizeUser(raw: Record<string, unknown> | undefined): User {
  const r = raw ?? {};
  return {
    id: pickString(r.id, r._id, r.userId, r.uuid) || 'me',
    name: pickString(r.name, r.fullName, r.username) || 'Usuário',
    email: pickString(r.email) || '',
    createdAt:
      typeof r.createdAt === 'string'
        ? r.createdAt
        : typeof r.created_at === 'string'
          ? r.created_at
          : undefined,
  };
}

function normalizeAuth(raw: RawAuth): AuthResponse {
  // Some APIs nest everything under `data`.
  const root = (raw.data as RawAuth | undefined) ?? raw;
  const token = pickString(
    root.token,
    root.accessToken,
    root.access_token,
    root.jwt,
    raw.token,
    raw.accessToken,
  );
  const user = normalizeUser(
    (root.user as Record<string, unknown>) ??
      (raw.user as Record<string, unknown>) ??
      root,
  );
  return { token, user };
}

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const { data } = await api.post<RawAuth>('/auth/login', credentials);
    return normalizeAuth(data);
  },

  async register(credentials: RegisterCredentials): Promise<AuthResponse> {
    const { data } = await api.post<RawAuth>('/auth/register', credentials);
    const normalized = normalizeAuth(data);
    // If register doesn't return a token, fall back to an immediate login so
    // the user lands authenticated either way.
    if (!normalized.token) {
      return this.login({
        email: credentials.email,
        password: credentials.password,
      });
    }
    if (!normalized.user.email) {
      normalized.user.email = credentials.email;
      normalized.user.name = credentials.name;
    }
    return normalized;
  },
};
