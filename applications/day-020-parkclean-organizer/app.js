(() => {
  const STORAGE_KEY = 'parkclean_events';
  const form = document.getElementById('eventForm');
  const eventsContainer = document.getElementById('eventsContainer');
  const emptyState = document.getElementById('emptyState');
  const formMessage = document.getElementById('formMessage');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importInput = document.getElementById('importInput');
  const toolMessage = document.getElementById('toolMessage');

  function loadEvents() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveEvents(events) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  function renderEvents() {
    const events = loadEvents();
    eventsContainer.innerHTML = '';
    if (events.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    events.forEach((ev, idx) => {
      const card = document.createElement('div');
      card.className = 'event-card';
      card.innerHTML = `
        <h3>${ev.title}</h3>
        <div class="event-meta">${ev.date} ${ev.time} – ${ev.location}</div>
        <ul class="task-list" data-ev="${idx}">
          ${ev.tasks.map((t, ti) => `<li data-ti="${ti}" class="${t.done ? 'completed' : ''}"><input type="checkbox" ${t.done ? 'checked' : ''} aria-label="Mark task ${t.name} as done"><span>${t.name}</span></li>`).join('')}
        </ul>
        <strong>Volunteers:</strong>
        <ul class="volunteer-list" data-ev="${idx}">
          ${ev.volunteers.map(v => `<li>${v.name}${v.note ? ' – ' + v.note : ''}</li>`).join('')}
        </ul>
        <div class="add-volunteer" data-ev="${idx}">
          <input type="text" placeholder="Your name" aria-label="Volunteer name" />
          <input type="text" placeholder="Note (optional)" aria-label="Volunteer note" />
          <button type="button">Add</button>
        </div>
      `;
      eventsContainer.appendChild(card);
    });
  }

  function addEvent(e) {
    e.preventDefault();
    const formData = new FormData(form);
    const title = formData.get('title').trim();
    const date = formData.get('date');
    const time = formData.get('time');
    const location = formData.get('location').trim();
    const tasksRaw = formData.get('tasks').trim();
    if (!title || !date || !time || !location || !tasksRaw) {
      formMessage.textContent = 'Please fill all fields.';
      formMessage.style.color = 'red';
      return;
    }
    const tasks = tasksRaw.split(',').map(t => ({name: t.trim(), done: false}));
    const newEvent = {title, date, time, location, tasks, volunteers: []};
    const events = loadEvents();
    events.push(newEvent);
    saveEvents(events);
    form.reset();
    formMessage.textContent = 'Event saved!';
    formMessage.style.color = 'green';
    renderEvents();
  }

  function toggleTask(evIdx, taskIdx) {
    const events = loadEvents();
    events[evIdx].tasks[taskIdx].done = !events[evIdx].tasks[taskIdx].done;
    saveEvents(events);
    renderEvents();
  }

  function addVolunteer(evIdx, name, note) {
    if (!name) return;
    const events = loadEvents();
    events[evIdx].volunteers.push({name, note});
    saveEvents(events);
    renderEvents();
  }

  // Delegated listeners
  eventsContainer.addEventListener('change', e => {
    if (e.target.matches('input[type="checkbox"]')) {
      const li = e.target.closest('li');
      const evIdx = parseInt(li.parentElement.dataset.ev, 10);
      const taskIdx = parseInt(li.dataset.ti, 10);
      toggleTask(evIdx, taskIdx);
    }
  });

  eventsContainer.addEventListener('click', e => {
    if (e.target.matches('.add-volunteer button')) {
      const wrapper = e.target.parentElement;
      const evIdx = parseInt(wrapper.dataset.ev, 10);
      const inputs = wrapper.querySelectorAll('input');
      const name = inputs[0].value.trim();
      const note = inputs[1].value.trim();
      addVolunteer(evIdx, name, note);
    }
  });

  exportBtn.addEventListener('click', () => {
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'parkclean_events.json';
    a.click();
    URL.revokeObjectURL(url);
    toolMessage.textContent = 'Exported data.';
    toolMessage.style.color = 'green';
  });

  importBtn.addEventListener('click', () => importInput.click());

  importInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          renderEvents();
          toolMessage.textContent = 'Import successful.';
          toolMessage.style.color = 'green';
        } else {
          throw new Error('Invalid format');
        }
      } catch (err) {
        toolMessage.textContent = 'Import failed: ' + err.message;
        toolMessage.style.color = 'red';
      }
    };
    reader.readAsText(file);
  });

  form.addEventListener('submit', addEvent);

  // Initial render
  renderEvents();
})();