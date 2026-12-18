// Bài 30 – menu thanh bên: bấm mục nào thì mục đó được tô sáng (active) và trang cuộn tới khối tương ứng.

const menuLinks = document.querySelectorAll('.sidebar .nav-link');
const ACTIVE_CLASSES = ['active', 'bg-primary', 'rounded'];
const INACTIVE_CLASSES = ['fg-opacity-50'];

function setActive(activeLink) {
    menuLinks.forEach((link) => {
        const isActive = link === activeLink;
        ACTIVE_CLASSES.forEach((cls) => link.classList.toggle(cls, isActive));
        INACTIVE_CLASSES.forEach((cls) => link.classList.toggle(cls, !isActive));

        if (isActive) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });
}

menuLinks.forEach((link) => {
    link.addEventListener('click', () => setActive(link));
});

// Mở trang kèm #sinh-vien / #bai-tap / #bao-cao thì tô sáng đúng mục
const linkFromHash = document.querySelector('.sidebar .nav-link[href="' + location.hash + '"]');
if (location.hash && linkFromHash) {
    setActive(linkFromHash);
}

// Bấm Back / Forward của trình duyệt (đổi # mà không bấm menu) thì tô sáng lại đúng mục
window.addEventListener('hashchange', () => {
    const link = document.querySelector('.sidebar .nav-link[href="' + (location.hash || '#tong-quan') + '"]');
    if (link) {
        setActive(link);
    }
});
