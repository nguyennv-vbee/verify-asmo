# Review trang tra cứu – vòng 3 (đổi màu thương hiệu sang trắng và xanh)

Chụp bằng Chrome headless ở 1440px và 390px, trạng thái `idle`, cùng trang `/style-guide`. Chỉ đổi màu; typography, spacing, layout, motion không đổi so với vòng 2. Các trạng thái `valid`, `not-found`, `revoked`, `empty-error` không chụp lại (chúng dùng `LINEAR_COLOR`, không đổi; riêng nút Tra cứu trong các ảnh cũ vẫn màu vàng).

| Tiêu chí | Điểm | Bằng chứng |
|---|---|---|
| Typography | 9 | không đổi so với vòng 2 |
| Spacing | 9 | không đổi so với vòng 2 |
| Color | 9 | không còn màu vàng; `COLOR.primary` chỉ ở nút Tra cứu, mục menu đang chọn và nhãn mã số; chữ trắng trên primary 9.37; tiêu đề `COLOR.secondary` trên nền 10.71; mục menu đang chọn 5.40; `npm run styles:check` 69/69 |
| Layout | 9 | không đổi so với vòng 2; không tràn ngang ở 390px |
| Motion | 9 | không đổi so với vòng 2 |

Figma P1–P7: P1 ✅ P2 ✅ P3 ✅ P4 ✅ P5 ✅ P6 ✅ P7 ✅

A11y: ✅ mọi cặp chữ/nền đạt AA (xem `style.md` mục 2); focus ring `COLOR.primary` đạt 8.82 trên nền trang. Trạng thái hover/active/focus của nút chưa xem bằng mắt, chỉ kiểm bằng `styles:check`.

Kết luận: ĐẠT
