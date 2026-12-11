# Bài 07: Trang chương trình khuyến mãi dầu gội Double Rich

Trang giới thiệu chương trình khuyến mãi dầu gội Double Rich: dải tiêu đề kép (tiêu đề chính + tiêu đề phụ), phần thân chia 2 cột có vạch phân cách dọc ở giữa, ảnh sản phẩm nổi góc phải cột trái.

## Cấu trúc thư mục

```
ex07/
├── index.html
├── css/
│   └── style.css
└── images/
    └── DoubleRich.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `article`, `header`, `section`
- Dải tiêu đề kép: `<header>` (nền `#C8102E`, chữ trắng) + `.dai-phu` (nền `#FBE3E8`, chữ đỏ in đậm)
- Bố cục 2 cột có vạch dọc bằng CSS Grid: `grid-template-columns: 1fr 1px 1fr`
- Đặt từng phần vào đúng ô như giao diện mục tiêu bằng `grid-column` / `grid-row`
- Ảnh nổi góc phải bằng `float: right`, chữ chảy vòng quanh ảnh
- Đổ bóng khung trang `box-shadow: 0 12px 30px rgba(0, 0, 0, 0.15)`
- Màn hình nhỏ chuyển về 1 cột bằng `@media`

## Cách chạy

Mở file `index.html` bằng trình duyệt.

## Tác giả

Phạm Xuân Phú - MSSV 2551261068
