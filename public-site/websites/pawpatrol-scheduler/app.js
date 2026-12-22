(() => {
  const form = document.getElementById('walkForm');
  const walkList = document.getElementById('walkList');
  const emptyState = document.getElementById('emptyState');
  const formMessage = document.getElementById('formMessage');
  const backupMessage = document.getElementById('backupMessage');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importInput = document.getElementById('importInput');
  const resetBtn = document.getElementById('resetBtn');

  const STORAGE_KEY = 'pawpatrol-walks';

  function loadWalks() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveWalks(walks) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(walks));
  }

  function render() {
    const walks = loadWalks();
    walkList.innerHTML = '';
    if (walks.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      walks.forEach((walk, idx) => {
        const li = document.createElement('li');
        li.className = 'walk-item';
        const header = document.createElement('header');
        const title = document.createElement('h3');
        title.textContent = `${walk.dogName} (${walk.ownerName})`;
        const status = document.createElement('span');
        status.className = `status ${walk.status}`;
        status.textContent = walk.status.charAt(0).toUpperCase() + walk.status.slice(1);
        header.appendChild(title);
        header.appendChild(status);
        const details = document.createElement('p');
        details.textContent = `${walk.date} at ${walk.time} – ${walk.duration} mins`;
        const notes = document.createElement('p');
        notes.textContent = walk.notes ? `Notes: ${walk.notes}` : '';
        const actions = document.createElement('div');
        const claimBtn = document.createElement('button');
        claimBtn.textContent = 'Claim';
        claimBtn.disabled = walk.status !== 'open';
        claimBtn.addEventListener('click', () => updateStatus(idx, 'claimed'));
        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Mark Completed';
        completeBtn.disabled = walk.status !== 'claimed';
        completeBtn.addEventListener('click', () => updateStatus(idx, 'completed'));
        actions.appendChild(claimBtn);
        actions.appendChild(completeBtn);
        li.appendChild(header);
        li.appendChild(details);
        if (walk.notes) li.appendChild(notes);
        li.appendChild(actions);
        walkList.appendChild(li);
      });
    }
  }

  function updateStatus(index, newStatus) {
    const walks = loadWalks();
    walks[index].status = newStatus;
    saveWalks(walks);
    render();
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ownerName = form.ownerName.value.trim();
    const dogName = form.dogName.value.trim();
    const date = form.date.value;
    const time = form.time.value;
    const duration = form.duration.value;
    const notes = form.notes.value.trim();
    if (!ownerName || !dogName || !date || !time || !duration) {
      formMessage.textContent = 'Please fill in all required fields.';
      formMessage.className = 'message error';
      return;
    }
    const newWalk = {ownerName, dogName, date, time, duration, notes, status: 'open'};
    const walks = loadWalks();
    walks.push(newWalk);
    saveWalks(walks);
    form.reset();
    formMessage.textContent = 'Walk request added.';
    formMessage.className = 'message success';
    render();
  });

  exportBtn.addEventListener('click', () => {
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'pawpatrol-walks.json';
    a.click();
    URL.revokeObjectURL(url);
    backupMessage.textContent = 'Exported successfully.';
    backupMessage.className = 'message success';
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
          saveWalks(parsed);
          render();
          backupMessage.textContent = 'Import successful.';
          backupMessage.className = 'message success';
        } else {
          throw new Error('Invalid format');
        }
      } catch (err) {
        backupMessage.textContent = 'Import failed: ' + err.message;
        backupMessage.className = 'message error';
      }
    };
    reader.readAsText(file);
  });

  resetBtn.addEventListener('click', () => {
    if (confirm('Delete all walk requests? This cannot be undone.')) {
      localStorage.removeItem(STORAGE_KEY);
      render();
      backupMessage.textContent = 'All data cleared.';
      backupMessage.className = 'message success';
    }
  });

  // Initial render
  render();
})();