(() => {
  const STORAGE_KEY = 'fencefix-requests';
  let requests = [];

  const form = document.getElementById('requestForm');
  const openList = document.getElementById('openList');
  const inProgressList = document.getElementById('inProgressList');
  const completedList = document.getElementById('completedList');
  const exportBtn = document.getElementById('exportBtn');
  const importBtn = document.getElementById('importBtn');
  const importFile = document.getElementById('importFile');
  const clearBtn = document.getElementById('clearBtn');

  // Load from storage
  function load() {
    const data = localStorage.getItem(STORAGE_KEY);
    if (data) {
      try { requests = JSON.parse(data); } catch(e) { requests = []; }
    }
    render();
  }

  function save() { localStorage.setItem(STORAGE_KEY, JSON.stringify(requests)); }

  function render() {
    openList.innerHTML = '';
    inProgressList.innerHTML = '';
    completedList.innerHTML = '';
    requests.forEach(req => {
      const card = document.createElement('div');
      card.className = 'card';
      const title = document.createElement('h3');
      title.textContent = `${req.ownerName}'s Fence Repair`;
      const desc = document.createElement('p');
      desc.textContent = req.description;
      const tools = document.createElement('p');
      tools.textContent = `Tools needed: ${req.tools || 'Any'}`;
      const status = document.createElement('p');
      status.className = `status ${req.status.replace(' ', '-').toLowerCase()}`;
      status.textContent = `Status: ${req.status}`;

      card.appendChild(title);
      if (req.photoData) {
        const img = document.createElement('img');
        img.src = req.photoData;
        img.alt = 'Fence photo';
        card.appendChild(img);
      }
      card.appendChild(desc);
      card.appendChild(tools);
      card.appendChild(status);

      if (req.status === 'Open') {
        const claimBtn = document.createElement('button');
        claimBtn.textContent = 'Claim';
        claimBtn.className = 'secondary';
        claimBtn.onclick = () => claim(req.id);
        card.appendChild(claimBtn);
      } else if (req.status === 'In Progress') {
        const completeBtn = document.createElement('button');
        completeBtn.textContent = 'Mark Completed';
        completeBtn.className = 'primary';
        completeBtn.onclick = () => complete(req.id);
        card.appendChild(completeBtn);
        const volunteer = document.createElement('p');
        volunteer.textContent = `Volunteer: ${req.volunteer || 'N/A'}`;
        card.appendChild(volunteer);
      }

      // Append to proper list
      if (req.status === 'Open') openList.appendChild(card);
      else if (req.status === 'In Progress') inProgressList.appendChild(card);
      else if (req.status === 'Completed') completedList.appendChild(card);
    });
  }

  function claim(id) {
    const name = prompt('Enter your name to claim this task:');
    if (!name) return;
    const req = requests.find(r => r.id === id);
    if (req) { req.status = 'In Progress'; req.volunteer = name; save(); render(); }
  }

  function complete(id) {
    const req = requests.find(r => r.id === id);
    if (req) { req.status = 'Completed'; save(); render(); }
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const ownerName = document.getElementById('ownerName').value.trim();
    const description = document.getElementById('description').value.trim();
    if (!ownerName || !description) {
      alert('Please fill required fields.');
      return;
    }
    const tools = document.getElementById('tools').value.trim();
    const photoInput = document.getElementById('photo');
    const newReq = {
      id: Date.now(),
      ownerName,
      address: document.getElementById('address').value.trim(),
      description,
      tools,
      status: 'Open',
      volunteer: null,
      photoData: null
    };
    if (photoInput.files && photoInput.files[0]) {
      const reader = new FileReader();
      reader.onload = ev => {
        newReq.photoData = ev.target.result;
        requests.push(newReq);
        save();
        render();
        form.reset();
      };
      reader.readAsDataURL(photoInput.files[0]);
    } else {
      requests.push(newReq);
      save();
      render();
      form.reset();
    }
  });

  exportBtn.addEventListener('click', () => {
    const dataStr = JSON.stringify(requests, null, 2);
    const blob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'fencefix-data.json';
    a.click();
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
          requests = imported;
          save();
          render();
        } else { alert('Invalid file format'); }
      } catch { alert('Failed to parse JSON'); }
    };
    reader.readAsText(file);
  });

  clearBtn.addEventListener('click', () => {
    if (confirm('Delete all data? This cannot be undone.')) {
      requests = [];
      save();
      render();
    }
  });

  load();
})();