(() => {
  const form = document.getElementById('newRouteForm');
  const routeList = document.getElementById('routeList');
  const emptyState = document.getElementById('emptyState');

  const STORAGE_KEY = 'walkbuddy_routes';

  function loadRoutes() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveRoutes(routes) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(routes));
  }

  function render() {
    const routes = loadRoutes();
    routeList.innerHTML = '';
    if (routes.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    routes.forEach((r, idx) => {
      const li = document.createElement('li');
      const info = document.createElement('div');
      info.className = 'route-info';
      info.innerHTML = `<strong>${r.name}</strong><br>${r.start} → ${r.end}<br>Every ${r.freq} day(s)`;

      const actions = document.createElement('div');
      actions.className = 'route-actions';

      const completeBtn = document.createElement('button');
      completeBtn.textContent = r.completed ? '✅ Done' : 'Mark Done';
      completeBtn.disabled = r.completed;
      completeBtn.addEventListener('click', () => {
        r.completed = true;
        r.note = prompt('Add a short note for this walk (optional):', r.note || '');
        saveRoutes(routes);
        render();
      });
      actions.appendChild(completeBtn);

      const delBtn = document.createElement('button');
      delBtn.textContent = 'Delete';
      delBtn.addEventListener('click', () => {
        if (confirm('Delete this route?')) {
          routes.splice(idx, 1);
          saveRoutes(routes);
          render();
        }
      });
      actions.appendChild(delBtn);

      li.appendChild(info);
      li.appendChild(actions);
      routeList.appendChild(li);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = document.getElementById('routeName').value.trim();
    const start = document.getElementById('startPoint').value.trim();
    const end = document.getElementById('endPoint').value.trim();
    const freq = parseInt(document.getElementById('frequency').value, 10);
    if (!name || !start || !end || isNaN(freq) || freq < 1) {
      alert('Please fill all fields correctly.');
      return;
    }
    const routes = loadRoutes();
    routes.push({name, start, end, freq, completed: false, note: ''});
    saveRoutes(routes);
    form.reset();
    render();
  });

  // Export / Import helpers (simple buttons added via DOM for demo)
  const exportBtn = document.createElement('button');
  exportBtn.textContent = 'Export Data';
  exportBtn.style.marginRight = '0.5rem';
  exportBtn.addEventListener('click', () => {
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'walkbuddy-data.json'; a.click();
    URL.revokeObjectURL(url);
  });

  const importInput = document.createElement('input');
  importInput.type = 'file';
  importInput.accept = '.json';
  importInput.style.display = 'none';
  importInput.addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed)) {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(parsed));
          render();
          alert('Data imported successfully.');
        } else {
          throw new Error('Invalid format');
        }
      } catch (err) {
        alert('Failed to import: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  const importBtn = document.createElement('button');
  importBtn.textContent = 'Import Data';
  importBtn.addEventListener('click', () => importInput.click());

  const utilsDiv = document.createElement('div');
  utilsDiv.style.marginTop = '1rem';
  utilsDiv.appendChild(exportBtn);
  utilsDiv.appendChild(importBtn);
  utilsDiv.appendChild(importInput);
  document.getElementById('routes').appendChild(utilsDiv);

  // Initial render
  render();
})();