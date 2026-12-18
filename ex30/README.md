# Bài 30: Bảng điều khiển quản trị Admin Dashboard

## Giới thiệu

Trang **"Bảng điều khiển quản trị – CSE.TLU Admin"** dựng bằng Bootstrap 6 (6.0.0-alpha.2), trải toàn màn hình. Trang gồm:

- **Thanh bên trái** (nền tối, rộng 230px):
  - Tiêu đề "CSE.TLU Admin".
  - Menu dọc: Tổng quan, Sinh viên, Bài tập, Báo cáo. Mục đang chọn có nền xanh; các mục khác chữ trắng mờ.
- **Vùng nội dung chính**:
  - Tiêu đề "Bảng điều khiển học phần Web" và nút "+ Thêm bài tập".
  - 4 thẻ chỉ số (Sinh viên 128, Đã nộp 96, Chưa nộp 32, Điểm TB 7.8), mỗi thẻ có thanh tiến độ cao 6px.
  - Khối "Tiến độ theo chương": danh sách 4 chương kèm huy hiệu trạng thái.

## Ảnh giao diện

Máy tính (1280px):

![Giao diện bài 30 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 30 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex30/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── main.js            (tô sáng mục menu đang chọn, thêm ngoài đề)
└── images/
    ├── screenshot.jpg          (ảnh chụp cho README, đề không dùng ảnh)
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Bootstrap 6 qua CDN; JavaScript của Bootstrap chỉ có dạng module ES.
- Khung toàn màn hình: `container-fluid px-0` > `row g-0 min-vh-100`.
  - Ở v6, `.row` dùng `gap` cho khe hở cột, nên `g-0` giúp thanh bên dính sát vùng nội dung.
  - `main.col` tự co giãn, chiếm phần còn lại.
- Màu v6:
  - `bg-inverse` thay `bg-dark`; `fg-white` thay `text-white`; `fg-white fg-opacity-50` thay `text-white-50`.
  - `fg-primary` / `fg-success` / `fg-warning` / `fg-danger` cho con số.
- Menu dọc `nav flex-column gap-1`:
  - Ở v6 `.nav-link` là flex căn giữa, nên thêm `w-100 justify-content-start` để mục rộng hết cột và chữ căn trái.
  - Mục đang chọn có `aria-current="page"`.
- Lưới `row g-5` + 4 × `md:col-3` (4 × 3 = 12 cột từ 768px). Dưới 768px mỗi thẻ một hàng.
- Thanh tiến độ: `.progress` có `role="progressbar"`, `aria-valuenow` / `aria-valuemin` / `aria-valuemax`. Bên trong là `.progress-bar.theme-*`. Chiều cao đặt bằng biến `.progress { --bs-progress-height: 6px; }`.
- Màu bằng `theme-*`: cùng một lớp dùng được cho nút (`btn-solid`), huy hiệu (`badge`) và thanh tiến độ (`progress-bar`).
- `list-group list-group-flush`: bỏ viền ngoài và bo góc, để danh sách khớp khít trong `.card`.
- CSS của Bootstrap 6 nằm trong `@layer`, nên quy tắc trong `css/style.css` (như `.sidebar`) luôn thắng tiện ích mà không cần `!important`.
- JavaScript (`js/main.js`, nạp `defer`):
  - Bấm mục menu nào thì mục đó được tô sáng, kèm `aria-current`.
  - Mở trang kèm `#sinh-vien`, `#bai-tap` hoặc `#bao-cao` thì tô sáng đúng mục.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, `css/style.css` nạp sau, JS dạng module | `<link … bootstrap@6.0.0-alpha.2 …>`, `<link rel="stylesheet" href="css/style.css">`, `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Khung toàn màn hình | `body.bg-1` > `.container-fluid.px-0` > `.row.g-0.min-vh-100` | ✅ |
| Thanh bên trái | `aside.sidebar.bg-inverse.fg-white.p-5`; `css/style.css` khai báo `.sidebar { width: 230px; }` (đo được: 230px ở màn 1280px) | ✅ |
| Tiêu đề quản trị | `h5.fw-bold.border-bottom.pb-3` "CSE.TLU Admin" | ✅ |
| Menu dọc | `ul.nav.flex-column.gap-1.mt-5`, mỗi mục `li.nav-item > a.nav-link.w-100.justify-content-start`; Tổng quan có `.active.bg-primary.fg-white.rounded` + `aria-current="page"`; Sinh viên, Bài tập, Báo cáo có `.fg-white.fg-opacity-50` | ✅ |
| Vùng nội dung | `main.col.p-7` (đo được: rộng 1050px = 1280 − 230) | ✅ |
| Thanh tiêu đề | `.d-flex.justify-content-between.align-items-center.mb-7`: `h3.fw-bold.mb-0` "Bảng điều khiển học phần Web" và `button.btn-solid.theme-primary.btn-sm` "+ Thêm bài tập" | ✅ |
| 4 thẻ chỉ số | `.row.g-5.mb-7`, mỗi cột `.md:col-3` > `.card.shadow-sm.border-0.h-100` > `.card-body` gồm `div.fg-3.text-sm`, `h3.fw-bold.fg-*.mb-0`, `.progress` > `.progress-bar.theme-*` | ✅ |
| Giá trị và tỉ lệ | 128 `fg-primary` 80%; 96 `fg-success` 75%; 32 `fg-warning` 25%; 7.8 `fg-danger` 78% (đo được tỉ lệ thanh: 80 / 75 / 25 / 78%) | ✅ |
| Thanh tiến độ cao 6px | `.progress { --bs-progress-height: 6px; }` trong `css/style.css` (đo được 6px) | ✅ |
| Khối tiến độ theo chương | `.card.shadow-sm.border-0` với `.card-header.bg-white.fw-bold` "Tiến độ theo chương" và `ul.list-group.list-group-flush` 4 `li.list-group-item.d-flex.justify-content-between.align-items-center` | ✅ |
| Huy hiệu 4 chương | `theme-success` "Hoàn thành 100%", `theme-primary` "Đang học 85%", `theme-info` "Đang học 70%", `theme-warning` "Mới mở 50%" | ✅ |
| Quy chuẩn nộp bài | `ex30/index.html`, `ex30/css/style.css`; CSS nạp bằng `<link>`, không có `<style>` | ✅ |
| Cải tiến thêm (ngoài đề) | Mục menu sáng lên cả khi `:focus-visible`; `scroll-behavior: smooth` (chỉ khi không chọn giảm chuyển động); nghe `hashchange` để tô sáng đúng mục khi bấm Quay lại; `@media print` ẩn thanh bên và nút, thẻ không bị cắt đôi (đã thử: bấm Báo cáo rồi Quay lại thì "Tổng quan" sáng lại; không tràn ngang ở 375px) | ✅ |

> Ghi chú:
> - Thanh tiến độ dùng `style="width: …%"` vì đề ghi rõ như vậy. Độ rộng thanh là dữ liệu của từng thẻ, không phải kiểu trình bày chung. Đây là chỗ duy nhất trong bài có thuộc tính `style`.
> - **Dưới 768px** thanh bên xếp lên trên và rộng hết màn hình. Lý do: nếu giữ 230px ở màn 375px thì vùng nội dung chỉ còn khoảng 145px, không đọc được. Từ 768px trở lên thanh bên vẫn đúng 230px như đề.
> - **Chế độ tối**: `bg-inverse` tự đảo thành nền sáng làm chữ trắng của thanh bên biến mất. Vì vậy `css/style.css` giữ nền tối cho thanh bên và đổi nền tiêu đề khối `bg-white` theo nền thẻ. Giao diện sáng mặc định không đổi.
> - Các mục menu trỏ tới khối tương ứng trong trang: Tổng quan → `#tong-quan` (vùng nội dung), Sinh viên → `#sinh-vien`, Bài tập → `#bai-tap` (thẻ Đã nộp), Báo cáo → `#bao-cao` (khối tiến độ). Nhờ vậy không có liên kết chết.
> - Trang có thêm một `h1` ẩn (`visually-hidden`) cho trình đọc màn hình; giao diện vẫn dùng `h3` như đề.
> - Bản đề cũ ghi `bai30.html` và CSS trong `<style>`; bài nộp theo bản đề mới.

## Hướng dẫn sử dụng

1. Bấm một mục ở thanh bên (Sinh viên, Bài tập, Báo cáo): mục đó được tô xanh và trang cuộn tới khối tương ứng.
2. Rê chuột lên mục menu chưa chọn để thấy hiệu ứng làm sáng.
3. Thu hẹp cửa sổ dưới 768px: thanh bên chuyển lên trên, 4 thẻ chỉ số xếp thành một cột.

## Cách chạy

1. Tải hoặc clone repository về máy. Cần Internet để tải Bootstrap từ CDN.
2. Mở file `ex30/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Bài tập phục vụ mục đích học tập trong học phần CSE122. Số liệu trên bảng điều khiển lấy từ đề bài, chỉ dùng minh họa.
