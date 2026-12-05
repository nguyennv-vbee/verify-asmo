# Reference

**Nguồn:** https://registrar.jhu.edu/academic-records/diplomas/credential-validation/ (do người dùng chỉ định).

**Phạm vi học:** chỉ **cách tra cứu**. Giao diện, màu, chữ, bố cục theo `src/styles/` và `design/style.md` (quyết định của người dùng, xem `design/decisions.md`).

**Ảnh chụp:** không có. Trang chặn trình duyệt tự động (Cloudflare) nên không chụp và không đo được; nội dung dưới đây lấy từ văn bản của trang. Vì chỉ học luồng tra cứu nên không cần số đo hình ảnh.

## Trang tham chiếu có gì

1. Một ô nhập mã số in trên văn bằng, ghi chú cách gõ.
2. Một ô nhập tên như in trên văn bằng (họ chỉ hỏi hai chữ cái đầu).
3. Hình mẫu chỉ chỗ mã số được in trên văn bằng.
4. Không giải thích kết quả hay trường hợp không hợp lệ.

## Section của trang mình

| # | Section | Mục đích | Học từ reference | Component |
|---|---|---|---|---|
| 01 | Tiêu đề + form tra cứu | Nhập mã số và họ tên | Hai ô: mã số + tên, kèm ghi chú cách gõ | `Field`, `Button` → `VerifyForm` |
| 02 | Kết quả | Trả lời hợp lệ / không tìm thấy / đã thu hồi | Không có ở reference; tự thiết kế | `VerifyResult` |
| 03 | Mã số nằm ở đâu | Chỉ chỗ in mã số | Hình mẫu vị trí mã số | `CertificateGuide` |
| 04 | Dữ liệu demo (tạm) | Thử trang khi chưa có backend | Không có | `DemoData`, `Button` |

Khác reference có chủ đích: so khớp **họ tên đầy đủ, đúng từng ký tự** (hoa/thường, dấu, gạch nối) thay vì hai chữ cái đầu.
