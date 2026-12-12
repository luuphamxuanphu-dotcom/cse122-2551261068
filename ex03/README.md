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

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Nền trang chuyển sắc xanh biển | `linear-gradient(180deg, #7ec8e3, #0a5c8a)` | ✅ |
| Bài viết là thẻ trắng bo góc, rộng 820px, căn giữa | `main` `max-width: 820px`, `.bai-viet` bo góc, đổ bóng | ✅ |
| Đoạn Sapo nền xanh đậm, chữ trắng in nghiêng | `.sapo` | ✅ |
| Chữ cái đầu phóng to (Drop Cap) | `.than-bai::first-letter` | ✅ |
| Ảnh minh họa nổi phải | `.anh-ha-long` `float: right`, khung `display: flow-root` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex03/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex03/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
