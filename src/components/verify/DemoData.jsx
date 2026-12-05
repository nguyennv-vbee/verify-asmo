import { Button } from '@/components/ui/button';
import { DEMO_CERTIFICATES } from '@/services/certificates';

/** Temporary: lists the demo certificates so the page can be tried without a backend. */
function DemoData({ onPick }) {
  return (
    <aside className="flex flex-col gap-4 rounded-card border border-info-border bg-info-subtle p-6">
      <div className="flex flex-col gap-1">
        <h2 className="text-subtitle1 text-info-text">Dữ liệu demo</h2>
        <p className="text-body2 text-foreground">
          Trang đang chạy với dữ liệu mẫu, chưa nối với hệ thống thật. Chọn một giấy khen để điền
          thử:
        </p>
      </div>
      <ul className="flex flex-col gap-3">
        {DEMO_CERTIFICATES.map((cert) => (
          <li key={cert.code} className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
            <span className="flex flex-col">
              <span className="font-mono text-body2 text-foreground">{cert.code}</span>
              <span className="text-body2 text-foreground">
                {cert.fullName}
                {cert.revoked && ' (đã thu hồi)'}
              </span>
            </span>
            <Button
              size="sm"
              variant="outlined"
              color="info"
              aria-label={`Điền thử ${cert.code}, ${cert.fullName}`}
              onClick={() => onPick({ code: cert.code, name: cert.fullName })}
            >
              Điền thử
            </Button>
          </li>
        ))}
      </ul>
    </aside>
  );
}

export default DemoData;
