import Container from '@/components/common/Container';

const YEAR = new Date().getFullYear();

function SiteFooter() {
  return (
    <footer className="border-t border-divider bg-card">
      <Container className="py-6 text-body2 text-muted-foreground">
        © {YEAR} verify-asmo
      </Container>
    </footer>
  );
}

export default SiteFooter;
