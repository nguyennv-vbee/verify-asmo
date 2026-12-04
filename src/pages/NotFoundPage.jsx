import { Link } from 'react-router';
import Section from '@/components/common/Section';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

function NotFoundPage() {
  return (
    <Section>
      <div className="flex flex-col items-start gap-4">
        <p className="text-overline text-muted-foreground uppercase">404</p>
        <h1 className="text-brand-dark">Không tìm thấy trang</h1>
        <Button asChild>
          <Link to={ROUTES.HOME}>Về trang chủ</Link>
        </Button>
      </div>
    </Section>
  );
}

export default NotFoundPage;
