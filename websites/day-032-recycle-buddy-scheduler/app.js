(() => {
  const form = document.getElementById('requestForm');
  const listEl = document.getElementById('requestList');
  const emptyState = document.getElementById('emptyState');
  const formMessage = document.getElementById('formMessage');
  const STORAGE_KEY = 'recycleBuddyRequests';

  function loadRequests() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveRequests(reqs) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reqs));
  }

  function render() {
    const requests = loadRequests();
    listEl.innerHTML = '';
    if (requests.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    requests.forEach((r, idx) => {
      const li = document.createElement('li');
      li.className = 'request-item';
      li.innerHTML = `
        <h3>${r.item}</h3>
        <p><strong>Address:</strong> ${r.address}</p>
        <p><strong>Date:</strong> ${r.date}</p>
        <p><strong>Volunteer:</strong> ${r.volunteer || 'None'}</p>
        <button class="volunteer-btn" ${r.volunteer ? 'disabled' : ''}>${r.volunteer ? 'Volunteered' : 'Volunteer'}</button>
      `;
      const btn = li.querySelector('button');
      btn.addEventListener('click', () => {
        const name = prompt('Enter your name to volunteer');
        if (name) {
          r.volunteer = name;
          saveRequests(requests);
          render();
        }
      });
      listEl.appendChild(li);
    });
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const item = form.item.value.trim();
    const address = form.address.value.trim();
    const date = form.date.value;
    if (!item || !address || !date) {
      formMessage.textContent = 'All fields are required.';
      formMessage.className = 'message error';
      return;
    }
    const newReq = {item, address, date, volunteer: null};
    const requests = loadRequests();
    requests.push(newReq);
    saveRequests(requests);
    form.reset();
    formMessage.textContent = 'Request added successfully!';
    formMessage.className = 'message success';
    render();
  });

  // Export / Import utilities (simple buttons added via JS for demo)
  function addExportImportButtons() {
    const container = document.createElement('div');
    container.style.marginTop = '1rem';
    const exportBtn = document.createElement('button');
    exportBtn.textContent = 'Export Data';
    exportBtn.style.marginRight = '0.5rem';
    exportBtn.addEventListener('click', () => {
      const data = localStorage.getItem(STORAGE_KEY) || '[]';
      const blob = new Blob([data], {type: 'application/json'});
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'recycle-buddy-data.json';
      a.click();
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
            alert('Data imported successfully');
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
    container.appendChild(exportBtn);
    container.appendChild(importBtn);
    document.querySelector('.form-section').appendChild(container);
    document.body.appendChild(importInput);
  }

  render();
  addExportImportButtons();
})();