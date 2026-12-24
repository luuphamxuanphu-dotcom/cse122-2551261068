# Bài 18: Bài viết "Bông điên điển" & Danh sách ẩm thực 2 cột

## Giới thiệu

Trang `index.html` trình bày bài viết ẩm thực **"Bông điên điển – Món ngon mùa nước nổi"** theo kiểu trang báo, chỉ dùng HTML5 và CSS3:

- **Tiêu đề chính 2 dòng**: "Bông điên điển" cỡ 30px đậm, dòng dưới "Món ngon mùa nước nổi" nhỏ hơn (0.6em), nét thường, cùng màu cam đậm `#E65100`.
- **Phần bài viết 2 cột** tỉ lệ `2fr : 1fr`:
  - Cột trái: 2 đoạn văn. Chữ cái đầu "M" của đoạn 1 phóng to màu cam (drop cap).
  - Cột phải: ảnh `images/Diendien.jpg` bo góc 8px.
- **Hộp phụ "Hương vị miền Nam"** (`<aside>`): viền xanh lá 2px, nền xanh nhạt, tiêu đề in nghiêng, 7 đặc sản chia thành 2 cột bằng `columns: 2`.

## Cấu trúc thư mục

```
ex18/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── Diendien.jpg
```

Đề không có thư mục `js/` nên bài không thêm JavaScript.

## Kiến thức sử dụng

- **Thẻ ngữ nghĩa**: `main`, `article`, `header`, `aside`. Bậc tiêu đề liền nhau `h1` → `h2`.
- **Tiêu đề 2 dòng**: `<h1>… <span>…</span></h1>`, với `h1 span { display: block; font-size: 0.6em; font-weight: 400; }`.
- **CSS Grid**: `.cot-bai { display: grid; grid-template-columns: 2fr 1fr; gap: 24px; align-items: start; }`.
- **Chữ cái đầu rơi**: `.cot-bai p:first-of-type::first-letter`. Hai đoạn văn cùng một thẻ cha, nên `:first-of-type` chỉ khớp đoạn đầu.
- **Chia cột văn bản**: `ul { columns: 2; }`, kèm `break-inside: avoid` để một mục không bị cắt sang cột kia.
- **Biến CSS** trong `:root` cho mọi màu và thông số đề ghi. Mọi biến khai báo đều được dùng.
- **Responsive**: dưới 600px, bài viết và danh sách chuyển về 1 cột.
- **Chế độ tối**: `prefers-color-scheme: dark` chỉ ghi đè biến màu, không viết cứng màu trong từng quy tắc.
- **Phông chữ**: `"Noto Serif", Cambria, "Times New Roman", Georgia, serif`. Georgia trên Windows thiếu các chữ tiếng Việt dựng sẵn (ầ, ồ, ố…), làm dấu bị tách rời, nên được đặt sau cùng.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Tiêu đề chính 2 dòng | `h1` 30px, đậm, màu `#E65100` | ✅ |
| Dòng phụ của tiêu đề | `h1 span`: `display: block`, `0.6em`, `font-weight: 400` | ✅ |
| Khung bài báo `div.cot-bai` | `display: grid`, `2fr 1fr`, `gap: 24px` | ✅ |
| Cột trái 2 đoạn văn | 2 thẻ `<p>` chép đúng chữ của đề | ✅ |
| Drop cap chỉ ở đoạn 1 | `p:first-of-type::first-letter`: `3rem`, màu `#E65100` | ✅ |
| Cột phải: ảnh bo góc 8px | `img.anh-bai`, `border-radius: 8px` | ✅ |
| Hộp phụ `<aside class="hop-phu">` | Viền `2px solid #2E7D32`, nền `#f4fbf4`, `border-radius: 8px; padding: 16px 20px; margin-top: 20px` | ✅ |
| Tiêu đề hộp phụ | `h2` màu xanh lá, in nghiêng | ✅ |
| 7 đặc sản chia 2 cột | `columns: 2; column-gap: 32px`, đúng thứ tự của đề; tự chia 4 mục trái, 3 mục phải | ✅ |
| Cấu trúc nộp bài | `index.html`, `css/style.css`, `images/` | ✅ |
| CSS nạp từ tệp riêng | `<link rel="stylesheet" href="css/style.css">` | ✅ |

Đã đo bằng `getBoundingClientRect` ở viewport 867px và so với ảnh mục tiêu (quy về px CSS). Các khối lệch nhau không quá 3px:

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Hộp phụ (trên–dưới) | 345–527 | 342–528 |
| Tâm tiêu đề hộp phụ | 371 | 372 |
| Tâm 3 dòng danh sách đầu | 405 / 435 / 465 | 405 / 436 / 466 |
| Cột ảnh bắt đầu (x) | 580 | 581 |

Ghi chú:

- **Ảnh `Diendien.jpg`** (1200x900): đề không kèm tệp này nên ảnh giao diện mục tiêu hiện ảnh lỗi. Bài dùng ảnh [Sesbania sesban flowers](https://commons.wikimedia.org/wiki/File:Sesbania_sesban_flowers.jpg) của Dinesh Valke, giấy phép [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/); đã thu nhỏ từ 2816x2112. Tệp lấy qua repository [dong1729/cse122-2551261003](https://github.com/dong1729/cse122-2551261003).
- Bản đề cũ ghi `bai18.html`, `Anh/Bai18/` và CSS trong `<style>`. Bài nộp theo bản đề mới.

## Cài đặt

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Bài không cần Internet hay cài thêm thư viện nào.

## Cách chạy

1. Mở tệp `ex18/index.html` bằng trình duyệt (Chrome, Edge, Firefox…).
2. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.
3. Hoặc chạy `npx serve .` ở thư mục gốc repository rồi mở `http://localhost:3000/ex18/`.

## Sử dụng

- Đọc bài viết như một trang báo: chữ "M" lớn màu cam đánh dấu đầu bài, ảnh nằm ở cột phải.
- Thu nhỏ cửa sổ dưới 600px (hoặc mở trên điện thoại): ảnh xuống dưới đoạn văn, danh sách đặc sản chuyển về 1 cột cho dễ đọc.
- Bật chế độ tối của hệ điều hành: trang tự đổi sang nền tối, chữ sáng.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122. Riêng `images/Diendien.jpg` theo giấy phép CC BY-SA 2.0 của tác giả ảnh (xem Ghi chú).
