document.addEventListener('DOMContentLoaded', () => {
    // === MOBILE MENU ===
    const mobileBtn = document.querySelector('#mobile_button');
    const mobileMenu = document.querySelector('#mobile_menu');

    mobileBtn.addEventListener('click', () => {
        if (mobileMenu.style.display === 'none' || mobileMenu.style.display === '') {
            mobileMenu.style.display = 'flex';
            mobileBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';
        } else {
            mobileMenu.style.display = ''
            ;
            mobileBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';
        }
    });

    // === NAVIGATION SCROLL ===
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav_item');
    const header = document.querySelector('header');
    const headerHeight = header.offsetHeight;

    window.addEventListener('scroll', () => {
        const scrollPosition = window.scrollY - headerHeight;
        let activeSectionIndex = 0;

        // sombra no header
        if (scrollPosition <= 0) {
            header.style.boxShadow = 'none';
        } else {
            header.style.boxShadow = '5px 1px 5px rgba(0, 0, 0, 0.1)';
        }

        // detectar qual seção está ativa
        sections.forEach((section, i) => {
            const sectionTop = section.offsetTop - headerHeight;
            const sectionBottom = sectionTop + section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
                activeSectionIndex = i;
            }
        });

        // atualizar o item ativo no menu
        navItems.forEach(item => item.classList.remove('active'));
        if (navItems[activeSectionIndex]) navItems[activeSectionIndex].classList.add('active');
    });

    // === SCROLL REVEAL EFFECTS ===
    ScrollReveal().reveal('#cta', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('.dish', {
        origin: 'left',
        duration: 2000,
        distance: '20%'
    });

    ScrollReveal().reveal('#reviews_chef', {
        origin: 'left',
        duration: 1000,
        distance: '20%'
    });

    ScrollReveal().reveal('.feedback', {
        origin: 'right',
        duration: 1000,
        distance: '20%'
    });
});