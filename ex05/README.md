# Bài 05: Trang giới thiệu Công ty Hoa tươi Nhân Ái

## Giới thiệu

Trang giới thiệu Công ty Hoa tươi Nhân Ái với bố cục 2 cột:

- Tiêu đề công ty màu hồng đậm, căn giữa.
- Cột trái: ảnh hoa hồng `Rose.gif`.
- Cột phải: mục "1. Giới thiệu" (danh sách chấm vuông) và "2. Liên hệ" (danh sách chấm tròn rỗng).
- Dòng bản quyền ở cuối cột phải, chữ xanh gạch chân, căn giữa.

## Ảnh giao diện

![Giao diện bài 05](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex05/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Rose.gif
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header`, `main`, `section`, `footer`
- Bố cục 2 cột bằng CSS Grid: `grid-template-columns: 220px 1fr`
- Nhãn tiêu đề mục `display: inline-block` nền hồng
- Kiểu chấm đầu dòng `list-style-type: square` và `circle`
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 600px chuyển về 1 cột

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Tiêu đề công ty hồng đậm, căn giữa | `<header>` + `<h1>` | ✅ |
| Bố cục 2 cột: ảnh trái, nội dung phải | `.bo-cuc-2-cot` Grid `220px 1fr`, `.col-left` / `.col-right` | ✅ |
| Ảnh hoa hồng | `images/Rose.gif` có `width`/`height`, `alt` | ✅ |
| "1. Giới thiệu" chấm vuông, "2. Liên hệ" chấm tròn rỗng | `.ds-vuong` `square`, `.ds-tron` `circle` | ✅ |
| Dòng bản quyền xanh, gạch chân, căn giữa | `<footer class="copyright">` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex05/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex05/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
