(function () {
    const THEME_STORAGE_KEY = 'escapade-theme';

    function getInitialTheme() {
        try {
            const savedTheme = localStorage.getItem(THEME_STORAGE_KEY);
            if (savedTheme === 'light' || savedTheme === 'dark') return savedTheme;
        } catch (error) {
            console.warn('Не удалось прочитать сохранённую тему:', error);
        }

        return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function applyTheme(theme) {
        const normalizedTheme = theme === 'dark' ? 'dark' : 'light';
        document.documentElement.dataset.theme = normalizedTheme;

        const toggle = document.getElementById('theme-toggle');
        if (toggle) {
            const isDark = normalizedTheme === 'dark';
            const label = isDark ? 'Светлая тема' : 'Тёмная тема';
            toggle.setAttribute('aria-pressed', String(isDark));
            toggle.setAttribute('aria-label', isDark ? 'Включить светлую тему' : 'Включить тёмную тему');
            toggle.querySelector('.theme-toggle__label').textContent = label;
            toggle.querySelector('.theme-toggle__icon').textContent = isDark ? '☀' : '☾';
        }
    }

    // Применяем тему до появления основного интерфейса, чтобы избежать заметного мигания.
    applyTheme(getInitialTheme());

    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navPages = ['index.html', 'news.html', 'projects.html', 'shop.html', 'join.html'];
    let activePage = currentPath;

    try {
        if (!navPages.includes(currentPath)) {
            activePage = localStorage.getItem('lastActiveNav') || '';
        } else {
            localStorage.setItem('lastActiveNav', currentPath);
        }
    } catch (error) {
        activePage = navPages.includes(currentPath) ? currentPath : '';
        console.warn('Хранилище браузера недоступно; активный пункт меню не сохранён:', error);
    }
    const isActive = (page) => page === activePage ? 'site-nav__link--active' : '';

    const headerHTML = `
        <header>
            <div class="site-logo">
                <a href="index.html" style="text-decoration: none; display: flex; align-items: center; gap: 15px;">
                    <img src="../images/banner.jpg" alt="Логотип Escapade Games" data-i18n-alt="alt.logo">
                    <h1>Escapade Games</h1>
                </a>
            </div>
            <nav class="site-nav">
                <ul class="site-nav__list">
                    <li class="site-nav__item"><a class="site-nav__link ${isActive('index.html')}" href="index.html" data-i18n="nav.home">Главная</a></li>
                    <li class="site-nav__item"><a class="site-nav__link ${isActive('news.html')}" href="news.html" data-i18n="nav.news">Новости</a></li>
                    <li class="site-nav__item"><a class="site-nav__link ${isActive('projects.html')}" href="projects.html" data-i18n="nav.projects">Наши проекты</a></li>
                    <li class="site-nav__item"><a class="site-nav__link ${isActive('shop.html')}" href="shop.html" data-i18n="nav.shop">Мерч и Поддержка</a></li>
                    <li class="site-nav__item"><a class="site-nav__link ${isActive('join.html')}" href="join.html" data-i18n="nav.join">Попасть в Студию</a></li>
                </ul>
            </nav>
            <div class="site-header__actions">
                <button type="button" class="theme-toggle" id="theme-toggle" aria-label="Включить тёмную тему" aria-pressed="false">
                    <span class="theme-toggle__icon" aria-hidden="true">☾</span>
                    <span class="theme-toggle__label">Тёмная тема</span>
                </button>
                <a href="#login-modal" class="login-btn" data-i18n="common.login">Войти</a>
                <div class="cart-btn">
                    🛒 <span data-i18n="cart.label">Корзина</span> (<span class="cart-btn__count">0</span>)
                    <div class="cart-btn__dropdown">
                        <p data-i18n="cart.empty">Ваша корзина пуста</p>
                        <a href="shop.html" data-i18n="common.goToShop">Перейти в магазин</a>
                    </div>
                </div>
            </div>
        </header>
    `;

    const footerHTML = `
        <footer id="top-footer">
            <div class="site-footer__content">
                <div class="site-footer__info">
                    <p data-i18n="footer.copyright">© 2026 Escapade Games. Все права защищены.</p>
                    <p data-i18n="footer.developers">Разработчики сайта: Мирон Лысиков, Александр Шуваев.</p>
                </div>
                <div class="site-footer__contacts">
                    <h4 data-i18n="footer.contact">Связаться с нами</h4>
                    <address>
                        <span data-i18n="footer.emailLabel">Email:</span> <a href="mailto:lysikovmir08@gmail.com">lysikovmir08@gmail.com</a><br>
                        <span data-i18n="footer.phoneLabel">Телефон:</span> <a href="tel:+79774493379">+7 (977) 449-33-79</a>
                    </address>
                </div>
                <div class="site-footer__socials">
                    <h4 data-i18n="footer.social">Мы в соцсетях</h4>
                    <div class="site-footer__social-icons">
                        <a href="#" title="ВКонтакте" data-i18n-title="social.vk"><i class="fab fa-vk"></i></a>
                        <a href="#" title="Telegram" data-i18n-title="social.telegram"><i class="fab fa-telegram-plane"></i></a>
                        <a href="#" title="YouTube" data-i18n-title="social.youtube"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                <!-- НОВАЯ КОЛОНКА С FAQ -->
                <div class="site-footer__links">
                    <h4 data-i18n="footer.info">Информация</h4>
                    <ul>
                        <li><a href="../html/faq.html" style="color: var(--color-white); text-decoration: none; transition: color 0.3s;" onmouseover="this.style.color='var(--color-accent)'" onmouseout="this.style.color='var(--color-white)'" data-i18n="nav.faq">Часто задаваемые вопросы (FAQ)</a></li>
                    </ul>
                </div>
            </div>
        </footer>
    `;

    // ОКНО ВХОДА
    const loginModalHTML = `
        <div id="login-modal" class="modal">
            <div class="modal__content">
                <a href="#" class="modal__close">&times;</a>
                <h2 data-i18n="login.title">Вход в аккаунт</h2>
                <form action="#" class="form form--validate">
                    <div class="form__group">
                        <label for="modal-email"><span data-i18n="form.email">Email</span> <span class="form__required">*</span></label>
                        <input type="email" id="modal-email" name="email" placeholder="steve@minecraft.net" required>
                    </div>
                    <div class="form__group">
                        <label for="modal-password"><span data-i18n="form.password">Пароль</span> <span class="form__required">*</span></label>
                        <input type="password" id="modal-password" name="password" placeholder="Минимум 6 символов" required minlength="6">
                    </div>
                    <button type="submit" class="submit-btn" style="width: 100%;" disabled data-i18n="common.login">Войти</button>
                </form>
                <p class="modal__footer">
                    <span data-i18n="login.noAccount">Ещё нет аккаунта? --></span> 
                    <a href="#register-modal" data-i18n="login.register">Регистрация</a>
                </p>
            </div>
        </div>
    `;

    // ОКНО РЕГИСТРАЦИИ
    const registerModalHTML = `
        <div id="register-modal" class="modal">
            <div class="modal__content" style="max-width: 500px;">
                <a href="#" class="modal__close">&times;</a>
                <h2 data-i18n="index.registration.title">Регистрация</h2>
                <form action="#" class="form form--validate">
                    <div class="form__group">
                        <label for="reg-nickname"><span data-i18n="form.nickname">Ваш никнейм</span> <span class="form__required">*</span></label>
                        <input type="text" id="reg-nickname" name="nickname" placeholder="Например, Steve" required minlength="3" maxlength="20">
                    </div>
                    <div class="form__group">
                        <label for="reg-email"><span data-i18n="form.email">Email</span> <span class="form__required">*</span></label>
                        <input type="email" id="reg-email" name="email" placeholder="steve@minecraft.net" required>
                    </div>
                    <div class="form__group">
                        <label for="reg-password"><span data-i18n="form.password">Пароль</span> <span class="form__required">*</span></label>
                        <input type="password" id="reg-password" name="password" placeholder="Минимум 6 символов" required minlength="6">
                    </div>
                    <div class="form__group">
                        <label for="reg-birthdate"><span data-i18n="form.birthdate">Дата рождения</span> <span class="form__required">*</span></label>
                        <input type="date" id="reg-birthdate" name="birthdate" required>
                    </div>
                    <div class="form__group">
                        <label for="reg-avatar" data-i18n="form.avatar">Аватарка (необязательно)</label>
                        <input type="file" id="reg-avatar" name="avatar" accept="image/*">
                    </div>
                    <div class="form__group form__checkbox-group">
                        <input type="checkbox" id="reg-agree" name="agree" required>
                        <label for="reg-agree"><span data-i18n="form.agreeTerms">Я согласен с правилами сайта</span> <span class="form__required">*</span></label>
                    </div>
                    <button type="submit" class="submit-btn" style="width: 100%;" disabled data-i18n="common.register">Зарегистрироваться</button>
                </form>
            </div>
        </div>
    `;

    document.addEventListener('DOMContentLoaded', () => {
        const headerPlace = document.getElementById('header-placeholder');
        if (headerPlace) headerPlace.innerHTML = headerHTML;

        const footerPlace = document.getElementById('footer-placeholder');
        if (footerPlace) footerPlace.innerHTML = footerHTML;

        document.body.insertAdjacentHTML('beforeend', loginModalHTML);
        document.body.insertAdjacentHTML('beforeend', registerModalHTML);

        applyTheme(document.documentElement.dataset.theme || getInitialTheme());

        const themeToggle = document.getElementById('theme-toggle');
        if (themeToggle) {
            themeToggle.addEventListener('click', () => {
                const nextTheme = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
                applyTheme(nextTheme);
                try {
                    localStorage.setItem(THEME_STORAGE_KEY, nextTheme);
                } catch (error) {
                    console.warn('Не удалось сохранить выбранную тему:', error);
                }
            });
        }

        document.dispatchEvent(new CustomEvent('components:ready'));

        if (window.initFormValidation) window.initFormValidation();
    });
})();
