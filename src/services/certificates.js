// Client for the certification API: POST /api/public/verify (BR-78).
// Contract: certification/docs/API_XAC_MINH_CHUNG_CHI.md.

const VERIFY_PATH = '/api/public/verify';

function getVerifyEndpoint() {
  const base = (import.meta.env.VITE_API_URL ?? '').trim().replace(/\/+$/, '');
  if (!base) return VERIFY_PATH;
  return base.endsWith(VERIFY_PATH) ? base : `${base}${VERIFY_PATH}`;
}

function parseRetryAfter(headerValue) {
  if (!headerValue) return undefined;
  const seconds = Number.parseInt(headerValue, 10);
  return Number.isFinite(seconds) && seconds > 0 ? seconds : undefined;
}

function isVerifyPayload(body) {
  return (
    body !== null &&
    typeof body === 'object' &&
    typeof body.code === 'string' &&
    typeof body.fullName === 'string' &&
    Array.isArray(body.certificates)
  );
}

/**
 * Verifies a certificate code against POST /api/public/verify.
 *
 * @param {{ code: string, captchaToken?: string }} params
 * @returns {Promise<
 *   | {
 *       status: 'verified',
 *       data: {
 *         code: string,
 *         fullName: string,
 *         examName: string,
 *         year: number,
 *         roundName: string,
 *         codeIssuedAt: string,
 *         codeRevokedAt: string | null,
 *         certificates: Array<{
 *           subjectName: string,
 *           awardName: string,
 *           issuedAt: string,
 *           revokedAt: string | null,
 *         }>,
 *       },
 *     }
 *   | { status: 'not_found', message: string }
 *   | { status: 'invalid', message: string, fieldErrors?: { code?: string } }
 *   | { status: 'rate_limited', message: string, retryAfterSeconds?: number }
 *   | { status: 'error', message: string }
 * >}
 */
export async function verifyCertificate({ code, captchaToken }) {
  const payload = { code: String(code ?? '').trim() };
  if (captchaToken) payload.captchaToken = captchaToken;

  let response;
  try {
    response = await fetch(getVerifyEndpoint(), {
      method: 'POST',
      credentials: 'omit',
      cache: 'no-store',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    });
  } catch {
    return {
      status: 'error',
      message: 'Không kết nối được tới máy chủ xác minh. Vui lòng kiểm tra mạng và thử lại.',
    };
  }

  const body = await response.json().catch(() => null);

  if (response.ok) {
    if (isVerifyPayload(body)) {
      return { status: 'verified', data: body };
    }
    return {
      status: 'error',
      message: 'Phản hồi từ máy chủ xác minh không hợp lệ. Vui lòng thử lại sau.',
    };
  }

  const serverMessage = typeof body?.message === 'string' ? body.message : '';

  if (response.status === 404) {
    return {
      status: 'not_found',
      message:
        serverMessage ||
        'Không tìm thấy chứng chỉ với mã này. Vui lòng kiểm tra lại mã in trên chứng chỉ.',
    };
  }

  if (response.status === 400) {
    return {
      status: 'invalid',
      message: serverMessage || 'Dữ liệu gửi lên không hợp lệ.',
      ...(body?.fieldErrors && typeof body.fieldErrors === 'object'
        ? { fieldErrors: body.fieldErrors }
        : {}),
    };
  }

  if (response.status === 429) {
    const retryAfterSeconds = parseRetryAfter(response.headers.get('Retry-After'));
    return {
      status: 'rate_limited',
      message:
        serverMessage ||
        (retryAfterSeconds
          ? `Bạn thao tác quá nhanh. Vui lòng thử lại sau ${retryAfterSeconds} giây.`
          : 'Bạn thao tác quá nhanh. Vui lòng thử lại sau.'),
      retryAfterSeconds,
    };
  }

  return {
    status: 'error',
    message: serverMessage || 'Lỗi máy chủ. Vui lòng thử lại sau.',
  };
}
