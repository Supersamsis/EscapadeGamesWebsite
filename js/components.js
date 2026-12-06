(function () {
    const currentPath = window.location.pathname.split('/').pop() || 'index.html';
    const navPages = ['index.html', 'news.html', 'projects.html', 'shop.html', 'join.html'];
    let activePage = currentPath;

    if (!navPages.includes(currentPath)) {
        activePage = localStorage.getItem('lastActiveNav') || '';
    } else {
        localStorage.setItem('lastActiveNav', currentPath);
    }
    const isActive = (page) => page === activePage ? 'class="active"' : '';

    const headerHTML = `
        <header>
            <div class="logo">
                <a href="index.html" style="text-decoration: none; display: flex; align-items: center; gap: 15px;">
                    <img src="../images/banner.jpg" alt="Логотип Escapade Games" data-i18n-alt="alt.logo">
                    <h1>Escapade Games</h1>
                </a>
            </div>
            <nav>
                <ul>
                    <li><a href="index.html" ${isActive('index.html')} data-i18n="nav.home">Главная</a></li>
                    <li><a href="news.html" ${isActive('news.html')} data-i18n="nav.news">Новости</a></li>
                    <li><a href="projects.html" ${isActive('projects.html')} data-i18n="nav.projects">Наши проекты</a></li>
                    <li><a href="shop.html" ${isActive('shop.html')} data-i18n="nav.shop">Мерч и Поддержка</a></li>
                    <li><a href="join.html" ${isActive('join.html')} data-i18n="nav.join">Попасть в Студию</a></li>
                </ul>
            </nav>
            <div class="header-right">
                <a href="#login-modal" class="login-btn" data-i18n="common.login">Войти</a>
                <div class="cart-btn dropdown-toggle">
                    🛒 <span data-i18n="cart.label">Корзина</span> (<span class="cart-count">0</span>)
                    <div class="dropdown-menu">
                        <p data-i18n="cart.empty">Ваша корзина пуста</p>
                        <a href="shop.html" data-i18n="common.goToShop">Перейти в магазин</a>
                    </div>
                </div>
            </div>
        </header>
    `;

    const footerHTML = `
        <footer id="top-footer">
            <div class="footer-content">
                <div class="footer-info">
                    <p data-i18n="footer.copyright">© 2026 Escapade Games. Все права защищены.</p>
                    <p data-i18n="footer.developers">Разработчики сайта: Мирон Лысиков, Александр Шуваев.</p>
                </div>
                <div class="footer-contacts">
                    <h4 data-i18n="footer.contact">Связаться с нами</h4>
                    <address>
                        <span data-i18n="footer.emailLabel">Email:</span> <a href="mailto:lysikovmir08@gmail.com">lysikovmir08@gmail.com</a><br>
                        <span data-i18n="footer.phoneLabel">Телефон:</span> <a href="tel:+79774493379">+7 (977) 449-33-79</a>
                    </address>
                </div>
                <div class="footer-socials">
                    <h4 data-i18n="footer.social">Мы в соцсетях</h4>
                    <div class="social-icons">
                        <a href="#" title="ВКонтакте" data-i18n-title="social.vk"><i class="fab fa-vk"></i></a>
                        <a href="#" title="Telegram" data-i18n-title="social.telegram"><i class="fab fa-telegram-plane"></i></a>
                        <a href="#" title="YouTube" data-i18n-title="social.youtube"><i class="fab fa-youtube"></i></a>
                    </div>
                </div>
                <!-- НОВАЯ КОЛОНКА С FAQ -->
                <div class="footer-links">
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
        <div id="login-modal" class="modal-overlay">
            <div class="modal-content">
                <a href="#" class="modal-close">&times;</a>
                <h2 data-i18n="login.title">Вход в аккаунт</h2>
                <form action="#" class="site-form validate-form">
                    <div class="form-group">
                        <label for="modal-email"><span data-i18n="form.email">Email</span> <span class="req">*</span></label>
                        <input type="email" id="modal-email" name="email" placeholder="steve@minecraft.net" required>
                    </div>
                    <div class="form-group">
                        <label for="modal-password"><span data-i18n="form.password">Пароль</span> <span class="req">*</span></label>
                        <input type="password" id="modal-password" name="password" placeholder="Минимум 6 символов" required minlength="6">
                    </div>
                    <button type="submit" class="submit-btn" style="width: 100%;" disabled data-i18n="common.login">Войти</button>
                </form>
                <p class="modal-footer-text">
                    <span data-i18n="login.noAccount">Ещё нет аккаунта? --></span> 
                    <a href="#register-modal" data-i18n="login.register">Регистрация</a>
                </p>
            </div>
        </div>
    `;

    // ОКНО РЕГИСТРАЦИИ
    const registerModalHTML = `
        <div id="register-modal" class="modal-overlay">
            <div class="modal-content" style="max-width: 500px;">
                <a href="#" class="modal-close">&times;</a>
                <h2 data-i18n="index.registration.title">Регистрация</h2>
                <form action="#" class="site-form validate-form">
                    <div class="form-group">
                        <label for="reg-nickname"><span data-i18n="form.nickname">Ваш никнейм</span> <span class="req">*</span></label>
                        <input type="text" id="reg-nickname" name="nickname" placeholder="Например, Steve" required minlength="3" maxlength="20">
                    </div>
                    <div class="form-group">
                        <label for="reg-email"><span data-i18n="form.email">Email</span> <span class="req">*</span></label>
                        <input type="email" id="reg-email" name="email" placeholder="steve@minecraft.net" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-password"><span data-i18n="form.password">Пароль</span> <span class="req">*</span></label>
                        <input type="password" id="reg-password" name="password" placeholder="Минимум 6 символов" required minlength="6">
                    </div>
                    <div class="form-group">
                        <label for="reg-birthdate"><span data-i18n="form.birthdate">Дата рождения</span> <span class="req">*</span></label>
                        <input type="date" id="reg-birthdate" name="birthdate" required>
                    </div>
                    <div class="form-group">
                        <label for="reg-avatar" data-i18n="form.avatar">Аватарка (необязательно)</label>
                        <input type="file" id="reg-avatar" name="avatar" accept="image/*">
                    </div>
                    <div class="form-group checkbox-group">
                        <input type="checkbox" id="reg-agree" name="agree" required>
                        <label for="reg-agree"><span data-i18n="form.agreeTerms">Я согласен с правилами сайта</span> <span class="req">*</span></label>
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

        document.dispatchEvent(new CustomEvent('components:ready'));

        if (window.initFormValidation) window.initFormValidation();
    });
})();
