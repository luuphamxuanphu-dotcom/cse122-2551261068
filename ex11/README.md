# Bài 11: Thư viện ảnh danh thắng Việt Nam (figure / figcaption)

## Giới thiệu

Trang "Thư viện ảnh Việt Nam" giới thiệu 6 danh thắng tiêu biểu trên nền tối hiện đại:

1. Hình 1. Vịnh Hạ Long (`1-vinh-ha-long.jpg`)
2. Hình 2. Hang Sơn Đoòng (`2-son-doong.jpg`)
3. Hình 3. Thác Bản Giốc (`3-thac-ban-gioc.jpg`)
4. Hình 4. Fansipan (`4-fansipan.jpg`)
5. Hình 5. Đồng bằng sông Cửu Long (`5-mekong.jpg`)
6. Hình 6. Động Phong Nha (`6-phong-nha.jpg`)

Mỗi danh thắng đặt trong thẻ `<figure>` nền `#1E293B`, bo góc 10px, gồm `<img>` và `<figcaption>`. Ảnh được bày trong lưới 3 cột × 2 hàng, khoảng cách 18px, và đều cao đúng 170px.

## Ảnh giao diện

![Giao diện bài 11](images/screenshot.jpg)

## Cấu trúc thư mục

```
ex11/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    └── screenshot.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `header`, `figure`, `figcaption`
- Lưới ảnh bằng CSS Grid: `grid-template-columns: repeat(3, 1fr); gap: 18px`
- `figure { margin: 0; }` để xóa lề 40px mặc định của thẻ figure
- `object-fit: cover` + `height: 170px` giúp các ảnh có kích thước gốc khác nhau vẫn cao đều, không bị méo
- `display: block` cho ảnh để xóa khe hở dưới đáy ảnh
- Biến CSS trong `:root` cho bảng màu tối (`#0F172A`, `#1E293B`, `#E2E8F0`, `#94A3B8`)
- Responsive: dưới 800px còn 2 cột, dưới 520px còn 1 cột

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Nền trang tối, chữ sáng | `body` nền `#0F172A`, chữ `#E2E8F0`; mô tả `#94A3B8` | ✅ |
| Khung thư viện rộng 1000px, căn giữa | `.thu-vien` `max-width: 1000px; margin: 0 auto` | ✅ |
| Lưới 3 cột × 2 hàng, khoảng cách 18px | `.luoi-anh` `repeat(3, 1fr)`, `gap: 18px` | ✅ |
| 6 danh thắng dùng `figure` / `figcaption` | Chú thích "Hình 1. Vịnh Hạ Long" … "Hình 6. Động Phong Nha" | ✅ |
| Khung ảnh nền `#1E293B`, bo góc 10px, bỏ lề mặc định | `figure { margin: 0; border-radius: 10px; }` | ✅ |
| Ảnh cao 170px, không méo | `figure img { width: 100%; height: 170px; object-fit: cover; display: block; }` | ✅ |
| Tên ảnh đúng đề | `1-vinh-ha-long.jpg` … `6-phong-nha.jpg` trong `images/` | ✅ |
| Quy chuẩn nộp bài | Thư mục `ex11/` gồm `index.html`, `css/style.css`; CSS nạp bằng `<link rel="stylesheet" href="css/style.css">`, không dùng `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp, class tự đặt bằng tiếng Anh, chữ thường, nối bằng gạch ngang; class đề bắt buộc giữ nguyên | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`, biến CSS `:root`, responsive `@media` | ✅ |

## Cách chạy

1. Tải hoặc clone repository về máy.
2. Mở file `ex11/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản
