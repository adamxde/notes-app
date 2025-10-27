class NoteItem extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    const id = this.getAttribute('data-id') || '';
    const title = this.getAttribute('data-title') || '';
    const body = this.getAttribute('data-body') || '';
    const date = this.getAttribute('data-date') || '';
    this.innerHTML = `
      <article class="note-card" data-id="${id}">
        <h3 title="${title}">${title}</h3>
        <p title="${body}">${body}</p>
        <div class="card-actions">
          <button class="action-btn btn-delete">Hapus</button>
          <button class="action-btn btn-archive">${this.getAttribute('data-archived') === 'true' ? 'Unarchive' : 'Archive'}</button>
        </div>
        <small>${new Date(date).toLocaleString()}</small>
      </article>
    `;

    this.querySelector('.btn-delete').addEventListener('click', () => {
      const ev = new CustomEvent('note-delete', { detail: { id }, bubbles: true });
      this.dispatchEvent(ev);
    });

    this.querySelector('.btn-archive').addEventListener('click', () => {
      const ev = new CustomEvent('note-archive-toggle', { detail: { id, archived: this.getAttribute('data-archived') === 'true' }, bubbles: true });
      this.dispatchEvent(ev);
    });
  }
}
customElements.define('note-item', NoteItem);
