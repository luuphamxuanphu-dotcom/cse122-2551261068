# Bài 25: Trang du lịch với Navbar & Grid (Bootstrap 6)

## Giới thiệu

Trang chủ giới thiệu các điểm đến du lịch của **CSE.TLU Travel**, dựng bằng Bootstrap 6 (6.0.0-alpha.2), gồm:

- Thanh điều hướng nền xanh, chữ trắng: thương hiệu bên trái, menu Trang chủ / Điểm đến / Liên hệ bên phải. Dưới 1024px menu thu vào nút hamburger và trượt ra dạng drawer từ bên phải.
- Khối Hero nền trắng bo góc với tiêu đề "Khám phá Việt Nam" và dòng mô tả.
- Lưới 12 cột với 3 thẻ địa danh: Vịnh Hạ Long, Thác Bản Giốc, Đỉnh Fansipan. Từ 768px chia 3 cột bằng nhau, nhỏ hơn thì xếp chồng 1 cột.
- Chân trang nền đen, chữ trắng căn giữa: © 2026 CSE.TLU – Bootstrap 6.

## Ảnh giao diện

![Giao diện bài 25](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex25/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Nạp Bootstrap 6 qua CDN; JS nạp dạng module `<script type="module">` (thiếu thì nút thu gọn không chạy)
- Navbar co giãn theo breakpoint viết dạng tiền tố `lg:navbar-expand`; màu tối dùng `data-bs-theme="dark"` (v6 bỏ `.navbar-dark`)
- Menu dạng drawer: `<dialog class="drawer drawer-end">`, mở bằng `data-bs-toggle="drawer"`, đóng bằng `data-bs-dismiss="drawer"`
- Thang khoảng cách v6: `7` = 1.5rem (`p-7`, `mb-7`, `py-7`, `g-7`, `mt-7`), `5` = 1rem (`py-5`)
- Lưới 12 cột: `row g-7` + `md:col-4` (12 / 4 = 3 cột từ 768px)
- Thẻ đồng chiều cao: `card h-100`; `.card-body` dạng flex cột nên nút `align-self-start` không bị kéo giãn
- Ảnh thẻ cao đều: `.card-img-top { height: 180px; object-fit: cover; }`
- Thẻ ngữ nghĩa: `header`, `nav`, `main`, `section`, `article`, `footer`; biến CSS trong `:root`; `@media` cho màn hình dưới 768px

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, JS dạng module | `bootstrap@6.0.0-alpha.2` CSS + `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Thân trang nền xám nhạt | `<body class="bg-1">` | ✅ |
| Thanh điều hướng nền xanh, chữ trắng, ngang từ 1024px | `<nav class="navbar lg:navbar-expand bg-primary" data-bs-theme="dark">` chứa `.container` | ✅ |
| Thương hiệu bên trái | `a.navbar-brand.fw-bold` "CSE.TLU Travel" | ✅ |
| Nút thu gọn mở drawer | `button.btn-icon.navbar-toggler` chứa `span.navbar-toggler-icon`, `data-bs-toggle="drawer"`, `data-bs-target="#menu"` | ✅ |
| Vùng menu drawer bên phải | `<dialog class="drawer drawer-end" id="menu">` gồm `.drawer-header` (`.drawer-title` + `.btn-close` `data-bs-dismiss="drawer"`) và `.drawer-body` | ✅ |
| Menu 3 mục, căn phải | `ul.nav.navbar-nav.ms-auto` với `.nav-item` / `.nav-link`; Trang chủ có `.active` và `aria-current="page"` | ✅ |
| Khối Hero | `.container.py-7` > `.p-7.mb-7.bg-white.rounded-5.shadow-sm`, `h1.fs-3xl.fw-bold` "Khám phá Việt Nam", `p.fg-3.mb-0` | ✅ |
| Lưới 3 địa danh | `.row.g-7` > 3 cột `.md:col-4` | ✅ |
| Thẻ địa danh | `.card.h-100.shadow-sm`: `img.card-img-top`, `.card-body` gồm `h5.card-title`, `p.card-text.fg-3`, `a.btn-outline.theme-primary.btn-sm.align-self-start` "Xem thêm" | ✅ |
| Ảnh và mô tả đúng đề | `1-vinh-ha-long.jpg`, `3-thac-ban-gioc.jpg`, `4-fansipan.jpg` kèm đúng 3 câu mô tả | ✅ |
| Ảnh thẻ cao bằng nhau | `.card-img-top { height: 180px; object-fit: cover; }` trong `css/style.css` | ✅ |
| Chân trang | `footer.bg-black.fg-white.text-center.py-5.mt-7` "© 2026 CSE.TLU – Bootstrap 6" | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex25/` gồm `index.html`, `css/style.css`, `images/`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, id tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, ảnh có `alt`/`width`/`height`, biến CSS `:root`, responsive `@media` | ✅ |

> Ghi chú: trang đặt `data-bs-theme="light"` trên thẻ `<html>`. Bootstrap 6 tự đổi sang giao diện tối khi máy bật chế độ tối, lúc đó tiêu đề Hero gần như trắng trên nền trắng. Khóa giao diện sáng giúp trang luôn giống ảnh mục tiêu.

## Cách chạy

1. Tải hoặc clone repository về máy (cần kết nối Internet để tải Bootstrap từ CDN).
2. Mở file `ex25/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.
4. Thu hẹp cửa sổ dưới 1024px để thấy nút hamburger; bấm vào sẽ mở menu drawer bên phải.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
