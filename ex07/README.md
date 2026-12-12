# Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich

## Giới thiệu

Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich, gồm:

- Dải tiêu đề chính "Công nghệ dầu gội dưỡng tóc mới" (nền đỏ, chữ trắng) và dải tiêu đề phụ "TỎA SÁNG CÙNG DOUBLE RICH" (nền hồng nhạt, chữ đỏ in đậm).
- Phần thân chia cột bằng CSS Grid, ở giữa có vạch phân cách dọc.
- Mục "Sản phẩm khuyến mãi" và "Đối tượng tham gia" kèm ảnh sản phẩm nổi ở góc phải.
- Mục "Cách thức nhận giải" với giải khuyến khích và giải đặc biệt, nhất, nhì.

## Ảnh giao diện

![Giao diện bài 07](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex07/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── DoubleRich.jpg
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`, `header`, `section`
- Dải tiêu đề kép: `<header>` + `<div class="dai-phu">`
- Bố cục có vạch dọc bằng CSS Grid: `grid-template-columns: 1fr 1px 1fr`
- Đặt từng phần vào đúng ô như giao diện mục tiêu bằng `grid-column` / `grid-row`
- Ảnh nổi góc phải bằng `float: right`, có khai báo `width` / `height`
- Biến CSS (`:root`, `var(--do)`, `var(--hong-nhat)`)
- Đổ bóng khung trang `box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15)`
- Responsive: màn hình nhỏ (dưới 600px) chuyển về 1 cột bằng `@media`

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Dải tiêu đề chính nền đỏ, chữ trắng | `<header>` trong `.khung-km` | ✅ |
| Dải tiêu đề phụ "TỎA SÁNG CÙNG DOUBLE RICH" nền hồng nhạt, chữ đỏ đậm | `<div class="dai-phu">` | ✅ |
| Thân trang chia cột, có vạch dọc ở giữa | `.content` Grid `1fr 1px 1fr`, `.divider` | ✅ |
| Sản phẩm khuyến mãi, Đối tượng tham gia kèm ảnh nổi phải | `.col-products`, `.product-img` `float: right` | ✅ |
| Cách thức nhận giải với các giải thưởng | `.col-prizes`, `section` từng mục | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex07/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex07/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
