import { BadgeCheck, CircleAlert, Clock, SearchX, ShieldAlert } from 'lucide-react';
import { cn } from '@/lib/utils';

const VIETNAM_DATE_FORMAT = new Intl.DateTimeFormat('vi-VN', {
  dateStyle: 'long',
  timeZone: 'Asia/Ho_Chi_Minh',
});

const formatDate = (iso) => {
  if (!iso) return '—';
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return iso;
  return VIETNAM_DATE_FORMAT.format(date);
};

const TONE_STYLES = {
  valid: {
    Icon: BadgeCheck,
    panel: 'border-success-border bg-success-subtle',
    divider: 'border-success-border',
    ink: 'text-success-text',
  },
  warning: {
    Icon: ShieldAlert,
    panel: 'border-warning-border bg-warning-subtle',
    divider: 'border-warning-border',
    ink: 'text-warning-text',
  },
  rate_limited: {
    Icon: Clock,
    panel: 'border-warning-border bg-warning-subtle',
    divider: 'border-warning-border',
    ink: 'text-warning-text',
  },
  not_found: {
    Icon: SearchX,
    panel: 'border-error-border bg-error-subtle',
    divider: 'border-error-border',
    ink: 'text-error-text',
  },
  error: {
    Icon: CircleAlert,
    panel: 'border-error-border bg-error-subtle',
    divider: 'border-error-border',
    ink: 'text-error-text',
  },
};

const NOT_FOUND_CHECKLIST = [
  'Các ký tự đầu và hai chữ số năm (ví dụ: AS26)',
  'Dấu gạch nối và hai nhóm 3 chữ số (ví dụ: 482-907)',
  'Các ký tự dễ nhầm lẫn như số 0 và chữ O',
];

function getSummary(result) {
  if (result.status === 'verified') {
    const { codeRevokedAt, certificates } = result.data;
    const revokedCount = certificates.filter((item) => item.revokedAt).length;

    if (codeRevokedAt) {
      return {
        tone: 'warning',
        title: 'Mã chứng chỉ đã bị thu hồi',
        lead: `Mã chứng chỉ này đã bị thu hồi vào ngày ${formatDate(codeRevokedAt)} và không còn hiệu lực. Liên hệ ban tổ chức để biết thêm.`,
      };
    }

    if (certificates.length > 0 && revokedCount === certificates.length) {
      return {
        tone: 'warning',
        title: 'Chứng chỉ đã bị thu hồi',
        lead: 'Chứng chỉ gắn với mã này đã bị thu hồi và không còn hiệu lực. Liên hệ ban tổ chức để biết thêm.',
      };
    }

    if (revokedCount > 0) {
      return {
        tone: 'warning',
        title: 'Có chứng chỉ đã bị thu hồi',
        lead: 'Mã chứng chỉ còn hiệu lực, nhưng một số chứng chỉ bên dưới đã bị thu hồi.',
      };
    }

    return {
      tone: 'valid',
      title: 'Chứng chỉ hợp lệ',
      lead: 'Mã số khớp với chứng chỉ do ban tổ chức cấp.',
    };
  }

  if (result.status === 'not_found') {
    return {
      tone: 'not_found',
      title: 'Không tìm thấy chứng chỉ',
      lead: result.message,
    };
  }

  if (result.status === 'rate_limited') {
    return {
      tone: 'rate_limited',
      title: 'Bạn thao tác quá nhanh',
      lead: result.message,
    };
  }

  return {
    tone: 'error',
    title: 'Không thể xác minh lúc này',
    lead: result.message,
  };
}

/** Outcome of a lookup. `result` is what verifyCertificate() resolved to. */
function VerifyResult({ result, headingRef }) {
  const { tone, title, lead } = getSummary(result);
  const { Icon, panel, divider, ink } = TONE_STYLES[tone];
  const data = result.status === 'verified' ? result.data : null;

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

      {result.status === 'not_found' && (
        <ul className="ml-9 flex list-disc flex-col gap-1 pl-4 text-body2 text-foreground">
          {NOT_FOUND_CHECKLIST.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      )}

      {data && (
        <>
          <dl className={cn('grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 border-t pt-4', divider)}>
            {[
              ['Họ và tên', data.fullName],
              ['Mã chứng chỉ', data.code, 'font-mono'],
              ['Kỳ thi', `${data.examName} · ${data.year}`],
              ['Vòng thi', data.roundName],
              ['Ngày cấp mã', formatDate(data.codeIssuedAt)],
              ...(data.codeRevokedAt ? [['Ngày thu hồi', formatDate(data.codeRevokedAt)]] : []),
            ].map(([term, value, valueClass]) => (
              <div key={term} className="col-span-2 grid grid-cols-subgrid items-baseline">
                <dt className="text-body2 text-foreground">{term}</dt>
                <dd className={cn('text-subtitle1 text-foreground', valueClass)}>{value}</dd>
              </div>
            ))}
          </dl>

          {data.certificates.length > 0 && (
            <div className={cn('flex flex-col gap-3 border-t pt-4', divider)}>
              <h3 className="text-subtitle2 text-foreground">
                Chứng chỉ gắn với mã này ({data.certificates.length})
              </h3>
              <ul className="flex flex-col gap-3">
                {data.certificates.map((cert, index) => {
                  const isRevoked = Boolean(data.codeRevokedAt || cert.revokedAt);
                  const badgeLabel = cert.revokedAt
                    ? `Đã thu hồi · ${formatDate(cert.revokedAt)}`
                    : data.codeRevokedAt
                      ? 'Mã đã thu hồi'
                      : 'Hợp lệ';

                  return (
                    <li
                      key={`${cert.subjectName}-${cert.awardName}-${cert.issuedAt}-${index}`}
                      className="flex flex-wrap items-start justify-between gap-3 rounded-md border border-divider bg-card p-4"
                    >
                      <div className="flex flex-col gap-1">
                        <span className="text-subtitle1 text-foreground">
                          {cert.subjectName}
                          {cert.awardName ? ` · ${cert.awardName}` : ''}
                        </span>
                        <span className="text-body2 text-muted-foreground">
                          Cấp ngày {formatDate(cert.issuedAt)}
                        </span>
                      </div>
                      <span
                        className={cn(
                          'inline-flex items-center rounded-sm border px-2 py-0.5 text-caption font-medium',
                          isRevoked
                            ? 'border-warning-border bg-warning-subtle text-warning-text'
                            : 'border-success-border bg-success-subtle text-success-text',
                        )}
                      >
                        {badgeLabel}
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </>
      )}
    </section>
  );
}

export default VerifyResult;
