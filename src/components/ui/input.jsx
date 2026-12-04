import { cva } from 'class-variance-authority';
import { cn } from '@/lib/utils';

// Values come from src/styles via theme.css:
// sizes ← INPUT_SIZE (same heights as BUTTON_SIZE), radius ← INPUT_RADIUS,
// border states ← BORDER / COLOR.border, borderStrong, focusRing, error, borderDisabled.

const inputVariants = cva(
  [
    'w-full min-w-0 rounded-input border border-input bg-card text-foreground',
    'transition-[color,border-color,outline-color] duration-(--duration-fast) ease-standard',
    'placeholder:text-light-text',
    'hover:border-border-strong',
    'outline-none focus-visible:border-ring focus-visible:outline-solid focus-visible:outline-(length:--focus-ring-width) focus-visible:outline-offset-(--focus-ring-offset) focus-visible:outline-ring',
    'aria-invalid:border-destructive aria-invalid:hover:border-destructive aria-invalid:focus-visible:outline-destructive',
    'disabled:cursor-not-allowed disabled:border-disabled-border disabled:bg-disabled-bg disabled:text-disabled-fg',
    'file:inline-flex file:h-full file:border-0 file:bg-transparent file:font-medium file:text-foreground',
  ],
  {
    variants: {
      size: {
        // Below md, inputs stay at the MEDIUM font size (16) so iOS does not zoom on focus.
        sm: 'h-(--input-sm-height) px-(--input-sm-padding-x) text-(length:--input-md-font-size) md:text-(length:--input-sm-font-size)',
        md: 'h-(--input-md-height) px-(--input-md-padding-x) text-(length:--input-md-font-size)',
        lg: 'h-(--input-lg-height) px-(--input-lg-padding-x) text-(length:--input-lg-font-size)',
      },
    },
    defaultVariants: { size: 'md' },
  },
);

/** @param {'sm'|'md'|'lg'} [size='md'] same scale as Button, so they line up side by side. */
function Input({ className, type, size, ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      data-size={size ?? 'md'}
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
}

export { Input };
