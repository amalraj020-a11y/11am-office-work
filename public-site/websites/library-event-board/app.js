(() => {
  const STORAGE_KEY = 'library-events';
  const eventListEl = document.getElementById('event-list');
  const emptyStateEl = document.getElementById('empty-state');
  const modalEl = document.getElementById('modal');
  const addBtn = document.getElementById('add-event-btn');
  const cancelBtn = document.getElementById('cancel-btn');
  const form = document.getElementById('event-form');

  let events = [];

  function loadEvents() {
    const data = localStorage.getItem(STORAGE_KEY);
    events = data ? JSON.parse(data) : [];
    render();
  }

  function saveEvents() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  function render() {
    eventListEl.innerHTML = '';
    if (events.length === 0) {
      emptyStateEl.classList.remove('hidden');
    } else {
      emptyStateEl.classList.add('hidden');
      events.forEach(ev => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <h3>${escapeHTML(ev.title)}</h3>
          <p><strong>${formatDate(ev.date)}</strong></p>
          ${ev.desc ? `<p>${escapeHTML(ev.desc)}</p>` : ''}
          <div class="actions">
            <button class="rsvp-btn primary" data-id="${ev.id}">RSVP</button>
            <span class="rsvp-count" id="count-${ev.id}">${ev.rsvps}</span>
            <button class="delete-btn secondary" data-id="${ev.id}">Delete</button>
          </div>
        `;
        eventListEl.appendChild(card);
      });
    }
  }

  function formatDate(dt) {
    const d = new Date(dt);
    return d.toLocaleString(undefined, {dateStyle:'medium', timeStyle:'short'});
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<"'>]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;','\'':'&#39;'}[c]||c));
  }

  function openModal() {
    modalEl.classList.remove('hidden');
    form.reset();
    form.title.focus();
  }

  function closeModal() {
    modalEl.classList.add('hidden');
  }

  addBtn.addEventListener('click', openModal);
  cancelBtn.addEventListener('click', closeModal);

  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.title.value.trim();
    const date = form.date.value;
    const desc = form.desc.value.trim();
    if (!title || !date) {
      alert('Title and date are required.');
      return;
    }
    const newEvent = {id: Date.now().toString(), title, date, desc, rsvps:0};
    events.push(newEvent);
    saveEvents();
    render();
    closeModal();
  });

  // Delegated actions
  eventListEl.addEventListener('click', e => {
    const target = e.target;
    if (target.matches('.rsvp-btn')) {
      const id = target.dataset.id;
      const ev = events.find(v=>v.id===id);
      if (ev) {
        ev.rsvps += 1;
        document.getElementById(`count-${id}`).textContent = ev.rsvps;
        saveEvents();
      }
    }
    if (target.matches('.delete-btn')) {
      const id = target.dataset.id;
      events = events.filter(v=>v.id!==id);
      saveEvents();
      render();
    }
  });

  // Export button (optional feature)
  const exportBtn = document.createElement('button');
  exportBtn.textContent = 'Export Data';
  exportBtn.className = 'secondary';
  exportBtn.style.marginLeft = '1rem';
  exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(events, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'library-events.json';
    a.click();
    URL.revokeObjectURL(url);
  });
  document.querySelector('header').appendChild(exportBtn);

  loadEvents();
})();