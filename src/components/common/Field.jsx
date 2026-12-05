import { useId } from 'react';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

/** Label + Input + one line of help. When `error` is set it replaces the hint and marks the input invalid. */
function Field({ label, hint, error, className, ...inputProps }) {
  const id = useId();
  const helpId = `${id}-help`;

  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="text-label text-foreground">
        {label}
      </label>
      <Input
        id={id}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={error || hint ? helpId : undefined}
        {...inputProps}
      />
      {(error || hint) && (
        <p id={helpId} className={cn('text-body2', error ? 'text-error-text' : 'text-muted-foreground')}>
          {error ?? hint}
        </p>
      )}
    </div>
  );
}

export default Field;
