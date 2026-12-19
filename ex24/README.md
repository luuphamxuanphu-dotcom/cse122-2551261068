# Bài 24: Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table)

## Giới thiệu

Trang `index.html` hiển thị **Bảng giá khoá học** gồm 3 gói dịch vụ: Starter, Pro, Team.

- **Lưới 3 cột** `repeat(3, 1fr)`: ba thẻ cao bằng nhau.
- **Nút thẳng hàng ở đáy**: mỗi thẻ là Flexbox dọc, danh sách quyền lợi có `flex: 1` nên nút của cả ba thẻ nằm cùng một hàng.
- **Gói Pro ở giữa** (`.plan.hot`) được làm nổi bật bằng:
  - viền chàm `2px solid #4f46e5`,
  - nhấc cao `transform: translateY(-10px)`,
  - bóng màu `rgba(79, 70, 229, 0.22)`.
- **Màn hình ≤ 768px**: lưới chuyển thành 1 cột và bỏ `translateY` của gói Pro.

Bài chỉ dùng CSS thuần (không nạp Bootstrap), không dùng ảnh ngoài.

## Ảnh giao diện

Máy tính (viewport 1000px, cùng tỉ lệ với ảnh giao diện mục tiêu):

![Giao diện bài 24 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 24 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex24/
├── index.html
├── README.md
├── css/
│   └── style.css
└── images/
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

Cấu trúc bắt buộc của đề gồm `index.html` và `css/style.css`. Thư mục `images/` chỉ chứa 2 ảnh chụp cho README; trang không dùng ảnh nào.

## Nội dung 3 gói

| Gói | Nhãn | Giá | Quyền lợi | Nút |
| --- | --- | --- | --- | --- |
| Starter | CƠ BẢN | 0 đ | 12 bài HTML/CSS · Video hướng dẫn · Hỗ trợ qua email | Bắt đầu |
| Pro (`.plan.hot`) | PHỔ BIẾN NHẤT | 499 k/tháng | 30 bài HTML/CSS/JS · Bootstrap 6 · Chấm bài + phản hồi · Hỗ trợ 1-1 | Đăng ký ngay (nền `#4f46e5`, chữ trắng) |
| Team | NÂNG CAO | 1.2 tr/tháng | Mọi quyền lợi gói Pro · Dự án nhóm · Mentor riêng | Liên hệ |

Gói Pro ghi "Bootstrap 6" theo đề đã cập nhật ngày 10/12/2026 (bản cũ ghi "Bootstrap 5").

## Kiến thức sử dụng

- **CSS Grid**: `grid-template-columns: repeat(3, 1fr)`, `gap: 20px`. Grid kéo các thẻ cùng hàng cao bằng nhau (`align-items: stretch`).
- **Flexbox dọc trong thẻ**: `.plan { display: flex; flex-direction: column }` và `.quyen-loi { flex: 1 }`. Danh sách giãn ra lấp chỗ trống, đẩy nút xuống đáy.
- **Làm nổi bật gói giữa**: `border`, `transform: translateY(-10px)` và `box-shadow` có màu. Dùng `transform` nên hai thẻ bên không bị lệch.
- **Chuyển động**:
  - Rê chuột lên thẻ: thẻ nhấc thêm 4px (`transition` 0.3s).
  - Bật `prefers-reduced-motion`: bỏ chuyển động này.
- **Biến CSS**: mọi màu khai báo trong `:root`. `@media (prefers-color-scheme: dark)` đổi sang giao diện tối; mặc định vẫn sáng như ảnh mục tiêu.
- **Responsive**: `@media (max-width: 768px)` đổi lưới về 1 cột và đặt `transform: none` cho gói Pro.
- **Ngữ nghĩa và trợ năng**:
  - `header` / `main` / `section` / `article` / `footer`.
  - Tên gói dùng `h2` sau `h1`.
  - Nút là `<button type="button">` thật (không phải liên kết chết `href="#"`), có vòng `:focus-visible` rõ ràng.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Tệp `ex24/index.html` và `ex24/css/style.css`, CSS nạp bằng `<link>` | Không có `<style>`, `style=""`, không nạp Bootstrap | ✅ |
| Lưới 3 cột `repeat(3, 1fr)` | `.bang-gia { grid-template-columns: repeat(3, 1fr) }` | ✅ |
| Gói giữa `.plan.hot` viền `2px solid #4f46e5` | Đúng giá trị | ✅ |
| Nhấc cao `transform: translateY(-10px)` | Đúng giá trị (đo được `matrix(1, 0, 0, 1, 0, -10)`) | ✅ |
| Đổ bóng màu `rgba(79, 70, 229, 0.22)` | `box-shadow: 0 18px 40px rgba(79, 70, 229, 0.22)` | ✅ |
| Nội dung 3 gói (nhãn, giá, quyền lợi, nút) | Chép đúng chữ của đề | ✅ |
| Nút "Đăng ký ngay" nền `#4f46e5` chữ trắng | Đo được `rgb(79, 70, 229)` / `rgb(255, 255, 255)` | ✅ |
| Ba thẻ cao bằng nhau, nút thẳng hàng ở đáy | Grid + Flexbox dọc, `.quyen-loi { flex: 1 }` | ✅ |
| ≤ 768px: 1 cột, bỏ `translateY` gói Pro | Ở 375px: lưới `343.2px` (1 cột), gói Pro `transform: none` | ✅ |
| Không dùng ảnh ngoài | Trang không có `<img>` | ✅ |

**Kiểm tra trên trình duyệt:**

- **Nút thẳng hàng ở đáy:** cả ba nút có cùng mép dưới khi tính tương đối với thẻ, dù gói Pro có 4 quyền lợi còn hai gói kia có 3.
- **Rê chuột lên Starter:** thẻ nhấc thêm `translateY(-4px)`; gói Pro vẫn ở `-10px`.
- **Màn hình 375px:** không có thanh cuộn ngang (`scrollWidth` = 375).

**So với ảnh mục tiêu** (viewport 1000px, quy về tọa độ ảnh, tỉ lệ 1.65):

| Khối | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Thẻ Starter (trái – phải, trên – dưới) | 75–554, 191–714 | 73–552, 191–717 |
| Thẻ Pro | 585–1064, 175–700 | 585–1065, 175–700 |
| Thẻ Team | 1095–1574, 191–714 | 1098–1577, 191–717 |
| Nút Starter (trên – dưới) | 612–674 | 613–676 |
| Nút Pro (trên – dưới) | 596–657 | 595–658 |

**Ghi chú:**

- **Phông chữ:** ảnh mục tiêu chụp bằng phông DejaVu Sans. Bài dùng `"Segoe UI", system-ui` vì có đủ dấu tiếng Việt trên Windows, nên chữ hơi hẹp hơn ảnh mục tiêu một chút.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" được thêm ngoài đề.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex24/index.html` bằng trình duyệt. Bài không cần Internet hay cài thêm gì.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.

## Hướng dẫn sử dụng

- Rê chuột lên từng thẻ để thấy thẻ nhấc lên nhẹ. Gói Pro luôn được làm nổi bật.
- Thu hẹp cửa sổ dưới 768px để thấy bảng giá chuyển sang 1 cột.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
