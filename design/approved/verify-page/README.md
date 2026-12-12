# Trang tra cứu giấy khen

- Thư viện UI: shadcn/ui + Tailwind v4, theme từ `src/styles/theme.js`.
- Mã nguồn (không sao chép vào đây để tránh hai bản lệch nhau):
  - `src/pages/VerifyPage.jsx`: trạng thái form, kiểm tra bỏ trống, chuyển focus.
  - `src/components/verify/VerifyForm.jsx`, `VerifyResult.jsx`, `CertificateGuide.jsx`, `DemoData.jsx`.
  - `src/components/common/Field.jsx`.
  - `src/services/certificates.js`: **dữ liệu demo**, chưa có backend.
- Token đã dùng: xem `design/tokens.md`.
- Trạng thái và ảnh (desktop 1440 / mobile 390): `idle`, `empty-error`, `valid`, `not-found`, `revoked`. Ảnh `idle` chụp lại ngày 2026-12-05 với màu xanh; bốn trạng thái còn lại là ảnh cũ (nút Tra cứu còn màu vàng).
- A11y: xem `design/reviews/verify-page-r2.md`.
- `VerifyResult` nhận `result` đúng dạng `verifyCertificate()` trả về: `{ valid: true, certificate }` hoặc `{ valid: false, reason: 'not_found' | 'revoked' }`.
