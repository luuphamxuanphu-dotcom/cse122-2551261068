// Bài 12 - Ứng dụng In lịch tờ theo Ngày – Tháng – Năm
'use strict';

const formLich = document.getElementById('form-lich');
const oNgay = document.getElementById('day');
const oThang = document.getElementById('month');
const oNam = document.getElementById('year');
const toLich = document.getElementById('ket-qua');
const thongBao = document.getElementById('form-message');

// Bộ định dạng bản địa: trả về "Thứ Hai", "Thứ Ba"…, "Chủ Nhật"
const dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

// Tạo đối tượng Date từ ngày/tháng/năm; trả về null nếu ngày không tồn tại (vd 31/2)
function taoNgay(ngay, thang, nam) {
    const d = new Date(nam, thang - 1, ngay);
    d.setFullYear(nam); // năm 0–99 không bị đổi thành 1900–1999
    const hopLe = d.getFullYear() === nam && d.getMonth() === thang - 1 && d.getDate() === ngay;
    return hopLe ? d : null;
}

function inLich(d) {
    toLich.querySelector('.nam').textContent = d.getFullYear();
    toLich.querySelector('.thang').textContent = 'Tháng ' + (d.getMonth() + 1);
    toLich.querySelector('.ngay').textContent = d.getDate();
    toLich.querySelector('.thu').textContent = dinhDangThu.format(d);
}

function baoLoi(thongDiep, oLoi) {
    thongBao.textContent = thongDiep;
    [oNgay, oThang, oNam].forEach((o) => o.removeAttribute('aria-invalid'));
    if (oLoi) {
        oLoi.setAttribute('aria-invalid', 'true');
        oLoi.focus();
    }
}

formLich.addEventListener('submit', (event) => {
    event.preventDefault(); // chặn tải lại trang

    const ngay = Number(oNgay.value);
    const thang = Number(oThang.value);
    const nam = Number(oNam.value);

    if (!Number.isInteger(ngay) || oNgay.value === '') return baoLoi('Vui lòng nhập ngày.', oNgay);
    if (!Number.isInteger(thang) || oThang.value === '') return baoLoi('Vui lòng nhập tháng.', oThang);
    if (!Number.isInteger(nam) || oNam.value === '') return baoLoi('Vui lòng nhập năm.', oNam);

    const d = taoNgay(ngay, thang, nam);
    if (!d) return baoLoi('Ngày ' + ngay + '/' + thang + '/' + nam + ' không tồn tại.', oNgay);

    baoLoi('');
    inLich(d);
});

// In lịch ngay khi mở trang theo giá trị sẵn có trong ô nhập
const ngayBanDau = taoNgay(Number(oNgay.value), Number(oThang.value), Number(oNam.value));
if (ngayBanDau) inLich(ngayBanDau);

// Lời chào theo giờ thực tế của máy: trước 12h sáng, 12h–17h chiều, từ 18h tối
function loiChaoTheoGio(gio) {
    if (gio < 12) return 'Chào buổi sáng!';
    if (gio < 18) return 'Chào buổi chiều!';
    return 'Chào buổi tối!';
}

document.getElementById('loi-chao').textContent = loiChaoTheoGio(new Date().getHours());

// Năm hiện tại ở chân trang
document.getElementById('current-year').textContent = new Date().getFullYear();
