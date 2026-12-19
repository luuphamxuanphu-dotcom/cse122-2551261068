# Bài 19: Trang địa danh "Mũi Né – Huyền bí và quyến rũ"

## Giới thiệu

Trang `index.html` giới thiệu đồi cát Mũi Né, chỉ dùng HTML5 và CSS3. Bố cục 2 cột: ảnh bên trái, chữ bên phải.

- **Cột trái (300px)**: ảnh đồi cát `images/muine.jpg`, bo góc 8px, có bóng đổ (`box-shadow`).
- **Cột phải (1fr)**:
  - Tiêu đề "Mũi Né – Huyền bí và quyến rũ": màu vàng đồng `#C9A227`, cỡ 28px, bóng đổ kép (`text-shadow` 2 lớp).
  - Khung nội dung viền nét đứt `2px dashed #E07B00`, bo góc 8px, gồm 2 đoạn văn. Các từ khóa địa danh **Phan Thiết** và **Hòn Rơm** được tô đỏ, in đậm.

## Ảnh giao diện

Máy tính (viewport 867px, cùng bề rộng với ảnh giao diện mục tiêu):

![Giao diện bài 19 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 19 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex19/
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

- **CSS Grid**: `.dia-danh { display: grid; grid-template-columns: 300px 1fr; gap: 16px; align-items: start; }`. Bề rộng cột ảnh lấy từ biến `--cot-anh`.
- **Bóng đổ ảnh**: `box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15)` kết hợp `border-radius: 8px`.
- **Bóng đổ kép cho chữ**: `text-shadow` có 2 lớp, cách nhau bằng dấu phẩy:
  - `1px 1px 0 #8a6d12`: lớp bóng sắc, tạo cạnh nổi khối.
  - `2px 3px 6px rgba(0, 0, 0, 0.3)`: lớp bóng mờ rơi xuống nền.
- **Viền nét đứt**: `border: 2px dashed #E07B00`.
- **Tô nổi bật từ khóa**: `<strong class="dia-diem">` với màu đỏ `#C62828`. Dùng `<strong>` vì đây là từ được nhấn mạnh có nghĩa.
- **Biến CSS** trong `:root` cho mọi màu và thông số. Mọi biến khai báo đều được dùng.
- **Responsive**: dưới 600px chuyển về 1 cột (ảnh trên, chữ dưới).
- **Chế độ tối**: `prefers-color-scheme: dark` chỉ ghi đè biến màu.
- **Phông chữ**: `"Noto Serif", Cambria, "Times New Roman", Georgia, serif`. Georgia trên Windows thiếu chữ tiếng Việt dựng sẵn nên được đặt sau cùng.

## Đối chiếu yêu cầu đề bài

| Yêu cầu | Cách làm | Đạt |
| --- | --- | --- |
| Bố cục 2 cột `300px 1fr` | `grid-template-columns: var(--cot-anh) 1fr`, với `--cot-anh: 300px` | ✅ |
| Ảnh `images/muine.jpg` bo góc 8px | `img.anh-dia-danh`, `border-radius: 8px` | ✅ |
| Ảnh có bóng đổ | `box-shadow: 0 6px 16px rgba(0, 0, 0, 0.15)` | ✅ |
| Tiêu đề đúng chữ, màu `#C9A227`, cỡ 28px | `h1`, dấu "–" chép đúng đề | ✅ |
| Tiêu đề có bóng đổ kép | `text-shadow` 2 lớp | ✅ |
| Khung `2px dashed #E07B00`, bo góc 8px | `.khung-noi-dung` | ✅ |
| Khung gồm 2 đoạn văn | 2 thẻ `<p>`, chép đúng chữ của đề và ảnh mục tiêu | ✅ |
| Tô nổi bật từ khóa địa danh | `strong.dia-diem`: "Phan Thiết", "Hòn Rơm" | ✅ |
| Cấu trúc nộp bài | `index.html`, `css/style.css`, `images/` | ✅ |
| CSS nạp từ tệp riêng | `<link rel="stylesheet" href="css/style.css">` | ✅ |

Đã đo bằng `getBoundingClientRect` ở viewport 867px và quy đổi sang tọa độ ảnh mục tiêu. Ảnh mục tiêu được chụp ở tỉ lệ 1.5: chữ "M" cỡ 28px cao 29px trong ảnh.

| Khối (tọa độ ảnh) | Ảnh mục tiêu | Bài làm |
| --- | --- | --- |
| Khung nội dung: trái – phải | 490 – 1276 | 498 – 1277 |
| Khung nội dung: trên – dưới | 114 – 533 | 115 – 530 |
| Đỉnh ảnh | 46 | 45 |

Hai đoạn văn xuống dòng đúng như ảnh mục tiêu: dòng 1 hết ở "cho du", dòng 3 hết ở "chỉ 800–", đoạn 2 dòng 2 hết ở "Bờ biển Hòn".

Ghi chú:

- **Ảnh `muine.jpg`**: đề không kèm tệp ảnh này, và ảnh giao diện mục tiêu cũng hiện ảnh lỗi kèm chữ thay thế "Đồi cát Mũi Né". Bài làm giữ đúng như ảnh mục tiêu, giống cách đã làm ở bài 18: thẻ `<img src="images/muine.jpg" alt="Đồi cát Mũi Né">` trỏ đúng tên tệp đề ghi nhưng chưa có tệp. Vì không biết kích thước thật nên thẻ không ghi `width` / `height`. Khi có ảnh, chỉ cần chép tệp vào `images/muine.jpg`.
- **Đề trên PDF bị cắt**: trang 1 dừng giữa câu của đoạn 1. Phần còn lại của 2 đoạn văn được chép từ ảnh giao diện mục tiêu. Màu đỏ của từ khóa (`#C62828`) cũng được đo từ ảnh mục tiêu, vì phần đề ghi màu này bị cắt mất.
- **Cột ảnh**: giữ đúng 300px như đề. Khoảng cách cột 16px được chọn để chữ trong khung xuống dòng giống ảnh mục tiêu.
- **Chân trang** "© 2026 Phạm Xuân Phú - 2551261068 - CSE122" được thêm ngoài đề. Ảnh mục tiêu không có phần này.
- Bản đề cũ ghi `bai19.html`, `Anh/Bai19/` và CSS trong `<style>`. Bài nộp theo bản đề mới.

## Cài đặt và cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở tệp `ex19/index.html` bằng trình duyệt. Bài không cần Internet hay cài thêm gì.
3. Hoặc dùng VS Code: chuột phải vào `index.html`, chọn **Open with Live Server**.
4. Hoặc chạy `npx serve .` ở thư mục gốc repository rồi mở `http://localhost:3000/ex19/`.

## Hướng dẫn sử dụng

- Đọc bài giới thiệu: ảnh ở bên trái, tiêu đề và nội dung ở bên phải. Các tên địa danh được tô đỏ để dễ nhận ra.
- Thu nhỏ cửa sổ dưới 600px hoặc mở trên điện thoại: ảnh lên trên, chữ xuống dưới.
- Bật chế độ tối của hệ điều hành: trang tự đổi sang nền tối.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
