export function museumDialog(en) {
  return `<dialog id="panel" class="museum-dialog" aria-labelledby="panel-title">
    <div class="panel-head">
      <h2 id="panel-title"></h2>
      <button type="button" class="museum-dialog-close" id="close" aria-label="${en ? 'Close' : 'Tutup'}" autofocus>
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="m6 6 12 12M18 6 6 18"/></svg>
      </button>
    </div>
    <div id="panel-content"></div>
  </dialog>`;
}
