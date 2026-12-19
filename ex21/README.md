# Bài 21: Bố cục cổng thông tin 4 vùng với CSS Grid Areas

## Giới thiệu

Trang `index.html` là cổng thông tin **"Hệ thống bài tập Lập trình Web"**, chia thành 4 vùng rõ rệt bằng **CSS Grid** (`grid-template-areas`). Cách này thay hoàn toàn thẻ `<frameset>` đã lỗi thời.

```
"banner banner banner"
"menu   main   qc"
```

- **Banner** (`grid-area: banner`): kéo dài suốt 3 cột. Nền đỏ `#C62828` kết hợp ảnh nền `Nen_banner.jpg`, logo `LogoTT.gif` bên trái, bên cạnh là tiêu đề "Hệ thống bài tập Lập trình Web".
- **Menu dọc** (`grid-area: menu`, rộng 200px): nền chuyển sắc đỏ `#C62828` → `#8E0000`, gồm 4 liên kết.
- **Nội dung** (`grid-area: main`): tiêu đề "Bài tập HTML cơ bản", dải 3 chủ đề nền vàng nhạt, khung đề bài mẫu.
- **Quảng cáo** (`grid-area: qc`): 2 ảnh `Qcao01.gif`, `Qcao02.gif`.
- **Trên thiết bị di động**: `@media` gộp 4 vùng về 1 cột.

## Ảnh giao diện

Máy tính (viewport 1083px, cùng bề rộng với ảnh giao diện mục tiêu):

![Giao diện bài 21 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 21 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex21/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

Đề không có thư mục `js/` nên bài không thêm JavaScript.

## Kiến thức sử dụng

- **CSS Grid Areas**:
  - Khung lưới: `display: grid`, `grid-template-columns: 200px 1fr 160px`, `grid-template-rows: auto 1fr`, cùng bản đồ `grid-template-areas`.
  - Mỗi vùng gán tên bằng `grid-area`.
  - `min-height: 100vh` giúp nền đỏ của menu chạy hết chiều cao màn hình.
- **Responsive**: `@media (max-width: 768px)` đổi bản đồ thành `"banner" "menu" "main" "qc"` (1 cột), không phải sửa HTML.
- **Nhiều lớp nền**: `background: #C62828 url("../images/Nen_banner.jpg") center / cover no-repeat`. Khi chưa có ảnh nền thì vẫn hiện màu đỏ.
- **Dải chuyển sắc**: `linear-gradient(to bottom, #C62828, #8E0000)` cho menu.
- **Flexbox**:
  - Banner: logo và tiêu đề cùng hàng.
  - Dải chủ đề: 3 mục trên một hàng, giữ dấu chấm tròn bằng `list-style: disc inside`.
  - Cột quảng cáo: 2 ảnh xếp dọc.
- **Thẻ ngữ nghĩa**: `header`, `nav` (`aria-label`), `main`, `article`, `aside`, `footer`. Chỉ có một `h1`.
- **Biến CSS** cho màu và bề rộng cột. **Chế độ tối** bằng `prefers-color-scheme: dark`, giữ nguyên màu đỏ của banner và menu.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Bản đồ vùng `"banner banner banner" "menu main qc"` | `grid-template-areas` trên `.cong-thong-tin` | ✅ |
| Không dùng `<frameset>` | Chỉ dùng `div` lưới và thẻ ngữ nghĩa | ✅ |
| Banner kéo dài 3 cột, nền `#C62828` + `Nen_banner.jpg` | `header.banner` với `grid-area: banner` | ✅ |
| Logo `LogoTT.gif` bên trái, tiêu đề bên cạnh | `img.logo` và `p.ten-he-thong` trong flexbox | ✅ |
| Menu dọc rộng 200px | `grid-template-columns: var(--cot-menu) ...`, với `--cot-menu: 200px` | ✅ |
| Menu nền chuyển sắc `#C62828` → `#8E0000` | `linear-gradient(to bottom, ...)` | ✅ |
| Menu có 4 mục liên kết, đúng chữ của đề | 4 thẻ `<a>`, mỗi thẻ trỏ tới tài liệu MDN của chủ đề đó | ✅ |
| Vùng quảng cáo `Qcao01.gif`, `Qcao02.gif` | `aside.qc` với `grid-area: qc` | ✅ |
| `@media` gộp về 1 cột trên di động | `max-width: 768px` dùng bản đồ 1 cột | ✅ |
| Cấu trúc nộp bài | `index.html`, `css/style.css`, `images/` | ✅ |

So với ảnh mục tiêu ở viewport 1083 × 602 (quy về tọa độ ảnh, tỉ lệ 1.2):

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Banner (cao) | 89 | 89 |
| Cột menu (rộng) | 240 | 240 |
| Đường kẻ dưới 4 mục menu | 152 / 200 / 268 / 317 | 151 / 199 / 267 / 315 |
| Dải chủ đề (trên – dưới) | 166 – 217 | 167 – 217 |
| Khung đề bài (trên – dưới) | 238 – 402 | 236 – 399 |
| Ảnh quảng cáo 1, 2 (trên) | 109, 149 | 108, 150 |

Ở 375px không có thanh cuộn ngang (`scrollWidth` = 375).

Ghi chú:

- **Ảnh**: đề không kèm các tệp `LogoTT.gif`, `Nen_banner.jpg`, `Qcao01.gif`, `Qcao02.gif`. Ảnh giao diện mục tiêu cũng hiện ảnh lỗi kèm chữ thay thế "Logo", "Quảng cáo 1", "Quảng cáo 2". Bài làm giữ đúng đường dẫn và tên tệp đề ghi, giống bài 18–20. Khi có ảnh, chỉ cần chép vào `images/`.
- **Đề trên PDF bị cắt sau mục 2**: phần nội dung chính (tiêu đề, 3 chủ đề, khung đề bài) và vùng quảng cáo được chép từ ảnh giao diện mục tiêu. Cũng vì vậy mà màu vàng `#FFE082` và bề rộng cột quảng cáo 160px được đo từ ảnh mục tiêu.
- **Liên kết menu** trỏ tới tài liệu MDN của từng chủ đề, thay cho `href="#"`, để không có liên kết chết.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" nằm cuối vùng nội dung, để giữ đúng 4 vùng lưới. Ảnh mục tiêu không có phần này.
- Bản đề cũ ghi `bai21.html`, `Anh/Bai21/` và CSS trong `<style>`. Bài nộp theo bản đề mới.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex21/index.html` bằng trình duyệt. Bài không cần cài thêm gì. Các liên kết menu cần Internet để mở trang MDN.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.
4. Hoặc chạy `npx serve .` ở thư mục gốc repository rồi mở `http://localhost:3000/ex21/`.

## Hướng dẫn sử dụng

- Bấm một mục trong menu đỏ bên trái để mở tài liệu MDN của chủ đề đó.
- Thu nhỏ cửa sổ dưới 768px hoặc mở trên điện thoại: 4 vùng xếp chồng theo thứ tự banner, menu, nội dung, quảng cáo.
- Bật chế độ tối của hệ điều hành: vùng nội dung chuyển nền tối, banner và menu giữ màu đỏ.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
