# Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long

## Giới thiệu

Trang giới thiệu "Vịnh Hạ Long – Kỳ quan thiên nhiên thế giới", gồm:

- Nền trang chuyển sắc xanh biển, bài viết là thẻ trắng bo góc căn giữa.
- Đoạn mở đầu (Sapo) nền xanh đậm, chữ trắng in nghiêng.
- Hai đoạn thân bài có chữ cái đầu phóng to (Drop Cap).
- Ảnh minh họa nổi bên phải đoạn văn.

## Ảnh giao diện

![Giao diện bài 03](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex03/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── screenshot.jpg
    └── vinh-ha-long.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`
- Nền chuyển sắc `linear-gradient(180deg, #7ec8e3, #0a5c8a)`
- Phần tử giả `::first-letter` tạo chữ cái đầu đoạn rơi (Drop Cap)
- Ảnh nổi phải `float: right`, khung dùng `display: flow-root` (clearfix)
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 700px ảnh rộng 100% và giảm khoảng đệm

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex03/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
