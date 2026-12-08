# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

Trang giới thiệu các món ngon Hà Nội, bố cục 2 cột: ảnh minh họa bên trái, bảng danh sách 8 món ăn bên phải.

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Nền trang màu kem nhạt, tiêu đề màu cam căn giữa
- Bố cục 2 cột bằng Grid, căn giữa theo chiều dọc
- Bảng có hàng tiêu đề nền cam chữ trắng, gộp viền, đổ bóng
- Hàng chẵn tô màu xen kẽ để dễ đọc
- Cột STT hẹp, căn giữa

## Cấu trúc thư mục

```
ex06/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── Bat.gif
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `header`, `main`, `table`, `thead`, `tbody`, `th scope="col"`
- CSS Grid (`grid-template-columns: 220px 1fr`, `align-items: center`)
- `border-collapse`, `box-shadow`, `tbody tr:nth-child(even)`
- Biến CSS và responsive `@media (max-width: 600px)`

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex06/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Thêm `meta description`, thẻ `header` và `main`
- Thêm `width`/`height` cho ảnh và `scope="col"` cho ô tiêu đề
- Đưa toàn bộ màu vào biến CSS
- Thêm media query: màn hình nhỏ chuyển về 1 cột
