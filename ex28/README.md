# Bài 28: Trình chiếu ảnh Carousel & Tabs

## Giới thiệu

Trang **"Khám phá điểm đến"** giới thiệu một hành trình du lịch, dựng bằng Bootstrap 6 (6.0.0-alpha.2). Trang có hai phần:

- **Carousel**:
  - Trình chiếu 3 ảnh: Vịnh Hạ Long, Hang Sơn Đoòng, Thác Bản Giốc.
  - Mỗi ảnh có hộp chú thích nền đen mờ.
  - Hàng điều khiển phủ trên ảnh gồm nút lùi, 3 chấm chỉ mục và nút tiến.
  - Tự chạy khi mở trang.
- **Nav Pills / Tabs**:
  - 3 tab: Giới thiệu, Lịch trình, Chi phí.
  - Bấm tab nào thì khung bên dưới hiện nội dung tab đó.

## Ảnh giao diện

Máy tính (1280px):

![Giao diện bài 28 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 28 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex28/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js            (nhớ tab đang xem, thêm ngoài đề)
└── images/
    ├── 1-vinh-ha-long.jpg
    ├── 2-son-doong.jpg
    ├── 3-thac-ban-gioc.jpg
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Bootstrap 6 qua CDN, JavaScript dạng module.
- Carousel v6:
  - Khung `carousel carousel-overlay slide`, tự chạy bằng `data-bs-autoplay="true"` (thay cho `data-bs-ride` của v5).
  - Điều khiển gom vào `.carousel-overlay-controls`.
  - Nút dùng `btn-icon btn-subtle theme-secondary`; biểu tượng là `carousel-icon-prev` / `carousel-icon-next`.
- v6 bỏ `.carousel-caption`, nên hộp chú thích được tự dựng bằng tiện ích: `position-absolute bottom-0 start-50 translate-middle-x mb-12` và `bg-black bg-opacity-50 fg-white`.
- Tabs v6:
  - `.nav-pills` là khối `inline-flex`, nên phải bọc trong `d-flex justify-content-center` để căn giữa.
  - `data-bs-toggle="tab"` dùng chung cho cả tabs lẫn pills.
  - `.tab-pane` tự mờ dần khi hiện, không cần `.fade`.
- Thang khoảng cách v6: `3` = .5rem, `5` = 1rem, `7` = 1.5rem, `9` = 2rem, `12` = 3rem.
- Trợ năng:
  - `role="tablist"` / `role="tab"` / `role="tabpanel"`, kèm `aria-selected`, `aria-controls`, `aria-labelledby`.
  - Chỉ mục có `aria-current` và `aria-label`.
  - Nút điều khiển có chữ ẩn "Trước" / "Tiếp" (`visually-hidden`).
- JavaScript thêm (`js/main.js`, nạp `defer`): lưu tab vừa chọn vào `sessionStorage`. Tải lại trang vẫn mở đúng tab đó.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, JS dạng module | `<link … bootstrap@6.0.0-alpha.2 …>` và `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Nền trang, khung nội dung 900px | `<body class="bg-1">`; `.container { max-width: 900px; }` trong `css/style.css` (đo được: khung trình chiếu rộng 876px = 900px trừ lề trong) | ✅ |
| Tiêu đề | `h1.text-center.fg-primary.fw-bold` "Khám phá điểm đến" | ✅ |
| Bộ trình chiếu | `div#trinh.carousel.carousel-overlay.slide.rounded.overflow-hidden.shadow` + `data-bs-autoplay="true"` | ✅ |
| 3 slide | `.carousel-inner` gồm 3 `.carousel-item.position-relative`; ảnh `img.d-block.w-100`; slide đầu `.active` | ✅ |
| Ảnh cao 360px | `.carousel-item img { height: 360px; object-fit: cover; }` (đo được 360px ở cả 1280px và 375px) | ✅ |
| Hộp chú thích tự dựng | `div.position-absolute.bottom-0.start-50.translate-middle-x.mb-12.bg-black.bg-opacity-50.fg-white.text-center.rounded.px-7.py-3` gồm `h5` và `p.mb-0` | ✅ |
| Nội dung 3 slide | Vịnh Hạ Long – "Kỳ quan thiên nhiên thế giới"; Hang Sơn Đoòng – "Khám phá lòng đất kỳ vĩ"; Thác Bản Giốc – "Vẻ đẹp biên cương Việt Nam" | ✅ |
| Hàng điều khiển | `.carousel-overlay-controls` sau `.carousel-inner`, theo thứ tự: nút lùi `button.btn-icon.btn-subtle.theme-secondary` (`data-bs-slide="prev"`, `span.carousel-icon-prev`, chữ ẩn "Trước"), `.carousel-indicators` 3 nút `data-bs-slide-to="0/1/2"` (nút đầu `.active` + `aria-current="true"`), nút tiến (`data-bs-slide="next"`, `span.carousel-icon-next`, chữ ẩn "Tiếp") | ✅ |
| Thanh 3 tab | `div.d-flex.justify-content-center.mt-9` > `ul.nav.nav-pills`; 3 `button.nav-link` `data-bs-toggle="tab"` `data-bs-target="#t1/#t2/#t3"`, nút đầu `.active` | ✅ |
| Khung nội dung tab | `div.tab-content.bg-body.border.p-7.mt-5.rounded.shadow-sm` chứa 3 `div.tab-pane`; `#t1` có `.show.active` | ✅ |
| Nội dung 3 tab | Đúng từng câu của đề cho Giới thiệu, Lịch trình, Chi phí (đã thử: bấm "Lịch trình" hiện đúng nội dung, `aria-selected` chuyển theo) | ✅ |
| Quy chuẩn nộp bài | `ex28/index.html`, `ex28/css/style.css`, `ex28/images/`; CSS nạp bằng `<link>`, không `<style>`, không `style=""` | ✅ |
| Responsive | Ở 375px không tràn ngang (`scrollWidth` = 375); chú thích rộng tối đa 90% ảnh | ✅ |
| Cải tiến thêm (ngoài đề) | `alt` ảnh slide 1 tả đúng ảnh thật (bãi biển, hàng dừa); `role="region"` + `aria-roledescription="carousel"` cho `#trinh`, mỗi slide `role="group"` `aria-roledescription="slide"` `aria-label="1 / 3"`…; `js/main.js` bọc `sessionStorage` trong `try / catch`; ảnh slide 1 `fetchpriority="high"` (đã thử: chọn tab Chi phí rồi tải lại vẫn mở Chi phí; nút Tiếp và chấm chỉ mục chuyển đúng ảnh; không tràn ngang ở 375px) | ✅ |

> Ghi chú:
> - Ảnh nguồn rộng 411px (cắt từ đề), nên khi phóng lên khung 876 × 360px ảnh hơi mờ.
> - Có thêm chân trang nhỏ "© 2026 CSE.TLU - Khám phá điểm đến"; ảnh mục tiêu không có phần này.
> - Bản đề cũ ghi `bai28.html`, `Anh/Bai28/` và CSS trong `<style>`; bài nộp theo bản đề mới.

## Hướng dẫn sử dụng

1. Trình chiếu tự chuyển ảnh. Rê chuột lên ảnh để tạm dừng.
2. Bấm nút ‹ / › hoặc một chấm chỉ mục để chuyển ảnh. Khi tiêu điểm đang ở trình chiếu, có thể dùng phím mũi tên trái / phải.
3. Bấm tab **Giới thiệu**, **Lịch trình** hoặc **Chi phí** để xem nội dung tương ứng. Tải lại trang vẫn giữ tab đang xem.

## Cách chạy

1. Tải hoặc clone repository về máy. Cần Internet để tải Bootstrap từ CDN.
2. Mở file `ex28/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Bài tập phục vụ mục đích học tập trong học phần CSE122. Ảnh địa danh chỉ dùng minh họa cho bài tập.
