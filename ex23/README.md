# Bài 23: Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom

## Giới thiệu

Trang `index.html` hiển thị **Thư viện ảnh — Hiệu ứng Hover**: 6 ảnh danh thắng Việt Nam xếp trên lưới 3 cột.

- Mỗi ô ảnh (`.o-anh`) bo góc 12px và đổ bóng mềm. Ảnh `<img>` bên trong cao 180px, dùng `object-fit: cover`.
- Đáy mỗi ô có lớp phủ tên địa danh (`.lop-phu`): nền chuyển sắc từ trong suốt sang tối, dùng `position: absolute` và `linear-gradient`.
- Rê chuột lên ô thì ảnh phóng to mượt: `.o-anh:hover img { transform: scale(1.12); }`.
- `overflow: hidden` cắt phần ảnh tràn ra, nên ô vẫn giữ nguyên kích thước và góc bo.

Bài làm hoàn toàn bằng HTML và CSS, đúng cấu trúc nộp bài của đề (không có `js/`).

## Ảnh giao diện

Máy tính (bề rộng nội dung 1040px, cùng tỉ lệ với ảnh giao diện mục tiêu):

![Giao diện bài 23 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 23 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex23/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-hang-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── 4-fansipan.jpg
    ├── 5-dong-bang-song-cuu-long.jpg
    ├── 6-phong-nha.jpg
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

**Về 6 ảnh danh thắng:**

- **Nguồn ảnh.** Đề chỉ ghi `images/1-vinh-ha-long.jpg ... 6-phong-nha.jpg` và không kèm tệp. Vì vậy 6 ảnh được cắt từ chính ảnh giao diện mục tiêu trong PDF đề.
  - Lấy phần trên của mỗi ô, bỏ phần đáy đã có sẵn lớp phủ và chữ.
  - Do đó ảnh có độ phân giải thấp (585 × 259 và 736 × 325px).
- **Tên tệp.** Tên tệp 1 và 6 đúng như đề. Tên 2–5 đặt theo cùng quy tắc (số thứ tự, tiếng Anh không dấu, chữ thường, gạch ngang) từ chú thích trong ảnh mục tiêu.

## Kiến thức sử dụng

- **CSS Grid**:
  - `grid-template-columns: repeat(3, 1fr)` với `gap: 16px`.
  - Màn hình hẹp chuyển xuống 2 cột (≤ 768px) rồi 1 cột (≤ 480px).
- **Cắt tràn khung**: `overflow: hidden` kết hợp `border-radius: 12px` trên `.o-anh`.
- **`object-fit: cover`**: ảnh lấp đầy ô cao 180px mà không bị méo.
- **Định vị tuyệt đối**: `.o-anh { position: relative }` làm mốc cho `.lop-phu { position: absolute; left: 0; right: 0; bottom: 0 }`.
- **`linear-gradient`**: `linear-gradient(to bottom, transparent, rgba(0, 0, 0, 0.7))` giúp chữ trắng dễ đọc trên mọi ảnh.
- **Phóng to mượt**: `transform: scale(1.12)` kèm `transition: transform 0.5s ease`. Dùng `transform` nên bố cục không bị xô lệch.
- **Biến CSS**: `:root` chứa màu nền, chữ, nền ô và bóng. Có `@media (prefers-color-scheme: dark)` cho chế độ tối; mặc định vẫn sáng như ảnh mục tiêu.
- **Ngữ nghĩa và trợ năng**:
  - Mỗi ô là `<figure>` với `<figcaption>` cho tên địa danh.
  - `alt` mô tả đúng nội dung ảnh.
  - Có `width` / `height`; hàng thứ hai dùng `loading="lazy" decoding="async"`.
  - Ô có `tabindex="0"`, nên dùng phím Tab cũng thấy ảnh phóng to; vòng focus rõ ràng.
  - Tôn trọng `prefers-reduced-motion`.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Trang `index.html`, tiêu đề "Thư viện ảnh — Hiệu ứng Hover" | `<title>` và `<h1>` chép đúng | ✅ |
| 6 ảnh danh thắng, lưới 3 cột | `.luoi-anh` grid `repeat(3, 1fr)`, 6 `figure.o-anh` | ✅ |
| `.o-anh` bo góc 12px, đổ bóng mềm | `border-radius: 12px; box-shadow: 0 6px 16px rgba(15, 23, 42, 0.18)` | ✅ |
| `<img>` cao 180px, `object-fit: cover` | `height: 180px; object-fit: cover` | ✅ |
| Cắt tràn khung bằng `overflow: hidden` | Trên `.o-anh` | ✅ |
| `.o-anh:hover img { transform: scale(1.12); }` | Đúng selector và giá trị, kèm `transition` | ✅ |
| Lớp phủ `.lop-phu` ở đáy, chuyển sắc từ trong suốt | `position: absolute` + `linear-gradient(to bottom, transparent, rgba(0,0,0,0.7))` | ✅ |
| Ảnh `images/1-vinh-ha-long.jpg` … `6-phong-nha.jpg` | 6 tệp trong `images/`, tên theo đề | ✅ |
| Cấu trúc `index.html` + `css/style.css`, CSS nạp bằng `<link>` | Không có `<style>` hay `style=""` | ✅ |

**Kiểm tra trên trình duyệt:**

- **Rê chuột lên ô:** ảnh nhận `transform: matrix(1.12, 0, 0, 1.12, 0, 0)` và rộng 364px, nhưng ô vẫn rộng 325px (phần tràn bị cắt).
- **Ô không được rê:** ảnh vẫn `none`.
- **Nhấn Tab:** ô được chọn có viền xanh, ảnh phóng to 1.12.
- **Ảnh tải được:** cả 6 ảnh (`naturalWidth` > 0).
- **Màn hình 375px:** lưới 1 cột, ảnh vẫn cao 180px, không tràn ngang (`scrollWidth` = 375).

**So với ảnh mục tiêu** (bề rộng nội dung 1040px, quy về tọa độ ảnh, tỉ lệ 1.25):

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Cột 1 / 2 / 3 (trái – phải) | 20–426 / 447–852 / 872–1279 | 20–427 / 447–853 / 873–1280 |
| Hàng 1 / 2 (trên – dưới) | 137–363 / 383–609 | 137–362 / 382–607 |
| Tiêu đề (trái – phải) | 399–900 | 401–899 |
| Dòng hướng dẫn (trái – phải) | 364–934 | 365–934 |

**Ghi chú:**

- **PDF đề bị cắt** giữa mục 2 ("nền chuyển sắc từ trong suốt sang …"). Màu đích của gradient lấy theo ảnh mục tiêu: đáy ô gần như đen.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" được thêm ngoài đề.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex23/index.html` bằng trình duyệt. Bài không cần Internet hay cài thêm gì.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.

## Hướng dẫn sử dụng

- Rê chuột lên một ảnh để thấy ảnh phóng to mượt; tên địa danh hiện ở đáy ô.
- Dùng bàn phím: nhấn Tab để lần lượt chọn từng ô, ô đang chọn cũng phóng to.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
