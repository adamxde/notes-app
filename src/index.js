import './styles.css';
import './components/app-bar.js';
import './components/note-form.js';
import './components/note-item.js';
import './components/loading-indicator.js';

const API_BASE = 'https://notes-api.dicoding.dev/v2';

// loading indicator control
const loadingEl = document.querySelector('loading-indicator');
function showLoading(){ if(loadingEl) loadingEl.show(); }
function hideLoading(){ if(loadingEl) loadingEl.hide(); }

// API functions
async function apiGetNotes() {
  const res = await fetch(`${API_BASE}/notes`);
  if (!res.ok) throw new Error('Gagal mengambil daftar catatan');
  const json = await res.json();
  return json.data;
}

async function apiCreateNote({title, body}) {
  const res = await fetch(`${API_BASE}/notes`, {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify({title, body})
  });
  if (!res.ok) throw new Error('Gagal membuat catatan');
  const json = await res.json();
  return json.data;
}

async function apiDeleteNote(id) {
  const res = await fetch(`${API_BASE}/notes/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Gagal menghapus catatan');
  return true;
}

async function apiArchiveToggle(id, currentlyArchived){
  const url = currentlyArchived ? `${API_BASE}/notes/${id}/unarchive` : `${API_BASE}/notes/${id}/archive`;
  const res = await fetch(url, { method: 'POST' });
  if (!res.ok) throw new Error('Gagal mengubah status arsip');
  return true;
}

// render notes
async function renderNotes() {
  const container = document.getElementById('notesContainer');
  container.innerHTML = '';
  try {
    showLoading();
    const notes = await apiGetNotes();
    // render each note
    notes.forEach(note => {
      const n = document.createElement('note-item');
      n.setAttribute('data-id', note.id);
      n.setAttribute('data-title', note.title);
      n.setAttribute('data-body', note.body);
      n.setAttribute('data-date', note.createdAt);
      n.setAttribute('data-archived', note.archived ? 'true' : 'false');
      container.appendChild(n);
    });
  } catch (err) {
    alert(err.message || 'Terjadi kesalahan saat memuat catatan');
    console.error(err);
  } finally {
    hideLoading();
  }
}

// event listeners
document.addEventListener('note-create', async (ev) => {
  const { title, body } = ev.detail;
  try {
    showLoading();
    await apiCreateNote({ title, body });
    await renderNotes();
  } catch (err) {
    alert(err.message || 'Gagal membuat catatan');
    console.error(err);
  } finally {
    hideLoading();
  }
});

document.addEventListener('note-delete', async (ev) => {
  const { id } = ev.detail;
  if (!confirm('Hapus catatan ini?')) return;
  try {
    showLoading();
    await apiDeleteNote(id);
    await renderNotes();
  } catch (err) {
    alert(err.message || 'Gagal menghapus catatan');
    console.error(err);
  } finally {
    hideLoading();
  }
});

document.addEventListener('note-archive-toggle', async (ev) => {
  const { id, archived } = ev.detail;
  try {
    showLoading();
    await apiArchiveToggle(id, archived);
    await renderNotes();
  } catch (err) {
    alert(err.message || 'Gagal mengubah status arsip');
    console.error(err);
  } finally {
    hideLoading();
  }
});

// initial
document.addEventListener('DOMContentLoaded', () => {
  // hide loading initially
  hideLoading();
  renderNotes();
});
