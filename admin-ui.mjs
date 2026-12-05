const field = (name, label, options = '') => `<label for="item-${name}">${label}<input id="item-${name}" name="${name}" ${options}${name === 'sku' ? '' : ' maxlength="2048"'}></label>`;
const description = (name, label) => `<label for="item-${name}">${label}<textarea id="item-${name}" name="${name}" rows="4" maxlength="6000"></textarea></label>`;

function photoField(name, label) {
  return `<fieldset class="photo">
    <legend>${label}</legend>
    <div class="photo-preview"><img alt="${label} preview" hidden><span>No preview</span></div>
    ${field(name, 'Image URL', 'type="text" inputmode="url" autocomplete="off"')}
    <label class="photo-file" for="file-${name}">Upload image<input type="file" id="file-${name}" data-upload="${name}" accept="image/jpeg,image/png,image/webp"></label>
    <p class="hint">JPEG, PNG or WebP. Up to 5 MiB.</p>
  </fieldset>`;
}

function inventoryEditor() {
  return `<main id="main" class="workspace">
    <header class="workspace-header"><div><h1>Inventory</h1><p id="inventory-source">Loading inventory…</p></div><button type="button" id="new-item" class="primary" disabled>Add item</button></header>
    <p id="admin-notice" role="status" aria-live="polite" hidden></p>
    <div class="workspace-grid">
      <aside class="library" aria-label="Items">
        <label for="inventory-search">Search items<input id="inventory-search" type="search" placeholder="Title, SKU or category" disabled></label>
        <div class="library-status"><span id="item-count" role="status" aria-live="polite">Loading…</span><button type="button" id="refresh-items" class="text-button">Refresh</button></div>
        <ul id="items"></ul>
      </aside>
      <section class="editor" aria-labelledby="editor-title">
        <div class="editor-header">
          <div><h2 id="editor-title" tabindex="-1">Item details</h2><p id="editor-description">Select an item to edit or add a new item.</p></div>
          <button form="item-form" type="submit" id="save-item" class="primary" hidden disabled>Save item</button>
        </div>
        <p id="editor-notice" role="status" aria-live="polite" hidden></p>
        <form id="item-form" hidden>
          <fieldset class="publication-panel"><legend>Storefront</legend>
            <div class="publication-controls">
              <label class="switch-control" for="item-visible"><input type="checkbox" id="item-visible" role="switch"><span class="switch-track" aria-hidden="true"></span><span>Visible on storefront</span></label>
              <label for="item-status">Availability<select name="status" id="item-status" required><option value="" disabled>Choose availability</option><option value="AVAILABLE">Available</option><option value="RESERVED">Reserved</option><option value="SOLD">Sold</option></select></label>
            </div>
            <p class="hint" id="visibility-hint">Hidden items are kept as drafts.</p>
            <div class="example-control" id="example-control" hidden>
              <label for="item-example"><input type="checkbox" id="item-example" aria-describedby="example-hint"> Demonstration item</label>
              <p class="hint" id="example-hint">Demonstration items appear until the first real item is published. To use an example as a real item, clear this checkbox and save it as visible.</p>
            </div>
          </fieldset>
          <fieldset><legend>Product details</legend><div class="field-grid">
            ${field('sku', 'SKU', 'required maxlength="96" pattern="[A-Za-z0-9_.\\-]{1,96}" aria-describedby="sku-hint"')}
            ${field('category', 'Category', 'list="inventory-categories"')}
            ${field('title_ms', 'Title in Malay', 'lang="ms"')}
            ${field('title_en', 'Title in English')}
            ${field('price_myr', 'Price (MYR)', 'type="number" min="0" max="999999999.99" step="0.01" inputmode="decimal"')}
            ${field('qty', 'Quantity', 'type="number" min="0" max="99999999" step="1" inputmode="numeric"')}
          </div><p class="hint" id="sku-hint">SKU can contain letters, numbers, hyphens, underscores and periods.</p>
          <datalist id="inventory-categories"><option value="Duit Kertas"><option value="Syiling"><option value="Wang Dunia"><option value="Buku &amp; Aksesori"></datalist>
          </fieldset>
          <div class="photo-grid">${photoField('image', 'Front image')}${photoField('back', 'Back image')}</div>
          <fieldset><legend>Descriptions</legend><div class="field-grid">
            ${description('description', 'Description in Malay')}${description('description_en','Description in English')}
          </div></fieldset>
          <fieldset><legend>Catalogue and condition</legend><div class="field-grid">
            ${field('country','Country')}${field('year','Year or period')}
            ${field('denomination','Denomination')}${field('diameter_mm','Coin diameter (mm)','type="number" min="0.001" max="999.999" step="0.001"')}${field('variant','Variant')}
            ${field('grade','Grade')}${field('grade_basis','Grading basis','list="grade-basis-values"')}
            ${field('certification','Certification')}${field('catalogue_ref','Catalogue reference')}
          </div>
            ${description('condition','Condition notes')}
            <datalist id="grade-basis-values"><option value="Penjual"><option value="Pihak Ketiga"></datalist>
          </fieldset>
          <div class="form-footer"><p class="hint" id="save-hint">Changes are applied when you save.</p><button type="submit" class="primary" data-save>Save item</button></div>
        </form>
      </section>
    </div>
  </main>`;
}

export function adminPage(loggedIn) {
  const brand = '<a class="admin-brand" href="/admin"><img src="/media/warisan-vault-emblem.webp" width="38" height="38" alt=""><span>Warisan Vault Numismatic</span></a>';
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="robots" content="noindex, nofollow">
  <title>${loggedIn ? 'Inventory' : 'Admin Sign-In'} | Warisan Vault Numismatic</title>
  <link rel="icon" href="/media/warisan-vault-emblem.webp">
  <link rel="stylesheet" href="/admin-panel.css">
  <script defer src="/admin-panel.js"></script>
</head>
<body>
  <a class="skip" href="#main">Skip to content</a>
  <header class="admin-header"><div>${brand}${loggedIn ? '<form method="post" action="/admin/logout"><button type="submit" class="logout">Sign out</button></form>' : '<a class="back-store" href="/en">View storefront</a>'}</div></header>
  ${loggedIn ? inventoryEditor() : `
  <main id="main" class="login-wrap">
    <form method="post" action="/admin/login" class="login">
      <h1>Admin Sign-In</h1>
      <p id="login-error" role="alert" hidden>Sign-in failed. Check your username and password.</p>
      <label for="username">Username<input name="username" id="username" autocomplete="username" required></label>
      <label for="password">Password<input name="password" id="password" type="password" autocomplete="current-password" required></label>
      <button type="submit" class="primary">Sign in</button>
    </form>
  </main>`}
</body>
</html>`;
}
