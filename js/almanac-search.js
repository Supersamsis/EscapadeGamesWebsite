/**
 * Client-side full-text search across all sections of the almanac.
 * The search is performed over rendered textContent, so paragraph text,
 * headings, lists and other textual content are included.
 */
export function initAlmanacSearch({ content, menu }) {
    const form = document.getElementById('almanac-search');
    const input = document.getElementById('almanac-search-input');
    const status = document.getElementById('almanac-search-status');

    if (!form || !input || !status || !content || !menu) return;

    const sections = Array.from(content.querySelectorAll('.almanac-content__section'));
    const menuItems = Array.from(menu.querySelectorAll('.almanac-layout__menu-item'));

    const normalize = (value) => String(value ?? '')
        .normalize('NFKC')
        .toLocaleLowerCase('ru-RU')
        .replace(/\s+/g, ' ')
        .trim();

    const sectionById = new Map(sections.map((section) => [section.id, section]));

    function runSearch() {
        const query = normalize(input.value);
        let visibleCount = 0;

        sections.forEach((section) => {
            // Search the complete article text, not only its heading.
            const articleText = normalize(section.textContent);
            const isMatch = !query || articleText.includes(query);
            section.hidden = !isMatch;
            if (isMatch) visibleCount += 1;
        });

        menuItems.forEach((item) => {
            const sectionId = item.dataset.sectionId || item.querySelector('a')?.getAttribute('href')?.slice(1);
            const section = sectionById.get(sectionId);
            item.hidden = Boolean(query) && (!section || section.hidden);
        });

        if (!query) {
            status.textContent = `Разделов в альманахе: ${sections.length}.`;
        } else if (visibleCount) {
            status.textContent = `Найдено разделов: ${visibleCount} из ${sections.length}.`;
        } else {
            status.textContent = 'Ничего не найдено. Попробуйте изменить поисковый запрос.';
        }
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();
        runSearch();
    });

    input.addEventListener('input', runSearch);
    runSearch();
}
