# Bài 26: Form đăng ký CLB Lập trình Web với Bootstrap

## Giới thiệu

Biểu mẫu **"Đăng ký Câu lạc bộ Lập trình Web"** dựng bằng Bootstrap 6 (6.0.0-alpha.2), gồm:

- Một thẻ card căn giữa trang, rộng tối đa 720px, tiêu đề nền xanh lá chữ trắng.
- Lưới biểu mẫu `row g-5`: từ 768px trở lên Họ và tên / Mã sinh viên và Email / Lớp nằm 2 cột; màn hình nhỏ hơn thì mỗi ô một hàng.
- 3 radio kỹ năng yêu thích nằm ngang, ô mục tiêu tham gia, ô cam kết và cặp nút **Nhập lại** / **Đăng ký ngay** căn phải.
- JavaScript (`js/script.js`): khi bấm **Đăng ký ngay**, trang không tải lại. Nếu đã điền đủ các ô bắt buộc, hộp thông báo xanh hiện dòng *"Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: …"*. Khi bấm **Nhập lại**, hộp thông báo ẩn đi.

## Ảnh giao diện

Máy tính (1280px):

![Giao diện bài 26 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 26 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex26/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── screenshot.jpg          (ảnh chụp cho README, đề không dùng ảnh)
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Nạp Bootstrap 6 qua CDN. Phần JS của Bootstrap phải nạp dạng module (`<script type="module">`).
- Card: `.card` + `.card-header` + `.card-body`. Màu nền dùng `bg-success`, màu chữ tương phản dùng `fg-contrast-success` (v6 đổi `text-*` thành `fg-*`).
- Lưới biểu mẫu: `row g-5` (khoảng cách 1rem) với `md:col-6` / `col-12`. Breakpoint v6 viết dạng tiền tố.
- `.form-field`: lưới CSS đặt nhãn trên ô nhập. Với `.radio` / `.check` thì ô chọn ở cột 1, nhãn ở cột 2, không cần lớp bọc `form-check`.
- `<select class="form-control">`: v6 bỏ `.form-select`.
- Nút v6 không cần `.btn`: `btn-solid theme-secondary`, `btn-solid theme-success`.
- `alert theme-success` cho hộp thông báo; `d-none` để ẩn sẵn.
- `data-bs-validate` trên `<form>`: chỉ tô viền đỏ ô bắt buộc sau khi người dùng đã tương tác (`:user-invalid`).
- JavaScript:
  - `addEventListener('submit')` và `e.preventDefault()`.
  - `form.checkValidity()` / `reportValidity()` kiểm tra ô bắt buộc.
  - `classList.remove/add('d-none')` để hiện hoặc ẩn thông báo.
  - Sự kiện `reset` cho nút Nhập lại; sau đó `focus()` đưa con trỏ về ô Họ và tên.
  - `setCustomValidity()` báo lỗi khi Họ và tên chỉ gồm khoảng trắng (`required` không bắt được trường hợp này).
  - `scrollIntoView({ block: "nearest" })` cuộn tới hộp thông báo khi nó đang khuất trên điện thoại.
- Trợ năng:
  - Nhóm radio đặt trong `<fieldset>` + `<legend>`.
  - Ô bắt buộc có `aria-required="true"`.
  - Hộp kết quả có `role="alert"` để trình đọc màn hình đọc thông báo.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Bootstrap 6.0.0-alpha.2 qua CDN, JS dạng module, nạp `css/style.css` sau Bootstrap | `<link … bootstrap@6.0.0-alpha.2 …>` rồi `<link rel="stylesheet" href="css/style.css">`; `<script type="module" src="…bootstrap.bundle.min.js">` | ✅ |
| Thân trang | `<body class="bg-1 py-7">` chứa `.container` | ✅ |
| Thẻ biểu mẫu căn giữa | `.card.club-card.shadow-sm.mx-auto`; `css/style.css` khai báo `.club-card { max-width: 720px; }` (đo được: rộng 720px, cách trái 280px ở màn 1280px) | ✅ |
| Tiêu đề biểu mẫu | `.card-header.bg-success.fg-contrast-success.fw-bold.fs-lg` "Đăng ký Câu lạc bộ Lập trình Web"; thân `.card-body.p-7` | ✅ |
| Form | `<form id="frmClb" class="row g-5" data-bs-validate>`, mỗi ô là một cột `.form-field` với `label.form-label.fw-semibold` | ✅ |
| Hàng 1 | 2 cột `.md:col-6`: `#hoTen` (placeholder "Nguyễn Văn A"), `#maSv` (placeholder "2251172001"), cả hai `input.form-control` có `required` | ✅ |
| Hàng 2 | 2 cột `.md:col-6`: `#email` `type="email"` placeholder "sv@tlu.edu.vn" `required`; `<select id="lop" class="form-control">` gồm 64KTPM1, 64KTPM2, 64CNTT1, 64HTTT1 | ✅ |
| Hàng 3 | `.col-12.form-group` "Kỹ năng yêu thích" + `.d-flex.flex-wrap.gap-7`: 3 `.form-field` gồm `input.radio` `name="kn"` và `label for` khớp `id`; HTML5 / CSS3 `checked` | ✅ |
| Hàng 4 | `.col-12`: `textarea.form-control` `rows="3"` placeholder "Giới thiệu ngắn gọn về bản thân..." | ✅ |
| Hàng 5 | `.col-12.form-field`: `input.check` `checked` `required` + nhãn "Tôi cam kết tham gia đầy đủ các buổi sinh hoạt CLB" | ✅ |
| Hàng 6 | `.col-12.text-end`: `button.btn-solid.theme-secondary.me-3` "Nhập lại" (`type="reset"`), `button.btn-solid.theme-success` "Đăng ký ngay" (`type="submit"`) | ✅ |
| Hộp kết quả | `<div id="ketQua" class="alert theme-success mt-5 mb-0 d-none" role="alert">` ngay dưới form | ✅ |
| JavaScript gửi biểu mẫu | `e.preventDefault()`; `checkValidity()`; hợp lệ thì ghi "Đăng ký thành công: Họ tên (Mã SV - Lớp) \| Kỹ năng: …" và bỏ `d-none` (đã thử: bỏ trống thì hộp vẫn ẩn; điền đủ thì hiện đúng dòng) | ✅ |
| JavaScript nút Nhập lại | Sự kiện `reset` thêm lại `d-none` (đã thử: hộp ẩn, radio quay về HTML5 / CSS3) | ✅ |
| Kiểm tra thêm (ngoài đề) | Mã SV `pattern="[0-9]{10}"` `maxlength="10"` `inputmode="numeric"`; họ tên toàn khoảng trắng bị từ chối (đã thử: "123", "22511720AB", "   " đều không đăng ký được; hộp vẫn ẩn) | ✅ |
| Quy chuẩn nộp bài | `ex26/index.html`, `ex26/css/style.css`, `ex26/js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không `<style>`, không `style=""` | ✅ |
| Responsive | Dưới 768px mỗi ô một hàng (đo ở 375px: các cột rộng 302px, không tràn ngang) | ✅ |

> Ghi chú:
> - Ô cam kết để `checked` sẵn vì đề yêu cầu như vậy.
> - Thêm phần chân trang nhỏ "© 2026 CSE.TLU - CLB Lập trình Web" để trang đủ `main` / `footer`; ảnh mục tiêu không có phần này.
> - Trang không khóa giao diện sáng: khi máy bật chế độ tối, Bootstrap 6 tự đổi màu và chữ vẫn đọc rõ (đã kiểm tra).
> - Bản đề cũ ghi `bai26.html` và CSS trong `<style>`; bài nộp theo bản đề mới là `ex26/index.html` và `ex26/css/style.css`.

## Hướng dẫn sử dụng

1. Điền Họ và tên, Mã sinh viên, Email; chọn Lớp và Kỹ năng yêu thích.
2. Bấm **Đăng ký ngay**:
   - Nếu còn ô bắt buộc trống, trình duyệt chỉ ra ô đó và viền ô chuyển đỏ.
   - Mã sinh viên phải gồm đúng 10 chữ số; Họ và tên không được chỉ có dấu cách.
   - Nếu đã đủ, hộp xanh bên dưới hiện thông tin vừa đăng ký.
3. Bấm **Nhập lại** để xóa biểu mẫu và ẩn hộp thông báo; con trỏ tự về ô Họ và tên để nhập lại ngay.

## Cách chạy

1. Tải hoặc clone repository về máy. Cần kết nối Internet để tải Bootstrap từ CDN.
2. Mở file `ex26/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Bài tập phục vụ mục đích học tập trong học phần CSE122.
