const loginError = document.querySelector('#login-error');
if (loginError && new URLSearchParams(location.search).has('error')) loginError.hidden = false;

const form = document.querySelector('#item-form');
if (form) {
  const itemList = document.querySelector('#items');
  const search = document.querySelector('#inventory-search');
  const count = document.querySelector('#item-count');
  const source = document.querySelector('#inventory-source');
  const add = document.querySelector('#new-item');
  const refresh = document.querySelector('#refresh-items');
  const editorTitle = document.querySelector('#editor-title');
  const editorDescription = document.querySelector('#editor-description');
  const editorNotice = document.querySelector('#editor-notice');
  const globalNotice = document.querySelector('#admin-notice');
  const visible = document.querySelector('#item-visible');
  const example = document.querySelector('#item-example');
  const exampleControl = document.querySelector('#example-control');
  const visibilityHint = document.querySelector('#visibility-hint');
  const saveButtons = [document.querySelector('#save-item'), ...form.querySelectorAll('[data-save]')];
  const fields = [...form.querySelectorAll('[name]')];
  const imageFields = ['image', 'back'];
  const maxUploadBytes = 5 * 1024 * 1024;
  const acceptedTypes = ['image/jpeg', 'image/png', 'image/webp'];
  let rows = [];
  let active = null;
  let baseline = '';
  let loaded = false;
  let storageSource = '';
  let demoMode = false;
  let busy = false;
  let expired = false;

  function notice(element, message = '', error = false) {
    element.textContent = message;
    element.hidden = !message;
    element.classList.toggle('error', error);
  }

  function announce(message, error = false) {
    notice(editorNotice, message, error);
    editorNotice.tabIndex = -1;
    editorNotice.focus();
  }

  function buttons() {
    add.disabled = !loaded || busy || expired;
    refresh.disabled = busy || expired;
    search.disabled = !loaded;
    for (const button of saveButtons) button.disabled = busy || expired || !active || active.awaitingVersion;
    for (const file of form.querySelectorAll('[data-upload]')) file.disabled = busy || expired;
    for (const button of itemList.querySelectorAll('button')) button.disabled = busy || expired;
  }

  async function request(endpoint, options) {
    const response = await fetch(endpoint, { credentials: 'same-origin', ...options });
    if (response.status === 401) {
      expired = true;
      notice(globalNotice, 'Your session has ended. Sign in again in a new tab, then refresh this page.', true);
      const link = document.createElement('a');
      link.href = '/admin';
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = 'Sign in again';
      globalNotice.append(' ', link);
      buttons();
      throw new Error('Your session has ended.');
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      const error = new Error(typeof data.error === 'string' ? data.error : 'The request could not be completed.');
      error.status = response.status;
      throw error;
    }
    return data;
  }

  function imageUrl(value) {
    if (!value) return null;
    if (/^\/media\/[\w.-]+$/.test(value) || /^\/product-media\/[a-f0-9-]{36}\.(jpg|png|webp)$/.test(value)) return value;
    try {
      const url = new URL(value);
      return url.protocol === 'https:' && !url.username && !url.password ? url.href : null;
    } catch {
      return null;
    }
  }

  for (const name of imageFields) {
    const field = form.elements[name];
    const preview = field.closest('.photo').querySelector('.photo-preview');
    const image = preview.querySelector('img');
    const caption = preview.querySelector('span');
    image.addEventListener('error', () => {
      image.hidden = true;
      caption.textContent = 'Preview unavailable';
      caption.hidden = false;
    });
    field.addEventListener('change', () => updatePreview(name));
  }

  function updatePreview(name) {
    const field = form.elements[name];
    const preview = field.closest('.photo').querySelector('.photo-preview');
    const image = preview.querySelector('img');
    const caption = preview.querySelector('span');
    const url = imageUrl(field.value.trim());
    image.hidden = !url;
    caption.hidden = Boolean(url);
    caption.textContent = field.value.trim() ? 'Preview unavailable' : 'No preview';
    if (url && image.getAttribute('src') !== url) image.src = url;
    if (!url) image.removeAttribute('src');
  }

  function publicationHint() {
    const archived = active?.publication === 'ARCHIVED';
    visibilityHint.textContent = visible.checked
      ? storageSource === 'worker' && example.checked && !demoMode
        ? 'This demonstration item stays hidden because the real inventory is live.'
        : 'This item will be listed on the storefront when saved.'
      : archived
        ? 'The item is archived. Keep it hidden to preserve that status.'
        : 'Hidden items are kept as drafts.';
  }

  function readForm() {
    const row = Object.fromEntries(fields.map((field) => [field.name, field.value.trim()]));
    row.price_myr = row.price_myr === '' ? '' : Number(row.price_myr);
    row.qty = row.qty === '' ? '' : Number(row.qty);
    row.publication = visible.checked ? 'PUBLISHED' : active?.publication === 'ARCHIVED' ? 'ARCHIVED' : 'DRAFT';
    if (storageSource === 'worker') row._example = example.checked;
    return row;
  }

  function showItem(row, focus = true) {
    active = row ? {
      sku: row.sku, version: row._version ?? null, publication: row.publication
    } : { sku: null, version: null, publication: 'DRAFT' };
    for (const field of fields) {
      field.setCustomValidity('');
      field.value = row?.[field.name] ?? ({status: 'AVAILABLE', qty: 1}[field.name] ?? '');
    }
    visible.checked = row?.publication === 'PUBLISHED';
    example.checked = row?._example === true;
    baseline = JSON.stringify(readForm());
    editorTitle.textContent = row ? row.title_ms || row.title_en || row.sku : 'New item';
    editorDescription.textContent = row ? row.sku : 'Enter product details and choose whether to publish the item.';
    form.hidden = false;
    saveButtons[0].hidden = false;
    notice(editorNotice);
    publicationHint();
    for (const name of imageFields) {
      form.querySelector('#file-' + name).value = '';
      updatePreview(name);
    }
    renderItems();
    buttons();
    if (focus) editorTitle.focus();
  }

  function changed() {
    return active && JSON.stringify(readForm()) !== baseline;
  }

  function canSwitch() {
    return !busy && (!changed() || confirm('Discard unsaved changes to this item?'));
  }

  function renderItems() {
    const terms = search.value.trim().toLowerCase().split(/\s+/u);
    const filtered = rows.filter((row) => {
      const haystack = [row.sku, row.title_ms, row.title_en, row.category, row.denomination].join(' ').toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
    count.textContent = filtered.length === 1 ? '1 item' : filtered.length + ' items';
    const list = document.createDocumentFragment();
    for (const row of filtered) {
      const li = document.createElement('li');
      const button = document.createElement('button');
      const title = document.createElement('strong');
      title.textContent = row.title_ms || row.title_en || row.sku;
      const summary = document.createElement('span');
      summary.textContent = [row.sku, row.category].filter(Boolean).join(' · ');
      const badge = document.createElement('span');
      const state = {PUBLISHED:'Visible', DRAFT:'Draft', ARCHIVED:'Archived'}[row.publication] || 'Hidden';
      badge.textContent = [row._example ? 'Example' : '', state, String(row.status || '').toLowerCase()].filter(Boolean).join(' · ');
      badge.className = 'badge';
      button.type = 'button';
      button.setAttribute('aria-pressed', String(row.sku === active?.sku));
      button.disabled = busy || expired;
      button.append(title, summary, badge);
      button.addEventListener('click', () => {
        if (canSwitch()) showItem(row);
      });
      li.append(button);
      list.append(li);
    }
    if (!filtered.length) {
      const empty = document.createElement('li');
      empty.className = 'no-results';
      empty.textContent = rows.length ? 'No items match your search.' : 'No items yet.';
      list.append(empty);
    }
    itemList.replaceChildren(list);
  }

  async function readItems() {
    const data = await request('/admin/products', { cache: 'no-store' });
    if (!Array.isArray(data.rows)) throw new Error('The inventory response was invalid.');
    rows = data.rows;
    storageSource = data.source;
    demoMode = data.demo === true;
    exampleControl.hidden = storageSource !== 'worker';
    loaded = true;
    source.textContent = data.source === 'sheet' ? 'Connected to Google Sheets' : 'Stored in the site inventory';
    if (data.demo) source.append(' · Demo inventory');
    renderItems();
  }

  async function refreshItems() {
    busy = true;
    buttons();
    notice(globalNotice);
    try {
      await readItems();
      if (active?.awaitingVersion) {
        const current = rows.find((row) => row.sku === active.sku);
        if (current) showItem(current, false);
      }
    } catch (error) {
      if (!expired) notice(globalNotice, 'Could not load inventory. ' + error.message, true);
      if (!loaded) {
        count.textContent = 'Inventory unavailable';
        source.textContent = 'Inventory unavailable';
      }
    } finally {
      busy = false;
      buttons();
    }
  }

  function validate(row) {
    const published = row.publication === 'PUBLISHED';
    form.elements.sku.setCustomValidity(['.', '..'].includes(row.sku) ? 'Enter a valid SKU.' : '');
    for (const name of imageFields) {
      const input = form.elements[name];
      const required = name === 'image' && row.publication === 'PUBLISHED';
      input.setCustomValidity(required && !row[name]
        ? 'Add a front image before publishing.'
        : row[name] && !imageUrl(row[name])
          ? 'Enter an HTTPS image URL, a site image path, or upload an image.'
          : '');
    }
    form.elements.title_ms.setCustomValidity(published && !row.title_ms ? 'Enter a Malay title before publishing.' : '');
    form.elements.price_myr.setCustomValidity(published && !(row.price_myr > 0) ? 'Enter a positive price before publishing.' : '');
    form.elements.qty.setCustomValidity(published && row.status === 'AVAILABLE' && !(row.qty > 0) ? 'Available items need a positive quantity.' : '');
    return form.reportValidity();
  }

  async function save(event) {
    event.preventDefault();
    if (!active || busy || expired || active.awaitingVersion) return;
    const row = readForm();
    if (!validate(row)) return;
    const {sku: originalSku, version} = active;
    busy = true;
    buttons();
    form.inert = true;
    notice(editorNotice, 'Saving item…');
    try {
      const data = await request('/admin/products', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({ row, originalSku, version })
      });
      if (!data.ok) throw new Error('The server did not confirm the save.');
      active = { sku: row.sku, awaitingVersion: true, publication: row.publication };
      baseline = JSON.stringify(row);
      try {
        await readItems();
        const updated = rows.find((entry) => entry.sku === row.sku);
        if (!updated) throw new Error('The saved item was not returned.');
        showItem(updated, false);
        announce('Item saved.');
      } catch {
        announce('Item saved. Refresh the inventory before editing it again.');
      }
    } catch (error) {
      if (error.status === 409) {
        announce('This item changed or its SKU is already in use. Your edits are still here. Refresh to inspect the inventory, then reopen the item or choose a different SKU.', true);
      } else {
        announce(error.message, true);
      }
    } finally {
      busy = false;
      form.inert = false;
      buttons();
    }
  }

  async function upload(input) {
    const file = input.files?.[0];
    input.value = '';
    if (!file || !active || busy || expired) return;
    if (!acceptedTypes.includes(file.type) || file.size > maxUploadBytes) {
      announce('Choose a JPEG, PNG or WebP image no larger than 5 MiB.', true);
      return;
    }
    busy = true;
    buttons();
    notice(editorNotice, 'Uploading image…');
    try {
      const result = await request('/admin/images', {method: 'POST', headers: {'Content-Type': file.type}, body: file});
      if (!imageUrl(result.url)) throw new Error('The server returned an invalid image URL.');
      const name = input.dataset.upload;
      form.elements[name].value = result.url;
      form.elements[name].setCustomValidity('');
      updatePreview(name);
      announce('Image uploaded. Save the item to use it on the storefront.');
    } catch (error) {
      announce('Image upload failed. ' + error.message, true);
    } finally {
      busy = false;
      buttons();
    }
  }

  form.addEventListener('input', (event) => {
    event.target.setCustomValidity?.('');
    if (event.target === visible) {
      for (const name of ['image','title_ms','price_myr','qty']) form.elements[name].setCustomValidity('');
      publicationHint();
    }
    if (event.target === example) publicationHint();
    if (event.target.name === 'status') form.elements.qty.setCustomValidity('');
  });
  for (const file of form.querySelectorAll('[data-upload]')) file.addEventListener('change', () => upload(file));
  form.addEventListener('submit', save);
  add.addEventListener('click', () => {
    if (!canSwitch()) return;
    search.value = '';
    showItem();
  });
  refresh.addEventListener('click', refreshItems);
  search.addEventListener('input', renderItems);
  window.addEventListener('beforeunload', (event) => {
    if (changed()) event.preventDefault();
  });
  refreshItems();
}
