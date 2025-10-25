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
  {
    id: 'notes-1a-2b3c4d5e6f',
    title: 'Personal Goals',
    body: 'Read two books per month, exercise three times a week, learn a new language.',
    createdAt: '2022-08-15T18:12:55.789Z',
    archived: false,
  },
  {
    id: 'notes-LMN-456789',
    title: 'Recipe: Spaghetti Bolognese',
    body: 'Ingredients: ground beef, tomatoes, onions, garlic, pasta. Steps:...',
    createdAt: '2022-08-20T12:30:40.200Z',
    archived: false,
  },
  {
    id: 'notes-QwErTyUiOp',
    title: 'Workout Routine',
    body: 'Monday: Cardio, Tuesday: Upper body, Wednesday: Rest, Thursday: Lower body, Friday: Cardio.',
    createdAt: '2022-08-25T09:15:17.890Z',
    archived: false,
  },
  {
    id: 'notes-abcdef-987654',
    title: 'Book Recommendations',
    body: "1. 'The Alchemist' by Paulo Coelho\n2. '1984' by George Orwell\n3. 'To Kill a Mockingbird' by Harper Lee",
    createdAt: '2022-09-01T14:20:05.321Z',
    archived: false,
  },
  {
    id: 'notes-zyxwv-54321',
    title: 'Daily Reflections',
    body: 'Write down three positive things that happened today and one thing to improve tomorrow.',
    createdAt: '2022-09-07T20:40:30.150Z',
    archived: false,
  },
  {
    id: 'notes-poiuyt-987654',
    title: 'Travel Bucket List',
    body: '1. Paris, France\n2. Kyoto, Japan\n3. Santorini, Greece\n4. New York City, USA',
    createdAt: '2022-09-15T11:55:44.678Z',
    archived: false,
  },
  {
    id: 'notes-asdfgh-123456',
    title: 'Coding Projects',
    body: '1. Build a personal website\n2. Create a mobile app\n3. Contribute to an open-source project',
    createdAt: '2022-09-20T17:10:12.987Z',
    archived: false,
  },
  {
    id: 'notes-5678-abcd-efgh',
    title: 'Project Deadline',
    body: 'Complete project tasks by the deadline on October 1st.',
    createdAt: '2022-09-28T14:00:00.000Z',
    archived: false,
  },
  {
    id: 'notes-9876-wxyz-1234',
    title: 'Health Checkup',
    body: 'Schedule a routine health checkup with the doctor.',
    createdAt: '2022-10-05T09:30:45.600Z',
    archived: false,
  },
  {
    id: 'notes-qwerty-8765-4321',
    title: 'Financial Goals',
    body: '1. Create a monthly budget\n2. Save 20% of income\n3. Invest in a retirement fund.',
    createdAt: '2022-10-12T12:15:30.890Z',
    archived: false,
  },
  {
    id: 'notes-98765-54321-12345',
    title: 'Holiday Plans',
    body: 'Research and plan for the upcoming holiday destination.',
    createdAt: '2022-10-20T16:45:00.000Z',
    archived: false,
  },
  {
    id: 'notes-1234-abcd-5678',
    title: 'Language Learning',
    body: 'Practice Spanish vocabulary for 30 minutes every day.',
    createdAt: '2022-10-28T08:00:20.120Z',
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
