import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

export function Spinner({ className }: { className?: string }) {
  return <Loader2 className={cn('h-5 w-5 animate-spin text-brand-500', className)} />;
}

export function FullPageSpinner({ label }: { label?: string }) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background">
      <div className="relative">
        <div className="h-12 w-12 rounded-2xl bg-brand-gradient shadow-glow animate-pulse-glow" />
        <Loader2 className="absolute inset-0 m-auto h-6 w-6 animate-spin text-white" />
      </div>
      {label && <p className="text-sm text-muted">{label}</p>}
    </div>
  );
}
