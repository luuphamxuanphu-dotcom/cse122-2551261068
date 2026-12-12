# Bài 02: Banner quảng cáo tour "Hành trình Trung Hoa"

## Giới thiệu

Banner quảng cáo tour du lịch Trung Hoa của công ty du lịch Hoàn Mỹ, gồm:

- Tiêu đề trích dẫn “Bất đáo Trường Thành phi hảo hán”... chữ trắng có bóng đổ.
- Nền chuyển sắc vàng mù tạt (`#C9A227` → `#A8861B`, góc 160deg).
- Ảnh Vạn Lý Trường Thành nổi bên phải, viền trắng bo góc.
- Ba đoạn giới thiệu hành trình Bắc Kinh – Thượng Hải – Hàng Châu, căn đều hai bên.

## Ảnh giao diện

![Giao diện bài 02](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex02/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── greatwall.jpg
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`
- Nền chuyển sắc `linear-gradient(160deg, ...)` và `box-shadow`
- Bóng đổ chữ `text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5)`
- Ảnh nổi phải `float: right`, có khai báo `width` / `height`
- `display: flow-root` để khung ôm trọn ảnh float
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 600px ảnh thôi float và rộng 100%

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Tiêu đề trích dẫn chữ trắng có bóng đổ | `text-shadow: 1px 1px 3px rgba(0, 0, 0, 0.5)` | ✅ |
| Nền vàng mù tạt chuyển sắc | `.banner` dùng `linear-gradient(160deg, #C9A227, #A8861B)` | ✅ |
| Ảnh Vạn Lý Trường Thành nổi bên phải | `.anh-noi` `float: right`, viền trắng bo góc, có `width`/`height` | ✅ |
| Ba đoạn giới thiệu hành trình | 3 thẻ `<p>` căn đều hai bên (`text-align: justify`) | ✅ |
| Khung ôm trọn ảnh float | `display: flow-root` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex02/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex02/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
