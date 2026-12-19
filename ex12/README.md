# Bài 12: Ứng dụng In lịch tờ theo Ngày – Tháng – Năm

## Giới thiệu

Trang mô phỏng một **tờ lịch bloc truyền thống** kết hợp biểu mẫu tra cứu. Trang gồm:

- **Tờ lịch** (`div.to-lich#ket-qua`): 4 dòng căn giữa — năm (đỏ, 14px), tháng (xanh, 18px), số ngày (đỏ, 52px, in đậm), thứ trong tuần (xanh, 18px).
- **Dòng lời chào** (`p.chao#loi-chao`): in nghiêng màu đỏ, tự đổi theo giờ thực của máy: "Chào buổi sáng!", "Chào buổi chiều!" hoặc "Chào buổi tối!".
- **Biểu mẫu tra cứu** (`form#form-lich`): viền xanh 2px, 3 ô nhập số Ngày / Tháng / Năm và nút "In lịch". Bấm nút thì tờ lịch cập nhật ngay, trang không tải lại.

## Ảnh giao diện

Máy tính:

![Giao diện bài 12 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 12 trên điện thoại](images/screenshot-mobile.jpg)

Nhập ngày không tồn tại (31/2/2025): tờ lịch giữ nguyên, ô Ngày viền đỏ và có thông báo lỗi:

![Thông báo khi nhập ngày không tồn tại](images/screenshot-loi.jpg)

## Cấu trúc thư mục

```
ex12/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── Nen.gif                 (ảnh nền lặp theo đề)
    ├── screenshot.jpg
    ├── screenshot-mobile.jpg
    └── screenshot-loi.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header` (tiêu đề `h1` ẩn cho trình đọc màn hình), `main.khung-bai`, `form`, `label`, `footer`.
- Đối tượng `Date`:
  - `new Date(year, monthIndex, day)`: tháng trong JavaScript đếm từ 0, nên truyền `thang - 1`.
  - Kiểm tra ngày tồn tại: tạo Date rồi so lại `getFullYear()`, `getMonth()`, `getDate()`. Ví dụ 31/2 bị Date tự đẩy sang tháng 3 nên bị phát hiện.
  - `setFullYear(nam)` để năm 0–99 không bị đổi thành 1900–1999.
- `Intl.DateTimeFormat('vi-VN', { weekday: 'long' })` trả về "Thứ Hai" … "Chủ Nhật".
- Sự kiện `submit` của form và `event.preventDefault()` để không tải lại trang.
- `new Date().getHours()` để chọn lời chào: dưới 12 → sáng, 12–17 → chiều, từ 18 → tối.
- Flexbox: `#form-lich { display: flex; flex-wrap: wrap; gap: 10px; align-items: center; justify-content: center; }`; mỗi ô `.field` là flex dọc (nhãn trên, ô nhập dưới).
- Ảnh nền lặp `background: url("../images/Nen.gif") repeat` (qua biến `--nen-trang`).
- Biến CSS trong `:root`, `box-sizing: border-box`, `@media (max-width: 480px)`, `@media (prefers-color-scheme: dark)`.
- Trợ năng: `aria-live="polite"` trên tờ lịch và `role="status"` cho thông báo, nên trình đọc màn hình đọc kết quả mới; ô lỗi có `aria-invalid="true"` và được đưa focus; viền focus giữ nguyên bằng `:focus-visible`.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Nền trang ảnh `Nen.gif` lặp | `body { background: var(--nen-trang); }` với `--nen-trang: #F2F3F6 url("../images/Nen.gif") repeat` | ✅ |
| Khung chính `.khung-bai` rộng 420px, nền `rgba(255,255,255,0.94)`, bo góc 10px, đổ bóng | `.khung-bai { width: 420px; max-width: 100%; background: var(--nen-khung); border-radius: 10px; box-shadow: … }` (đo được: rộng 420px) | ✅ |
| Tờ lịch `<div class="to-lich" id="ket-qua">`, viền `1px solid #ccc`, nền `#FFFFFF` | `.to-lich { border: 1px solid var(--vien-to-lich); background: var(--nen-to-lich); }` | ✅ |
| 4 thẻ con `.nam`, `.thang`, `.ngay`, `.thu` | `.nam` 14px `#C62828`; `.thang` 18px `#1565C0`; `.ngay` 52px đậm `#C62828`; `.thu` 18px `#1565C0` | ✅ |
| Thứ tự động tính đúng từ Ngày/Tháng/Năm | `Intl.DateTimeFormat('vi-VN', { weekday: 'long' }).format(new Date(nam, thang - 1, ngay))` (đã thử: 24/12/2026 → Thứ Năm, 1/1/2026 → Thứ Năm, 29/2/2024 → Thứ Năm, 2/9/1945 → Chủ Nhật) | ✅ |
| Dòng lời chào `<p class="chao" id="loi-chao">`, chữ `#C62828` 17px, in nghiêng, `margin: 16px 0` | `.chao { color: var(--mau-do); font-size: 17px; font-style: italic; margin: 16px 0; }` | ✅ |
| Lời chào theo giờ thực tế | `loiChaoTheoGio(new Date().getHours())`: `< 12` sáng, `< 18` chiều, còn lại tối | ✅ |
| Biểu mẫu `<form id="form-lich">`, viền `2px solid #1565C0`, bo góc 8px, `display: flex; gap: 10px; align-items: center; justify-content: center` | Khai báo đủ trong `#form-lich` ở `css/style.css` | ✅ |
| 3 ô nhập số và nút "In lịch" | 3 `input type="number"` có `label for` khớp `id`; `button type="submit"` "In lịch" | ✅ |
| Bấm nút cập nhật ngay, không tải lại trang | `formLich.addEventListener('submit', …)` gọi `event.preventDefault()` rồi `inLich(d)` (đã thử: địa chỉ trang không đổi sau khi gửi) | ✅ |
| Quy chuẩn nộp bài | `ex12/index.html`, `ex12/css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `ex12/js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Thư mục, tệp bằng tiếng Anh, chữ thường. Class/id do đề quy định (`khung-bai`, `to-lich`, `ket-qua`, `nam`, `thang`, `ngay`, `thu`, `chao`, `loi-chao`, `form-lich`) giữ nguyên theo đề; class, id và biến CSS tự đặt bằng tiếng Anh (`field`, `print-button`, `form-message`, `day`, `month`, `year`, `page-header`, `page-footer`, `visually-hidden`, `--red`, `--blue`…) | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú:
> - Ảnh mục tiêu ghi ngày 24/12/2026 là "Thứ hai", nhưng 24/12/2026 thực tế là **Thứ Năm** (chính đề cũng lấy ví dụ "Thứ Năm" và yêu cầu tính chính xác). Bài hiển thị "Thứ Năm" do JavaScript tính.
> - Đề chỉ ghi tên `images/Nen.gif`, PDF không kèm tệp ảnh riêng. Bài tự tạo một ô họa tiết chấm nhạt 24×24px để lặp, màu gần nền xám nhạt của ảnh mục tiêu.
> - Kiểm tra ngày tồn tại (31/2, 31/4…) là thêm ngoài đề để tờ lịch không in sai; không giới hạn thêm số chữ số của năm.

## Hướng dẫn sử dụng

- Mở trang: tờ lịch in sẵn ngày 24/12/2026, dòng lời chào theo giờ máy tính.
- Nhập Ngày (1–31), Tháng (1–12), Năm rồi bấm **In lịch** (hoặc nhấn Enter trong ô bất kỳ). Tờ lịch đổi ngay năm, tháng, ngày và thứ.
- Ô để trống hoặc ngày không tồn tại: tờ lịch giữ nguyên, ô lỗi viền đỏ và có dòng thông báo dưới biểu mẫu.
- Trên điện thoại khung co theo màn hình; máy bật chế độ tối thì trang đổi sang nền tối.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex12/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex12/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
