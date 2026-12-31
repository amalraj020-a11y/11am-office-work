(() => {
  const form = document.getElementById('incidentForm');
  const listEl = document.getElementById('incidentList');
  const calendarEl = document.getElementById('calendar');
  const exportBtn = document.getElementById('exportBtn');
  const resetBtn = document.getElementById('resetBtn');
  const STORAGE_KEY = 'quietstreet_incidents';

  function loadIncidents() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveIncidents(incidents) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(incidents));
  }

  function renderList(incidents) {
    listEl.innerHTML = '';
    incidents.slice().reverse().forEach((inc, idx) => {
      const li = document.createElement('li');
      li.className = 'incident-item';
      li.innerHTML = `<strong>${inc.type}</strong> <span>Severity: ${inc.severity} • ${new Date(inc.timestamp).toLocaleString()}</span><span>${inc.notes || ''}</span>`;
      listEl.appendChild(li);
    });
  }

  function renderCalendar(incidents) {
    // Build a map of date (YYYY‑MM‑DD) -> count
    const counts = {};
    incidents.forEach(i => {
      const d = new Date(i.timestamp);
      const key = d.toISOString().split('T')[0];
      counts[key] = (counts[key] || 0) + 1;
    });
    // Show last 30 days
    calendarEl.innerHTML = '';
    const today = new Date();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const key = d.toISOString().split('T')[0];
      const count = counts[key] || 0;
      const dayDiv = document.createElement('div');
      dayDiv.className = 'day';
      dayDiv.dataset.count = Math.min(count,5);
      dayDiv.title = `${key}: ${count} incident${count===1?'':'s'}`;
      dayDiv.textContent = d.getDate();
      calendarEl.appendChild(dayDiv);
    }
  }

  function addIncident(e) {
    e.preventDefault();
    const type = document.getElementById('type').value;
    const severity = document.getElementById('severity').value;
    const notes = document.getElementById('notes').value.trim();
    if (!type || !severity) {
      alert('Please fill required fields.');
      return;
    }
    const incident = {
      type,
      severity: Number(severity),
      notes,
      timestamp: Date.now()
    };
    const incidents = loadIncidents();
    incidents.push(incident);
    saveIncidents(incidents);
    renderList(incidents);
    renderCalendar(incidents);
    form.reset();
  }

  function exportData() {
    const incidents = loadIncidents();
    const blob = new Blob([JSON.stringify(incidents, null, 2)], {type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'quietstreet_incidents.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  function resetData() {
    if (confirm('Delete all logged incidents? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      renderList([]);
      renderCalendar([]);
    }
  }

  form.addEventListener('submit', addIncident);
  exportBtn.addEventListener('click', exportData);
  resetBtn.addEventListener('click', resetData);

  // Initial render
  const incidents = loadIncidents();
  renderList(incidents);
  renderCalendar(incidents);
})();