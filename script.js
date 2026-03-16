const burgerButton = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');

if (burgerButton && nav) {
    burgerButton.addEventListener('click', () => {
        nav.classList.toggle('is-open');

        const isOpen = nav.classList.contains('is-open');
        burgerButton.setAttribute('aria-expanded', String(isOpen));
    });
}