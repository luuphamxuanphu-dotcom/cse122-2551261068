# Bài 20: Phòng thí nghiệm hiệu ứng ảnh với CSS3 & SVG Filter

## Giới thiệu

Ứng dụng `index.html` cho thử 13 hiệu ứng trên ảnh hoa hồng. Bài nâng cấp các bộ lọc `IE Filter` cũ sang chuẩn hiện đại: **CSS3 Filter**, **Transform** và **SVG Filter**.

- **Khung trưng bày ảnh** (`.khung-anh`): nền tối `#1c2226`, bo góc 12px. Bên trong có ảnh `images/hoahong.gif` và dòng chữ nghệ thuật *"Special For You"* in nghiêng, màu vàng ánh kim chuyển sắc.
- **Thanh điều khiển** (`.thanh-nut`): 13 nút Gray · Xray · Invert · FlipH · FlipV · Glow · Shadow · Bold Shadow · DropShadow · Blur · Wave · Mask · Alpha.
- **Tương tác**: khi mở trang, nút Gray đã được chọn. Bấm nút nào thì nút đó sáng xanh `#0d6efd`, và ảnh chuyển mượt sang hiệu ứng tương ứng.

Đề không có thư mục `js/`, nên toàn bộ tương tác làm bằng **HTML + CSS thuần**, không có JavaScript.

## Ảnh giao diện

Máy tính (viewport 867px, cùng bề rộng với ảnh giao diện mục tiêu):

![Giao diện bài 20 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 20 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex20/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- **Nút bấm không cần JavaScript**: mỗi nút là `<label class="nut">` bọc một `<input type="radio" name="hieu-ung">`. Các radio cùng `name`, nên mỗi lúc chỉ chọn được một nút.
- **`:has()`** để đọc trạng thái của radio:
  - `.nut:has(input:checked)`: tô xanh nút đang chọn.
  - `.phong-thi-nghiem:has(#hu-gray:checked) .anh { filter: grayscale(1); }`: gắn hiệu ứng cho ảnh.
- **CSS Filter**: `grayscale`, `invert`, `drop-shadow`, `blur`, `opacity`, và `url(#song)` để gọi bộ lọc SVG.
- **Transform**: `scaleX(-1)` lật ngang, `scaleY(-1)` lật dọc.
- **SVG Filter** `<filter id="song">`: `feTurbulence` tạo vân nhiễu, `feDisplacementMap` dùng vân đó uốn ảnh thành gợn sóng.
- **Mask**: `mask-image: radial-gradient(...)` giữ phần giữa ảnh, viền ngoài mờ dần.
- **Chữ ánh kim**: `linear-gradient` 3 điểm màu, kết hợp `background-clip: text` và `-webkit-text-fill-color: transparent`.
- **Chuyển động mượt**: `transition: filter 0.4s, transform 0.4s`. Khi hệ điều hành bật giảm chuyển động (`prefers-reduced-motion: reduce`) thì bỏ transition.
- **Flexbox**: `.thanh-nut { display: flex; flex-wrap: wrap; justify-content: center; gap: 8px; }`.
- **Trợ năng**:
  - `fieldset` kèm `legend` (ẩn bằng lớp `.an-di`) cho nhóm nút.
  - `h1` ẩn, để trình đọc màn hình vẫn có tiêu đề trang.
  - Vòng focus vẽ trên nhãn qua `:has(input:focus-visible)`.
  - Đổi hiệu ứng được bằng phím mũi tên.

## Bảng hiệu ứng

| Nút | Thuộc tính CSS |
| --- | --- |
| Gray | `filter: grayscale(1)` |
| Xray | `filter: grayscale(1) invert(1)` |
| Invert | `filter: invert(1)` |
| FlipH | `transform: scaleX(-1)` |
| FlipV | `transform: scaleY(-1)` |
| Glow | `filter: drop-shadow(0 0 6px #ffd54f) drop-shadow(0 0 14px #ffb300)` |
| Shadow | `filter: drop-shadow(4px 4px 4px rgba(0, 0, 0, 0.7))` |
| Bold Shadow | `filter: drop-shadow(6px 6px 0 #000000)` |
| DropShadow | `filter: drop-shadow(12px 12px 6px rgba(0, 0, 0, 0.85))` |
| Blur | `filter: blur(3px)` |
| Wave | `filter: url(#song)` (SVG `feTurbulence` + `feDisplacementMap`) |
| Mask | `mask-image: radial-gradient(ellipse at center, #000 45%, transparent 72%)` |
| Alpha | `filter: opacity(0.4)` |

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Khung `.khung-anh` nền `#1c2226`, bo góc 12px | `figure.khung-anh`, `border-radius: 12px` | ✅ |
| Hiển thị ảnh `images/hoahong.gif` | `<img class="anh" src="images/hoahong.gif" alt="Hoa hồng">` | ✅ |
| Chữ "Special For You" in nghiêng, vàng ánh kim | `figcaption`, `font-style: italic`, `linear-gradient` | ✅ |
| Chữ ánh kim bằng `background-clip: text` | Kèm `-webkit-background-clip` và `-webkit-text-fill-color` | ✅ |
| Thanh `.thanh-nut` có 13 nút đúng tên, đúng thứ tự | `fieldset.thanh-nut` gồm 13 `label.nut` | ✅ |
| Mặc định nút Gray được chọn | Radio `#hu-gray` có `checked`, ảnh nhận `grayscale(1)` | ✅ |
| Nút được bấm sáng xanh `#0d6efd` | `.nut:has(input:checked)` | ✅ |
| Ảnh đổi hiệu ứng với `transition` | `transition: filter 0.4s, transform 0.4s` | ✅ |
| Filter: grayscale, invert, drop-shadow, blur, opacity | Xem bảng hiệu ứng ở trên | ✅ |
| Transform `scaleX(-1)`, `scaleY(-1)` | Nút FlipH, FlipV | ✅ |
| `<svg><filter id="song">` cho nút Wave | `filter: url(#song)` | ✅ |
| Cấu trúc nộp bài | `index.html`, `css/style.css`, `images/` | ✅ |

Đã kiểm tra trên trình duyệt:

- Bấm lần lượt cả 13 nút. Mỗi nút cho đúng giá trị `filter` / `transform` / `mask-image` như bảng trên, và mỗi lần chỉ một nút sáng xanh.
- Bấm phím mũi tên phải khi đang ở Gray thì chuyển sang Xray, nhãn có viền focus.
- Ở 375px không có thanh cuộn ngang.

So với ảnh mục tiêu ở viewport 867px (quy về tọa độ ảnh, tỉ lệ 1.5):

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Khung ảnh (trên – dưới) | 36 – 207 | 36 – 206 |
| Khung ảnh (bề rộng) | 700 | 699 |
| Hàng nút đầu (trên – dưới) | 243 – 300 | 242 – 299 |
| Nút "Gray" (rộng × cao) | 106 × 57 | 102 × 57 |

Ghi chú:

- **Ảnh `hoahong.gif`**: đề không kèm tệp này, và ảnh giao diện mục tiêu cũng hiện ảnh lỗi kèm chữ "Hoa hồng". Bài làm giữ đúng như ảnh mục tiêu, giống bài 18 và 19. Khi có ảnh, chỉ cần chép tệp vào `images/hoahong.gif`. Các hiệu ứng vẫn áp lên phần ảnh lỗi nên vẫn quan sát được.
- **Không có JavaScript**: đề không liệt kê thư mục `js/`, nên phần bấm nút dùng radio + `:has()`. Cách này cần trình duyệt có hỗ trợ `:has()`: Chrome / Edge 105+, Safari 15.4+, Firefox 121+.
- **Không có chế độ tối riêng**: trang vốn là giao diện tối theo ảnh mục tiêu, nên không thêm khối `prefers-color-scheme: dark`.
- **Hai màu tự chọn**: nền trang `#0d1117` và màu nút chưa chọn được đo từ ảnh mục tiêu, vì đề không ghi hai màu này.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" được thêm ngoài đề.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex20/index.html` bằng trình duyệt (Chrome, Edge, Firefox bản mới). Bài không cần Internet hay cài thêm gì.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.
4. Hoặc chạy `npx serve .` ở thư mục gốc repository rồi mở `http://localhost:3000/ex20/`.

## Hướng dẫn sử dụng

- Bấm một nút trong thanh điều khiển để áp hiệu ứng đó lên ảnh. Nút đang dùng sáng màu xanh.
- Dùng bàn phím: nhấn Tab để vào nhóm nút, rồi dùng phím mũi tên trái / phải để đổi hiệu ứng.
- Trên điện thoại, các nút tự xuống nhiều hàng.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
