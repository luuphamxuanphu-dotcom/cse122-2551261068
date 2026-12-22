# Bài 13: Đồng hồ số điện tử thời gian thực (setInterval)

## Giới thiệu

Trang hiển thị **đồng hồ điện tử thời gian thực** dạng `hh:mm:ss` kèm lời chào. Trang gồm:

- **Khung đồng hồ nền đen** (`#000000`): 6 ảnh chữ số LED 7 thanh (2 chữ số giờ, 2 phút, 2 giây), ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy.
- **Vùng lời chào**: thẻ trắng bo góc trên nền xám nhạt, chữ serif đỏ cỡ lớn "Chào buổi sáng" / "Chào buổi chiều" / "Chào buổi tối" theo giờ hệ thống.

## Ảnh giao diện

Máy tính:

![Giao diện bài 13 trên máy tính](images/screenshot.jpg)

Điện thoại (375px), chụp đúng lúc dấu hai chấm đang tắt:

![Giao diện bài 13 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex13/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/
    ├── 00.gif … 09.gif         (ảnh chữ số LED theo đề)
    ├── haicham.gif             (ảnh dấu hai chấm theo đề)
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `header` (`h1` ẩn), `main`, `section`, `time` (thuộc tính `datetime` cập nhật mỗi giây), `footer`.
- Tách chữ số:
  - Hàng chục: `Math.floor(n / 10)`.
  - Hàng đơn vị: `n % 10`.
  - Chữ số `d` ứng với ảnh `images/0d.gif`.
- `setInterval(capNhat, 1000)`: gọi hàm cập nhật mỗi giây. `capNhat()` cũng được gọi ngay khi mở trang để không phải chờ 1 giây đầu. Nhịp được căn vào đầu giây: `setTimeout` chờ `1000 - getMilliseconds()` ms rồi mới bắt đầu `setInterval`, nên số giây đổi cùng lúc với đồng hồ hệ thống.
- Tải trước 10 ảnh `00.gif` … `09.gif` bằng `new Image()` khi mở trang, nên lần đầu mỗi chữ số xuất hiện ảnh không bị chớp.
- Chỉ đổi `src` của ảnh khi chữ số thật sự thay đổi (so với `data-so`), tránh tải lại ảnh không cần thiết.
- Dấu hai chấm nhấp nháy: JS bật/tắt lớp `.is-off` theo giây chẵn/lẻ; CSS `.clock-face.is-off .colon { visibility: hidden; }` (giữ chỗ nên các số không bị xô lệch).
- Flexbox căn hàng chữ số: `display: flex; gap; align-items: center; justify-content: center`.
- Biến CSS trong `:root`, `box-sizing: border-box`, `@media (max-width: 480px)` thu nhỏ ảnh số theo đúng tỉ lệ 40:70, `@media (prefers-color-scheme: dark)`, `@media (prefers-reduced-motion: reduce)` (dấu hai chấm đứng yên).

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Khung đồng hồ nền đen `#000000` | `.clock { background: var(--clock-bg); }` với `--clock-bg: #000000` | ✅ |
| 6 chữ số bằng ảnh `00.gif` đến `09.gif` | 6 `<img>` `#hour-tens`, `#hour-ones`, `#minute-tens`, `#minute-ones`, `#second-tens`, `#second-ones`; JS gán `src = 'images/0' + chuSo + '.gif'` | ✅ |
| Tách hàng chục / hàng đơn vị | `hienThiSo()` gọi `Math.floor(n / 10)` và `n % 10` | ✅ |
| Ngăn cách bởi 2 ảnh dấu hai chấm `haicham.gif` nhấp nháy | 2 `<img class="colon" src="images/haicham.gif">`, ẩn/hiện mỗi giây bằng lớp `.is-off` | ✅ |
| Tự nhảy mỗi giây | `setInterval(capNhat, 1000)` (đã thử: `datetime` đổi từ 11:53:57 sang 11:53:58 sau 1 giây, khớp giờ máy) | ✅ |
| Định dạng `hh:mm:ss` | Giờ 0–23, phút, giây luôn 2 chữ số (kể cả số < 10: `05` → `00.gif` + `05.gif`) | ✅ |
| Lời chào theo giờ hệ thống | `new Date().getHours()`: `< 12` sáng, `< 18` chiều, còn lại tối; kiểm tra lại mỗi phút | ✅ |
| Quy chuẩn nộp bài | `ex13/index.html`, `css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`, ảnh trong `images/`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Tên ảnh giữ đúng đề (`00.gif`…`09.gif`, `haicham.gif`); class, id, biến CSS tự đặt bằng tiếng Anh, chữ thường, gạch ngang | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; mọi ảnh tải được; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú:
> - Đề PDF không kèm tệp ảnh: ảnh mục tiêu chỉ hiện biểu tượng ảnh lỗi ở chỗ các chữ số. Bài tự vẽ 11 ảnh GIF đúng tên đề: chữ số LED 7 thanh màu đỏ trên nền đen, 40×70px; thanh tắt màu đỏ sẫm.
> - Khung đen trong ảnh mục tiêu cao hơn do ảnh lỗi; bài không chép lỗi hiển thị đó, khung ôm vừa hàng chữ số.
> - Ảnh mục tiêu ghi "Chào buổi sáng" không có dấu chấm than, bài giữ đúng như vậy.

## Hướng dẫn sử dụng

- Mở trang: đồng hồ hiện ngay giờ máy tính và nhảy mỗi giây; dấu hai chấm nhấp nháy.
- Lời chào tự đổi khi sang buổi mới (trang để mở qua 12h hoặc 18h vẫn đúng).
- Máy bật "giảm chuyển động" thì dấu hai chấm đứng yên; bật chế độ tối thì nền trang và thẻ lời chào chuyển tối.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex13/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex13/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
