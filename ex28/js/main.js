// Bài 28 – nhớ tab đang xem: tải lại trang vẫn mở đúng tab Giới thiệu / Lịch trình / Chi phí.
// Bootstrap 6 tự chuyển tab qua data-bs-toggle="tab"; ở đây chỉ lưu và khôi phục lựa chọn.

const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
const STORAGE_KEY = 'ex28-tab';

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        sessionStorage.setItem(STORAGE_KEY, button.dataset.bsTarget);
    });
});

const savedTarget = sessionStorage.getItem(STORAGE_KEY);
if (savedTarget) {
    const savedButton = document.querySelector('[data-bs-toggle="tab"][data-bs-target="' + savedTarget + '"]');
    if (savedButton && !savedButton.classList.contains('active')) {
        savedButton.click();
    }
}
