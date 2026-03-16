const burgerButton = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');
const navLinks = document.querySelectorAll('.site-nav a');

if (burgerButton && nav) {
    burgerButton.addEventListener('click', () => {
        nav.classList.toggle('is-open');

        const isOpen = nav.classList.contains('is-open');
        burgerButton.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            nav.classList.remove('is-open');
            burgerButton.setAttribute('aria-expanded', 'false');
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            nav.classList.remove('is-open');
            burgerButton.setAttribute('aria-expanded', 'false');
        }
    });
}