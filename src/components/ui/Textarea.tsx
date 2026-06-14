import { forwardRef, type TextareaHTMLAttributes } from 'react';
import { cn } from '@/utils/cn';

export interface TextareaProps
  extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const fieldId = id ?? props.name;
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={fieldId}
            className="mb-1.5 block text-sm font-medium text-foreground"
          >
            {label}
          </label>
        )}
        <textarea
          ref={ref}
          id={fieldId}
          className={cn(
            'input-base min-h-[110px] resize-y leading-relaxed',
            error &&
              'border-danger/60 focus:border-danger/60 focus:ring-danger/10',
            className,
          )}
          {...props}
        />
        {error && (
          <p className="mt-1.5 text-xs font-medium text-danger">{error}</p>
        )}
      </div>
    );
  },
);

Textarea.displayName = 'Textarea';
