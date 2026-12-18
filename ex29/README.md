# Bài 29: Bảng dữ liệu sinh viên & Phân trang

## Giới thiệu

Trang **"Bảng kết quả học tập"** dựng bằng Bootstrap 6 (6.0.0-alpha.2). Toàn bộ nằm trong một thẻ card:

- **Thanh tiêu đề**: tiêu đề bên trái, huy hiệu "Học kỳ 2 - 2026" bên phải.
- **Bảng dữ liệu**:
  - 5 sinh viên, có các cột Mã SV, Họ và tên, Lớp, Điểm TB và Trạng thái.
  - Đầu bảng nền tối; các dòng tô xen kẽ và sáng lên khi rê chuột.
  - Trạng thái hiện bằng huy hiệu: xanh lá "Đạt", vàng "Thi lại".
  - Trên điện thoại, bảng cuộn ngang trong khung, không làm vỡ trang.
- **Thanh phân trang**:
  - Gồm Trước, 1, 2, 3, Sau.
  - Bấm vào trang nào thì trang đó được tô sáng (`.active`).
  - Ở trang đầu nút "Trước" bị khóa; ở trang cuối nút "Sau" bị khóa.

## Ảnh giao diện

Máy tính (1280px):

![Giao diện bài 29 trên máy tính](images/screenshot.jpg)

Điện thoại (375px, bảng cuộn ngang):

![Giao diện bài 29 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex29/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── screenshot.jpg          (ảnh chụp cho README, đề không dùng ảnh)
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Bootstrap 6 qua CDN. JavaScript của Bootstrap chỉ có dạng module ES.
- Bảng:
  - `table table-striped table-hover align-middle` cho dòng xen kẽ, nổi dòng khi rê chuột và căn giữa theo chiều dọc.
  - Bảng đặt trong `.table-responsive` để cuộn ngang trên điện thoại.
- `<thead data-bs-theme="dark">` thay cho `.table-dark` (đã bỏ ở v6): chỉ phần đầu bảng chuyển sang chế độ màu tối.
- Huy hiệu v6:
  - `badge theme-success` / `theme-warning` / `theme-primary` thay cho `text-bg-*` của v5.
  - Lớp `theme-*` tự chọn màu chữ tương phản, ví dụ chữ tối trên nền vàng.
  - `badge-lg` phóng to huy hiệu học kỳ.
- Phân trang:
  - Cấu trúc `nav[aria-label] > ul.pagination > li.page-item > a.page-link`.
  - Trang hiện tại có `.active` và `aria-current="page"`; nút bị khóa có `.disabled` và `aria-disabled="true"`.
- JavaScript (`<script type="module">` trong trang, như đề khuyến khích):
  - `classList.toggle('active', …)` chuyển trang đang chọn.
  - Cập nhật `aria-current`, rồi khóa hoặc mở nút Trước / Sau.
  - `event.preventDefault()` để trang không nhảy.
- Trợ năng:
  - `th scope="col"` cho đầu cột.
  - `<caption class="visually-hidden">` mô tả bảng.
  - Một `h1` ẩn làm tiêu đề trang.
  - Vùng `aria-live="polite"` ẩn: trình đọc màn hình đọc "Đang xem trang X trên 3" khi chuyển trang.
  - Nút phân trang bị khóa có `tabindex="-1"`, nên phím Tab bỏ qua nó.
- CSS riêng:
  - Bảng rộng tối thiểu 640px (`min-width`), nhờ đó điện thoại cuộn ngang thay vì bóp méo cột.
  - Chữ số đều nhau (`tabular-nums`) cho cột Mã SV và Điểm TB.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, `css/style.css` nạp sau, JS dạng module | `<link … bootstrap@6.0.0-alpha.2 …>`, `<link rel="stylesheet" href="css/style.css">`, `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Khung trang | `body.bg-1` > `.container` > `.card.shadow-sm` > `.card-body.p-7` | ✅ |
| Thanh tiêu đề & huy hiệu | `.d-flex.justify-content-between.align-items-center.mb-5` chứa `h4.fw-bold.mb-0` "Bảng kết quả học tập" và `span.badge.badge-lg.theme-primary` "Học kỳ 2 - 2026" | ✅ |
| Bảng đáp ứng | `.table-responsive` > `table.table.table-striped.table-hover.align-middle` | ✅ |
| Đầu bảng tối | `<thead data-bs-theme="dark">` 6 cột `#`, Mã SV, Họ và tên, Lớp, Điểm TB, Trạng thái, đều `th scope="col"` (đo được: nền đầu bảng tối) | ✅ |
| 5 sinh viên | Đúng mã SV, họ tên, lớp, điểm như đề; huy hiệu `.badge.theme-success` "Đạt", riêng Phạm Minh Dũng `.badge.theme-warning` "Thi lại" | ✅ |
| Thanh phân trang | `nav[aria-label] > ul.pagination.justify-content-center.mb-0`: Trước (`.page-item.disabled`), 1 (`.page-item.active`, `a` có `aria-current="page"`), 2, 3, Sau; mỗi mục `li.page-item > a.page-link` | ✅ |
| (Khuyến khích) Chuyển `.active` khi bấm trang | `<script type="module">` trong trang (đã thử: bấm 3 thì trang 3 active và "Sau" bị khóa; bấm Trước về trang 2; bấm 1 thì "Trước" bị khóa) | ✅ |
| Cuộn ngang ở 375px | Đo được: khung bảng rộng 302px, nội dung bảng 640px, nên cuộn ngang; trang không tràn (`scrollWidth` = 375) | ✅ |
| Quy chuẩn nộp bài | `ex29/index.html`, `ex29/css/style.css`; CSS nạp bằng `<link>`, không `<style>`, không `style=""` | ✅ |
| Cải tiến thêm (ngoài đề) | Khung `.table-responsive` có `tabindex="0"` `role="region"` `aria-label` để cuộn ngang bằng bàn phím; nút Trước / Sau có `aria-label` "Trang trước" / "Trang sau"; script bỏ tham số `announce` thừa (đã thử ở 375px: khung nhận tiêu điểm và cuộn được; bấm 3 → "Đang xem trang 3 trên 3", "Sau" bị khóa; bấm Trước → trang 2) | ✅ |

> Ghi chú:
> - Liên kết trang 1, 2, 3, Sau trỏ tới `#ketqua` (id của thẻ bảng) để không có liên kết chết. JavaScript chặn nhảy trang và chỉ chuyển trạng thái `.active`. Dữ liệu chỉ có 5 sinh viên nên nội dung bảng không đổi theo trang.
> - Có thêm chân trang nhỏ "© 2026 CSE.TLU - Bảng kết quả học tập"; ảnh mục tiêu không có phần này.
> - Thư mục `images/` chỉ chứa ảnh chụp cho README; bản thân trang không dùng ảnh nào.
> - Bản đề cũ ghi `bai29.html` và CSS trong `<style>`; bài nộp theo bản đề mới.

## Hướng dẫn sử dụng

1. Rê chuột lên một dòng để làm nổi dòng đó.
2. Bấm số trang 1, 2, 3 hoặc Trước / Sau để chuyển trang đang chọn.
3. Trên điện thoại, vuốt ngang trong khung bảng để xem các cột Lớp, Điểm TB, Trạng thái.

## Cách chạy

1. Tải hoặc clone repository về máy. Cần Internet để tải Bootstrap từ CDN.
2. Mở file `ex29/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Bài tập phục vụ mục đích học tập trong học phần CSE122. Dữ liệu sinh viên trong bảng lấy từ đề bài, chỉ dùng minh họa.
