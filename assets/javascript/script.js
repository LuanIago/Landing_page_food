const mobileBt = document.querySelector('#mobile_button');
const mobileMenu = document.querySelector('#mobile_menu');

mobileBt.addEventListener('click', () => {
    if (mobileMenu.style.display === 'none' || mobileMenu.style.display === '') {
        mobileMenu.style.display = 'flex';
        mobileBt.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        mobileMenu.style.display = '';
        mobileBt.innerHTML = '<i class="fa-solid fa-bars"></i>';
    }
});
