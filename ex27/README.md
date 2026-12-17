# Bài 27: Trang sản phẩm du lịch với Card, Modal & Accordion

## Giới thiệu

Trang **"Danh lam thắng cảnh"** dựng bằng Bootstrap 6 (6.0.0-alpha.2), kết hợp 3 thành phần:

- **Card**: lưới 3 thẻ địa danh (Hang Sơn Đoòng, Đồng bằng sông Cửu Long, Động Phong Nha). Điện thoại 1 cột, từ 576px 2 cột, từ 1024px 3 cột.
- **Dialog** (thay cho Modal của v5): bấm "Chi tiết" mở hộp thoại hiện tên, lịch trình và giá vé tham khảo của đúng địa danh vừa bấm.
- **Accordion**: khối câu hỏi thường gặp gồm 2 mục. Mở mục này thì mục kia tự đóng mà không cần JavaScript.

## Ảnh giao diện

Máy tính (1280px):

![Giao diện bài 27 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 27 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex27/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── 2-son-doong.jpg
    ├── 5-mekong.jpg
    ├── 6-phong-nha.jpg
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Bootstrap 6 qua CDN. JavaScript của Bootstrap nạp dạng module; v6 không còn biến toàn cục `bootstrap`.
- Lưới: `row g-7` (1.5rem) với cột `sm:col-6 lg:col-4` (tiền tố breakpoint của v6).
- Card:
  - `card h-100` giúp các thẻ cao bằng nhau.
  - `.card-body` của v6 là cột Flexbox, nên `mt-auto` đẩy nút "Chi tiết" xuống đáy thẻ.
- Màu v6: `fg-danger` (thay `text-danger`), `fg-3` (chữ mờ, thay `text-muted`), `btn-solid theme-danger` (thay `btn btn-danger`).
- Dialog:
  - Dùng thẻ `<dialog class="dialog">` gốc của trình duyệt, nên nền mờ, phím Esc và giữ tiêu điểm do trình duyệt lo.
  - Mở bằng `data-bs-toggle="dialog"`, đóng bằng `data-bs-dismiss="dialog"`.
- Sự kiện `show.bs.dialog`: `event.relatedTarget` là nút đã bấm. Đọc `data-title` / `data-info` qua `dataset` rồi gán vào `#mdTitle`, `#mdBody`.
- Accordion: `<details name="ac">` + `<summary class="accordion-header">`. Các mục cùng `name` chỉ mở được một mục.
- CSS riêng: `.card-img-top { height: 175px; object-fit: cover; }`.
- Thêm:
  - Hiệu ứng rê chuột cho thẻ, có tôn trọng `prefers-reduced-motion`.
  - Viền tách thẻ trong `prefers-color-scheme: dark`.
  - Mỗi nút "Chi tiết" có `aria-label` riêng ("Xem chi tiết Hang Sơn Đoòng"…), hộp thoại có `aria-describedby="mdBody"` để trình đọc màn hình đọc luôn lịch trình.
  - Ảnh thẻ 2 và 3 có `loading="lazy"`, cả 3 ảnh có `decoding="async"`.
  - Nút thiếu `data-title` / `data-info` thì hộp thoại hiện chữ mặc định thay vì "undefined".

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, JS dạng module | `<link … bootstrap@6.0.0-alpha.2/dist/css/bootstrap.min.css>` và `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Nền trang, khung nội dung | `<body class="bg-1">`, nội dung trong `.container` | ✅ |
| Tiêu đề | `h2.text-center.fg-danger` "Danh lam thắng cảnh" | ✅ |
| Lưới 3 thẻ | `.row.g-7`, mỗi cột `sm:col-6 lg:col-4` (đo được: 1 cột ở 375px, 2 cột ở 700px, 3 cột rộng 376px ở 1280px) | ✅ |
| Thẻ địa danh | `.card.h-100.shadow-sm`: `img.card-img-top`, `.card-body` gồm `h5.card-title`, `p.card-text.fg-3`, `button.btn-solid.theme-danger.mt-auto.w-100` "Chi tiết" | ✅ |
| Ảnh thẻ cao 175px | `.card-img-top { height: 175px; object-fit: cover; }` trong `css/style.css` (đo được 175px) | ✅ |
| Nút mở hộp thoại | `data-bs-toggle="dialog" data-bs-target="#md"` kèm `data-title` và `data-info` (lịch trình, giá vé) | ✅ |
| Ảnh và mô tả đúng đề | `images/2-son-doong.jpg`, `images/5-mekong.jpg`, `images/6-phong-nha.jpg` kèm đúng 3 câu mô tả | ✅ |
| Khối câu hỏi thường gặp | `div.accordion.theme-primary#ac.mt-7.shadow-sm` gồm 2 `details.accordion-item[name="ac"]`, mỗi mục có `summary.accordion-header` (+ `svg.accordion-icon`) và `div.accordion-body` | ✅ |
| Mục 1 mở sẵn, mục 2 đóng | Mục "Kinh nghiệm du lịch" có `open`; "Chi phí dự kiến" đóng (đã thử: mở mục 2 thì mục 1 tự đóng) | ✅ |
| Hộp thoại chi tiết | `<dialog class="dialog" id="md">`: `.dialog-header` (`h5.dialog-title#mdTitle` + `.btn-close`), `.dialog-body#mdBody`, `.dialog-footer` với `button.btn-solid.theme-secondary` "Đóng" `data-bs-dismiss="dialog"` | ✅ |
| Nội dung hộp thoại theo địa danh | `<script type="module">` lắng nghe `show.bs.dialog` trên `#md`, đọc `event.relatedTarget.dataset` (đã thử: bấm thẻ Cửu Long hiện đúng tiêu đề và lịch trình; Esc đóng hộp thoại) | ✅ |
| Cải tiến thêm (ngoài đề) | `aria-label` riêng cho 3 nút, `aria-describedby` cho `#md`, `loading="lazy"` cho ảnh 2 và 3, chữ mặc định khi thiếu `data-*` (đã thử ở 375px: hộp thoại hiện đúng; nút không có `data-*` hiện "Chi tiết địa danh" / "Thông tin đang được cập nhật."; ảnh vẫn cao 175px) | ✅ |
| Quy chuẩn nộp bài | `ex27/index.html`, `ex27/css/style.css`, `ex27/images/`; CSS nạp bằng `<link>`, không `<style>`, không `style=""` | ✅ |
| Đặt tên | Thư mục, tệp bằng tiếng Anh, chữ thường, nối gạch ngang | ✅ |

> Ghi chú:
> - Trang có thêm một thẻ `h1` ẩn (`visually-hidden`) để trình đọc màn hình có tiêu đề cấp 1. Giao diện vẫn giữ `h2` như đề.
> - Có thêm chân trang nhỏ "© 2026 CSE.TLU - Danh lam thắng cảnh"; ảnh mục tiêu không có phần này.
> - Đoạn JavaScript viết trong `<script type="module">` ngay trong trang, đúng như đề ghi. Nếu tách ra tệp `.js` riêng thì khi mở thẳng file (`file://`), trình duyệt chặn module ngoài.
> - Bản đề cũ ghi `bai27.html`, `Anh/Bai27/` và CSS trong `<style>`; bài nộp theo bản đề mới.

## Hướng dẫn sử dụng

1. Bấm **Chi tiết** ở một thẻ để mở hộp thoại xem lịch trình và giá vé của địa danh đó.
2. Đóng hộp thoại bằng nút **Đóng**, nút ✕ hoặc phím **Esc**.
3. Bấm tiêu đề "Kinh nghiệm du lịch" / "Chi phí dự kiến" để mở câu trả lời; mỗi lúc chỉ mở một mục.

## Cách chạy

1. Tải hoặc clone repository về máy. Cần Internet để tải Bootstrap từ CDN.
2. Mở file `ex27/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Bài tập phục vụ mục đích học tập trong học phần CSE122. Ảnh địa danh chỉ dùng minh họa cho bài tập.
