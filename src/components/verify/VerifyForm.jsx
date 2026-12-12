import { LoaderCircle, Search } from 'lucide-react';
import Field from '@/components/common/Field';
import { Button } from '@/components/ui/button';

/** Lookup form: certificate code + optional Cloudflare Turnstile captcha. */
function VerifyForm({ code, errors, loading, captcha, onChange, onSubmit, codeRef }) {
  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-6 rounded-card bg-card p-6 shadow-card"
    >
      <Field
        ref={codeRef}
        label="Mã số giấy khen"
        hint="Ví dụ: AS26-482-907. Không phân biệt chữ hoa/thường, giữ nguyên dấu gạch nối."
        error={errors.code}
        size="lg"
        name="code"
        value={code}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Ví dụ: AS26-482-907"
        maxLength={40}
        className="[&_input]:font-mono"
        autoComplete="off"
        autoCapitalize="characters"
        autoCorrect="off"
        spellCheck={false}
      />

      {captcha.enabled && (
        <div className="flex flex-col gap-2">
          <span className="text-label text-foreground">Xác minh bạn không phải máy</span>
          {/* Reserved height so the widget loading in does not shift the submit button. */}
          <div ref={captcha.containerRef} className="min-h-16" />
          {(captcha.failed || errors.captcha) && (
            <p role="alert" className="text-body2 text-error-text">
              {errors.captcha ?? 'Không tải được captcha. Kiểm tra mạng rồi tải lại trang.'}
            </p>
          )}
        </div>
      )}

      <Button type="submit" size="lg" disabled={loading || !captcha.ready} className="w-full">
        {loading ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <Search />}
        {loading ? 'Đang tra cứu…' : 'Tra cứu'}
      </Button>
    </form>
  );
}

export default VerifyForm;
