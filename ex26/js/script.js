// Bài 26 – xử lý biểu mẫu đăng ký Câu lạc bộ Lập trình Web
// Gửi hợp lệ: hiện dòng "Đăng ký thành công: Họ tên (Mã SV - Lớp) | Kỹ năng: ..." trong #ketQua.
// Bấm "Nhập lại": ẩn lại hộp thông báo.

const form = document.getElementById('frmClb');
const ketQua = document.getElementById('ketQua');
const hoTenInput = document.getElementById('hoTen');

// "required" coi chuỗi toàn khoảng trắng là đã nhập: tự báo lỗi cho trường hợp này
function kiemTraHoTen() {
    const chiCoKhoangTrang = hoTenInput.value.length > 0 && hoTenInput.value.trim() === '';
    hoTenInput.setCustomValidity(chiCoKhoangTrang ? 'Họ và tên không được chỉ gồm khoảng trắng.' : '');
}

hoTenInput.addEventListener('input', kiemTraHoTen);

form.addEventListener('submit', function (e) {
    e.preventDefault();                       // chặn tải lại trang

    kiemTraHoTen();

    // Kiểm tra các trường bắt buộc; không hợp lệ thì để trình duyệt chỉ ra ô sai
    if (!form.checkValidity()) {
        form.reportValidity();
        return;
    }

    const hoTen = hoTenInput.value.trim();
    const maSv = document.getElementById('maSv').value.trim();
    const lop = document.getElementById('lop').value;
    const kyNang = form.querySelector('input[name="kn"]:checked').value;

    ketQua.textContent = 'Đăng ký thành công: ' + hoTen + ' (' + maSv + ' - ' + lop + ') | Kỹ năng: ' + kyNang;
    ketQua.classList.remove('d-none');

    // Trên điện thoại hộp thông báo nằm dưới màn hình: cuộn tới cho người dùng thấy
    ketQua.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
});

form.addEventListener('reset', function () {
    ketQua.classList.add('d-none');
    ketQua.textContent = '';
    hoTenInput.setCustomValidity('');

    // Đưa con trỏ về ô đầu tiên để nhập lại ngay; chờ trình duyệt xóa xong giá trị
    setTimeout(function () {
        hoTenInput.focus();
    }, 0);
});
