# Nhật ký quyết định

- **Chỉ học cách tra cứu của JHU, không học giao diện.** Người dùng yêu cầu: giao diện JHU xấu, thiết kế theo hệ thống của dự án. Vì vậy không có ảnh/số đo reference; review chấm theo `style.md`.
- **Không chụp được trang JHU.** Trang chặn trình duyệt tự động; không tìm cách vượt qua.
- **So khớp đúng từng ký tự** (hoa/thường, dấu tiếng Việt, gạch nối, dấu cách giữa các từ). Người dùng yêu cầu. Ngoại lệ giữ lại: dấu cách ở đầu/cuối ô và cách mã hóa dấu (NFC), vì người gõ không nhìn thấy.
- **Chưa có backend.** Người dùng yêu cầu chỉ làm giao diện với dữ liệu giả; tra cứu chạy trong trình duyệt (`src/services/certificates.js`). Bản backend đã viết nằm ở nhánh `feat/verify-api`.
- **Vị trí mã số trên giấy khen ("góc trên bên phải") là giả định**, cần đổi theo mẫu giấy khen thật.
- **Chưa cài Select, Checkbox/Radio, Dialog** dù GATE 2 liệt kê: chưa trang nào cần; ghi trong `components/INDEX.md`.
- **`approved/` không chứa bản sao mã nguồn**, chỉ trỏ tới file trong `src/` để tránh hai bản lệch nhau.
- **Sửa `scripts/check-styles.mjs`**: trên Windows nó báo sai chính các file trong `src/styles` là "viết cứng" vì so đường dẫn `/` với `\`.
- **2026-12-05 – Đổi màu thương hiệu sang trắng và xanh, bỏ vàng.** Người dùng yêu cầu: `COLOR.primary` = xanh `#213F9A`, bỏ màu vàng, thêm dải xanh sáng→tối vào `color.js` (`COLOR.blueLightest` … `blueDarkest`). Thang `COLOR.yellow` đổi thành `COLOR.blue`.
- **2026-12-05 – Bỏ indigo, `COLOR.secondary` = `COLOR.blueDarkest`.** Diễn giải của agent (người dùng chỉ nói bỏ vàng): để trang chỉ còn trắng và xanh, màu tối thương hiệu (tiêu đề, nút secondary) lấy màu tối nhất của dải xanh; thang `COLOR.indigo` đổi thành `COLOR.navy`. Focus ring dùng `COLOR.primary`.
- **2026-12-05 – Chữ trên nút success/warning đổi sang `COLOR.text`.** Navy mới chỉ đạt 3.81:1 trên nền xanh lá/cam (indigo cũ đạt AA), `COLOR.text` đạt 5.21 / 5.25.
- **2026-12-05 – Nút primary hover/active tối dần** (như `info`, `error`) thay vì sáng dần như khi còn vàng, để chữ trắng luôn đạt AA.
