// Bài 28 – nhớ tab đang xem: tải lại trang vẫn mở đúng tab Giới thiệu / Lịch trình / Chi phí.
// Bootstrap 6 tự chuyển tab qua data-bs-toggle="tab"; ở đây chỉ lưu và khôi phục lựa chọn.

const tabButtons = document.querySelectorAll('[data-bs-toggle="tab"]');
const STORAGE_KEY = 'ex28-tab';

// Một số trình duyệt (chế độ riêng tư, chặn cookie) ném lỗi khi đụng tới sessionStorage:
// khi đó bỏ qua việc nhớ tab, các tab vẫn chuyển bình thường.
function readSavedTab() {
    try {
        return sessionStorage.getItem(STORAGE_KEY);
    } catch (error) {
        return null;
    }
}

function saveTab(target) {
    try {
        sessionStorage.setItem(STORAGE_KEY, target);
    } catch (error) {
        // không lưu được thì thôi
    }
}

tabButtons.forEach((button) => {
    button.addEventListener('click', () => {
        saveTab(button.dataset.bsTarget);
    });
});

const savedTarget = readSavedTab();
if (savedTarget) {
    const savedButton = document.querySelector('[data-bs-toggle="tab"][data-bs-target="' + savedTarget + '"]');
    if (savedButton && !savedButton.classList.contains('active')) {
        savedButton.click();
    }
}
