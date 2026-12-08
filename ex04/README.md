# Bài 04: Trang giới thiệu thành phố Đà Nẵng

Trang giới thiệu thành phố Đà Nẵng: tiêu đề hai dòng viết hoa, ảnh Cầu Rồng, tiêu đề phụ nền xanh và chữ cái đầu đoạn phóng to.

## Thông tin sinh viên

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 — Phát triển ứng dụng Web cơ bản

## Yêu cầu giao diện đã thực hiện

- Tiêu đề viết hoa (`text-transform: uppercase`), dòng phụ xuống dòng bằng `span`
- Ảnh rộng hết khung, cao 280px, cắt vừa khung (`object-fit: cover`)
- Chữ cái đầu mỗi đoạn phóng to màu đỏ (`::first-letter`)
- Tiêu đề phụ nền xanh, chữ trắng, căn phải
- Các địa danh in đậm bằng thẻ `b`

## Cấu trúc thư mục

```
ex04/
├── index.html
├── README.md
├── .gitignore
├── css/
│   └── style.css
└── images/
    └── da-nang.jpg
```

## Kiến thức sử dụng

- HTML5 ngữ nghĩa: `main`, `article`, `h1`, `h2`, `p`, `b`
- Biến CSS cho bảng màu
- `object-fit`, `::first-letter`, `display: block`
- Responsive với `@media (max-width: 600px)`

## Cách chạy

1. Clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở thư mục `ex04/` bằng Visual Studio Code.
3. Mở `index.html` bằng trình duyệt, hoặc chuột phải chọn **Open with Live Server** (extension Live Server).

## Cập nhật theo nhận xét

- Đổi `<!doctype html>` thành `<!DOCTYPE html>`
- Thêm `meta description`, thẻ `main`, `width`/`height` cho ảnh
- Đưa màu vào biến CSS
- Thêm media query: giảm cỡ chữ, chiều cao ảnh trên điện thoại
