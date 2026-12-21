| `--cham` | `#ffffff` | `#ffffff` (giữ nguyên) | Chấm tròn trượt trong nút gạt |
# Bài 22: Chuyển đổi giao diện Sáng / Tối với CSS Variables & JS

## Giới thiệu

Trang `index.html` minh họa kỹ thuật **Dark / Light Theme**:

- **Bảng màu bằng biến CSS**: 5 biến khai báo trong `:root` cho chế độ Sáng, rồi ghi đè trong `body.toi` cho chế độ Tối.
- **Thanh đầu trang** (`.thanh-dau`): bên trái là tiêu đề "Chế độ Tối / Sáng". Bên phải là nút gạt hình viên thuốc (`.cong-gat`, 64px × 32px) có chấm tròn trắng trượt qua lại.
- **JavaScript** (`js/script.js`): nút gạt thêm/bỏ class `.toi` trên `<body>`, nhờ đó mọi thành phần tự đổi màu. Lựa chọn được ghi nhớ cho lần mở sau.
- **Chuyển màu mượt**: `transition` cho nền, chữ, thẻ và nút gạt.
- **3 thẻ giải thích** và dòng ghi chú cho biết chế độ đang bật.

Trang mở ra ở chế độ **Tối**, giống ảnh giao diện mục tiêu.

## Ảnh giao diện

Chế độ Tối (mặc định), viewport 929px, cùng bề rộng với ảnh giao diện mục tiêu:

![Giao diện bài 22 ở chế độ Tối](screenshot-toi.jpg)

Chế độ Sáng (sau khi gạt nút):

![Giao diện bài 22 ở chế độ Sáng](screenshot-sang.jpg)

Điện thoại (375px):

![Giao diện bài 22 trên điện thoại](screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex22/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
├── screenshot-toi.jpg
├── screenshot-sang.jpg
└── screenshot-mobile.jpg
```

Cấu trúc bắt buộc của đề chỉ gồm `index.html`, `css/style.css` và `js/script.js`; đề cũng ghi "Không sử dụng ảnh ngoài". Vì vậy bài không tạo thư mục `images/`. Ba ảnh chụp chỉ dùng cho README nên để ngay trong `ex22/`.

## Bảng biến màu

| Biến | Sáng (`:root`) | Tối (`body.toi`) | Dùng cho |
| --- | --- | --- | --- |
| `--nen` | `#ffffff` | `#0f172a` | Nền trang |
| `--chu` | `#0f172a` | `#e2e8f0` | Màu chữ |
| `--the` | `#f1f5f9` | `#1e293b` | Nền thẻ |
| `--vien` | `#e2e8f0` | `#334155` | Viền thẻ, nền nút gạt khi tắt |
| `--nhan` | `#2563eb` | `#60a5fa` | Tiêu đề thẻ, nền nút gạt khi bật, vòng focus |

## Kiến thức sử dụng

- **CSS Custom Properties**: mọi quy tắc chỉ dùng `var(--...)`, không viết cứng màu. Vì vậy chỉ cần đổi class trên `<body>` là cả trang đổi màu.
- **Nút gạt bằng CSS**:
  - `border-radius: 999px` tạo hình viên thuốc.
  - Chấm tròn đặt bằng `position: absolute`; ở chế độ Tối thì trượt sang phải bằng `transform: translateX(32px)`.
- **Transition**: `background-color`, `color`, `border-color`, `transform` đổi trong 0.4s. Khi bật `prefers-reduced-motion: reduce` thì bỏ hết transition.
- **JavaScript**:
  - `classList.toggle('toi', laToi)` thêm/bỏ class.
  - `setAttribute('aria-checked', ...)` cập nhật trạng thái công tắc.
  - `textContent` đổi chữ "TỐI" / "SÁNG" trong dòng ghi chú.
  - `localStorage` (bọc trong `try/catch`) ghi nhớ lựa chọn.
- **Trợ năng**:
  - Nút gạt là `<button role="switch">`, có `aria-checked` và `aria-label`. Bấm được bằng Enter / Space.
  - Có vòng focus rõ (`:focus-visible`).
  - Dòng ghi chú có `aria-live="polite"` để trình đọc màn hình đọc lại khi đổi chế độ.
- **Flexbox**: `justify-content: space-between` đặt tiêu đề bên trái, nút gạt bên phải.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Biến chế độ Sáng trong `:root`: `--nen`, `--chu`, `--the`, `--vien`, `--nhan` | Đúng tên và mã màu của đề | ✅ |
| Biến chế độ Tối trong `body.toi` | Ghi đè đủ 5 biến, đúng mã màu | ✅ |
| Thanh `.thanh-dau`: tiêu đề trái, nút gạt phải | Flexbox `space-between` | ✅ |
| Nút gạt `.cong-gat` 64px × 32px hình viên thuốc | `width: 64px; height: 32px; border-radius: 999px` | ✅ |
| Chấm tròn trắng trượt | `.cham-tron` trắng, `translateX(32px)` kèm transition | ✅ |
| Nút gạt bằng JavaScript thêm/bỏ `.toi` trên `<body>` | `document.body.classList.toggle('toi', ...)` | ✅ |
| Chuyển màu mượt bằng `transition` | `transition` 0.4s cho nền, chữ, thẻ, nút | ✅ |
| Cấu trúc nộp bài | `index.html`, `css/style.css`, `js/script.js` | ✅ |
| CSS nạp trong `<head>`, JS nạp trước `</body>` | `<link rel="stylesheet">` và `<script src="js/script.js">` | ✅ |

Đã kiểm tra trên trình duyệt:

- **Trạng thái ban đầu**: `body.toi`, `aria-checked="true"`, nền `rgb(15, 23, 42)`, nền thẻ `rgb(30, 41, 59)`, tiêu đề thẻ `rgb(96, 165, 250)`. Chấm tròn lệch 32px sang phải, ghi chú hiện "TỐI".
- **Gạt lần 1**: bỏ `.toi`, `aria-checked="false"`, nền trắng, nền thẻ `rgb(241, 245, 249)`, tiêu đề thẻ `rgb(37, 99, 235)`. Chấm tròn về trái, ghi chú hiện "SÁNG", `localStorage` lưu `sang`.
- **Gạt lần 2**: trở lại chế độ Tối, `localStorage` lưu `toi`.
- **Tải lại trang** sau khi chọn Sáng: trang mở thẳng ở chế độ Sáng. Ngay sau khi tải không có transition nào đang chạy (`document.getAnimations().length` = 0), tức không bị nháy từ Tối sang Sáng.
- Ở 375px không có thanh cuộn ngang (`scrollWidth` = 375).

So với ảnh mục tiêu ở viewport 929px (quy về tọa độ ảnh, tỉ lệ 1.4):

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Nút gạt (rộng × cao) | 88 × 45 | 89 × 45 |
| Thẻ 1 (trên – dưới) | 113 – 237 | 113 – 235 |
| Thẻ 2 (trên – dưới) | 256 – 380 | 255 – 376 |
| Thẻ 3 (trên – dưới) | 399 – 518 | 396 – 517 |

Ghi chú:

- **Đề trên PDF bị cắt** sau mục 2. Nội dung 3 thẻ và dòng ghi chú được chép từ ảnh giao diện mục tiêu.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" được thêm ngoài đề. Màu của nó theo biến nên cũng đổi theo chế độ.
- **Không có `@media (prefers-color-scheme: dark)`**: chế độ Tối ở đây do người dùng tự chọn bằng nút gạt, đúng yêu cầu của đề.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex22/index.html` bằng trình duyệt. Bài không cần Internet hay cài thêm gì.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.
4. Hoặc chạy `npx serve .` ở thư mục gốc repository rồi mở `http://localhost:3000/ex22/`.

## Hướng dẫn sử dụng

- Bấm nút gạt ở góc phải để chuyển giữa chế độ Tối và Sáng. Màu nền, chữ và thẻ chuyển dần trong 0.4 giây.
- Dùng bàn phím: nhấn Tab tới nút gạt, rồi nhấn Enter hoặc Space.
- Lựa chọn được ghi nhớ: mở lại trang sẽ thấy đúng chế độ đã chọn lần trước.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
