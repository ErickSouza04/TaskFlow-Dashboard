import type { ReactNode } from 'react';
import { BrowserRouter } from 'react-router-dom';

/**
 * Single composition point for app-wide providers. Keeping this here means new
 * cross-cutting providers (router, query client, error boundaries, etc.) get
 * wired in one place instead of scattered across main.tsx.
 */
export function AppProviders({ children }: { children: ReactNode }) {
  return <BrowserRouter>{children}</BrowserRouter>;
}
