# Bài 10: Trang Biểu mẫu liên hệ khách hàng (HTML5 Form)

## Giới thiệu

Trang hiển thị biểu mẫu "Liên hệ với chúng tôi" trong một thẻ trắng rộng 660px, bo góc 12px:

- Đầu thẻ nền xanh cổ vịt `#0F766E`, chữ trắng: tiêu đề và dòng mô tả "Vui lòng điền thông tin bên dưới, chúng tôi sẽ phản hồi trong 24 giờ."
- Hàng 1 (2 cột): Họ và tên (`type="text"`) và Email (`type="email"`).
- Hàng 2 (2 cột): Số điện thoại (`type="tel"`) và Chủ đề (`<select>`: Hỏi về khoá học, Hỗ trợ kỹ thuật, Khác).
- Hàng 3: Nội dung (`<textarea rows="4">`) rộng hết thẻ.
- Hàng 4: hộp kiểm "Tôi đồng ý nhận email phản hồi."
- Hàng 5: nút **Gửi liên hệ** (submit, nền xanh) và **Nhập lại** (reset, nền xám nhạt `#E2E8F0`).

## Ảnh giao diện

![Giao diện bài 10](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex10/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`, `header`, `form`
- Liên kết nhãn với ô nhập: `<label for="email">` + `<input id="email">` (bấm vào nhãn là con trỏ nhảy vào ô)
- Các kiểu ô nhập HTML5: `text`, `email`, `tel`, `checkbox`; thuộc tính `required`, `placeholder`, `autocomplete`
- `<select>` với các `<option>`, `<textarea rows="4">`
- Nút `type="submit"` và `type="reset"`
- Hàng 2 cột bằng CSS Grid: `grid-template-columns: 1fr 1fr; gap: 16px`
- `box-sizing: border-box` để ô nhập rộng 100% không tràn khỏi cột
- Hiệu ứng `:focus` viền xanh khi đang nhập, `accent-color` cho hộp kiểm
- Biến CSS trong `:root`; responsive dưới 600px mọi trường xếp 1 cột

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Khung thẻ form rộng 660px, bo góc 12px, nền trắng, đổ bóng | `<article class="the-form">` `overflow: hidden` | ✅ |
| Đầu thẻ nền `#0F766E`, chữ trắng, tiêu đề + mô tả | `<header>` `padding: 20px 26px` | ✅ |
| Hàng 1: Họ và tên (text), Email (email) | `div.dong-2-cot` Grid `1fr 1fr`, `gap: 16px` | ✅ |
| Hàng 2: Số điện thoại (tel), Chủ đề (select 3 lựa chọn) | `div.dong-2-cot`, `<select>` gồm Hỏi về khoá học / Hỗ trợ kỹ thuật / Khác | ✅ |
| Hàng 3: Nội dung toàn chiều rộng | `<textarea rows="4">` | ✅ |
| Hàng 4: hộp kiểm kèm nhãn | `<input type="checkbox">` + `<label for="agree">` | ✅ |
| Hàng 5: nút Gửi liên hệ (submit, nền `#0F766E`) và Nhập lại (reset, nền `#E2E8F0`) | `.btn-submit`, `.btn-reset` | ✅ |
| Nhãn liên kết với ô nhập | Mọi `<label for="...">` khớp `id` của ô nhập | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex10/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex10/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
