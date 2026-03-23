const burgerButton = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');
const navCloseButton = document.querySelector('.nav-close');
const navLinks = document.querySelectorAll('.site-nav a');
const favoriteButtons = document.querySelectorAll('.favorite-btn');
const filterButtons = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.card');
const ctaButtons = document.querySelectorAll('.cta-button');

function openMenu() {
    if (!burgerButton || !nav) return;

    nav.classList.add('is-open');
    burgerButton.classList.add('is-active');
    burgerButton.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
}

function closeMenu() {
    if (!burgerButton || !nav) return;

    nav.classList.remove('is-open');
    burgerButton.classList.remove('is-active');
    burgerButton.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
}

function toggleMenu() {
    if (!nav) return;

    if (nav.classList.contains('is-open')) {
        closeMenu();
    } else {
        openMenu();
    }
}

if (burgerButton && nav) {
    burgerButton.addEventListener('click', toggleMenu);

    if (navCloseButton) {
        navCloseButton.addEventListener('click', closeMenu);
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMenu();
        }
    });
}

favoriteButtons.forEach((button) => {
    button.addEventListener('click', () => {
        button.classList.toggle('is-active');

        const icon = button.querySelector('.favorite-icon');
        const isActive = button.classList.contains('is-active');

        if (icon) {
            icon.textContent = isActive ? '♥' : '♡';
        }

        button.setAttribute(
            'aria-label',
            isActive ? 'Прибрати з обраного' : 'Додати в обране'
        );
    });
});

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        const filterValue = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove('is-active'));
        button.classList.add('is-active');

        cards.forEach((card) => {
            const category = card.dataset.category;
            const shouldShow = filterValue === 'all' || category === filterValue;

            card.classList.toggle('hidden', !shouldShow);
        });
    });
});

ctaButtons.forEach((button) => {
    button.addEventListener('click', (event) => {
        const form = button.closest('form');

        if (!form) return;

        event.preventDefault();

        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.innerHTML = '<span class="spinner" aria-hidden="true"></span> Обробка...';

        setTimeout(() => {
            button.disabled = false;
            button.textContent = button.dataset.originalText || 'Готово';
        }, 1400);
    });
});
