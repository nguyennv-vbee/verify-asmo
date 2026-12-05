# Component của dự án

Thứ tự ưu tiên khi dựng giao diện: `design/approved/` → danh sách này → thêm variant → tạo mới.

## Đã có

| Component | Đường dẫn | Props / variants | Trạng thái | A11y |
|---|---|---|---|---|
| Button | `src/components/ui/button.jsx` | `variant` contained, outlined, text, gradient, link · `color` primary, secondary, success, error, warning, info, dark · `size` sm, md, lg, icon-sm, icon, icon-lg · `asChild` | hover, focus, active, disabled | focus ring; nút chỉ có icon cần `aria-label` |
| Input | `src/components/ui/input.jsx` | `size` sm, md, lg | hover, focus, error (`aria-invalid`), disabled | luôn dùng kèm nhãn (xem Field) |
| Field | `src/components/common/Field.jsx` | `label`, `hint`, `error` + mọi prop của Input | như Input | nhãn `htmlFor`, gợi ý/lỗi qua `aria-describedby` |
| Container | `src/components/common/Container.jsx` | `className` | – | – |
| Section | `src/components/common/Section.jsx` | `className`, `containerClassName` | – | thẻ `<section>` |
| SiteHeader (Navigation) | `src/components/layout/SiteHeader.jsx` | `NAV_ITEMS` trong file | hover, mục đang chọn | `<nav>`, `NavLink` |
| SiteFooter | `src/components/layout/SiteFooter.jsx` | – | – | `<footer>` |
| Link | `Link` / `NavLink` của `react-router`; kiểu nút: `<Button variant="link">` | – | hover, focus | – |
| Typography | thẻ `h1`–`h6` (kiểu sẵn trong `src/index.css`) + class `text-*` | – | – | giữ đúng thứ tự cấp tiêu đề |
| Icon | `lucide-react` | cỡ `size-(--icon-sm|md|lg)` | – | `aria-hidden` khi đi kèm chữ |
| Card | chưa là component: `rounded-card bg-card p-6 shadow-card` | – | – | – |

Ví dụ:

```jsx
<Field label="Mã số giấy khen" hint="Gõ đúng như in trên giấy khen." error={errors.code} size="lg" />
<Button type="submit" size="lg">Tra cứu</Button>
```

## Chưa cài

Select, Checkbox/Radio, Dialog chưa có vì chưa trang nào cần. Khi cần: `npx shadcn@latest add <tên>`, đổi giá trị viết cứng sang token rồi chạy `npm run styles:check` (xem README).
