# Bài 14: Trang chuyên đề “6 Kỳ quan thiên nhiên Việt Nam”

## Giới thiệu

Trang giới thiệu **6 kỳ quan thiên nhiên Việt Nam** dạng lưới thẻ. Lưới thẻ được **kết xuất bằng JavaScript từ một mảng dữ liệu đối tượng**. Trang gồm:

- **Dải tiêu đề** `<header>` nền xanh lá đậm `#2E7D32`, chữ vàng tươi `#FFEB3B` căn giữa.
- **Đoạn dẫn nhập** `p.dan-nhap`: chữ xanh đậm `#1b5e20`, in nghiêng, đường kẻ ngăn cách bên dưới.
- **Lưới 3 cột × 2 hàng** `div.luoi-ky-quan`, mỗi thẻ `article.the` gồm:
  - ảnh cao 150px (`object-fit: cover`) với viền đáy `3px solid #2E7D32`;
  - tiêu đề đánh số `1.` đến `6.`;
  - đoạn mô tả.

## Ảnh giao diện

Máy tính (1000px):

![Giao diện bài 14 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 14 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex14/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header` > `h1`, `main`, `article` cho từng thẻ, `h2` cho tiêu đề thẻ (bậc liên tục h1 → h2), `footer`.
- Mảng dữ liệu đối tượng: `const kyQuan = [{ ten, moTa, anh, alt }, …]`.
- Kết xuất DOM:
  - `kyQuan.forEach((kq, i) => …)` tạo từng thẻ bằng `document.createElement`.
  - Gán nội dung bằng `textContent` (không dùng `innerHTML` với dữ liệu, tránh chèn mã).
  - Gom vào `DocumentFragment` rồi `replaceChildren()` một lần.
- Số thứ tự `1.` … `6.` sinh từ chỉ số mảng `i + 1`, nên thêm hay bớt kỳ quan không phải sửa số tay.
- CSS Grid: `grid-template-columns: repeat(3, 1fr); gap: 18px; padding: 20px 24px;`.
- `object-fit: cover` để ảnh 411×214 lấp khung 150px mà không méo.
- Ảnh hàng thứ hai có `loading="lazy"`; mọi ảnh có `decoding="async"`, `width`, `height`, `alt`.
- Biến CSS trong `:root`, `box-sizing: border-box`, responsive `@media` (2 cột dưới 768px, 1 cột dưới 480px), `@media (prefers-color-scheme: dark)`.
- `<noscript>` báo cho người dùng khi trình duyệt tắt JavaScript.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Dải tiêu đề `<header>` nền `#2E7D32`, chữ `#FFEB3B`, `text-align: center; padding: 18px` | `.site-header { padding: 18px; background: var(--green); text-align: center; }`, `.site-header h1 { color: var(--yellow); }` | ✅ |
| Đoạn dẫn nhập `<p class="dan-nhap">`, chữ `#1b5e20`, viền dưới `#e0e6df`, `font-style: italic; padding: 14px 24px` | `.dan-nhap { padding: 14px 24px; border-bottom: 1px solid var(--line); color: var(--dark-green); font-style: italic; }` | ✅ |
| Lưới `<div class="luoi-ky-quan">` 3 cột `repeat(3, 1fr)`, `gap: 18px`, `padding: 20px 24px` | Khai báo đúng các giá trị trong `.luoi-ky-quan` (đo được: 3 thẻ rộng 305px ở trang 1000px) | ✅ |
| Mỗi thẻ `<article class="the">` viền `1px solid #e0e6df`, bo góc 8px | `.the { border: 1px solid var(--line); border-radius: 8px; overflow: hidden; }` | ✅ |
| Ảnh cao 150px, `object-fit: cover`, `border-bottom: 3px solid #2E7D32` | `.the img { height: 150px; object-fit: cover; border-bottom: 3px solid var(--green); }`; giữ 150px ở mọi màn hình (đo được 150px ở 375px) | ✅ |
| Tiêu đề đánh số `1.` đến `6.` và đoạn mô tả đúng nội dung đề | `h2.card-title` = `(i + 1) + '. ' + ten`; `p.card-text` = `moTa` chép đúng đề | ✅ |
| Kết xuất thẻ từ mảng dữ liệu đối tượng JavaScript | `kyQuan.forEach(…)` + `taoThe()` trong `js/script.js` (đã thử: trang có đúng 6 `article.the`) | ✅ |
| 6 ảnh theo đề | `images/1-vinh-ha-long.jpg` … `images/6-phong-nha.jpg` (đã thử: cả 6 ảnh tải được) | ✅ |
| Quy chuẩn nộp bài | `ex14/index.html`, `css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Class đề quy định (`dan-nhap`, `luoi-ky-quan`, `the`) giữ nguyên theo đề; class, id, biến CSS tự đặt bằng tiếng Anh (`site-header`, `card-body`, `card-title`, `card-text`, `wonder-grid`, `--green`…) | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú: 6 ảnh của bài cùng tên và cùng nội dung với bộ ảnh bài 11, nên được chép từ `ex11/images/`.

## Hướng dẫn sử dụng

- Mở trang là thấy 6 thẻ kỳ quan; trang chỉ để xem, không có thao tác nhập.
- Muốn thêm kỳ quan: thêm một đối tượng `{ ten, moTa, anh, alt }` vào mảng `kyQuan` trong `js/script.js` và đặt ảnh vào `images/`. Số thứ tự tự tăng.
- Màn hình dưới 768px: lưới 2 cột; dưới 480px: 1 cột. Máy bật chế độ tối thì trang chuyển nền tối.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex14/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex14/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
