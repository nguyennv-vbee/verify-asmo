import { cn } from '@/lib/utils';

/** Page-width wrapper: CONTAINER_MAX_WIDTH + CONTAINER_PADDING from src/styles/config.js. */
function Container({ className, ...props }) {
  return (
    <div
      className={cn(
        'mx-auto w-full max-w-page px-(--container-padding-mobile) md:px-(--container-padding-tablet) lg:px-(--container-padding-desktop)',
        className,
      )}
      {...props}
    />
  );
}

export default Container;
