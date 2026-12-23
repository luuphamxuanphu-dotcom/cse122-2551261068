// Bài 16 - Ứng dụng Quản lý danh sách việc cần làm (To-do List)
'use strict';

const form = document.getElementById('todo-form');
const oNhap = document.getElementById('todo-input');
const thongBao = document.getElementById('form-message');
const danhSach = document.getElementById('todo-list');
const oDem = document.getElementById('todo-count');

// Dữ liệu: mảng đối tượng { id, ten, xong }; lưu lại trong localStorage
const KHOA_LUU = 'cse122-ex16-todos';
const MAU_BAN_DAU = [
    { id: 1, ten: 'Đọc chương HTML5 cơ bản', xong: true },
    { id: 2, ten: 'Làm bài tập CSS Grid', xong: false },
    { id: 3, ten: 'Quay video OBS nộp bài', xong: false },
];

// Mỗi việc đọc từ localStorage phải đủ 3 trường đúng kiểu
function laViecHopLe(v) {
    return v !== null && typeof v === 'object'
        && Number.isInteger(v.id) && typeof v.ten === 'string' && typeof v.xong === 'boolean';
}

function docDuLieu() {
    try {
        const luu = JSON.parse(localStorage.getItem(KHOA_LUU));
        if (Array.isArray(luu)) {
            const hopLe = luu.filter(laViecHopLe);
            // Danh sách rỗng là do người dùng đã xoá hết: giữ nguyên rỗng
            if (luu.length === 0 || hopLe.length > 0) return hopLe;
        }
    } catch {
        // dữ liệu hỏng hoặc trình duyệt chặn localStorage: dùng mẫu ban đầu
    }
    return MAU_BAN_DAU.map((v) => ({ ...v }));
}

function luuDuLieu() {
    try {
        localStorage.setItem(KHOA_LUU, JSON.stringify(congViec));
    } catch {
        // chế độ riêng tư có thể chặn ghi; ứng dụng vẫn chạy bình thường
    }
}

let congViec = docDuLieu();

// Tạo một dòng <li> cho một công việc
function taoDong(viec) {
    const li = document.createElement('li');
    li.dataset.id = viec.id;
    li.classList.toggle('done', viec.xong);

    // <label> bao cả ô kiểm và tên việc: bấm vào chữ cũng đổi trạng thái
    const nhan = document.createElement('label');
    nhan.className = 'todo-item';

    const oKiem = document.createElement('input');
    oKiem.type = 'checkbox';
    oKiem.className = 'o-kiem';
    oKiem.checked = viec.xong;

    const ten = document.createElement('span');
    ten.className = 'ten-viec';
    ten.textContent = viec.ten;

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';
    nutXoa.setAttribute('aria-label', 'Xoá việc: ' + viec.ten);

    nhan.append(oKiem, ten);
    li.append(nhan, nutXoa);
    return li;
}

// Đếm số việc chưa hoàn thành bằng filter()
function capNhatDem() {
    const conLai = congViec.filter((v) => !v.xong).length;
    oDem.textContent = 'Còn ' + conLai + ' việc chưa hoàn thành';
}

// Vẽ lại toàn bộ danh sách từ mảng dữ liệu
function veDanhSach() {
    if (congViec.length === 0) {
        const trong = document.createElement('li');
        trong.className = 'empty-message';
        trong.textContent = 'Chưa có việc nào. Hãy thêm việc mới ở trên.';
        danhSach.replaceChildren(trong);
    } else {
        danhSach.replaceChildren(...congViec.map(taoDong));
    }
    capNhatDem();
    luuDuLieu();
}

function xoaBaoLoi() {
    thongBao.textContent = '';
    oNhap.removeAttribute('aria-invalid');
}

// Bắt đầu gõ tên việc thì bỏ dòng nhắc và viền đỏ của lần gửi trống trước đó
oNhap.addEventListener('input', () => {
    if (oNhap.value.trim() !== '') xoaBaoLoi();
});

// Thêm việc mới khi gửi form (bấm nút Thêm hoặc nhấn Enter)
form.addEventListener('submit', (event) => {
    event.preventDefault();
    const ten = oNhap.value.trim();
    if (ten === '') {
        thongBao.textContent = 'Vui lòng nhập tên công việc.';
        oNhap.setAttribute('aria-invalid', 'true');
        oNhap.focus();
        return;
    }
    xoaBaoLoi();

    const idMoi = congViec.reduce((lon, v) => Math.max(lon, v.id), 0) + 1;
    congViec.push({ id: idMoi, ten, xong: false });
    veDanhSach();

    oNhap.value = ''; // xóa trắng ô nhập
    oNhap.focus();
});

veDanhSach();

// Đánh dấu hoàn thành và xoá: một bộ lắng nghe trên <ul> (ủy quyền sự kiện)
danhSach.addEventListener('change', (event) => {
    if (!event.target.matches('.o-kiem')) return;
    const li = event.target.closest('li');
    const viec = congViec.find((v) => v.id === Number(li.dataset.id));
    viec.xong = event.target.checked;
    li.classList.toggle('done', viec.xong); // chỉ đổi lớp, không vẽ lại để giữ focus
    capNhatDem();
    luuDuLieu();
});

danhSach.addEventListener('click', (event) => {
    const nut = event.target.closest('.nut-xoa');
    if (!nut) return;
    const id = Number(nut.closest('li').dataset.id);
    congViec = congViec.filter((v) => v.id !== id);
    veDanhSach();
    oNhap.focus(); // nút vừa bấm đã biến mất, đưa focus về ô nhập
});

// Năm hiện tại ở chân trang
document.getElementById('current-year').textContent = new Date().getFullYear();
