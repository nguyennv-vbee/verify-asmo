# verify-asmo

Vite + React (JavaScript) + Tailwind CSS v4 + shadcn/ui (Radix).

## Lệnh

| Lệnh | Việc làm |
|---|---|
| `npm run dev` | Chạy dev server (tự sinh lại `src/styles/theme.css` trước) |
| `npm run build` | Build production vào `dist/` (cũng sinh lại theme.css) |
| `npm run preview` | Xem bản build |
| `npm run lint` | Oxlint |
| `npm run theme:css` | Sinh `src/styles/theme.css` từ `src/styles/theme.js` |
| `npm run styles:check` | Kiểm tra hệ thống style: định dạng, contrast WCAG AA, kích thước, theme |

## Backend tra cứu giấy khen

Người tra cứu nhập **mã số in trên giấy khen** và **họ tên thí sinh**; chỉ khi cả hai khớp mới trả về thông tin giấy khen.

```
api/verify.js             Vercel Function: POST /api/verify
api/_lib/verify-handler.js  Luồng xử lý (kiểm tra đầu vào, giới hạn số lần thử, so khớp)
api/_lib/normalize.js     Làm sạch đầu vào (chỉ cắt khoảng trắng đầu/cuối)
api/_lib/db.js            Truy vấn Postgres
db/schema.sql             Bảng certificates, verify_attempts
scripts/import-certificates.mjs  Nạp danh sách giấy khen từ CSV
tests/                    npm test
```

**Gọi API**

```
POST /api/verify
Content-Type: application/json
{ "code": "ASMO-2026-00123", "name": "Nguyễn Văn Đức" }
```

| Trả về | Nghĩa |
|---|---|
| `200 { valid: true, certificate: { code, fullName, award, contest, issuedOn } }` | Mã và họ tên khớp |
| `200 { valid: false, reason: "not_found" }` | Mã **hoặc** tên không đúng từng ký tự (không nói rõ cái nào, để không dò được mã) |
| `200 { valid: false, reason: "revoked" }` | Khớp nhưng giấy khen đã bị thu hồi |
| `400 { error: "invalid_input" }` | Thiếu mã/tên, hoặc quá ngắn/dài |
| `429 { error: "too_many_attempts" }` | Tra sai 10 lần trong 10 phút từ cùng một IP |

Mã và họ tên **phải gõ đúng từng ký tự như in trên giấy khen**: chữ hoa/thường, dấu tiếng Việt, dấu cách, gạch nối. Sai một ký tự là không tra được. Chỉ bỏ qua khoảng trắng ở đầu và cuối ô nhập.

**Cài đặt**

1. Tạo một database Postgres (Neon, Supabase, Vercel Postgres…), chép `.env.example` thành `.env` rồi điền `DATABASE_URL` và `IP_HASH_SALT`. Đặt hai biến này trên Vercel nữa.
2. Chuẩn bị file CSV (UTF-8) với dòng tiêu đề `code,full_name,award,contest,issued_on` (`issued_on` dạng `YYYY-MM-DD`; `contest`, `issued_on` có thể để trống). `code` và `full_name` phải ghi **đúng từng ký tự như in trên giấy khen**, vì người tra cứu phải gõ khớp hoàn toàn.
3. `npm run certs:import -- duong/dan/file.csv`: tự tạo bảng rồi nạp dữ liệu. Nạp lại file đã sửa sẽ cập nhật theo mã.
4. `npm run dev:api` để chạy cả giao diện lẫn `/api` ở máy (`npm run dev` chỉ chạy giao diện).

Thu hồi một giấy khen: `update certificates set revoked_at = now() where code = 'ASMO-2026-00123';` (mã đúng như in trên giấy khen).

File CSV và `.env` đã nằm trong `.gitignore`; không commit dữ liệu thí sinh.

## Cấu trúc

```
src/
  styles/            Nguồn sự thật duy nhất cho giao diện
    color.js         Màu: COLOR, thang độ mờ, màu trạng thái nút
    config.js        Layout, breakpoint, spacing, typography, bo góc, shadow, size nút/input, z-index, motion
    theme.js         Ánh xạ sang shadcn/Tailwind + toCssVariables()
    theme.css        SINH TỰ ĐỘNG từ theme.js, không sửa tay
  components/
    ui/              Component shadcn (button, input…), đã nối vào token
    common/          Component dùng chung (Container, Section)
    layout/          Header, footer
  layouts/           Layout của route (MainLayout)
  pages/             Mỗi trang một file (HomePage, StyleGuidePage, NotFoundPage)
  routes/            Cấu hình react-router
  constants/         Hằng số (ROUTES…)
  hooks/             Custom hooks
  services/          Gọi API
  lib/utils.js       cn(): gộp class, đã biết các thang tùy chỉnh của theme
  assets/            Ảnh, icon
scripts/             Sinh theme.css và kiểm tra style
```

Alias `@` trỏ tới `src/` (vd `import { Button } from '@/components/ui/button'`).

## Quy tắc style

- Sửa giá trị ở `src/styles/color.js` / `config.js`, không sửa `theme.css`.
- Không viết cứng mã màu hay px trong component. Dùng class Tailwind sinh từ token:
  - màu: `bg-primary`, `text-brand-dark`, `text-muted-foreground`, `border-input`, `bg-success-subtle`…
  - chữ: `text-h1` … `text-h6`, `text-subtitle1/2`, `text-body1/2`, `text-caption`, `text-overline` (thêm `uppercase`), `text-label`
  - bo góc: `rounded-button`, `rounded-input`, `rounded-card`; shadow: `shadow-card`, `shadow-sm/md/lg`
  - spacing: thang Tailwind mặc định (`p-4` = 16px = `SPACING[4]`)
  - layout: `max-w-page`, `h-(--header-height)`, `z-(--z-modal)`…
- Trong shadcn/ui, `secondary` là nền phụ nhạt; màu brand indigo là `brand-dark`.
- `<Button variant="contained|outlined|text|gradient|link" color="primary|secondary|success|error|warning|info|dark" size="sm|md|lg|icon-sm|icon|icon-lg">`.
  Tên variant gốc của shadcn (`default`, `outline`, `ghost`, `destructive`) vẫn dùng được.
- `<Input size="sm|md|lg">` cao bằng nút cùng size.
- Sau `npx shadcn@latest add <component>`: đổi giá trị viết cứng (vd `z-50` → `z-(--z-dropdown)`, `rounded-lg` → `rounded-button`) rồi chạy `npm run styles:check`.

Xem trực quan tất cả token tại `/style-guide`.
