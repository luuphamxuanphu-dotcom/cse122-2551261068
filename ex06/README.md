# Bài 06: Bảng danh sách "Các món ngon Hà Nội"

## Giới thiệu

Trang liệt kê 8 món ngon Hà Nội trong bảng 2 cột (STT và Tên món ăn):

- Nền trang màu kem, tiêu đề màu cam đậm căn giữa.
- Cột trái là ảnh minh họa `Bat.gif`, cột phải là bảng dữ liệu.
- Hàng tiêu đề bảng nền cam, chữ trắng in đậm.
- Dòng lẻ nền trắng, dòng chẵn nền kem nhạt, rê chuột vào dòng thì đổi màu.

## Ảnh giao diện

![Giao diện bài 06](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex06/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Bat.gif
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Bảng ngữ nghĩa: `table`, `caption`, `thead`, `tbody`, `th scope="col"`, `td`
- Thẻ ngữ nghĩa: `header`, `main`
- `border-collapse: collapse`, `box-shadow` cho bảng
- Tô màu xen kẽ bằng `tbody tr:nth-child(even)` và `tbody tr:hover`
- Bố cục 2 cột bằng CSS Grid: `grid-template-columns: 220px 1fr`
- Biến CSS trong `:root`; responsive dưới 600px chuyển về 1 cột

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex06/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
