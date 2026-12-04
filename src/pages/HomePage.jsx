import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router';
import Section from '@/components/common/Section';
import { Button } from '@/components/ui/button';
import { ROUTES } from '@/constants/routes';

function HomePage() {
  return (
    <Section>
      <div className="flex max-w-2xl flex-col items-start gap-6">
        <p className="text-overline text-muted-foreground uppercase">verify-asmo</p>
        <h1 className="text-brand-dark">Khung dự án đã sẵn sàng</h1>
        <p className="text-body1 text-muted-foreground">
          Thay nội dung trang này bằng giao diện thật. Màu, cỡ chữ, khoảng cách, nút và input đều
          lấy từ <code className="font-mono text-body2">src/styles</code>.
        </p>
        <div className="flex flex-wrap gap-3">
          <Button size="lg" asChild>
            <Link to={ROUTES.STYLE_GUIDE}>
              Xem style guide
              <ArrowRight />
            </Link>
          </Button>
          <Button size="lg" variant="outlined" color="secondary" asChild>
            <a href="https://ui.shadcn.com/docs/components" target="_blank" rel="noreferrer">
              Component shadcn/ui
            </a>
          </Button>
        </div>
      </div>
    </Section>
  );
}

export default HomePage;
