# Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái

Trang giới thiệu công ty hoa tươi, bố cục 2 cột: ảnh hoa hồng bên trái, phần Giới thiệu và Liên hệ bên phải.

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Tiêu đề màu hồng đậm, căn giữa
- Bố cục 2 cột: ảnh 220px bên trái, nội dung bên phải
- Nhãn mục nền hồng nhạt, chữ đậm
- Danh sách "Giới thiệu" đầu dòng vuông, "Liên hệ" đầu dòng tròn rỗng
- Dòng bản quyền `&copy;` màu xanh, gạch chân, căn giữa

## Cấu trúc thư mục

```
ex05/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── Rose.jpg
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `header`, `main`, `aside`, `section`, `footer`, `ul`, `li`
- CSS Grid: `grid-template-columns: 220px 1fr`
- `list-style-type: square / circle`, `display: inline-block`
- Responsive: màn hình nhỏ chuyển về 1 cột

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex05/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Thay các `div` bố cục bằng thẻ ngữ nghĩa `header`, `main`, `aside`, `footer`
- Thêm `meta description`, `width`/`height` cho ảnh
- Đưa màu vào biến CSS
- Thêm `@media (max-width: 600px)`
