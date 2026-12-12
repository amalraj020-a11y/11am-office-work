(() => {
  const form = document.getElementById('item-form');
  const msgEl = document.getElementById('form-msg');
  const itemsList = document.getElementById('items-list');
  const emptyState = document.getElementById('empty-state');
  const locateBtn = document.getElementById('locate-btn');
  const exportBtn = document.getElementById('export-btn');
  const importBtn = document.getElementById('import-btn');
  const importFile = document.getElementById('import-file');

  const STORAGE_KEY = 'pantryItems';
  const MAX_FREE_ITEMS = 10;

  let items = [];
  let userLocation = null;

  function loadItems() {
    const data = localStorage.getItem(STORAGE_KEY);
    items = data ? JSON.parse(data) : [];
    renderItems();
  }

  function saveItems() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }

  function renderItems() {
    itemsList.innerHTML = '';
    const filtered = userLocation ? items.filter(item => {
      if (!item.lat || !item.lng) return false;
      const distance = getDistanceFromLatLonInKm(userLocation.lat, userLocation.lng, item.lat, item.lng);
      return distance <= 5; // 5 km radius
    }) : items;

    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach((item, idx) => {
        const li = document.createElement('li');
        li.className = 'item';
        li.innerHTML = `
          <div class="item-info">
            <div class="item-title">${escapeHTML(item.title)}</div>
            <div class="item-meta">${escapeHTML(item.quantity)} × ${escapeHTML(item.category)} – ${escapeHTML(item.description)}</div>
          </div>
          <div class="item-actions">
            <a href="${item.qrData}" target="_blank" rel="noopener" aria-label="Contact via QR"><button>QR</button></a>
            <button data-index="${idx}" class="remove-btn">Remove</button>
          </div>
        `;
        itemsList.appendChild(li);
      });
    }
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"]/g, tag => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[tag]||tag));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const title = form.title.value.trim();
    const description = form.description.value.trim();
    const quantity = parseInt(form.quantity.value, 10);
    const category = form.category.value;
    if (!title || isNaN(quantity) || quantity < 1) {
      msgEl.textContent = 'Please fill required fields correctly.';
      msgEl.className = 'msg error';
      return;
    }
    if (items.length >= MAX_FREE_ITEMS) {
      msgEl.textContent = `Free tier limit reached (${MAX_FREE_ITEMS} items).`; 
      msgEl.className = 'msg error';
      return;
    }
    // Generate simple QR data URL (vCard style) using contact placeholder
    const contactInfo = `mailto:example@example.com?subject=Pantry%20Item%20${encodeURIComponent(title)}`;
    const qrData = `https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(contactInfo)}`;
    const newItem = {title, description, quantity, category, qrData, lat:null, lng:null, timestamp:Date.now()};
    // Attempt to add location if available
    if (userLocation) {newItem.lat = userLocation.lat; newItem.lng = userLocation.lng;}
    items.push(newItem);
    saveItems();
    renderItems();
    form.reset();
    msgEl.textContent = 'Item added!';
    msgEl.className = 'msg success';
  });

  itemsList.addEventListener('click', e => {
    if (e.target.classList.contains('remove-btn')) {
      const idx = parseInt(e.target.dataset.index, 10);
      items.splice(idx, 1);
      saveItems();
      renderItems();
    }
  });

  locateBtn.addEventListener('click', () => {
    if (!navigator.geolocation) {
      alert('Geolocation not supported in this browser.');
      return;
    }
    navigator.geolocation.getCurrentPosition(pos => {
      userLocation = {lat: pos.coords.latitude, lng: pos.coords.longitude};
      renderItems();
    }, err => {
      alert('Unable to retrieve location.');
    });
  });

  exportBtn.addEventListener('click', () => {
    const dataStr = JSON.stringify(items, null, 2);
    const blob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'pantry-data.json'; a.click();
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
        if (Array.isArray(imported)) {
          items = imported;
          saveItems();
          renderItems();
          alert('Data imported successfully.');
        } else { throw new Error('Invalid format'); }
      } catch (err) {
        alert('Failed to import data: ' + err.message);
      }
    };
    reader.readAsText(file);
  });

  function getDistanceFromLatLonInKm(lat1, lon1, lat2, lon2) {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2-lat1);
    const dLon = deg2rad(lon2-lon1);
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }
  function deg2rad(deg) {return deg * (Math.PI/180);}

  // Initial load
  loadItems();
})();