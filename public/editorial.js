for (const directory of document.querySelectorAll('[data-ed-directory]')) {
  const controls = directory.querySelector('.ed-filter');
  const search = controls.querySelector('[data-ed-search]');
  const buttons = [...controls.querySelectorAll('[data-ed-filter]')];
  const entries = [...directory.querySelectorAll('[data-entry]')];
  const empty = directory.querySelector('[data-ed-empty]');
  let category = 'all';

  function update() {
    const terms = search.value.trim().toLowerCase().split(/\s+/u);
    let matches = 0;
    for (const entry of entries) {
      const content = entry.textContent.toLowerCase();
      const visible = (category === 'all' || category === entry.dataset.kind) && terms.every((term) => content.includes(term));
      entry.hidden = !visible;
      matches += Number(visible);
    }
    empty.hidden = matches !== 0;
    for (const button of buttons) {
      button.setAttribute('aria-pressed', String(button.dataset.edFilter === category));
    }
  }

  search.addEventListener('input', update);
  for (const button of buttons) {
    button.addEventListener('click', () => {
      category = button.dataset.edFilter;
      update();
    });
  }
  for (const anchor of directory.querySelectorAll('[data-ed-category]')) {
    anchor.addEventListener('click', () => {
      category = anchor.dataset.edCategory;
      search.value = '';
      update();
    });
  }
  controls.hidden = false;
}
