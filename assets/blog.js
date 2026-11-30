const filters = document.querySelector('.blog-filters');
const buttons = [...filters.querySelectorAll('.blog-filter')];
const articles = [...document.querySelectorAll('.blog-article')];
const empty = document.querySelector('.blog-empty');

for (const button of buttons) {
  button.addEventListener('click', () => {
    const { category } = button.dataset;
    for (const filter of buttons) {
      filter.setAttribute('aria-pressed', String(filter === button));
    }
    for (const article of articles) {
      article.hidden = category !== 'all' && article.dataset.category !== category;
    }
    empty.hidden = articles.some((article) => !article.hidden);
  });
}

filters.hidden = false;
