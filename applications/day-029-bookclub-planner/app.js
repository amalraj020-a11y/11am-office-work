(() => {
  const storageKey = 'bookclub-data';
  const defaultData = { books: [], meetings: [] };

  function loadData() {
    const raw = localStorage.getItem(storageKey);
    return raw ? JSON.parse(raw) : defaultData;
  }
  function saveData(data) {
    localStorage.setItem(storageKey, JSON.stringify(data));
  }

  let state = loadData();

  // --- DOM references ---
  const bookList = document.getElementById('book-list');
  const meetingList = document.getElementById('meeting-list');
  const addBookForm = document.getElementById('add-book-form');
  const addMeetingForm = document.getElementById('add-meeting-form');
  const exportBtn = document.getElementById('export-btn');
  const importBtn = document.getElementById('import-btn');
  const importFile = document.getElementById('import-file');

  // --- Rendering ---
  function renderBooks() {
    bookList.innerHTML = '';
    state.books.forEach((title, i) => {
      const li = document.createElement('li');
      li.textContent = title;
      const del = document.createElement('button');
      del.textContent = '✕';
      del.title = 'Remove book';
      del.addEventListener('click', () => {
        state.books.splice(i,1);
        saveData(state);
        renderBooks();
      });
      li.appendChild(del);
      bookList.appendChild(li);
    });
  }

  function renderMeetings() {
    meetingList.innerHTML = '';
    state.meetings.forEach((m, i) => {
      const li = document.createElement('li');
      const date = new Date(`${m.date}T${m.time}`);
      li.innerHTML = `<span>${date.toLocaleString([], {dateStyle:'short', timeStyle:'short'})}</span>`;
      const actions = document.createElement('span');
      const attendBtn = document.createElement('button');
      attendBtn.textContent = m.attended ? '✔ Attended' : 'Mark Attended';
      attendBtn.disabled = m.attended;
      attendBtn.addEventListener('click', () => {
        m.attended = true;
        saveData(state);
        renderMeetings();
      });
      const noteBtn = document.createElement('button');
      noteBtn.textContent = 'Add Note';
      noteBtn.addEventListener('click', () => {
        const note = prompt('Enter short discussion note:', m.note || '');
        if (note !== null) {
          m.note = note;
          saveData(state);
        }
      });
      const delBtn = document.createElement('button');
      delBtn.textContent = '✕';
      delBtn.title = 'Delete meeting';
      delBtn.addEventListener('click', () => {
        state.meetings.splice(i,1);
        saveData(state);
        renderMeetings();
      });
      actions.append(attendBtn, noteBtn, delBtn);
      li.appendChild(actions);
      meetingList.appendChild(li);
    });
  }

  // --- Handlers ---
  addBookForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = document.getElementById('book-title').value.trim();
    if (title) {
      state.books.push(title);
      saveData(state);
      renderBooks();
      addBookForm.reset();
    }
  });

  addMeetingForm.addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('meeting-date').value;
    const time = document.getElementById('meeting-time').value;
    if (date && time) {
      state.meetings.push({date, time, attended:false, note:''});
      saveData(state);
      renderMeetings();
      addMeetingForm.reset();
    }
  });

  exportBtn.addEventListener('click', () => {
    const dataStr = JSON.stringify(state, null, 2);
    const blob = new Blob([dataStr], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'bookclub-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  importBtn.addEventListener('click', () => importFile.click());
  importFile.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported.books && imported.meetings) {
          state = imported;
          saveData(state);
          renderBooks();
          renderMeetings();
        } else {
          alert('Invalid file format');
        }
      } catch (err) { alert('Failed to parse JSON'); }
    };
    reader.readAsText(file);
    importFile.value = '';
  });

  // Initial render
  renderBooks();
  renderMeetings();
})();