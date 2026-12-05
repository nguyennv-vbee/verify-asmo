import { DEMO_CERTIFICATES } from '@/services/certificates';

const SAMPLE_CODE = DEMO_CERTIFICATES[0].code;

/** Shows where the code is printed. The drawing is decorative; the caption carries the information. */
function CertificateGuide() {
  return (
    <figure className="flex flex-col gap-4 rounded-card bg-card p-6 shadow-card">
      <figcaption className="flex flex-col gap-1">
        <h2 className="text-h5">Mã số nằm ở đâu?</h2>
        <p className="text-body2 text-muted-foreground">
          Mã số được in ở góc trên bên phải của giấy khen, ngay dưới viền trang trí.
        </p>
      </figcaption>

      <div aria-hidden="true" className="rounded-md bg-muted p-4">
        <div className="relative flex aspect-4/3 flex-col items-center justify-center gap-3 rounded-sm border-4 border-double border-brand-dark bg-card px-4 pt-12 pb-4">
          <span className="absolute top-3 right-3 rounded-sm bg-primary px-2 py-1 font-mono text-caption text-primary-foreground ring-2 ring-ring ring-offset-2 ring-offset-card">
            {SAMPLE_CODE}
          </span>
          <span className="text-overline text-muted-foreground uppercase">ASMO</span>
          <span className="text-h4 text-brand-dark">Giấy khen</span>
          <span className="h-2 w-1/2 rounded-full bg-secondary" />
          <span className="h-2 w-2/3 rounded-full bg-secondary" />
          <span className="h-2 w-1/3 rounded-full bg-secondary" />
        </div>
      </div>
    </figure>
  );
}

export default CertificateGuide;
