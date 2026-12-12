import { useEffect, useRef, useState } from 'react';
import Section from '@/components/common/Section';
import CertificateGuide from '@/components/verify/CertificateGuide';
import VerifyForm from '@/components/verify/VerifyForm';
import VerifyResult from '@/components/verify/VerifyResult';
import { useTurnstile } from '@/hooks/useTurnstile';
import { verifyCertificate } from '@/services/certificates';

function VerifyPage() {
  const [code, setCode] = useState('');
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const codeRef = useRef(null);
  const resultHeadingRef = useRef(null);
  const captcha = useTurnstile();

  // Move keyboard and screen-reader focus to the outcome (it is below the fold on phones).
  useEffect(() => {
    if (result) resultHeadingRef.current?.focus();
  }, [result]);

  const handleChange = (nextCode) => {
    setCode(nextCode);
    setErrors({});
    setResult(null);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!code.trim()) {
      setErrors({ code: 'Vui lòng nhập mã chứng chỉ.' });
      setResult(null);
      codeRef.current?.focus();
      return;
    }

    setErrors({});
    setLoading(true);
    setResult(null);
    try {
      const outcome = await verifyCertificate({ code, captchaToken: captcha.token });
      if (outcome.status === 'invalid') {
        const codeError = outcome.fieldErrors?.code;
        if (codeError) {
          setErrors({ code: codeError });
          codeRef.current?.focus();
        } else if (outcome.message.toLowerCase().includes('captcha')) {
          if (captcha.enabled) setErrors({ captcha: outcome.message });
          else setResult(outcome);
        } else if (outcome.message.toLowerCase().includes('mã chứng chỉ')) {
          setErrors({ code: outcome.message });
          codeRef.current?.focus();
        } else {
          setResult(outcome);
        }
      } else {
        setResult(outcome);
      }
    } finally {
      setLoading(false);
      // Turnstile tokens are single use: always reset after every attempt.
      captcha.reset();
    }
  };

  return (
    <Section containerClassName="grid items-start gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
      <div className="flex flex-col gap-8">
        <div className="flex flex-col gap-4">
          <p className="text-overline text-muted-foreground uppercase">ASMO · Xác thực giấy khen</p>
          <h1 className="text-brand-dark">Tra cứu giấy khen</h1>
          <p className="text-body1 text-muted-foreground">
            Nhập mã số in trên giấy khen để kiểm tra giấy khen có phải do ban tổ chức ASMO cấp hay
            không.
          </p>
        </div>

        <VerifyForm
          code={code}
          errors={errors}
          loading={loading}
          captcha={captcha}
          onChange={handleChange}
          onSubmit={handleSubmit}
          codeRef={codeRef}
        />

        {result && <VerifyResult result={result} headingRef={resultHeadingRef} />}
      </div>

      <div className="flex flex-col gap-6">
        <CertificateGuide />
      </div>
    </Section>
  );
}

export default VerifyPage;
