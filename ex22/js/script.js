// Bài 22 - Nút gạt chuyển đổi giao diện Sáng / Tối
'use strict';

const KHOA_LUU = 'cse122-ex22-che-do';
const congGat = document.querySelector('.cong-gat');
const tenCheDo = document.querySelector('.ten-che-do');

// Áp dụng một chế độ: thêm/bỏ class .toi trên <body>,
// cập nhật trạng thái của nút gạt và dòng ghi chú.
function apDungCheDo(laToi) {
    document.body.classList.toggle('toi', laToi);
    congGat.setAttribute('aria-checked', String(laToi));
    tenCheDo.textContent = laToi ? 'TỐI' : 'SÁNG';
}

// Đọc / ghi lựa chọn của người dùng. localStorage có thể bị chặn
// (chế độ riêng tư, mở tệp trực tiếp...) nên bọc trong try/catch.
function docLuaChon() {
    try {
        return localStorage.getItem(KHOA_LUU);
    } catch (loi) {
        return null;
    }
}

function luuLuaChon(laToi) {
    try {
        localStorage.setItem(KHOA_LUU, laToi ? 'toi' : 'sang');
    } catch (loi) {
        // Không lưu được thì lần sau mở lại theo mặc định, trang vẫn chạy bình thường
    }
}

// Mở trang: dùng lựa chọn đã lưu, nếu chưa có thì giữ mặc định trong HTML (Tối)
const daLuu = docLuaChon();
if (daLuu === 'toi' || daLuu === 'sang') {
    apDungCheDo(daLuu === 'toi');
}

congGat.addEventListener('click', function () {
    const laToi = !document.body.classList.contains('toi');
    apDungCheDo(laToi);
    luuLuaChon(laToi);
});
