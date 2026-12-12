# Bài 08: Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?"

## Giới thiệu

Trang cổng thông tin gồm 2 vùng chính:

- Menu dọc bên trái (`<nav>`, rộng 210px) với 5 liên kết neo nhảy tới từng chuyên mục: Tình yêu và gia đình, Sức khỏe, Du lịch, Ẩm thực, Âm nhạc.
- Vùng nội dung chính (`<main>`) gồm các chuyên mục, mỗi chuyên mục có thanh tiêu đề nền xanh `#1668C1` chữ trắng.
- Mỗi bài viết gồm tiêu đề xanh, đoạn tóm tắt bên trái và ảnh minh họa rộng 140px bên phải.
- Cuối mỗi chuyên mục có liên kết "Về đầu trang"; trang cuộn mượt nhờ `scroll-behavior: smooth`.

## Ảnh giao diện

![Giao diện bài 08](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex08/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── Am_thuc.jpg
    ├── comtrua.jpg
    ├── Nhac_dan_ca.jpg
    ├── nhac_thieu_nhi.jpg
    ├── nosmoke.jpg
    ├── screenshot.jpg
    ├── Suc_khoe_03.jpg
    └── traucau.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header`, `nav`, `main`, `section`, `article`
- Liên kết neo nội bộ: `href="#tinh-yeu"`, `href="#top"`
- Cuộn mượt: `html { scroll-behavior: smooth; }`
- Bố cục 2 vùng bằng CSS Grid: `grid-template-columns: 210px 1fr`
- Mỗi bài viết dùng lưới `1fr 140px`: chữ bên trái, ảnh bên phải
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 700px menu chuyển lên trên thành hàng ngang, nội dung 1 cột

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Tiêu đề "Ai? Cái gì? Ở đâu? …" có gạch chân xanh | `<header class="site-header">` viền dưới 3px `#1668C1` | ✅ |
| Menu dọc bên trái 5 chuyên mục | `<nav class="sidebar">`, liên kết neo `#tinh-yeu`, `#suc-khoe`, `#du-lich`, `#am-thuc`, `#am-nhac` | ✅ |
| Bố cục menu trái – nội dung phải | `.layout` Grid `210px 1fr` | ✅ |
| 4 chuyên mục có thanh tiêu đề xanh | `section.category` + `h2.category-title` nền xanh chữ trắng | ✅ |
| Mỗi bài viết: tiêu đề, tóm tắt, ảnh bên phải | `article.post` Grid `1fr 140px`, 7 ảnh đặt tên đúng đề | ✅ |
| Liên kết "Về đầu trang" cuối mỗi chuyên mục | `<a class="back-to-top" href="#top">`, cuộn mượt `scroll-behavior: smooth` | ✅ |

> Ghi chú: đề chỉ cho nội dung 4 chuyên mục nên mục "Du lịch" trên menu chưa có phần nội dung tương ứng.

| Quy chuẩn nộp bài | Thư mục `ex08/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex08/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
