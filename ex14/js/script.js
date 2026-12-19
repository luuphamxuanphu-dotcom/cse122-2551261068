// Bài 14 - Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam"
'use strict';

// Mảng dữ liệu đối tượng: mỗi phần tử là một kỳ quan
const kyQuan = [
    {
        ten: 'Vịnh Hạ Long',
        moTa: 'Gần 2.000 đảo đá vôi, Di sản thiên nhiên thế giới, thuộc Quảng Ninh.',
        anh: '1-vinh-ha-long.jpg',
        alt: 'Bãi biển cát trắng với hàng dừa ven vịnh',
    },
    {
        ten: 'Hang Sơn Đoòng',
        moTa: 'Hang động tự nhiên lớn nhất thế giới, thuộc Quảng Bình.',
        anh: '2-son-doong.jpg',
        alt: 'Khối đá và cây xanh trong lòng hang lớn, ánh sáng rọi từ trên xuống',
    },
    {
        ten: 'Thác Bản Giốc',
        moTa: 'Thác nước đẹp nhất Việt Nam, nằm ở Cao Bằng.',
        anh: '3-thac-ban-gioc.jpg',
        alt: 'Thác nước trắng xóa nhiều tầng giữa núi rừng xanh',
    },
    {
        ten: 'Fansipan',
        moTa: '“Mái nhà Đông Dương”, cao 3.147 m, thuộc Lào Cai.',
        anh: '4-fansipan.jpg',
        alt: 'Biển mây phủ trắng các dãy núi nhìn từ trên cao',
    },
    {
        ten: 'Đồng bằng sông Cửu Long',
        moTa: 'Vựa lúa, miệt vườn sông nước trù phú miền Nam.',
        anh: '5-mekong.jpg',
        alt: 'Thuyền chở người và hàng hóa trên dòng sông nước nâu',
    },
    {
        ten: 'Động Phong Nha',
        moTa: 'Hệ thống hang động kỳ vĩ, Di sản thiên nhiên thế giới.',
        anh: '6-phong-nha.jpg',
        alt: 'Nhũ đá trong hang động được chiếu sáng',
    },
];

// Tạo một thẻ <article class="the"> từ một đối tượng kỳ quan
function taoThe(kq, viTri) {
    const the = document.createElement('article');
    the.className = 'the';

    const anh = document.createElement('img');
    anh.src = 'images/' + kq.anh;
    anh.alt = kq.alt;
    anh.width = 411;
    anh.height = 214;
    anh.decoding = 'async';
    if (viTri >= 3) anh.loading = 'lazy'; // hàng thứ hai nằm dưới màn hình đầu

    const noiDung = document.createElement('div');
    noiDung.className = 'card-body';

    const tieuDe = document.createElement('h2');
    tieuDe.className = 'card-title';
    tieuDe.textContent = (viTri + 1) + '. ' + kq.ten;

    const moTa = document.createElement('p');
    moTa.className = 'card-text';
    moTa.textContent = kq.moTa;

    noiDung.append(tieuDe, moTa);
    the.append(anh, noiDung);
    return the;
}

// Kết xuất toàn bộ lưới; dùng DocumentFragment để chỉ chèn vào DOM một lần
const luoi = document.getElementById('wonder-grid');
const manh = document.createDocumentFragment();
kyQuan.forEach((kq, i) => manh.append(taoThe(kq, i)));
luoi.replaceChildren(manh);

// Năm hiện tại ở chân trang
document.getElementById('current-year').textContent = new Date().getFullYear();
