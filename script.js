// Data Dummy
const notesData = [
  {
    id: 'notes-jT-jjsyz61J8XKiI',
    title: 'Welcome to Notes, Dimas!',
    body: 'Welcome to Notes! This is your first note. You can archive it, delete it, or create new ones.',
    createdAt: '2022-07-28T10:03:12.594Z',
    archived: false,
  },
  {
    id: 'notes-aB-cdefg12345',
    title: 'Meeting Agenda',
    body: 'Discuss project updates and assign tasks for the upcoming week.',
    createdAt: '2022-08-05T15:30:00.000Z',
    archived: false,
  },
  {
    id: 'notes-XyZ-789012345',
    title: 'Shopping List',
    body: 'Milk, eggs, bread, fruits, and vegetables.',
    createdAt: '2022-08-10T08:45:23.120Z',
    archived: false,
  },
];

// App Bar Component
class AppBar extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `<header><h1>Notes App</h1></header>`;
  }
}
customElements.define('app-bar', AppBar);

// Note Item Component
class NoteItem extends HTMLElement {
  static get observedAttributes() {
    return ['data-title', 'data-body', 'data-date'];
  }

  attributeChangedCallback(name, oldValue, newValue) {
    this.render();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    const title = this.getAttribute('data-title') || 'Tanpa Judul';
    const body = this.getAttribute('data-body') || '-';
    const date = this.getAttribute('data-date') || new Date().toISOString();

    this.innerHTML = `
      <div class="note-item">
        <h3>${title}</h3>
        <p>${body}</p>
        <small>${new Date(date).toLocaleString()}</small>
      </div>
    `;
  }
}
customElements.define('note-item', NoteItem);

// Note Form Component
class NoteForm extends HTMLElement {
  connectedCallback() {
    this.innerHTML = `
      <form id="noteForm">
        <div class="form-group">
          <label for="noteTitle">Judul</label>
          <input type="text" id="noteTitle" required minlength="3" placeholder="Masukkan judul catatan" />
          <small class="error" id="titleError"></small>
        </div>
        <div class="form-group">
          <label for="noteBody">Isi</label>
          <textarea id="noteBody" rows="4" required minlength="5" placeholder="Tulis isi catatan..."></textarea>
          <small class="error" id="bodyError"></small>
        </div>
        <button type="submit">Tambah Catatan</button>
      </form>
    `;

    // Realtime Validation
    const titleInput = this.querySelector('#noteTitle');
    const bodyInput = this.querySelector('#noteBody');
    const titleError = this.querySelector('#titleError');
    const bodyError = this.querySelector('#bodyError');

    titleInput.addEventListener('input', () => {
      titleError.textContent =
        titleInput.value.length < 3 ? 'Judul minimal 3 karakter.' : '';
    });

    bodyInput.addEventListener('input', () => {
      bodyError.textContent =
        bodyInput.value.length < 5 ? 'Isi catatan minimal 5 karakter.' : '';
    });

    // Submit
    this.querySelector('#noteForm').addEventListener('submit', (e) => {
      e.preventDefault();
      if (titleInput.value.length < 3 || bodyInput.value.length < 5) return;

      const newNote = {
        id: `notes-${Date.now()}`,
        title: titleInput.value.trim(),
        body: bodyInput.value.trim(),
        createdAt: new Date().toISOString(),
        archived: false,
      };

      notesData.unshift(newNote);
      renderNotes();
      e.target.reset();
    });
  }
}
customElements.define('note-form', NoteForm);

// Render Notes Function
function renderNotes() {
  const container = document.querySelector('#notesContainer');
  container.innerHTML = '';

  notesData.forEach(note => {
    const noteEl = document.createElement('note-item');
    noteEl.setAttribute('data-title', note.title);
    noteEl.setAttribute('data-body', note.body);
    noteEl.setAttribute('data-date', note.createdAt);
    container.appendChild(noteEl);
  });
}

// Initialize
document.addEventListener('DOMContentLoaded', renderNotes);
