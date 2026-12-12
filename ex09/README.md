# Bài 09: Trang Hồ sơ cá nhân trực tuyến (CV Online)

## Giới thiệu

Trang hồ sơ cá nhân (CV) của sinh viên Nguyễn Văn An, trình bày trong một thẻ 2 cột rộng 860px, bo góc 12px:

- Cột trái (280px) nền xanh chuyển sắc `#1565C0` → `#0D3F7A`, chữ trắng: avatar chữ "NA" hình tròn, họ tên, chức danh và thông tin liên hệ (email, điện thoại, địa chỉ, GitHub).
- Cột phải nền trắng gồm các mục: Giới thiệu, Kỹ năng, Học vấn, Liên kết.
- Kỹ năng hiển thị dạng thẻ chip bo tròn (HTML5, CSS3, JavaScript, Bootstrap, Git).
- Không dùng ảnh ngoài: avatar được vẽ hoàn toàn bằng CSS.

## Ảnh giao diện

![Giao diện bài 09](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex09/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article`, `aside`, `section`
- Thẻ CV 2 cột bằng CSS Grid: `grid-template-columns: 280px 1fr`, `overflow: hidden`
- Nền chuyển sắc `linear-gradient(180deg, #1565C0, #0D3F7A)`
- Avatar chữ tròn: `border-radius: 50%` + Flexbox (`align-items`, `justify-content`)
- Thẻ kỹ năng dạng viên thuốc: `border-radius: 999px`, danh sách `display: flex; flex-wrap: wrap`
- Tiêu đề mục có gạch chân `border-bottom: 2px solid #e3ebf5`
- Liên kết `mailto:` và `tel:` cho email, số điện thoại
- Biến CSS trong `:root`, `box-sizing: border-box`
- Responsive: dưới 640px hai cột xếp chồng thành một cột

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Khung thẻ CV rộng 860px, bo góc 12px, 2 cột | `<article class="the-cv">` Grid `280px 1fr`, `overflow: hidden` | ✅ |
| Cột trái chuyển sắc xanh, chữ trắng, căn giữa | `<aside class="cot-trai">` `linear-gradient(180deg, #1565C0, #0D3F7A)` | ✅ |
| Avatar chữ tròn "NA" 110 × 110px, nền trắng chữ `#1565C0` | `<div class="avatar">NA</div>`, `border-radius: 50%`, Flexbox căn giữa | ✅ |
| Họ tên, chức danh, danh sách liên hệ | `h1.full-name`, `p.job-title`, `ul.contact-list` (mailto, tel, liên kết) | ✅ |
| Cột phải: Giới thiệu, Kỹ năng, Học vấn, Liên kết | `div.cot-phai` với 4 thẻ `h3` | ✅ |
| Tiêu đề mục chữ `#1565C0`, gạch dưới `2px solid #E3EBF5` | `.cot-phai h3` | ✅ |
| 5 chip kỹ năng bo tròn | `ul.skills` `border-radius: 999px` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex09/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex09/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
