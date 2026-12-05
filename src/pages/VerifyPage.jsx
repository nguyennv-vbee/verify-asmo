import { useEffect, useRef, useState } from 'react';
import Section from '@/components/common/Section';
import CertificateGuide from '@/components/verify/CertificateGuide';
import DemoData from '@/components/verify/DemoData';
import VerifyForm from '@/components/verify/VerifyForm';
import VerifyResult from '@/components/verify/VerifyResult';
import { verifyCertificate } from '@/services/certificates';

const EMPTY = { code: '', name: '' };

function VerifyPage() {
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const codeRef = useRef(null);
  const nameRef = useRef(null);
  const resultHeadingRef = useRef(null);

  // Move keyboard and screen-reader focus to the outcome (it is below the fold on phones).
  useEffect(() => {
    if (result) resultHeadingRef.current?.focus();
  }, [result]);

  const handleChange = (next) => {
    setValues(next);
    setErrors({});
    setResult(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const nextErrors = {
      ...(!values.code.trim() && { code: 'Nhập mã số in trên giấy khen.' }),
      ...(!values.name.trim() && { name: 'Nhập họ và tên thí sinh.' }),
    };
    setErrors(nextErrors);
    if (nextErrors.code) return codeRef.current?.focus();
    if (nextErrors.name) return nameRef.current?.focus();

    setLoading(true);
    setResult(null);
    try {
      setResult(await verifyCertificate(values));
    } finally {
      setLoading(false);
    }
  };

  return (
    <Section containerClassName="grid items-start gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-overline text-muted-foreground uppercase">ASMO · Xác thực giấy khen</p>
          <h1 className="text-brand-dark">Tra cứu giấy khen</h1>
          <p className="text-body1 text-muted-foreground">
            Nhập mã số in trên giấy khen và họ tên thí sinh để kiểm tra giấy khen có phải do ASMO
            cấp hay không.
          </p>
        </div>

        <VerifyForm
          values={values}
          errors={errors}
          loading={loading}
          onChange={handleChange}
          onSubmit={handleSubmit}
          codeRef={codeRef}
          nameRef={nameRef}
        />

        {result && <VerifyResult result={result} headingRef={resultHeadingRef} />}
      </div>

      <div className="flex flex-col gap-6">
        <CertificateGuide />
        <DemoData onPick={handleChange} />
      </div>
    </Section>
  );
}

export default VerifyPage;
