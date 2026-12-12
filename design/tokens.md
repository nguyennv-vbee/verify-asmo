# Tokens của trang tra cứu

Reference không đo được (xem `reference/REFERENCE.md`) và chỉ được học về luồng, nên bảng này ghi **token đã dùng** và giá trị đo trên trang đã dựng (Edge, 1440px và 390px).

| Phần tử | Thuộc tính | Token trong `styles/` | Class | Đo được |
|---|---|---|---|---|
| H1 | cỡ / dòng / đậm | `TYPOGRAPHY.H1` | `h1` | 40px / 48px / 700 |
| H1 | màu | `COLOR.secondary` | `text-brand-dark` | rgb(0, 56, 122) |
| Dòng nhãn trên H1 | chữ | `TYPOGRAPHY.OVERLINE`, `COLOR.subText` | `text-overline text-muted-foreground` | – |
| Đoạn dẫn, gợi ý | chữ | `TYPOGRAPHY.BODY1` / `BODY2`, `COLOR.subText` | `text-body1` / `text-body2` | dòng dài nhất 536px |
| Thẻ form, thẻ hướng dẫn | bo góc / bóng / đệm | `CARD_RADIUS`, `BOX_SHADOW`, `SPACING[6]` | `rounded-card shadow-card p-6` | 12px / 0 4px 24px / 24px |
| Ô nhập | cao / chữ / bo góc / viền | `INPUT_SIZE.LARGE`, `INPUT_RADIUS`, `COLOR.border` | `<Input size="lg">` | 48px / 16px / 8px |
| Ô mã số | font | `FONT_FAMILY.MONO` | `font-mono` | – |
| Nút Tra cứu | cao / chữ / nền / chữ | `BUTTON_SIZE.LARGE`, `COLOR.primary`, `COLOR.white` | `<Button size="lg">` | 48px / 16px |
| Nút Điền thử | cao | `BUTTON_SIZE.SMALL` | `<Button size="sm" variant="outlined" color="info">` | 32px |
| Khối kết quả | nền / viền / tiêu đề | `LINEAR_COLOR.{success,error,warning}` | `bg-*-subtle border-*-border text-*-text` | – |
| Khối demo | nền / viền / tiêu đề | `LINEAR_COLOR.info` | `bg-info-subtle border-info-border text-info-text` | – |
| Icon kết quả | cỡ | `ICON_SIZE.LG` | `size-(--icon-lg)` | 24px |
| Hai cột | điểm đổi bố cục | `BREAKPOINTS.MD` | `md:grid-cols-2` | – |
| Khoảng giữa hai cột | gap | `SPACING[10]` / `[12]` / `[16]` | `gap-10 md:gap-12 lg:gap-16` | – |
| Kết quả hiện ra | thời lượng / easing | `MOTION_DURATION.BASE`, `MOTION_EASING.ENTER` | `duration-(--duration-base) ease-enter` | – |

Token thêm ngày 2026-12-05: `COLOR.blueLightest`, `blueBright`, `blueMedium`, `blueMid`, `blueDark`, `blueDarkest` (xem `decisions.md`). Contrast của mọi cặp chữ/nền: xem `style.md` mục 2.
