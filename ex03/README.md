# Bài 03: Trang giới thiệu Di sản Vịnh Hạ Long

Bài viết giới thiệu Vịnh Hạ Long dạng báo chí: đoạn sapo nổi bật, ảnh minh họa nổi bên phải và chữ cái đầu đoạn phóng to (drop cap).

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Nền gradient màu biển từ xanh nhạt sang xanh đậm
- Thẻ bài viết nền trắng, bo góc, đổ bóng
- Đoạn sapo nền xanh đậm, chữ trắng in nghiêng
- Chữ cái đầu đoạn thân bài phóng to kiểu báo chí (`::first-letter`)
- Ảnh nổi bên phải (`float: right`)

## Cấu trúc thư mục

```
ex03/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── vinh-ha-long.jpg
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `main`, `article`, `figure`, `figcaption`
- Biến CSS, `linear-gradient`, `border-radius`, `box-shadow`
- `clamp()` cho cỡ chữ tiêu đề và drop cap
- Responsive với `@media (max-width: 700px)`

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex03/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Đổi `<!doctype html>` thành `<!DOCTYPE html>` theo quy ước của đề
- Body dùng `align-items: flex-start` để bài dài không bị mất phần đầu
- Ảnh bọc trong `figure` + `figcaption`, có `width`/`height`
- Đưa màu `#0b3d5c` và các màu khác vào biến CSS; thêm media query
