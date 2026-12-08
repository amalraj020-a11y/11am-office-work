(() => {
  const organizerToggle = document.getElementById('organizerToggle');
  const eventSection = document.getElementById('eventSection');
  const exportSection = document.getElementById('exportSection');
  const eventForm = document.getElementById('eventForm');
  const eventList = document.getElementById('eventList');
  const exportBtn = document.getElementById('exportBtn');
  const importFile = document.getElementById('importFile');

  const STORAGE_KEY = 'compostdrop_events';

  let isOrganizer = false;

  function loadEvents() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveEvents(events) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(events));
  }

  function renderEvents() {
    const events = loadEvents();
    eventList.innerHTML = '';
    if (events.length === 0) {
      eventList.innerHTML = '<li>No scheduled drops. Organizer can add one.</li>';
      return;
    }
    events.sort((a, b) => new Date(a.datetime) - new Date(b.datetime));
    events.forEach((ev, idx) => {
      const li = document.createElement('li');
      li.className = 'event-item';
      const date = new Date(ev.datetime);
      li.innerHTML = `<strong>${date.toLocaleDateString()} ${date.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})}</strong>
        <span>Capacity: ${ev.capacity}</span>
        <span>Reserved: ${ev.reserved.length}</span>`;
      if (isOrganizer) {
        const delBtn = document.createElement('button');
        delBtn.textContent = 'Delete Event';
        delBtn.onclick = () => {
          events.splice(idx,1);
          saveEvents(events);
          renderEvents();
        };
        li.appendChild(delBtn);
      } else if (ev.reserved.length < ev.capacity) {
        const reserveBtn = document.createElement('button');
        reserveBtn.textContent = 'Reserve Slot';
        reserveBtn.onclick = () => {
          const name = prompt('Enter your name for the reservation:');
          if (name) {
            ev.reserved.push(name.trim());
            saveEvents(events);
            renderEvents();
          }
        };
        li.appendChild(reserveBtn);
      } else {
        const fullSpan = document.createElement('span');
        fullSpan.textContent = 'Full';
        fullSpan.style.color = 'red';
        li.appendChild(fullSpan);
      }
      eventList.appendChild(li);
    });
  }

  organizerToggle.addEventListener('click', () => {
    isOrganizer = !isOrganizer;
    organizerToggle.setAttribute('aria-expanded', isOrganizer);
    organizerToggle.textContent = isOrganizer ? 'Exit Organizer Mode' : 'Organizer Mode';
    eventSection.classList.toggle('hidden', !isOrganizer);
    exportSection.classList.toggle('hidden', !isOrganizer);
    renderEvents();
  });

  eventForm.addEventListener('submit', e => {
    e.preventDefault();
    const date = document.getElementById('eventDate').value;
    const time = document.getElementById('eventTime').value;
    const capacity = parseInt(document.getElementById('eventCapacity').value,10);
    if (!date || !time || isNaN(capacity) || capacity < 1) return;
    const datetime = new Date(`${date}T${time}`);
    const events = loadEvents();
    events.push({datetime: datetime.toISOString(), capacity, reserved: []});
    saveEvents(events);
    eventForm.reset();
    renderEvents();
  });

  exportBtn.addEventListener('click', () => {
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'compostdrop-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  importFile.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          renderEvents();
          alert('Data imported successfully');
        } else {
          alert('Invalid data format');
        }
      } catch (err) {
        alert('Failed to parse JSON');
      }
    };
    reader.readAsText(file);
  });

  // Initial render
  renderEvents();
})();