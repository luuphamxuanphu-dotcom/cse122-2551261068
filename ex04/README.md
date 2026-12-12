# Bài 04: Trang giới thiệu thành phố Đà Nẵng

## Giới thiệu

Trang giới thiệu "Đà Nẵng – Thành phố đáng sống", gồm:

- Tiêu đề 2 dòng viết hoa màu xanh da trời đậm, dòng 2 nhỏ hơn.
- Ảnh banner toàn cảnh rộng hết bài, cao tối đa 280px, bo góc.
- Thanh tiêu đề phụ "Cầu Rồng – biểu tượng sông Hàn" nền xanh, chữ trắng, căn phải.
- Chữ cái đầu mỗi đoạn là Drop Cap màu đỏ; "Bà Nà Hills" và "bán đảo Sơn Trà" in đậm bằng `<strong>`.

## Ảnh giao diện

![Giao diện bài 04](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex04/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── da-nang.jpg
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`, `header`, `strong`
- Tiêu đề 2 dòng: `<h1>` kết hợp `<span>` với `display: block`, `text-transform: uppercase`
- Ảnh banner `object-fit: cover`, hiệu ứng `transform: scale(1.02)` + `transition` khi rê chuột
- Phần tử giả `::first-letter` tạo Drop Cap
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 480px giảm cỡ chữ và chiều cao ảnh

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex04/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
