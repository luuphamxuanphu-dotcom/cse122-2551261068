# Bài 02: Quảng cáo tour "Hành trình Trung Hoa"

Banner quảng cáo tour du lịch Trung Hoa của Công ty du lịch Hoàn Mỹ, có ảnh Vạn Lý Trường Thành nổi bên phải đoạn văn.

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Nền gradient vàng mù tạt (`#C9A227` → `#A8861B`), chữ trắng
- Tiêu đề căn giữa, có bóng đổ `text-shadow`
- Các đoạn văn căn đều hai bên (`text-align: justify`)
- Ảnh nổi bên phải (`float: right`), viền trắng 3px

## Cấu trúc thư mục

```
ex02/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── vanlytruongthanh.jpg
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `main`, `article`, `h1`, `p`, `img`
- Biến CSS cho bảng màu, `linear-gradient`, `text-shadow`, `box-shadow`
- `display: flow-root` để khung ôm trọn ảnh float
- Responsive: `max-width: 800px` và `@media (max-width: 600px)` bỏ float ảnh

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex02/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Đổi `width: 800px` cố định thành `max-width: 800px; width: 100%`
- Thêm `width`/`height` cho ảnh để tránh nhảy bố cục
- Class `.anh-noi` nay đã được định nghĩa trong CSS
- Thêm `meta description`, thẻ `main`, `border-radius` và `box-shadow` cho banner

## Ghi chú

Đề bài gọi ảnh là `greatwall.jpg`; bài này dùng tên `images/vanlytruongthanh.jpg` (cùng là ảnh Vạn Lý Trường Thành).
