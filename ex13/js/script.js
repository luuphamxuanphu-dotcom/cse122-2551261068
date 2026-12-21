// Bài 13 - Đồng hồ số điện tử thời gian thực (setInterval)
'use strict';

const matSo = document.getElementById('clock-face');

// Mỗi cặp ảnh: [ảnh hàng chục, ảnh hàng đơn vị]
const cacCap = {
    gio: [document.getElementById('hour-tens'), document.getElementById('hour-ones')],
    phut: [document.getElementById('minute-tens'), document.getElementById('minute-ones')],
    giay: [document.getElementById('second-tens'), document.getElementById('second-ones')],
};

// Đổi một chữ số (0–9) thành tên tệp ảnh 00.gif … 09.gif
function tenAnh(chuSo) {
    return 'images/0' + chuSo + '.gif';
}

// Tải trước 10 ảnh 00.gif … 09.gif: lần đầu một chữ số xuất hiện (vd giây
// đổi từ 0 sang 1) ảnh đã có sẵn trong bộ nhớ đệm nên không bị chớp trắng
const anhTaiTruoc = [];
for (let chuSo = 0; chuSo <= 9; chuSo++) {
    const anh = new Image();
    anh.src = tenAnh(chuSo);
    anhTaiTruoc.push(anh); // giữ tham chiếu để ảnh không bị thu gom trước khi tải xong
}

// Gán ảnh cho một chữ số; chỉ đổi src khi chữ số thật sự thay đổi
function datChuSo(img, chuSo) {
    if (img.dataset.so === String(chuSo)) return;
    img.dataset.so = chuSo;
    img.src = tenAnh(chuSo);
    img.alt = String(chuSo);
}

// Tách số có 2 chữ số thành hàng chục và hàng đơn vị
function hienThiSo(cap, n) {
    datChuSo(cap[0], Math.floor(n / 10));
    datChuSo(cap[1], n % 10);
}

function hai(n) {
    return String(n).padStart(2, '0');
}

function capNhat() {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    hienThiSo(cacCap.gio, gio);
    hienThiSo(cacCap.phut, phut);
    hienThiSo(cacCap.giay, giay);

    const chuoi = hai(gio) + ':' + hai(phut) + ':' + hai(giay);
    matSo.setAttribute('datetime', chuoi);
    matSo.setAttribute('aria-label', 'Bây giờ là ' + chuoi);

    // Dấu hai chấm nhấp nháy: giây chẵn hiện, giây lẻ ẩn
    matSo.classList.toggle('is-off', giay % 2 === 1);
}

capNhat();

// Chờ tới đúng đầu giây kế tiếp rồi mới bắt đầu setInterval 1 giây, để số
// giây trên trang đổi cùng lúc với đồng hồ hệ thống thay vì trễ tới gần 1 giây
setTimeout(() => {
    capNhat();
    setInterval(capNhat, 1000);
}, 1000 - new Date().getMilliseconds());

// Lời chào theo giờ hệ thống: trước 12h sáng, 12h–17h chiều, từ 18h tối
const loiChao = document.getElementById('greeting');

function capNhatLoiChao() {
    const gio = new Date().getHours();
    let chao = 'Chào buổi tối';
    if (gio < 12) chao = 'Chào buổi sáng';
    else if (gio < 18) chao = 'Chào buổi chiều';
    if (loiChao.textContent !== chao) loiChao.textContent = chao;
}

capNhatLoiChao();
setInterval(capNhatLoiChao, 60 * 1000); // trang để mở qua trưa/chiều vẫn đổi lời chào

// Năm hiện tại ở chân trang
document.getElementById('current-year').textContent = new Date().getFullYear();
