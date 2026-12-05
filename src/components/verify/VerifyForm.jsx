import { LoaderCircle, Search } from 'lucide-react';
import Field from '@/components/common/Field';
import { Button } from '@/components/ui/button';

/** The two lookup fields. State lives in the page so the demo list can fill them in. */
function VerifyForm({ values, errors, loading, onChange, onSubmit, codeRef, nameRef }) {
  const set = (key) => (event) => onChange({ ...values, [key]: event.target.value });

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex flex-col gap-6 rounded-card bg-card p-6 shadow-card"
    >
      <Field
        ref={codeRef}
        label="Mã số giấy khen"
        hint="Gõ đúng như in trên giấy khen, kể cả chữ hoa và dấu gạch nối."
        error={errors.code}
        size="lg"
        name="code"
        value={values.code}
        onChange={set('code')}
        placeholder="Ví dụ: ASMO-2026-00123"
        className="[&_input]:font-mono"
        autoComplete="off"
        autoCapitalize="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <Field
        ref={nameRef}
        label="Họ và tên thí sinh"
        hint="Gõ đủ họ tên, có dấu tiếng Việt, đúng chữ hoa chữ thường."
        error={errors.name}
        size="lg"
        name="name"
        value={values.name}
        onChange={set('name')}
        placeholder="Ví dụ: Nguyễn Văn Đức"
        autoComplete="off"
        autoCorrect="off"
        spellCheck={false}
      />
      <Button type="submit" size="lg" disabled={loading} className="w-full">
        {loading ? <LoaderCircle className="animate-spin motion-reduce:animate-none" /> : <Search />}
        {loading ? 'Đang tra cứu…' : 'Tra cứu'}
      </Button>
    </form>
  );
}

export default VerifyForm;
