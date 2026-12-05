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
