import { initAlmanacSearch } from './almanac-search.js';

document.addEventListener('almanac:rendered', (event) => {
    initAlmanacSearch(event.detail);
});
