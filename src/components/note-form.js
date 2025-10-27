class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="noteForm">
        <div class="form-group">
          <label for="title">Judul</label>
          <input id="title" name="title" type="text" required minlength="1" placeholder="Masukan judul catatan..." />
        </div>
        <div class="form-group">
          <label for="body">Isi</label>
          <textarea id="body" name="body" rows="4" required minlength="1" placeholder="Masukan isi catatan..."></textarea>
        </div>
        <button type="submit">Tambah</button>
      </form>
    `;

    this.form = this.querySelector('#noteForm');
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const title = this.form.title.value.trim();
      const body = this.form.body.value.trim();
      this.dispatchEvent(new CustomEvent('note-create', { detail: { title, body }, bubbles: true }));
      this.form.reset();
    });
  }
}
customElements.define('note-form', NoteForm);
