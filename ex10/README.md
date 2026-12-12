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

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex10/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
