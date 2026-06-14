import { cn } from '@/utils/cn';

export interface LogoProps {
  className?: string;
  showText?: boolean;
  size?: number;
}

export function Logo({ className, showText = true, size = 36 }: LogoProps) {
  return (
    <div className={cn('flex items-center gap-2.5', className)}>
      <div
        className="relative flex shrink-0 items-center justify-center rounded-xl bg-brand-gradient shadow-glow-sm"
        style={{ width: size, height: size }}
      >
        <svg
          width={size * 0.56}
          height={size * 0.56}
          viewBox="0 0 32 32"
          fill="none"
        >
          <path
            d="M9 16.5L13.5 21L23 11"
            stroke="white"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showText && (
        <span className="text-lg font-bold tracking-tight text-foreground">
          Task<span className="text-gradient">Flow</span>
        </span>
      )}
    </div>
  );
}
