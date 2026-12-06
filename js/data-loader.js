(function () {
    const getLang = () => (window.i18n && window.i18n.lang) ? window.i18n.lang : 'ru';

    function parseDate(dateStr) {
        if (!dateStr) return 0;
        const parts = dateStr.split('.');
        if (parts.length === 3) return new Date(parts[2], parts[1] - 1, parts[0]).getTime();
        return 0;
    }

    function renderNews() {
        const newsContainer = document.getElementById('news-container');
        if (!newsContainer) return;

        fetch('../data/news.json')
            .then(res => res.json())
            .then(data => {
                const lang = getLang();
                let html = '';
                const isHomePage = window.location.pathname.endsWith('index.html') || window.location.pathname.endsWith('/');

                const sortedData = data.sort((a, b) => parseDate(b.date) - parseDate(a.date));
                const displayData = isHomePage ? sortedData.slice(0, 2) : sortedData;

                displayData.forEach(news => {
                    const title = news.title?.[lang] || news.title?.['ru'] || 'Без названия';
                    const content = news.content?.[lang] || news.content?.['ru'] || '';
                    const imageHtml = news.image ? `<img src="${news.image}" alt="${title}" class="news-card__image">` : '';

                    html += `
                        <article class="news-card">
                            ${imageHtml}
                            <div class="news-card__content">
                                <h3>${title}</h3>
                                <p>${content}</p>
                                <small style="color: var(--color-gray); font-weight: bold;">${news.date}</small>
                            </div>
                        </article>
                    `;
                });
                newsContainer.innerHTML = html;
            })
            .catch(err => console.error('Ошибка загрузки новостей:', err));
    }

    function renderAlmanac() {
        const almanacContent = document.getElementById('almanac-content');
        const almanacMenu = document.getElementById('almanac-menu');
        if (!almanacContent || !almanacMenu) return;

        const urlParams = new URLSearchParams(window.location.search);
        const urlProject = urlParams.get('project');

        const projectMain = document.querySelector('main[data-project]');
        const projectId = urlProject || (projectMain ? projectMain.dataset.project : 'kr2');

        fetch('../data/almanac.json')
            .then(res => res.json())
            .then(data => {
                const projectData = data[projectId];
                if (!projectData || !Array.isArray(projectData)) {
                    almanacContent.innerHTML = '<p style="text-align:center; color: gray;">Информация для этого проекта пока не добавлена в базу данных.</p>';
                    return;
                }

                const lang = getLang();
                let contentHtml = '';
                let menuHtml = '';

                projectData.forEach((section, index) => {
                    const sectionId = section.id || `section-${index}`;
                    const titleText = section.title?.[lang] || section.title?.['ru'];
                    const contentText = section.content?.[lang] || section.content?.['ru'];

                    if (!titleText && !contentText) return;

                    if (titleText) {
                        menuHtml += `<li class="almanac-layout__menu-item" data-section-id="${sectionId}"><a href="#${sectionId}">${titleText}</a></li>`;
                    }

                    let sectionHtml = `<section class="almanac-content__section" id="${sectionId}">`;
                    if (titleText) sectionHtml += `<h2>${titleText}</h2>`;
                    if (section.image) {
                        const imgAlt = section.imageDesc?.[lang] || section.imageDesc?.['ru'] || titleText || "Изображение";
                        sectionHtml += `<img src="${section.image}" alt="${imgAlt}" class="almanac-content__image">`;
                    }
                    if (contentText) sectionHtml += contentText;
                    sectionHtml += `<div class="u-clearfix"></div></section>`;

                    contentHtml += sectionHtml;
                });

                almanacMenu.innerHTML = menuHtml;
                almanacContent.innerHTML = contentHtml;
                document.dispatchEvent(new CustomEvent('almanac:rendered', {
                    detail: {content: almanacContent, menu: almanacMenu}
                }));
            })
            .catch(err => {
                console.error('Ошибка загрузки Альманаха:', err);
                almanacContent.innerHTML = '<p style="color:red; text-align:center;">Ошибка загрузки данных Альманаха.</p>';
            });
    }

    function renderHomeGallery() {
        const grid = document.getElementById('home-gallery-grid');
        if (!grid) return;

        Promise.all([
            fetch('../data/news.json').then(res => res.json()).catch(() => []),
            fetch('../data/almanac.json').then(res => res.json()).catch(() => ({}))
        ]).then(([newsData, almanacData]) => {
            let allImages = [];

            newsData.forEach(news => {
                if (news.image) {
                    allImages.push({src: news.image, desc: news.title?.[getLang()] || news.title?.['ru'] || 'Новость'});
                }
            });

            if (almanacData && typeof almanacData === 'object') {
                Object.values(almanacData).forEach(projectSections => {
                    if (Array.isArray(projectSections)) {
                        projectSections.forEach(sec => {
                            if (sec.image) {
                                allImages.push({
                                    src: sec.image,
                                    desc: sec.title?.[getLang()] || sec.title?.['ru'] || 'Альманах'
                                });
                            }
                        });
                    }
                });
            }

            allImages = allImages.slice(0, 6);
            const masonryClasses = ['gallery-grid__item--large', '', 'gallery-grid__item--tall', '', 'gallery-grid__item--wide', ''];
            let html = '';

            if (allImages.length === 0) {
                html = '<p style="text-align: center; width: 100%; color: gray;">В галерее пока нет фотографий.</p>';
            } else {
                allImages.forEach((img, index) => {
                    const cssClass = masonryClasses[index % masonryClasses.length];
                    html += `
                        <div class="gallery-grid__item ${cssClass}">
                            <img src="${img.src}" alt="${img.desc}">
                        </div>
                    `;
                });
            }
            grid.innerHTML = html;
        }).catch(err => console.error('Ошибка галереи:', err));
    }

    // 4. Полноэкранная галерея
    function renderGalleryPage() {
        const galleryContainer = document.getElementById('dynamic-gallery');
        if (!galleryContainer) return;

        Promise.all([
            fetch('../data/news.json').then(res => res.json()).catch(() => []),
            fetch('../data/almanac.json').then(res => res.json()).catch(() => ({}))
        ]).then(([newsData, almanacData]) => {
            const lang = getLang();
            let allImages = [];

            newsData.forEach(news => {
                if (news.image) allImages.push({
                    src: news.image,
                    desc: news.title?.[lang] || news.title?.['ru'] || 'Новость',
                    date: news.date || "2026"
                });
            });

            if (almanacData && typeof almanacData === 'object') {
                Object.values(almanacData).forEach(projectSections => {
                    if (Array.isArray(projectSections)) {
                        projectSections.forEach(sec => {
                            if (sec.image) allImages.push({
                                src: sec.image,
                                desc: sec.title?.[lang] || sec.title?.['ru'] || 'Альманах',
                                date: sec.date || "2026"
                            });
                        });
                    }
                });
            }

            let html = '';
            allImages.forEach(img => {
                html += `
                    <div class="gallery-page__item" data-desc="${img.desc}" data-date="${img.date}">
                        <img src="${img.src}" alt="${img.desc}">
                    </div>
                `;
            });
            galleryContainer.innerHTML = html;
        });
    }

    document.addEventListener('i18n:ready', () => {
        renderNews();
        renderAlmanac();
        renderHomeGallery();
        renderGalleryPage();
    });
})();