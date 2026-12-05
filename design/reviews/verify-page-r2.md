# Review trang tra cứu – vòng 2

Cùng cách chụp như vòng 1, sau khi sửa hai điểm.

| Tiêu chí | Điểm | Bằng chứng |
|---|---|---|
| Typography | 9 | H1 40/48/700 Geist; nhãn 14px; gợi ý 14px; mã số Geist Mono; 5 cỡ chữ trên màn |
| Spacing | 9 | đệm thẻ 24px; nhãn–ô–gợi ý 8px; giữa hai ô 24px; giữa khối 24–32px; giữa cột 64px |
| Color | 9 | vàng chỉ ở nút Tra cứu, mục menu đang chọn và nhãn mã số; kết quả dùng `LINEAR_COLOR`; mọi cặp chữ/nền ≥ 4.88 |
| Layout | 9 | hai cột bằng nhau từ 768px, một cột trên mobile; không tràn ngang ở 390px; nhãn mã số không còn đè chữ |
| Motion | 9 | kết quả mờ dần + trượt 250ms; nút có trạng thái đang tải; tắt khi reduced-motion |

Figma P1–P7: P1 ✅ P2 ✅ P3 ✅ P4 ✅ P5 ✅ P6 ✅ P7 ✅

A11y: ✅ nhãn gắn với ô; lỗi và gợi ý nối `aria-describedby`; bỏ trống thì focus về ô lỗi đầu tiên; sau khi tra cứu focus chuyển tới tiêu đề kết quả (đã kiểm bằng script); vùng bấm nhỏ nhất 32px; kết quả không chỉ dựa vào màu. Chưa thử với trình đọc màn hình thật.

Hành vi (cả hai kích thước): sai hoa/thường, thiếu dấu, thiếu gạch nối, thừa dấu cách giữa tên → "Không tìm thấy"; dấu cách đầu/cuối → vẫn hợp lệ; không có lỗi console.

Kết luận: ĐẠT
