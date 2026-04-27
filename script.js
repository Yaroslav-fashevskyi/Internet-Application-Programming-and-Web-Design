const burgerButton = document.querySelector('.burger');
const nav = document.querySelector('.site-nav');
const navCloseButton = document.querySelector('.nav-close');
const navLinks = document.querySelectorAll('.site-nav a');
const filterButtons = document.querySelectorAll('.filter-btn');
const forms = document.querySelectorAll('.form');
const cardsContainer = document.querySelector('#items-grid');
const loader = document.querySelector('#loader');

let allCardsData = [];
let activeFilter = 'all';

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
    nav.classList.contains('is-open') ? closeMenu() : openMenu();
}

if (burgerButton && nav) {
    burgerButton.addEventListener('click', toggleMenu);

    if (navCloseButton) {
        navCloseButton.addEventListener('click', closeMenu);
    }

    navLinks.forEach((link) => {
        link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth >= 768) {
            closeMenu();
        }
    });
}

function setLoaderVisibility(isVisible) {
    if (!loader) return;

    loader.hidden = !isVisible;
    loader.style.display = isVisible ? 'inline-flex' : 'none';
}

function renderError() {
    if (!cardsContainer) return;

    cardsContainer.innerHTML = `
        <div class="message-card error-message">
            <h3>Помилка завантаження</h3>
            <p>Вибачте, дані тимчасово недоступні. Спробуйте оновити сторінку пізніше.</p>
        </div>
    `;
}

function getFilteredCards(dataArray, filterValue) {
    if (filterValue === 'all') {
        return dataArray;
    }

    return dataArray.filter((item) => item.category === filterValue);
}

function createCardMarkup(item) {
    const availabilityClass = item.inStock ? 'status-available' : 'status-unavailable';
    const availabilityText = item.inStock ? 'Доступно' : 'Недоступно';
    const badgeClass = item.isPremium ? 'card-badge premium' : 'card-badge standard';
    const badgeText = item.isPremium ? 'Premium' : 'Base';

    return `
        <article class="card" data-category="${item.category}">
            <button class="favorite-btn" type="button" aria-label="Додати в обране">
                <span class="favorite-icon" aria-hidden="true">♡</span>
            </button>

            <div class="card-media">
                <img src="${item.image}" alt="${item.title}">
            </div>

            <div class="card-content">
                <div class="card-top-row">
                    <span class="${badgeClass}">${badgeText}</span>
                    <span class="card-category">${item.categoryLabel}</span>
                </div>

                <h3>${item.title}</h3>
                <p class="card-description">${item.description}</p>

                <ul class="card-meta">
                    <li><strong>Джерело:</strong> ${item.source}</li>
                    <li><strong>Поля:</strong> ${item.fieldsCount}</li>
                    <li><strong>Оновлення:</strong> ${item.updateInterval}</li>
                </ul>

                <div class="card-bottom-row">
                    <span class="card-price">${item.price} грн/міс</span>
                    <span class="card-status ${availabilityClass}">${availabilityText}</span>
                </div>

                <button class="button card-action" type="button" ${!item.inStock ? 'disabled' : ''}>
                    ${item.inStock ? 'Детальніше' : 'Немає в наявності'}
                </button>
            </div>
        </article>
    `;
}

function attachFavoriteHandlers() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');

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
}

function renderCards(dataArray) {
    if (!cardsContainer) return;

    const filteredCards = getFilteredCards(dataArray, activeFilter);
    cardsContainer.innerHTML = '';

    if (!filteredCards.length) {
        cardsContainer.innerHTML = `
            <div class="message-card empty-message">
                <h3>Нічого не знайдено</h3>
                <p>Для цього фільтра наразі немає доступних карток.</p>
            </div>
        `;
        return;
    }

    filteredCards.forEach((item) => {
        cardsContainer.insertAdjacentHTML('beforeend', createCardMarkup(item));
    });

    attachFavoriteHandlers();
}

async function fetchData() {
    try {
        setLoaderVisibility(true);

        const response = await fetch('data.json');

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();
        allCardsData = data;
        renderCards(allCardsData);
    } catch (error) {
        renderError();
        console.error('Помилка отримання даних:', error);
    } finally {
        setLoaderVisibility(false);
    }
}

filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
        activeFilter = button.dataset.filter;

        filterButtons.forEach((item) => item.classList.remove('is-active'));
        button.classList.add('is-active');

        renderCards(allCardsData);
    });
});

forms.forEach((form) => {
    form.addEventListener('submit', (event) => {
        event.preventDefault();

        if (!form.checkValidity()) {
            form.reportValidity();
            return;
        }

        const button = form.querySelector('.cta-button');
        const status = form.querySelector('.form-status');

        if (!button) return;

        button.disabled = true;
        button.dataset.originalText = button.textContent;
        button.innerHTML = '<span class="spinner" aria-hidden="true"></span> Обробка...';

        window.setTimeout(() => {
            button.disabled = false;
            button.textContent = button.dataset.originalText || 'Готово';

            if (status) {
                status.textContent = 'Запит прийнято. Перевірка виконана успішно.';
            }

            form.reset();
        }, 900);
    });
});

document.addEventListener('DOMContentLoaded', fetchData);
