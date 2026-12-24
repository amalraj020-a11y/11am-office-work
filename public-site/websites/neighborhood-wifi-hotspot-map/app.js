(() => {
  const form = document.getElementById('hotspot-form');
  const listEl = document.getElementById('hotspot-list');
  const emptyState = document.getElementById('empty-state');
  const feedback = document.getElementById('form-feedback');
  const filterSelect = document.getElementById('filter-type');
  const exportBtn = document.getElementById('export-btn');
  const importBtn = document.getElementById('import-btn');
  const importInput = document.getElementById('import-input');

  const STORAGE_KEY = 'wifi-hotspots';

  function loadHotspots() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveHotspots(hotspots) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(hotspots));
  }

  function renderList() {
    const hotspots = loadHotspots();
    const filter = filterSelect.value;
    const filtered = hotspots.filter(h => {
      if (filter === 'all') return true;
      return h.type === filter;
    });
    listEl.innerHTML = '';
    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach((h, idx) => {
        const li = document.createElement('li');
        li.className = `hotspot-item ${h.type}`;
        li.innerHTML = `<h3>${escapeHTML(h.name)}</h3>
          <p><strong>Address:</strong> ${escapeHTML(h.address)}</p>
          <p><strong>Type:</strong> ${h.type.charAt(0).toUpperCase() + h.type.slice(1)}</p>
          ${h.notes ? `<p><strong>Notes:</strong> ${escapeHTML(h.notes)}</p>` : ''}`;
        listEl.appendChild(li);
      });
    }
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<"'>]/g, function (s) {
      const map = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
      return map[s];
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.name.value.trim();
    const address = form.address.value.trim();
    const type = form.type.value;
    const notes = form.notes.value.trim();
    if (name.length < 2 || address.length < 5) {
      feedback.textContent = 'Please fill in all required fields correctly.';
      feedback.style.color = '#e74c3c';
      return;
    }
    const hotspots = loadHotspots();
    hotspots.push({ name, address, type, notes });
    saveHotspots(hotspots);
    form.reset();
    feedback.textContent = 'Hotspot added!';
    feedback.style.color = '#27ae60';
    renderList();
  });

  filterSelect.addEventListener('change', renderList);

  exportBtn.addEventListener('click', () => {
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'wifi-hotspots.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  importBtn.addEventListener('click', () => importInput.click());

  importInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (!Array.isArray(imported)) throw new Error('Invalid format');
        saveHotspots(imported);
        renderList();
        feedback.textContent = 'Import successful!';
        feedback.style.color = '#27ae60';
      } catch (err) {
        feedback.textContent = 'Import failed: ' + err.message;
        feedback.style.color = '#e74c3c';
      }
    };
    reader.readAsText(file);
  });

  // Initial render
  renderList();
})();