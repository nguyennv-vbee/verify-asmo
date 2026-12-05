import { BadgeCheck, SearchX, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const formatDate = (iso) => {
  const [y, m, d] = iso.split('-').map(Number);
  return new Intl.DateTimeFormat('vi-VN', { dateStyle: 'long' }).format(new Date(y, m - 1, d));
};

const TONE = {
  valid: {
    Icon: BadgeCheck,
    panel: 'border-success-border bg-success-subtle',
    ink: 'text-success-text',
    title: 'Giấy khen hợp lệ',
    lead: 'Mã số và họ tên khớp với giấy khen do ASMO cấp.',
  },
  revoked: {
    Icon: ShieldAlert,
    panel: 'border-warning-border bg-warning-subtle',
    ink: 'text-warning-text',
    title: 'Giấy khen đã bị thu hồi',
    lead: 'Mã số và họ tên khớp, nhưng giấy khen này không còn hiệu lực. Liên hệ ban tổ chức để biết thêm.',
  },
  not_found: {
    Icon: SearchX,
    panel: 'border-error-border bg-error-subtle',
    ink: 'text-error-text',
    title: 'Không tìm thấy giấy khen',
    lead: 'Mã số hoặc họ tên không khớp với giấy khen nào. Hãy so lại từng ký tự với giấy khen:',
  },
};

const CHECKLIST = [
  'Chữ hoa và chữ thường',
  'Dấu tiếng Việt trong họ tên',
  'Dấu gạch nối và các chữ số trong mã',
  'Khoảng trắng thừa giữa các từ',
];

/** Outcome of a lookup. `result` is what verifyCertificate() resolved to. */
function VerifyResult({ result, headingRef }) {
  const key = result.valid ? 'valid' : result.reason;
  const { Icon, panel, ink, title, lead } = TONE[key];
  const cert = result.certificate;

  return (
    <section
      aria-live="polite"
      className={cn(
        'flex animate-in flex-col gap-4 rounded-card border p-6 duration-(--duration-base) ease-enter fade-in slide-in-from-bottom-2 motion-reduce:animate-none',
        panel,
      )}
    >
      <div className="flex items-start gap-3">
        <Icon aria-hidden="true" className={cn('mt-0.5 size-(--icon-lg) shrink-0', ink)} />
        <div className="flex flex-col gap-1">
          <h2 ref={headingRef} tabIndex={-1} className={cn('text-h5 outline-none', ink)}>
            {title}
          </h2>
          <p className="text-body2 text-foreground">{lead}</p>
        </div>
      </div>

      {key === 'not_found' && (
        <ul className="ml-9 flex list-disc flex-col gap-1 pl-4 text-body2 text-foreground">
          {CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {cert && (
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t border-success-border pt-4">
          {[
            ['Họ và tên', cert.fullName],
            ['Mã số', cert.code, 'font-mono'],
            ['Giải thưởng', cert.award],
            ['Cuộc thi', cert.contest],
            ['Ngày cấp', formatDate(cert.issuedOn)],
          ].map(([term, value, valueClass]) => (
            <div key={term} className="col-span-2 grid grid-cols-subgrid items-baseline">
              <dt className="text-body2 text-foreground">{term}</dt>
              <dd className={cn('text-subtitle1 text-foreground', valueClass)}>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}

export default VerifyResult;
