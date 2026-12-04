import { cn } from '@/lib/utils';
import Container from '@/components/common/Container';

/** Vertical page section: SECTION_SPACING from src/styles/config.js. */
function Section({ className, containerClassName, children, ...props }) {
  return (
    <section
      className={cn(
        'py-(--section-spacing-mobile) md:py-(--section-spacing-tablet) lg:py-(--section-spacing-desktop)',
        className,
      )}
      {...props}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}

export default Section;
