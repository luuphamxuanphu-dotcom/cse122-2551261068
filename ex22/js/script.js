// Bài 22 - Nút gạt chuyển đổi giao diện Sáng / Tối
'use strict';

const congGat = document.querySelector('.cong-gat');
const tenCheDo = document.querySelector('.ten-che-do');

// Áp dụng một chế độ: thêm/bỏ class .toi trên <body>,
// cập nhật trạng thái của nút gạt và dòng ghi chú.
function apDungCheDo(laToi) {
    document.body.classList.toggle('toi', laToi);
    congGat.setAttribute('aria-checked', String(laToi));
    tenCheDo.textContent = laToi ? 'TỐI' : 'SÁNG';
}

congGat.addEventListener('click', function () {
    const laToi = !document.body.classList.contains('toi');
    apDungCheDo(laToi);
});
