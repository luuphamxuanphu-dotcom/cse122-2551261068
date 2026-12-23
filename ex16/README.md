# Bài 16: Ứng dụng Quản lý danh sách việc cần làm (To-do List)

## Giới thiệu

Ứng dụng **Danh sách việc cần làm (To-do App)** viết bằng JavaScript thuần. Trang gồm:

- **Thanh tiêu đề** `<header>` nền tím đậm `#6d28d9`, chữ trắng: tiêu đề "Danh sách việc cần làm" và mô tả phụ.
- **Thanh nhập** `form.thanh-nhap`: ô `<input>` và nút "Thêm". Bấm nút hoặc nhấn Enter để thêm việc; ô nhập tự xóa trắng.
- **Danh sách** `<ul>`, mỗi dòng `<li>` gồm:
  - ô đánh dấu vuông bo góc `.o-kiem` và tên việc `.ten-viec`;
  - nút "Xoá" `.nut-xoa` bên phải.
  - Việc đã xong (`li.done`): ô vuông tô tím, chữ gạch ngang màu xám `#9ca3af`.
- **Chân danh sách** `.chan-trang`: "Còn X việc chưa hoàn thành", tự cập nhật sau mỗi thao tác.

## Ảnh giao diện

Máy tính:

![Giao diện bài 16 trên máy tính](images/screenshot.jpg)

Điện thoại (375px):

![Giao diện bài 16 trên điện thoại](images/screenshot-mobile.jpg)

## Cấu trúc thư mục

```
ex16/
├── index.html
├── README.md
├── css/
│   └── style.css
├── js/
│   └── script.js
└── images/                     (chỉ chứa ảnh chụp cho README; đề không dùng ảnh)
    ├── screenshot.jpg
    └── screenshot-mobile.jpg
```

## Kiến thức sử dụng

- Thẻ ngữ nghĩa: `main`, `article.ung-dung`, `header` (h1), `form`, `ul`/`li`, `footer.chan-trang` bên trong article, `footer` của trang.
- `<noscript>` dưới danh sách: khi trình duyệt tắt JavaScript, hiện dòng giải thích vì sao danh sách trống.
- Dữ liệu là mảng đối tượng `{ id, ten, xong }`; mọi thao tác sửa mảng rồi vẽ lại:
  - `push()` để thêm, `filter()` để xoá và đếm, `find()` để đổi trạng thái, `reduce()` để tìm id lớn nhất;
  - `map()` + `replaceChildren()` để vẽ lại.
- Tạo DOM bằng `createElement` và `textContent` (không chèn `innerHTML` từ dữ liệu người dùng nhập, tránh chèn mã).
- `<form>` + sự kiện `submit` + `event.preventDefault()`: cả nút "Thêm" và phím Enter đều chạy qua một chỗ; `trim()` bỏ khoảng trắng, việc rỗng thì báo lỗi.
- Ủy quyền sự kiện: một bộ `change` (ô kiểm) và một bộ `click` (nút Xoá) gắn trên `<ul>`, dùng được cho cả dòng thêm sau.
- `<label>` bao ô kiểm và tên việc: bấm vào chữ cũng đổi trạng thái.
- Ô kiểm là `input type="checkbox"` thật, vẽ lại bằng `appearance: none` nên vẫn dùng được bằng bàn phím (Tab + Space).
- `localStorage` + `JSON.stringify`/`JSON.parse` (bọc `try…catch`) để tải lại trang không mất danh sách. `laViecHopLe()` lọc bỏ phần tử hỏng trước khi vẽ; không còn việc nào đúng thì dùng lại 3 việc mẫu.
- Flexbox: `.thanh-nhap { display: flex; gap; align-items: center; }`, ô nhập `flex: 1`; mỗi `li` là flex `justify-content: space-between`.
- Biến CSS trong `:root`, `box-sizing: border-box`, `@media (max-width: 480px)`, `@media (prefers-color-scheme: dark)`; viền focus rõ bằng `:focus-visible`.

## Đối chiếu yêu cầu đề bài

| Yêu cầu của đề | Cách thực hiện trong bài | Đạt |
| --- | --- | --- |
| Khung `<article class="ung-dung">` rộng 600px, nền `#FFFFFF`, bo góc 12px, `overflow: hidden`, bóng `0 14px 34px rgba(0,0,0,0.1)` | `.ung-dung { width: 600px; max-width: 100%; background: var(--app-bg); border-radius: 12px; overflow: hidden; box-shadow: var(--app-shadow); }` (đo được rộng 600px) | ✅ |
| Thanh tiêu đề `<header>` nền `#6d28d9`, chữ `#FFFFFF`, `padding: 18px 24px` | `.app-header { padding: 18px 24px; background: var(--purple); color: var(--white); }` | ✅ |
| Thanh nhập `<form class="thanh-nhap">`, ô input `flex: 1`, nút `#6d28d9` | `.thanh-nhap { display: flex; }`, `.thanh-nhap input { flex: 1; }`, `.add-button { background: var(--purple); }` | ✅ |
| Thêm bằng nút hoặc Enter, ô nhập được xóa trắng | Sự kiện `submit` của form (đã thử: thêm "Ôn tập JavaScript" → 4 dòng, ô nhập rỗng, đếm tăng lên 3) | ✅ |
| `li` viền dưới `1px dashed #ede9fe` | `.todo-list li { border-bottom: 1px dashed var(--line); }` | ✅ |
| Bấm dòng hoặc ô vuông → hoàn thành: ô tô `#6d28d9`, `.ten-viec` gạch ngang, màu `#9ca3af` | `li.done .o-kiem { background: var(--purple); }`, `li.done .ten-viec { text-decoration: line-through; color: var(--done-text); }` (đã thử bấm cả ô kiểm và chữ) | ✅ |
| Nút "Xoá" `<button class="nut-xoa">` nền `#fde2e2`, chữ `#b91c1c`, bo góc 6px, `padding: 5px 12px` | Khai báo đúng trong `.nut-xoa`; bấm thì `filter()` bỏ việc khỏi mảng (đã thử: 4 → 3 dòng) | ✅ |
| `.chan-trang` tự cập nhật "Còn X việc chưa hoàn thành" | `capNhatDem()` gọi sau thêm, xoá, đánh dấu (đã thử: 2 → 3 → 2 → 1 → 0) | ✅ |
| Quy chuẩn nộp bài | `ex16/index.html`, `css/style.css` nạp bằng `<link rel="stylesheet" href="css/style.css">`, `js/script.js` nạp trước `</body>` bằng `<script src="js/script.js"></script>`; không có `<style>` hay `style=""` | ✅ |
| Đặt tên | Class đề quy định (`ung-dung`, `thanh-nhap`, `o-kiem`, `ten-viec`, `nut-xoa`, `chan-trang`, `done`) giữ nguyên; class, id, biến CSS tự đặt bằng tiếng Anh (`app-header`, `todo-list`, `todo-item`, `add-button`, `--purple`…) | ✅ |
| Chuẩn trang | `lang="vi"`, `meta charset`, `meta viewport`, `meta description`; không tràn ngang ở 375px (đo được `scrollWidth` = 375) | ✅ |

> Ghi chú:
> - Ảnh mục tiêu có chữ "Hoàn thành bài tập Lập trình Web" trong ô nhập. Bài dùng câu này làm `placeholder` (gợi ý) để ô nhập vẫn rỗng khi mở trang.
> - 3 việc mẫu ("Đọc chương HTML5 cơ bản" đã xong, "Làm bài tập CSS Grid", "Quay video OBS nộp bài") chỉ hiện ở lần đầu. Sau đó danh sách lấy từ `localStorage`. Muốn xem lại mẫu: xoá dữ liệu trang trong trình duyệt.

## Hướng dẫn sử dụng

- Gõ tên việc vào ô nhập rồi bấm **Thêm** hoặc nhấn **Enter**. Ô trống thì có dòng nhắc màu đỏ; bắt đầu gõ tên việc thì dòng nhắc tự mất.
- Bấm ô vuông hoặc bấm vào tên việc để đánh dấu xong / bỏ đánh dấu. Bàn phím: Tab tới ô vuông rồi nhấn Space.
- Bấm **Xoá** để bỏ việc khỏi danh sách.
- Dòng cuối luôn cho biết còn bao nhiêu việc chưa hoàn thành. Danh sách được giữ lại khi tải lại trang.

## Cách chạy

1. Tải hoặc clone repository: `git clone https://github.com/luuphamxuanphu-dotcom/cse122-2551261068.git`
2. Mở file `ex16/index.html` bằng trình duyệt (Chrome, Edge, Firefox...).
3. Hoặc mở thư mục bằng VS Code, chuột phải vào `index.html` và chọn **Open with Live Server**; hoặc chạy `npm start` ở gốc repository rồi vào `/ex16/`.

## Tác giả

- Họ tên: Phạm Xuân Phú
- MSSV: 2551261068
- Học phần: CSE122 - Phát triển ứng dụng Web cơ bản

## Giấy phép

Dùng cho mục đích học tập trong học phần CSE122.
