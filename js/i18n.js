(function () {
    const browserLang = (navigator.language || 'ru').split('-')[0];
    const supportedLangs = ['ru'];
    const defaultLang = 'ru';
    const lang = supportedLangs.includes(browserLang) ? browserLang : defaultLang;
    const PROPS_URL = `../locales/${lang}.json`;

    let translationsData = null;
    let componentsReady = false;

    function applyTranslations(translations) {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (translations[key] !== undefined) el.textContent = translations[key];
        });
        document.querySelectorAll('[data-i18n-html]').forEach(el => {
            const key = el.getAttribute('data-i18n-html');
            if (translations[key] !== undefined) el.innerHTML = translations[key];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (translations[key] !== undefined) el.setAttribute('placeholder', translations[key]);
        });
        document.querySelectorAll('[data-i18n-title]').forEach(el => {
            const key = el.getAttribute('data-i18n-title');
            if (translations[key] !== undefined) el.setAttribute('title', translations[key]);
        });
        document.querySelectorAll('[data-i18n-alt]').forEach(el => {
            const key = el.getAttribute('data-i18n-alt');
            if (translations[key] !== undefined) el.setAttribute('alt', translations[key]);
        });
    }

    function tryTranslate() {
        if (translationsData && componentsReady) {
            applyTranslations(translationsData);
            document.dispatchEvent(new CustomEvent('i18n:ready', { detail: translationsData }));
        }
    }

    document.addEventListener('components:ready', () => {
        componentsReady = true;
        tryTranslate();
    });

    fetch(PROPS_URL)
        .then(res => res.json())
        .then(translations => {
            translationsData = translations;
            tryTranslate();
        })
        .catch(err => {
            console.error('i18n: Ошибка загрузки', err);
            if (lang !== 'ru') {
                fetch('../locales/ru.json').then(r => r.json()).then(t => {
                    translationsData = t;
                    tryTranslate();
                });
            }
        });
})();