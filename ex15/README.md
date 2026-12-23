# Bài 15: Ứng dụng Máy tính bỏ túi đơn giản (Calculator)

## Giới thiệu

Trang mô phỏng một **máy tính bỏ túi** hoạt động thực tế. Trang gồm:

- **Vỏ máy** `div.may-tinh`: rộng 320px, nền `#111827`, bo góc 16px, đổ bóng sâu.
- **Màn hình** `.man-hinh`: nền xanh rêu tối `#022c22`, chữ xanh lá sáng `#4ade80`, phông monospace, căn phải, gồm 2 dòng:
  - `.phep-tinh`: biểu thức đang nhập (ví dụ `12 + 8 × 3`);
  - `.ket-qua`: kết quả cỡ 34px (ví dụ `36`).
- **Bàn phím lưới 4 cột × 5 hàng**:
  - số `0`–`9` và `.` nền `#25313f`, nút `0` kéo dài 2 cột;
  - phép tính `+ — × ÷ % ( )` nền `#0d6efd`;
  - `C` (xóa) nền đỏ `#dc2626`, `=` nền xanh lá `#16a34a`.

## Ảnh giao diện

Máy tính (sau khi bấm `12 + 8 × 3 =`):

![Giao diện bài 15 trên máy tính](images/screenshot.jpg)

Điện thoại (375px), đang nhập `(2 + 3) × 4%`, dòng dưới xem trước kết quả:

![Giao diện bài 15 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex15/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/                     (chỉ chứa ảnh chụp cho README; đề không dùng ảnh)
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header` (`h1` ẩn), `main`, `section.may-tinh` có `aria-label`, `output` cho màn hình (kèm `aria-live="polite"`), `button type="button"` cho từng phím, `footer`.
- `<noscript>`: khi trình duyệt tắt JavaScript, hiện dòng báo các phím không hoạt động thay vì để người dùng bấm mà không thấy phản hồi.
- CSS Grid:
  - `.keypad { display: grid; grid-template-columns: repeat(4, 1fr); grid-auto-rows: 56px; gap: 10px; }`;
  - `.key-zero { grid-column: span 2; }`.
- Flexbox cho màn hình: `flex-direction: column; align-items: flex-end; justify-content: flex-end`.
- **Tính biểu thức an toàn** (không dùng `eval()` hay `new Function()`):
  - `tachToken()` tách chuỗi thành số và dấu; gặp ký tự lạ thì báo lỗi.
  - `tinhBieuThuc()` phân tích đệ quy theo thứ tự ưu tiên: ngoặc → phần trăm → dấu âm → nhân/chia → cộng/trừ.
  - Chia cho 0 và sai cú pháp được bắt bằng `try…catch`.
  - Kết quả làm tròn `toPrecision(12)` nên `0.1 + 0.2` ra `0.3`.
  - Kết quả rất lớn hoặc rất nhỏ được JavaScript viết kèm phần mũ (`1e-7`, `9.9e+23`); `tachToken()` đọc được dạng này nên vẫn tính tiếp được.
- Ủy quyền sự kiện: một `addEventListener('click')` trên `#keypad`, dùng `event.target.closest('.key')` và `data-key` để biết phím nào được bấm.
- Bàn phím thật: `keydown` trên `document` (số, `+ - * x /`, `%`, `( )`, `.` hoặc `,`, Enter hoặc `=`, Backspace, Esc hoặc Delete).
- Biến CSS trong `:root`, `box-sizing: border-box`, `@media (max-width: 360px)`, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)`; viền focus rõ bằng `:focus-visible`.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Vỏ máy `<div class="may-tinh">` rộng 320px, nền `#111827`, bo góc 16px, bóng `0 20px 50px rgba(0,0,0,0.5)` | `.may-tinh { width: 320px; background: var(--case-bg); border-radius: 16px; box-shadow: var(--case-shadow); }` (đo được rộng 320px, cả ở màn 375px). Bài dùng thẻ `section` thay `div` để có vùng có tên cho trình đọc màn hình; class giữ nguyên `may-tinh` | ✅ |
| Màn hình `.man-hinh` nền `#022c22`, chữ `#4ade80`, monospace, căn phải | `.man-hinh { background: var(--screen-bg); color: var(--screen-text); font-family: var(--mono); text-align: right; align-items: flex-end; }` | ✅ |
| Dòng trên `.phep-tinh` hiện biểu thức, dòng dưới `.ket-qua` cỡ 34px | `span.phep-tinh` và `span.ket-qua { font-size: 34px; }` (đã thử: bấm `12 + 8 × 3 =` → dòng trên `12 + 8 × 3 =`, dòng dưới `36`) | ✅ |
| Bàn phím lưới 4 cột × 5 hàng `repeat(4, 1fr)` | `.keypad { grid-template-columns: repeat(4, 1fr); }`; 19 nút xếp đủ 20 ô | ✅ |
| Nút `0` chiếm 2 cột `grid-column: span 2` | `.key-zero { grid-column: span 2; }` (đo được: nút 0 rộng 135px = 2 × 62.5 + khe 10px) | ✅ |
| Số `0–9` và `.` nền `#25313f` | `.key-number { background: var(--number-bg); }` | ✅ |
| Phép tính `+ — × ÷ % ( )` nền `#0d6efd` | `.key-operator { background: var(--operator-bg); }` | ✅ |
| `C` nền `#dc2626` xóa sạch, `=` nền `#16a34a` tính kết quả | `.key-clear`, `.key-equals`; `xoaHet()` và `tinh()` | ✅ |
| Tính biểu thức an toàn | Bộ phân tích riêng, không `eval` (đã thử: `0.1 + 0.2` → `0.3`; `(2 + 3) × 4` → `20`; `50% × 200` → `100`; `1 ÷ 0` → "Không chia được cho 0") | ✅ |
| Quy chuẩn nộp bài | `ex15/index.html`, `css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Class đề quy định (`may-tinh`, `man-hinh`, `phep-tinh`, `ket-qua`) giữ nguyên; class, id, biến CSS tự đặt bằng tiếng Anh (`keypad`, `key-number`, `key-zero`, `display`, `--case-bg`…) | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú về số nút: đề ghi lưới 4 × 5 = 20 ô, nút `0` chiếm 2 ô, nhưng nếu `(` và `)` là 2 nút riêng thì cần 21 ô. Bài gộp thành **một nút `( )`**: tự mở ngoặc, hoặc đóng ngoặc khi còn ngoặc đang mở và vừa nhập xong một số. Nhờ vậy bàn phím đúng 4 cột × 5 hàng như đề. Bấm `=` khi còn ngoặc mở thì máy tự đóng.

## Hướng dẫn sử dụng

- Bấm các nút số và phép tính; dòng trên hiện biểu thức, dòng dưới xem trước kết quả khi biểu thức đã hợp lệ.
- `=`: tính và khóa kết quả.
  - Bấm số ngay sau đó: bắt đầu phép tính mới.
  - Bấm phép tính ngay sau đó: tính tiếp từ kết quả.
- `( )`: mở ngoặc; bấm lần nữa sau một số để đóng ngoặc. `2(` tự hiểu là `2 × (`.
- `%`: chia số đứng trước cho 100 (`50%` = `0.5`).
- Bấm hai phép tính liền nhau thì phép sau thay phép trước. `—` ở đầu biểu thức hoặc sau `(` tạo số âm.
- `C`: xóa sạch.
- Bàn phím thật:
  - Enter hoặc `=` để tính;
  - `(` luôn mở ngoặc, `)` chỉ đóng ngoặc đang mở (khác nút `( )` trên màn hình, nút đó tự chọn mở hay đóng);
  - Backspace xóa ký tự cuối;
  - Esc xóa hết;
  - `x` hoặc `*` để nhân.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex15/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex15/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
