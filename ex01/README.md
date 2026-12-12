# Bài 01: Trình bày bài thơ "Bốn mùa"

## Giới thiệu

Trang trình bày bài thơ "BỐN MÙA" gồm 3 khổ thơ trong một khung thơ được căn giữa màn hình:

- Tiêu đề "BỐN MÙA" chữ đỏ trên nền hồng phấn.
- Khổ 1 và khổ 3 chữ xanh dương in nghiêng, khổ 2 chữ đỏ in nghiêng.
- Giữa các khổ có đường kẻ ngang mảnh rộng 55%.
- Khung thơ nền vàng nhạt, viền xám mảnh, rộng 640px.

## Ảnh giao diện

![Giao diện bài 01](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex01/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`, thẻ `h1`, `p`, `br`, `hr`
- Gán nhiều class cho một thẻ: `class="kho xanh"`, `class="kho do"`
- Căn giữa khung bằng Flexbox (`display: flex`, `justify-content`, `align-items`, `min-height: 100vh`)
- Biến CSS trong `:root` cho các màu chủ đạo
- `box-sizing: border-box` và `max-width: 100%` để khung không tràn màn hình
- Responsive: dưới 700px giảm khoảng đệm khung bằng `@media`

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Tiêu đề "BỐN MÙA" | `<h1>` chữ đỏ trên nền hồng phấn, căn giữa | ✅ |
| 3 khổ thơ, xuống dòng từng câu | 3 thẻ `<p>` dùng `<br>` ngắt câu | ✅ |
| Khổ 1, 3 xanh dương; khổ 2 đỏ; in nghiêng | Gán nhiều class: `class="kho xanh"`, `class="kho do"` | ✅ |
| Đường kẻ giữa các khổ | `<hr>` rộng 55%, căn giữa | ✅ |
| Khung thơ nền vàng nhạt, viền xám, căn giữa màn hình | `.khung-tho` rộng 640px, Flexbox căn giữa | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex01/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex01/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
