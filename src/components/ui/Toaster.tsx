import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Info, TriangleAlert, X, XCircle } from 'lucide-react';
import { useToastStore } from '@/store/toast.store';
import type { ToastVariant } from '@/types';
import { useEffect } from 'react';
import { cn } from '@/utils/cn';

const variantMeta: Record<
  ToastVariant,
  { icon: typeof Info; accent: string; iconColor: string }
> = {
  success: {
    icon: CheckCircle2,
    accent: 'before:bg-emerald-500',
    iconColor: 'text-emerald-500',
  },
  error: {
    icon: XCircle,
    accent: 'before:bg-rose-500',
    iconColor: 'text-rose-500',
  },
  warning: {
    icon: TriangleAlert,
    accent: 'before:bg-amber-500',
    iconColor: 'text-amber-500',
  },
  info: {
    icon: Info,
    accent: 'before:bg-sky-500',
    iconColor: 'text-sky-500',
  },
};

function ToastItem({ id }: { id: string }) {
  const toast = useToastStore((s) => s.toasts.find((t) => t.id === id));
  const dismiss = useToastStore((s) => s.dismiss);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(
      () => dismiss(id),
      toast.duration ?? 4200,
    );
    return () => window.clearTimeout(timer);
  }, [id, toast, dismiss]);

  if (!toast) return null;
  const meta = variantMeta[toast.variant];
  const Icon = meta.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: 60, scale: 0.9 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: 60, scale: 0.9 }}
      transition={{ type: 'spring', duration: 0.45, bounce: 0.25 }}
      className={cn(
        'pointer-events-auto relative flex w-full items-start gap-3 overflow-hidden rounded-xl border border-border bg-surface/90 p-4 pl-5 shadow-card-dark backdrop-blur-xl',
        'before:absolute before:inset-y-0 before:left-0 before:w-1',
        meta.accent,
      )}
    >
      <Icon className={cn('mt-0.5 h-5 w-5 shrink-0', meta.iconColor)} />
      <div className="min-w-0 flex-1">
        <p className="text-sm font-semibold text-foreground">{toast.title}</p>
        {toast.description && (
          <p className="mt-0.5 text-sm text-muted">{toast.description}</p>
        )}
      </div>
      <button
        onClick={() => dismiss(id)}
        className="shrink-0 rounded-md p-1 text-muted transition-colors hover:bg-surface-2 hover:text-foreground"
        aria-label="Fechar notificação"
      >
        <X className="h-4 w-4" />
      </button>
    </motion.div>
  );
}

export function Toaster() {
  const toasts = useToastStore((s) => s.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-[60] flex flex-col items-center gap-2.5 p-4 sm:inset-x-auto sm:right-0 sm:top-0 sm:bottom-auto sm:max-w-sm sm:items-end">
      <AnimatePresence mode="popLayout">
        {toasts.map((t) => (
          <ToastItem key={t.id} id={t.id} />
        ))}
      </AnimatePresence>
    </div>
  );
}
