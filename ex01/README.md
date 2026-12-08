# Bài 01: Trang thơ "Bốn mùa"

Trang trình bày bài thơ "Bốn mùa" gồm 3 khổ thơ in nghiêng, xen kẽ màu xanh và đỏ, đặt trong khung 640px nền vàng nhạt có viền xám.

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Khung thơ rộng 640px, nền vàng nhạt `#FFFDE7`, viền xám `1px solid #9E9E9E`
- Tiêu đề **BỐN MÙA** màu đỏ đậm trên nền hồng phấn `#FFD9E6`
- Ba khổ thơ in nghiêng, căn giữa; khổ 1 và 3 màu xanh, khổ 2 màu đỏ
- Đường kẻ ngang `<hr>` rộng 55%, mảnh 1px, màu xanh

## Cấu trúc thư mục

```
ex01/
├── index.html
├── README.md
├── .gitignore
└── css/
    └── style.css
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `main`, `article`, `h1`, `p`, `br`, `hr`
- Biến CSS trong `:root` cho toàn bộ bảng màu
- Căn giữa khung bằng Flexbox (`display: flex` + `min-height: 100vh`)
- Responsive với `@media (max-width: 600px)`

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex01/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Sửa lỗi cú pháp CSS `text-align:center` thiếu `;` và `border` thiếu `:` (khung đã có viền xám)
- Đường kẻ `hr` chỉ còn dày 1px (`border: 0; border-top: 1px solid`)
- Thêm `min-height` cho body, `max-width: 100%` cho khung thơ, thêm media query
- Thêm `meta description`, bỏ khoảng trắng thừa, đưa mọi màu vào biến CSS
