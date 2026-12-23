# Bài 17: Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)

## Giới thiệu

Biểu mẫu **"Đăng ký tài khoản"** kiểm tra dữ liệu bằng JavaScript và báo kết quả ngay dưới từng ô. Biểu mẫu có 4 trường:

1. **Họ và tên**: không để trống, tối thiểu 2 ký tự.
2. **Email**: đúng định dạng, có `@` và tên miền phía sau (ví dụ `an.nv@tlu.edu.vn`).
3. **Mật khẩu**: ít nhất 6 ký tự.
4. **Xác nhận mật khẩu**: không rỗng và khớp chính xác với Mật khẩu.

Phản hồi trực quan:

- Ô **không hợp lệ**: viền đỏ `#dc2626`, nền hồng nhạt `#fef2f2`; dòng dưới chữ đỏ `✗ [lý do lỗi]`.
- Ô **hợp lệ**: viền xanh lá `#16a34a`; dòng dưới chữ xanh `✓ Hợp lệ`.
- Kiểm tra khi bấm **Đăng ký** và cả khi người dùng gõ sửa (sự kiện `input`).

## Ảnh giao diện

Máy tính: email thiếu tên miền, mật khẩu quá ngắn:

![Giao diện bài 17 trên máy tính](images/screenshot.jpg)

Điện thoại (375px): mọi ô hợp lệ, bấm Đăng ký thành công:

![Giao diện bài 17 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex17/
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

- Thẻ ngữ nghĩa: `main`, `form` có `aria-labelledby`/`aria-describedby`, `header` > `h1`, `label for` khớp `id` của từng `input`, `button type="submit"`, `footer`.
- `novalidate` tắt bong bóng báo lỗi mặc định của trình duyệt để JavaScript tự hiển thị lỗi theo đề.
- Luật kiểm tra gom trong một đối tượng `luat = { fullname(), email(), password(), confirm() }`; mỗi hàm trả chuỗi lỗi, hoặc `''` nếu hợp lệ.
- Email:
  - xét lần lượt: thiếu `@` → thiếu phần trước `@` → thiếu tên miền;
  - cuối cùng so mẫu `/^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/` (tên miền gồm ít nhất 2 phần, cách nhau đúng một dấu chấm: `a@tlu..vn`, `a@tlu.vn.` bị báo lỗi), nên lý do lỗi cụ thể như đề yêu cầu.
- `classList.toggle('loi' | 'ok', …)` đổi trạng thái cho cả `input` và `div.tb`; `aria-invalid` báo cho trình đọc màn hình; `aria-live="polite"` đọc thông báo mới.
- Sự kiện `input`:
  - chỉ ô người dùng đã chạm mới bị kiểm tra (`Set daCham`), nên mở trang không bị đỏ cả loạt;
  - đổi mật khẩu thì ô xác nhận được xét lại.
- Sự kiện `submit` + `event.preventDefault()`:
  - kiểm tra cả 4 ô bằng `map()` và `every()`;
  - có lỗi thì đưa focus về ô lỗi đầu tiên;
  - hợp lệ thì báo "Đăng ký thành công".
- Biến CSS trong `:root`, `box-sizing: border-box`, `@media (max-width: 480px)`, `@media (prefers-color-scheme: dark)`; viền focus `:focus-visible`.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Khung `<form class="the-dk">` rộng 560px, viền `#fed7aa`, bo góc 12px, nền `#FFFFFF` trên nền trang `#fff7ed` | `.the-dk { width: 560px; max-width: 100%; border: 1px solid var(--card-border); border-radius: 12px; background: var(--card-bg); }`, `body { background: var(--page-bg); }` (đo được rộng 560px) | ✅ |
| Họ và tên không trống, tối thiểu 2 ký tự | `luat.fullname()` dùng `trim()` rồi xét độ dài (đã thử: "A" → lỗi, "Nguyễn Văn An" → hợp lệ) | ✅ |
| Email đúng định dạng, có `@` và tên miền | `luat.email()` (đã thử: `an.nv` → thiếu @, `an.nv@` → thiếu tên miền, `an.nv@tlu` → tên miền chưa đúng, `an.nv@tlu.edu.vn` → hợp lệ) | ✅ |
| Mật khẩu ít nhất 6 ký tự | `luat.password()` (đã thử: `123` → lỗi, `123456` → hợp lệ) | ✅ |
| Xác nhận không rỗng, khớp chính xác | `luat.confirm()` so với `o.password.value` (đã thử: không khớp → lỗi; sửa mật khẩu cho khớp → ô xác nhận tự chuyển hợp lệ) | ✅ |
| `input.loi` viền `2px solid #dc2626`, nền `#fef2f2` + `div.tb.loi` chữ `#dc2626` | Khai báo đúng trong `input.loi` và `.tb.loi` | ✅ |
| `input.ok` viền `2px solid #16a34a`, nền `#ffffff` + `div.tb.ok` chữ `#16a34a` | Khai báo đúng trong `input.ok` và `.tb.ok` | ✅ |
| Kiểm tra khi bấm Đăng ký và khi gõ sửa | Sự kiện `submit` của form và `input` trên từng ô | ✅ |
| Nút `<button type="submit">` nền `#c2410c`, chữ `#FFFFFF`, rộng 100%, bo góc 8px | `.submit-button { width: 100%; background: var(--accent); color: var(--white); border-radius: 8px; }` | ✅ |
| Quy chuẩn nộp bài | `ex17/index.html`, `css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Class đề quy định (`the-dk`, `tb`, `loi`, `ok`) giữ nguyên; class, id, biến CSS tự đặt bằng tiếng Anh (`field`, `form-header`, `submit-button`, `fullname`, `confirm`, `--accent`…) | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú về những chỗ cố ý khác ảnh mục tiêu:
> - Trong ảnh mục tiêu, ô nhập tràn sát mép phải khung còn nút Đăng ký thì không (lỗi tràn do `width: 100%` cộng đệm). Bài dùng `box-sizing: border-box` nên ô nhập và nút thẳng hàng.
> - Ảnh mục tiêu cho ô Xác nhận "✓ Hợp lệ" dù dài hơn ô Mật khẩu 3 ký tự. Theo đúng luật của đề, hai ô phải khớp chính xác mới hợp lệ; ảnh chụp của bài dùng cùng mật khẩu ở hai ô.
> - Không thêm ràng buộc ngoài đề (không `maxlength`, không bắt chữ hoa hay số trong mật khẩu).

## Hướng dẫn sử dụng

- Gõ vào từng ô: ngay khi gõ, ô chuyển viền đỏ kèm lý do, hoặc viền xanh kèm "✓ Hợp lệ".
- Bấm **Đăng ký**:
  - Còn ô lỗi: mọi ô được kiểm tra, con trỏ nhảy tới ô lỗi đầu tiên, có dòng nhắc sửa lỗi.
  - Cả 4 ô hợp lệ: hiện "Đăng ký thành công cho …". Bài chưa có máy chủ nên không gửi dữ liệu đi đâu.
- Có thể nhấn Enter trong ô bất kỳ để gửi.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex17/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex17/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
