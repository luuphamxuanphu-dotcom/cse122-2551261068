// Bài 26 – xử lý biểu mẫu đăng ký Câu lạc bộ Lập trình Web
// Gửi hợp lệ: hiện dòng "Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..." trong #ketQua.
// Bấm "Nhập lại": ẩn lại hộp thông báo.

const form = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');

form.addEventListener('submit', function (e) {
    e.preventDefault();                       // chặn tải lại trang

    // Kiểm tra các trường bắt buộc; không hợp lệ thì để trình duyệt chỉ ra ô sai
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const hoTen = document.getElementById('hoTen').value.trim();
    const maSv = document.getElementById('maSv').value.trim();
    const lop = document.getElementById('lop').value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
    ketQua.classList.remove('d-none');
});

form.addEventListener('reset', function () {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
});
