function activateCollectionFilters() {
  const collection = document.querySelector('.shop-collection');
  const searchbar = collection.querySelector('.shop-searchbar');
  const refinements = collection.querySelector('.shop-filters');
  const query = collection.querySelector('#shop-search');
  const category = collection.querySelector('#shop-category');
  const grade = collection.querySelector('#shop-grade');
  const maxPrice = collection.querySelector('#shop-max');
  const sort = collection.querySelector('#shop-sort');
  const grid = collection.querySelector('#shop-results');
  const count = collection.querySelector('#shop-count');
  const empty = collection.querySelector('#shop-empty');
  const chips = [...collection.querySelectorAll('[data-filter]')];
  const cards = [...grid.children];
  query.value = new URL(location.href).searchParams.get('q') || '';
  refinements.open = !matchMedia('(max-width: 760px)').matches;

  function update() {
    const term = query.value.toLowerCase().trim();
    const price = maxPrice.validity.valid ? maxPrice.valueAsNumber : NaN;
    let matches = 0;
    for (const card of cards) {
      const show = card.dataset.search.includes(term)
        && (!category.value || card.dataset.category === category.value)
        && (!grade.value || card.dataset.grade === grade.value)
        && (Number.isNaN(price) || Number(card.dataset.price) <= price);
      card.hidden = !show;
      matches += Number(show);
    }
    const message = matches === 1 ? collection.dataset.countOne : collection.dataset.countLabel.replace('{n}', matches);
    if (count.textContent !== message) count.textContent = message;
    empty.hidden = matches > 0;
    for (const chip of chips) chip.setAttribute('aria-pressed', String(chip.dataset.filter === category.value));
  }

  function setOrder() {
    const ordered = [...cards];
    if (sort.value !== 'default') {
      const direction = sort.value === 'low' ? 1 : -1;
      ordered.sort((a, b) => (Number(a.dataset.price) - Number(b.dataset.price)) * direction);
    }
    grid.append(...ordered);
  }

  function syncSearchUrl() {
    const url = new URL(location.href);
    if (query.value.trim()) url.searchParams.set('q', query.value);
    else url.searchParams.delete('q');
    history.replaceState(null, '', url);
  }

  query.addEventListener('input', () => {
    syncSearchUrl();
    update();
  });
  category.addEventListener('change', update);
  grade.addEventListener('change', update);
  maxPrice.addEventListener('input', update);
  sort.addEventListener('change', setOrder);
  for (const chip of chips) {
    chip.addEventListener('click', () => {
      category.value = chip.dataset.filter;
      update();
    });
  }
  collection.querySelector('#shop-reset').addEventListener('click', () => {
    query.value = '';
    category.value = collection.dataset.initialCategory;
    grade.value = '';
    maxPrice.value = '';
    sort.value = 'default';
    syncSearchUrl();
    setOrder();
    update();
  });
  update();
  searchbar.hidden = false;
  refinements.hidden = false;
  sort.closest('label').hidden = false;
}

activateCollectionFilters();
