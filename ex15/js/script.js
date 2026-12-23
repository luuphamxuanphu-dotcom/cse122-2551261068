// Bài 15 - Ứng dụng Máy tính bỏ túi đơn giản (Calculator)
'use strict';

/* ------------------------------------------------------------------
 * 1. Tính biểu thức an toàn: không dùng eval() hay new Function().
 *    Tách biểu thức thành token rồi phân tích đệ quy theo thứ tự ưu tiên:
 *      bieuThuc := hang (('+' | '-') hang)*
 *      hang     := nhanTu (('*' | '/') nhanTu)*
 *      nhanTu   := ('+' | '-') nhanTu | luyThua
 *      luyThua  := coSo '%'*            (x% = x / 100)
 *      coSo     := so | '(' bieuThuc ')'
 * ------------------------------------------------------------------ */

function tachToken(chuoi) {
    const tokens = [];
    let i = 0;
    while (i < chuoi.length) {
        const kt = chuoi[i];
        if (kt === ' ') { i++; continue; }
        if ('+-*/%()'.includes(kt)) { tokens.push(kt); i++; continue; }
        if (/[0-9.]/.test(kt)) {
            let so = '';
            while (i < chuoi.length && /[0-9.]/.test(chuoi[i])) so += chuoi[i++];
            if ((so.match(/\./g) || []).length > 1 || so === '.') throw new Error('Số không hợp lệ');
            // Phần mũ của số rất lớn hoặc rất nhỏ: 1e-7, 9.9e+23
            const mu = chuoi.slice(i).match(/^e[+-]\d+/);
            if (mu) { so += mu[0]; i += mu[0].length; }
            tokens.push(Number(so));
            continue;
        }
        throw new Error('Ký tự không hợp lệ: ' + kt);
    }
    return tokens;
}

function tinhBieuThuc(chuoi) {
    const tokens = tachToken(chuoi);
    let viTri = 0;
    const xem = () => tokens[viTri];
    const lay = () => tokens[viTri++];

    function coSo() {
        const t = lay();
        if (typeof t === 'number') return t;
        if (t === '(') {
            const giaTri = bieuThuc();
            if (lay() !== ')') throw new Error('Thiếu dấu )');
            return giaTri;
        }
        throw new Error('Biểu thức chưa đủ');
    }

    function luyThua() {
        let giaTri = coSo();
        while (xem() === '%') { lay(); giaTri /= 100; }
        return giaTri;
    }

    function nhanTu() {
        if (xem() === '-') { lay(); return -nhanTu(); }
        if (xem() === '+') { lay(); return nhanTu(); }
        return luyThua();
    }

    function hang() {
        let giaTri = nhanTu();
        while (xem() === '*' || xem() === '/') {
            const phep = lay();
            const ben = nhanTu();
            if (phep === '/' && ben === 0) throw new Error('Không chia được cho 0');
            giaTri = phep === '*' ? giaTri * ben : giaTri / ben;
        }
        return giaTri;
    }

    function bieuThuc() {
        let giaTri = hang();
        while (xem() === '+' || xem() === '-') {
            const phep = lay();
            const ben = hang();
            giaTri = phep === '+' ? giaTri + ben : giaTri - ben;
        }
        return giaTri;
    }

    const ketQua = bieuThuc();
    if (viTri < tokens.length) throw new Error('Biểu thức thừa ký tự');
    if (!Number.isFinite(ketQua)) throw new Error('Kết quả quá lớn');
    // Làm tròn 12 chữ số có nghĩa để 0.1 + 0.2 hiện 0.3
    return Number.parseFloat(ketQua.toPrecision(12));
}

/* ------------------------------------------------------------------
 * 2. Trạng thái và hiển thị
 * ------------------------------------------------------------------ */

const oPhepTinh = document.getElementById('expression');
const oKetQua = document.getElementById('result');
const banPhim = document.getElementById('keypad');

let bieuThuc = '';   // dạng nội bộ, dùng * và /
let daTinh = false;  // vừa bấm "=" xong
let ketQuaCuoi = 0;

const PHEP = '+-*/';
const laSo = (kt) => /[0-9.]/.test(kt);
const SO_MU = /[0-9.]+e[+-]\d+$/; // biểu thức kết thúc bằng số có phần mũ
const kyTuCuoi = () => bieuThuc.slice(-1);

// Đổi dạng nội bộ sang dạng hiển thị: 12+8*3 → 12 + 8 × 3
function dangHienThi(chuoi) {
    return chuoi
        .replace(/(?<!e)([+*/])/g, ' $1 ')   // giữ nguyên dấu + trong 9.9e+23
        .replace(/(\d|\)|%)-/g, '$1 - ')
        .replace(/\*/g, '×')
        .replace(/\//g, '÷')
        .replace(/-/g, '−')
        .replace(/\s+/g, ' ')
        .trim();
}

function capNhatManHinh(ketQuaHien) {
    oPhepTinh.textContent = dangHienThi(bieuThuc) + (daTinh ? ' =' : '');
    oKetQua.textContent = ketQuaHien.replace(/-/g, '−'); // dấu âm giống dòng trên
}

// Xem trước kết quả khi đang nhập (nếu biểu thức đã hợp lệ)
function xemTruoc() {
    if (bieuThuc === '') return '0';
    try {
        return String(tinhBieuThuc(bieuThuc));
    } catch {
        return oKetQua.textContent;
    }
}

/* ------------------------------------------------------------------
 * 3. Xử lý từng loại phím
 * ------------------------------------------------------------------ */

function nhapSo(kt) {
    if (daTinh) { bieuThuc = ''; daTinh = false; }
    // "(2)3" → "(2)*3"; số có phần mũ là kết quả trước nên không gõ nối vào
    if (/[)%]$/.test(bieuThuc) || SO_MU.test(bieuThuc)) bieuThuc += '*';
    const soHienTai = bieuThuc.match(/[0-9.]*$/)[0];
    if (kt === '.' && soHienTai.includes('.')) return;          // mỗi số một dấu thập phân
    if (kt === '.' && soHienTai === '') kt = '0.';               // ".5" → "0.5"
    if (soHienTai === '0' && kt !== '.' && kt !== '0.') bieuThuc = bieuThuc.slice(0, -1); // bỏ số 0 đứng đầu
    bieuThuc += kt;
}

function nhapPhep(phep) {
    if (daTinh) { bieuThuc = String(ketQuaCuoi); daTinh = false; }
    const cuoi = kyTuCuoi();
    if (bieuThuc === '' || cuoi === '(') {
        if (phep === '-') bieuThuc += '-';                        // cho phép số âm ở đầu
        return;
    }
    if (PHEP.includes(cuoi)) {
        bieuThuc = bieuThuc.slice(0, -1);                         // đổi phép vừa bấm
        if (bieuThuc === '' || kyTuCuoi() === '(') {
            if (phep === '-') bieuThuc += '-';
            return;
        }
    }
    bieuThuc += phep;
}

function nhapPhanTram() {
    if (daTinh) { bieuThuc = String(ketQuaCuoi); daTinh = false; }
    if (laSo(kyTuCuoi()) || /[)%]$/.test(bieuThuc)) bieuThuc += '%';
}

// Nút ( ): mở ngoặc khi chưa có gì để đóng, ngược lại đóng ngoặc.
// Bàn phím thật có 2 phím riêng nên ( luôn mở, ) chỉ đóng.
function nhapNgoac(loai) {
    if (daTinh && loai === ')') return;
    if (daTinh) { bieuThuc = ''; daTinh = false; }
    const mo = (bieuThuc.match(/\(/g) || []).length;
    const dong = (bieuThuc.match(/\)/g) || []).length;
    const cuoi = kyTuCuoi();
    const coTheDong = mo > dong && (laSo(cuoi) || cuoi === ')' || cuoi === '%');
    if (coTheDong && loai !== '(') {
        bieuThuc += ')';
    } else if (loai !== ')') {
        if (laSo(cuoi) || cuoi === ')' || cuoi === '%') bieuThuc += '*'; // "2(" → "2*("
        bieuThuc += '(';
    }
}

function xoaHet() {
    bieuThuc = '';
    daTinh = false;
    ketQuaCuoi = 0;
}

function xoaLui() {
    if (daTinh) { xoaHet(); return; }
    // Số có phần mũ được xóa cả số, tránh để lại "1e-" không tính được
    bieuThuc = SO_MU.test(bieuThuc) ? bieuThuc.replace(SO_MU, '') : bieuThuc.slice(0, -1);
}

function tinh() {
    if (bieuThuc === '' || daTinh) return;
    // Tự đóng các ngoặc còn mở
    const thieu = (bieuThuc.match(/\(/g) || []).length - (bieuThuc.match(/\)/g) || []).length;
    if (thieu > 0) bieuThuc += ')'.repeat(thieu);
    try {
        ketQuaCuoi = tinhBieuThuc(bieuThuc);
        daTinh = true;
        capNhatManHinh(String(ketQuaCuoi));
    } catch (loi) {
        daTinh = false;
        oPhepTinh.textContent = dangHienThi(bieuThuc);
        oKetQua.textContent = loi.message === 'Không chia được cho 0' ? 'Không chia được cho 0' : 'Lỗi';
    }
}

function xuLyPhim(phim) {
    if (/^[0-9.]$/.test(phim)) nhapSo(phim);
    else if (PHEP.includes(phim)) nhapPhep(phim);
    else if (phim === '%') nhapPhanTram();
    else if (phim === '()' || phim === '(' || phim === ')') nhapNgoac(phim);
    else if (phim === 'C') xoaHet();
    else if (phim === 'Backspace') xoaLui();
    else if (phim === '=') { tinh(); return; }
    else return;
    capNhatManHinh(xemTruoc());
}

// Một bộ lắng nghe duy nhất cho cả bàn phím (ủy quyền sự kiện)
banPhim.addEventListener('click', (event) => {
    const nut = event.target.closest('.key');
    if (nut) xuLyPhim(nut.dataset.key);
});

/* ------------------------------------------------------------------
 * 4. Bàn phím thật: số, + - * / % ( ) . , Enter/=, Backspace, Escape/Delete
 * ------------------------------------------------------------------ */

const PHIM_THAT = {
    Enter: '=', '=': '=', Escape: 'C', Delete: 'C', ',': '.',
    x: '*', X: '*',
};

document.addEventListener('keydown', (event) => {
    if (event.ctrlKey || event.metaKey || event.altKey) return;
    const phim = PHIM_THAT[event.key] || event.key;
    if (!/^([0-9.+\-*/%=C()]|Backspace)$/.test(phim)) return;
    event.preventDefault(); // Enter không "bấm" lại nút đang có focus

    xuLyPhim(phim);

    // Hiệu ứng nút đang bấm cho người dùng bàn phím
    const khoa = phim === '(' || phim === ')' ? '()' : phim;
    const nut = banPhim.querySelector('[data-key="' + khoa + '"]');
    if (nut) {
        nut.classList.add('is-pressed');
        setTimeout(() => nut.classList.remove('is-pressed'), 120);
    }
});

// Năm hiện tại ở chân trang
document.getElementById('current-year').textContent = new Date().getFullYear();
