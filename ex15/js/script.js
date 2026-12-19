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
