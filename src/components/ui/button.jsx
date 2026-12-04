import { cva } from 'class-variance-authority';
import { Slot } from 'radix-ui';
import { cn } from '@/lib/utils';

// Every value comes from src/styles (via the CSS variables in theme.css):
// sizes  ← BUTTON_SIZE / ICON_BUTTON_SIZE, radius ← BUTTON_RADIUS,
// colours ← .btn-color-* (COLOR + CONTAINED/OUTLINED/TEXT/GRADIENT_BUTTON_COLOR).

const CONTAINED =
  'bg-(--btn-main) text-(--btn-on-main) hover:bg-(--btn-contained-hover) focus-visible:bg-(--btn-contained-focus) active:bg-(--btn-contained-active)';
const OUTLINED =
  'border-(--btn-ink) bg-transparent text-(--btn-ink) hover:bg-(--btn-outlined-hover) focus-visible:bg-(--btn-outlined-focus) active:bg-(--btn-outlined-active) disabled:border-disabled-border';
const TEXT =
  'bg-transparent text-(--btn-ink) hover:bg-(--btn-text-hover) focus-visible:bg-(--btn-text-focus) active:bg-(--btn-text-active) disabled:bg-transparent';

const SIZE_MD =
  "h-(--button-md-height) gap-(--button-md-gap) px-(--button-md-padding-x) text-(length:--button-md-font-size) [&_svg:not([class*='size-'])]:size-(--button-md-icon-size)";

const baseButtonVariants = cva(
  [
    'group/button inline-flex shrink-0 cursor-pointer items-center justify-center whitespace-nowrap select-none',
    'rounded-button border border-transparent bg-clip-padding',
    'font-(--button-font-weight) leading-(--button-line-height) tracking-(--button-letter-spacing) [text-transform:var(--button-text-transform)]',
    'transition-[color,background-color,background-image,border-color,box-shadow] duration-(--duration-fast) ease-standard',
    'outline-none focus-visible:outline-solid focus-visible:outline-(length:--focus-ring-width) focus-visible:outline-offset-(--focus-ring-offset) focus-visible:outline-ring',
    'active:not-aria-[haspopup]:translate-y-px',
    'disabled:pointer-events-none disabled:bg-disabled-bg disabled:bg-none disabled:text-disabled-fg disabled:shadow-none',
    '[&_svg]:pointer-events-none [&_svg]:shrink-0',
  ],
  {
    variants: {
      variant: {
        contained: CONTAINED,
        outlined: OUTLINED,
        text: TEXT,
        gradient:
          'bg-(image:--btn-gradient) text-(--btn-on-main) hover:bg-(image:--btn-gradient-hover) hover:shadow-md focus-visible:bg-(image:--btn-gradient-focus) active:bg-(image:--btn-gradient-active)',
        link: 'bg-transparent text-(--btn-ink) underline-offset-4 hover:underline disabled:bg-transparent',
      },
      color: {
        primary: 'btn-color-primary',
        secondary: 'btn-color-secondary',
        success: 'btn-color-success',
        error: 'btn-color-error',
        warning: 'btn-color-warning',
        info: 'btn-color-info',
        dark: 'btn-color-dark',
      },
      size: {
        sm: "h-(--button-sm-height) gap-(--button-sm-gap) px-(--button-sm-padding-x) text-(length:--button-sm-font-size) [&_svg:not([class*='size-'])]:size-(--button-sm-icon-size)",
        md: SIZE_MD,
        lg: "h-(--button-lg-height) gap-(--button-lg-gap) px-(--button-lg-padding-x) text-(length:--button-lg-font-size) [&_svg:not([class*='size-'])]:size-(--button-lg-icon-size)",
        'icon-sm': "size-(--button-icon-sm) [&_svg:not([class*='size-'])]:size-(--button-sm-icon-size)",
        icon: "size-(--button-icon-md) [&_svg:not([class*='size-'])]:size-(--button-md-icon-size)",
        'icon-lg': "size-(--button-icon-lg) [&_svg:not([class*='size-'])]:size-(--button-lg-icon-size)",
      },
    },
    compoundVariants: [{ variant: 'link', class: 'h-auto px-0' }],
    defaultVariants: {
      variant: 'contained',
      color: 'primary',
      size: 'md',
    },
  },
);

// shadcn's own names, so components added later with `npx shadcn add`
// (which call buttonVariants({ variant: 'outline', size: 'icon' }) etc.) stay on-theme.
const VARIANT_ALIAS = {
  default: 'contained',
  outline: 'outlined',
  ghost: 'text',
  destructive: 'contained',
  secondary: 'contained',
};
const VARIANT_COLOR = { destructive: 'error', secondary: 'secondary' };
const SIZE_ALIAS = { default: 'md', xs: 'sm', 'icon-xs': 'icon-sm' };

function buttonVariants({ variant, color, size, className } = {}) {
  return baseButtonVariants({
    variant: VARIANT_ALIAS[variant] ?? variant,
    color: color ?? VARIANT_COLOR[variant],
    size: SIZE_ALIAS[size] ?? size,
    className,
  });
}

/**
 * @param {'contained'|'outlined'|'text'|'gradient'|'link'} [variant='contained']
 * @param {'primary'|'secondary'|'success'|'error'|'warning'|'info'|'dark'} [color='primary']
 * @param {'sm'|'md'|'lg'|'icon-sm'|'icon'|'icon-lg'} [size='md']
 */
function Button({ className, variant, color, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : 'button';

  return (
    <Comp
      data-slot="button"
      data-variant={variant ?? 'contained'}
      data-color={color ?? 'primary'}
      data-size={size ?? 'md'}
      className={cn(buttonVariants({ variant, color, size }), className)}
      {...props}
    />
  );
}

// buttonVariants is shared with other shadcn components (shadcn convention).
// oxlint-disable-next-line react/only-export-components
export { Button, buttonVariants };
