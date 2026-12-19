// Bài 17 - Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation)
'use strict';

const form = document.getElementById('signup-form');
const ketQuaGui = document.getElementById('form-result');

const o = {
    fullname: document.getElementById('fullname'),
    email: document.getElementById('email'),
    password: document.getElementById('password'),
    confirm: document.getElementById('confirm'),
};

// Email chuẩn: phần tên, một @, tên miền có ít nhất một dấu chấm (vd an.nv@tlu.edu.vn)
const MAU_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Mỗi luật trả về chuỗi lỗi, hoặc '' nếu hợp lệ
const luat = {
    fullname(giaTri) {
        const ten = giaTri.trim();
        if (ten === '') return 'Vui lòng nhập họ và tên';
        if (ten.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
        return '';
    },
    email(giaTri) {
        const email = giaTri.trim();
        if (email === '') return 'Vui lòng nhập email';
        if (!email.includes('@')) return 'Email không hợp lệ (thiếu @)';
        const [ten, mien] = email.split('@');
        if (ten === '') return 'Email không hợp lệ (thiếu tên trước @)';
        if (!mien) return 'Email không hợp lệ (thiếu tên miền)';
        if (!MAU_EMAIL.test(email)) return 'Email không hợp lệ (tên miền chưa đúng, vd tlu.edu.vn)';
        return '';
    },
    password(giaTri) {
        if (giaTri === '') return 'Vui lòng nhập mật khẩu';
        if (giaTri.length < 6) return 'Mật khẩu phải có ít nhất 6 ký tự';
        return '';
    },
    confirm(giaTri) {
        if (giaTri === '') return 'Vui lòng nhập lại mật khẩu';
        if (giaTri !== o.password.value) return 'Mật khẩu xác nhận không khớp';
        return '';
    },
};

// Hiện trạng thái của một ô: viền + dòng thông báo bên dưới
function hienTrangThai(ten, loi) {
    const input = o[ten];
    const tb = document.getElementById(ten + '-msg');
    const hopLe = loi === '';

    input.classList.toggle('loi', !hopLe);
    input.classList.toggle('ok', hopLe);
    input.setAttribute('aria-invalid', String(!hopLe));

    tb.classList.toggle('loi', !hopLe);
    tb.classList.toggle('ok', hopLe);
    tb.textContent = hopLe ? '✓ Hợp lệ' : '✗ ' + loi;
    return hopLe;
}

function kiemTra(ten) {
    return hienTrangThai(ten, luat[ten](o[ten].value));
}
