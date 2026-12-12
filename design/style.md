# Style Guide – verify-asmo

Giá trị nằm ở `src/styles/` (`color.js`, `config.js`, `theme.js`); file này chỉ ghi **quy tắc dùng**.
Thư viện UI: shadcn/ui (Radix) + Tailwind v4. Class Tailwind sinh từ `theme.js` qua `src/styles/theme.css`.

## 1. Định hướng thẩm mỹ
- Đáng tin, rõ ràng, trang trọng, gọn, mát.
- Người dùng: phụ huynh, nhà trường, đơn vị tuyển sinh cần kiểm tra một giấy khen. Họ vào trang để làm một việc và cần câu trả lời dứt khoát.
- Điều CẤM:
  - Bắt chước giao diện trang tham chiếu (JHU). Chỉ học cách tra cứu của họ.
  - Gradient trang trí, hero căn giữa kèm 3 thẻ tính năng, emoji làm icon.
  - Màu hoặc cỡ chữ viết cứng trong component; class màu mặc định của Tailwind (`bg-blue-500`…).
  - Hai nút chính cạnh nhau; `COLOR.primary` cho thứ không phải hành động chính.
  - Thông báo kết quả chỉ phân biệt bằng màu (luôn có icon và tiêu đề bằng chữ).

## 2. Màu sắc
- Nền trang `COLOR.background`; bề mặt (thẻ, header, footer) `COLOR.white`.
- Chữ chính `COLOR.text`; chữ phụ `COLOR.subText`; tiêu đề trang `COLOR.secondary` (class `text-brand-dark`).
- Hai màu đặc trưng: trắng (`COLOR.white`) và xanh (`COLOR.primary`). Không dùng màu vàng.
- `COLOR.primary` (xanh) chỉ dùng cho nút hành động chính và điểm đánh dấu mã số; chữ trên nền xanh là `COLOR.white`.
- Dải xanh phụ `COLOR.blueLightest` → `COLOR.blueDarkest` (sáng nhất tới tối nhất) dành cho hình minh họa và đồ họa thương hiệu; không dùng làm màu chữ thân bài hay màu nút. `COLOR.blueLightest`, `blueBright`, `blueMedium` không đủ tương phản để đặt chữ trắng lên.
- Chữ trên nút `success` và `warning` là `COLOR.text`.
- Kết quả tra cứu dùng `LINEAR_COLOR`: `success` = hợp lệ, `error` = không tìm thấy, `warning` = đã thu hồi, `info` = ghi chú demo. Nền `*.background`, viền `*.linear`, tiêu đề và icon `*.text`, nội dung `COLOR.text`.
- Tỉ lệ: khoảng 80% nền trắng và trung tính, 15% chữ và xanh đậm (`COLOR.secondary`), 5% xanh `COLOR.primary`.
- Cặp đã kiểm tra contrast (WCAG AA cần ≥ 4.5):

| Chữ | Nền | Tỉ lệ |
|---|---|---|
| `COLOR.text` | `COLOR.background` | 14.62 |
| `COLOR.secondary` | `COLOR.background` | 10.71 |
| `COLOR.subText` | `COLOR.background` / `COLOR.white` | 4.88 / 5.18 |
| `COLOR.white` | `COLOR.primary` | 9.37 |
| `COLOR.secondary` | `COLOR.primary40` (mục menu đang chọn) | 5.40 |
| `COLOR.text` | `COLOR.success` / `COLOR.warning` | 5.21 / 5.25 |
| `COLOR.lightText` (placeholder) | `COLOR.white` | 4.88 |
| `COLOR.textRejected` | `COLOR.white` | 7.06 |
| `LINEAR_COLOR.success.text` | `LINEAR_COLOR.success.background` | 5.09 |
| `LINEAR_COLOR.error.text` | `LINEAR_COLOR.error.background` | 5.77 |
| `LINEAR_COLOR.warning.text` | `LINEAR_COLOR.warning.background` | 5.18 |
| `LINEAR_COLOR.info.text` | `LINEAR_COLOR.info.background` | 5.54 |
| `COLOR.border` (viền input, cần ≥ 3) | `COLOR.white` | 3.50 |

## 3. Typography
- `FONT_FAMILY.BASE` và `HEADING` (Geist) cho mọi chữ; `FONT_FAMILY.MONO` (Geist Mono) chỉ cho mã số giấy khen.
- Thang chữ: `TYPOGRAPHY` (`text-h1` … `text-h6`, `text-subtitle1/2`, `text-body1/2`, `text-caption`, `text-overline`, `text-label`).
- Mỗi trang một `H1`. Tiêu đề thẻ dùng `H5`. Gợi ý và thông báo lỗi của ô nhập dùng `BODY2`, không nhỏ hơn.
- Tối đa 5 cỡ chữ trên một màn. Đoạn văn dài không quá khoảng 75 ký tự một dòng.

## 4. Spacing & Layout
- Đơn vị `SPACING_UNIT`; chỉ dùng các bậc của `SPACING`.
- Khung trang: `CONTAINER_MAX_WIDTH`, lề `CONTAINER_PADDING`, khoảng dọc `SECTION_SPACING` (qua `Container`, `Section`).
- Trang tra cứu: một cột dưới `BREAKPOINTS.MD`, hai cột bằng nhau từ `BREAKPOINTS.MD` trở lên.
- Proximity: nhãn–ô–gợi ý cách nhau `SPACING[2]`; giữa hai ô `SPACING[6]`; giữa các khối trong một cột `SPACING[6]`–`SPACING[8]`; giữa hai cột `SPACING[12]`–`SPACING[16]`.

## 5. Shape & Depth
- Thẻ: `CARD_RADIUS` + `BOX_SHADOW` (`rounded-card shadow-card`), không viền.
- Khối thông báo (kết quả, ghi chú): `CARD_RADIUS`, viền `BORDER_WIDTH.THIN`, không shadow.
- Nút `BUTTON_RADIUS`, ô nhập `INPUT_RADIUS`. Không dùng shadow khác ngoài `BOX_SHADOW` và `ELEVATION`.

## 6. Motion
- Chuyển trạng thái nút/ô nhập: `MOTION_DURATION.FAST` + `MOTION_EASING.STANDARD`.
- Kết quả tra cứu hiện ra: mờ dần và trượt nhẹ lên, `MOTION_DURATION.BASE` + `MOTION_EASING.ENTER`.
- Chỉ animate opacity, transform, màu. Mọi animation tắt khi `prefers-reduced-motion`.

## 7. Iconography & Imagery
- Icon `lucide-react`, nét mảnh, cỡ theo `ICON_SIZE`; luôn đi kèm chữ, `aria-hidden`.
- Hình minh họa giấy khen vẽ bằng token, không dùng ảnh hay logo thật khi chưa có tài sản chính thức.

## 8. Nguyên tắc giao diện
- P1: `H1` và nút "Tra cứu" là điểm nhấn; mỗi màn một nút `contained primary`.
- P2: trang chỉ hỏi hai ô; chi tiết giấy khen chỉ hiện sau khi tra cứu khớp.
- P3: mọi ô nhập dùng `Field`; mọi thông báo dùng cùng cấu trúc icon + tiêu đề + nội dung.
- P4: nút phụ dùng `outlined`; kết quả phân biệt bằng màu, icon và tiêu đề.
- P5: nhãn gắn với ô nhập, lỗi nối bằng `aria-describedby`, focus ring `COLOR.focusRing`, focus chuyển tới kết quả sau khi tra cứu, vùng bấm ≥ 32px.
- P6/P7: theo mục 4; mọi khối bám hai cột của lưới.
- Trạng thái bắt buộc của phần tử tương tác: default, hover, focus, active, disabled, loading (nút gửi), error (ô nhập).
