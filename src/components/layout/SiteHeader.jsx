import { Link, NavLink } from 'react-router';
import Container from '@/components/common/Container';
import { ROUTES } from '@/constants/routes';
import { cn } from '@/lib/utils';

const NAV_ITEMS = [
  { to: ROUTES.HOME, label: 'Trang chủ', end: true },
  { to: ROUTES.STYLE_GUIDE, label: 'Style guide' },
];

function SiteHeader() {
  return (
    <header className="sticky top-0 z-(--z-header) border-b border-divider bg-card">
      <Container className="flex h-(--header-height) items-center justify-between gap-4">
        <Link to={ROUTES.HOME} className="text-h6 text-brand-dark">
          verify-asmo
        </Link>
        <nav className="flex items-center gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                cn(
                  'rounded-button px-3 py-2 text-label text-muted-foreground transition-colors hover:bg-menu-item-hover hover:text-foreground',
                  isActive && 'bg-menu-item-selected font-(--menu-item-selected-font-weight) text-menu-item-selected-foreground',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </Container>
    </header>
  );
}

export default SiteHeader;
