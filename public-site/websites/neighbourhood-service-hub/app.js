(() => {
  const STORAGE_KEY = 'serviceHubListings';
  const REQUEST_KEY = 'serviceHubRequests';

  const serviceListEl = document.getElementById('serviceList');
  const addForm = document.getElementById('addForm');
  const formMessage = document.getElementById('formMessage');
  const categoryFilter = document.getElementById('categoryFilter');
  const requestListEl = document.getElementById('requestList');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importInput = document.getElementById('importInput');
  const importMessage = document.getElementById('importMessage');

  // ----- Data handling -----
  function loadListings() {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  function saveListings(list) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(list));
  }
  function loadRequests() {
    const raw = localStorage.getItem(REQUEST_KEY);
    return raw ? JSON.parse(raw) : [];
  }
  function saveRequests(list) {
    localStorage.setItem(REQUEST_KEY, JSON.stringify(list));
  }

  // ----- Rendering -----
  function renderListings() {
    const listings = loadListings();
    const filter = categoryFilter.value;
    const filtered = filter === 'all' ? listings : listings.filter(l => l.category === filter);
    serviceListEl.innerHTML = '';
    if (filtered.length === 0) {
      serviceListEl.innerHTML = '<p>No services found.</p>';
      return;
    }
    filtered.forEach((item, idx) => {
      const card = document.createElement('div');
      card.className = 'service-card';
      card.innerHTML = `
        <h3>${escapeHTML(item.title)}</h3>
        <p class="category">${escapeHTML(item.category)}</p>
        <p>${escapeHTML(item.description)}</p>
        <p><strong>Contact:</strong> ${escapeHTML(item.contact)}</p>
        <button data-index="${idx}" class="primary-btn request-btn">Request Service</button>
      `;
      serviceListEl.appendChild(card);
    });
  }

  function renderRequests() {
    const requests = loadRequests();
    requestListEl.innerHTML = '';
    if (requests.length === 0) {
      requestListEl.innerHTML = '<li>No requests yet.</li>';
      return;
    }
    requests.forEach(r => {
      const li = document.createElement('li');
      li.textContent = `${r.title} – ${r.contact}`;
      requestListEl.appendChild(li);
    });
  }

  // ----- Utilities -----
  function escapeHTML(str) {
    return String(str).replace(/[&<>"]/g, function (m) {
      return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[m]);
    });
  }

  // ----- Event Listeners -----
  addForm.addEventListener('submit', e => {
    e.preventDefault();
    const title = addForm.title.value.trim();
    const description = addForm.description.value.trim();
    const category = addForm.category.value;
    const contact = addForm.contact.value.trim();
    if (!title || !description || !contact) {
      formMessage.textContent = 'All fields are required.';
      formMessage.className = 'form-message error';
      return;
    }
    const listings = loadListings();
    listings.push({title, description, category, contact});
    saveListings(listings);
    formMessage.textContent = 'Service added successfully!';
    formMessage.className = 'form-message success';
    addForm.reset();
    renderListings();
  });

  categoryFilter.addEventListener('change', renderListings);

  serviceListEl.addEventListener('click', e => {
    if (e.target.matches('.request-btn')) {
      const idx = e.target.getAttribute('data-index');
      const listings = loadListings();
      const service = listings[idx];
      const requests = loadRequests();
      requests.push({title: service.title, contact: service.contact});
      saveRequests(requests);
      renderRequests();
      alert('Request saved locally. Check "My Requests" section.');
    }
  });

  exportBtn.addEventListener('click', () => {
    const data = {
      listings: loadListings(),
      requests: loadRequests()
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'service-hub-data.json';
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
        const obj = JSON.parse(ev.target.result);
        if (Array.isArray(obj.listings)) saveListings(obj.listings);
        if (Array.isArray(obj.requests)) saveRequests(obj.requests);
        importMessage.textContent = 'Data imported successfully.';
        importMessage.className = 'form-message success';
        renderListings();
        renderRequests();
      } catch (err) {
        importMessage.textContent = 'Invalid JSON file.';
        importMessage.className = 'form-message error';
      }
    };
    reader.readAsText(file);
  });

  // Initial render
  renderListings();
  renderRequests();
})();