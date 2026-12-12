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

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Tiêu đề 2 dòng viết hoa, dòng 2 nhỏ hơn | `<header>` + `<h1>` chứa `<span>` (`h1 span { display: block; }`), `text-transform: uppercase` | ✅ |
| Ảnh banner rộng hết bài, cao tối đa 280px | `.anh-banner` `width: 100%`, `object-fit: cover` | ✅ |
| Thanh "Cầu Rồng – biểu tượng sông Hàn" nền xanh, chữ trắng, căn phải | `<h2 class="sub-title">` nền xanh, `text-align: right` | ✅ |
| Drop Cap đỏ đầu mỗi đoạn | `.post p::first-letter` | ✅ |
| "Bà Nà Hills", "bán đảo Sơn Trà" in đậm | Thẻ `<strong>` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex04/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex04/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
