(() => {
  const STORAGE_KEY = 'ecoSwapData';
  const addForm = document.getElementById('addForm');
  const listingsEl = document.getElementById('listings');
  const claimedEl = document.getElementById('claimed');
  const emptyState = document.getElementById('emptyState');
  const claimedEmpty = document.getElementById('claimedEmpty');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importInput = document.getElementById('importInput');
  const resetBtn = document.getElementById('resetBtn');

  let data = { items: [] };

  function loadData() {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { data = JSON.parse(stored); } catch (e) { console.error('Corrupt data'); }
    }
    render();
  }

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  function render() {
    listingsEl.innerHTML = '';
    claimedEl.innerHTML = '';
    const active = data.items.filter(i => !i.claimed);
    const claimed = data.items.filter(i => i.claimed);
    if (active.length === 0) emptyState.style.display = 'block'; else emptyState.style.display = 'none';
    if (claimed.length === 0) claimedEmpty.style.display = 'block'; else claimedEmpty.style.display = 'none';
    active.forEach(item => listingsEl.appendChild(createCard(item, false)));
    claimed.forEach(item => claimedEl.appendChild(createCard(item, true)));
  }

  function createCard(item, isClaimed) {
    const card = document.createElement('div');
    card.className = 'card';
    if (item.imageUrl) {
      const img = document.createElement('img');
      img.src = item.imageUrl;
      img.alt = item.title;
      card.appendChild(img);
    }
    const title = document.createElement('h3');
    title.textContent = item.title;
    card.appendChild(title);
    const desc = document.createElement('p');
    desc.textContent = item.description;
    card.appendChild(desc);
    const actions = document.createElement('div');
    actions.className = 'actions';
    if (!isClaimed) {
      const claimBtn = document.createElement('button');
      claimBtn.textContent = 'Claim';
      claimBtn.className = 'secondary-btn';
      claimBtn.onclick = () => { item.claimed = true; saveData(); render(); };
      actions.appendChild(claimBtn);
    } else {
      const unclaimBtn = document.createElement('button');
      unclaimBtn.textContent = 'Unclaim';
      unclaimBtn.className = 'danger-btn';
      unclaimBtn.onclick = () => { item.claimed = false; saveData(); render(); };
      actions.appendChild(unclaimBtn);
    }
    card.appendChild(actions);
    return card;
  }

  function validateForm() {
    let valid = true;
    const title = addForm.title.value.trim();
    const desc = addForm.description.value.trim();
    const titleError = document.getElementById('titleError');
    const descError = document.getElementById('descError');
    titleError.textContent = '';
    descError.textContent = '';
    if (title.length < 3) { titleError.textContent = 'Title too short'; valid = false; }
    if (desc.length < 5) { descError.textContent = 'Description too short'; valid = false; }
    return valid;
  }

  addForm.addEventListener('submit', e => {
    e.preventDefault();
    if (!validateForm()) return;
    const newItem = {
      id: Date.now(),
      title: addForm.title.value.trim(),
      description: addForm.description.value.trim(),
      imageUrl: addForm.imageUrl.value.trim() || null,
      claimed: false
    };
    data.items.push(newItem);
    saveData();
    addForm.reset();
    render();
  });

  exportBtn.addEventListener('click', () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'eco-swap-data.json';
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
        if (imported && Array.isArray(imported.items)) {
          data = imported;
          saveData();
          render();
        } else { alert('Invalid file format'); }
      } catch { alert('Could not parse JSON'); }
    };
    reader.readAsText(file);
  });

  resetBtn.addEventListener('click', () => {
    if (confirm('Delete all listings? This cannot be undone.')) {
      data = { items: [] };
      saveData();
      render();
    }
  });

  // Initial load
  loadData();
})();