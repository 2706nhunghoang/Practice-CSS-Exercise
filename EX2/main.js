const btnOpen = document.querySelector('.navbar__btn-signin');
const btnClose = document.querySelector('.modal__close-btn');  // Nút X để đóng
const modal = document.querySelector('.modal');                // Cái khung Popup
const overlay = document.querySelector('.modal__overlay');     // Lớp nền mờ

btnOpen.addEventListener('click', function() {
    modal.classList.add('is-open'); 
});

btnClose.addEventListener('click', function() {
    modal.classList.remove('is-open'); 
});

overlay.addEventListener('click', function() {
    modal.classList.remove('is-open');
});