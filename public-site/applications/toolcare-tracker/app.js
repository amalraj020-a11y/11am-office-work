(() => {
  const STORAGE_KEY = 'toolcare-data';
  let tools = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  const toolForm = document.getElementById('toolForm');
  const editIdInput = document.getElementById('editId');
  const nameInput = document.getElementById('toolName');
  const descInput = document.getElementById('toolDesc');
  const toolsContainer = document.getElementById('toolsContainer');
  const emptyState = document.getElementById('emptyState');
  const exportBtn = document.getElementById('exportBtn');

  function saveData() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tools));
    renderTools();
  }

  function renderTools() {
    toolsContainer.innerHTML = '';
    if (tools.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    tools.forEach(t => {
      const card = document.createElement('div');
      card.className = 'card';
      card.innerHTML = `
        <h3>${t.name}</h3>
        <p>${t.desc || '<em>No description</em>'}</p>
        <p><strong>Status:</strong> ${t.status || 'Available'}</p>
        <p><strong>Last Action:</strong> ${t.lastAction || 'None'}</p>
        <div class="actions">
          <button class="secondary" data-id="${t.id}" data-action="checkout">Check‑out</button>
          <button class="secondary" data-id="${t.id}" data-action="checkin">Check‑in</button>
          <button class="secondary" data-id="${t.id}" data-action="maintain">Maintain</button>
          <button class="secondary" data-id="${t.id}" data-action="edit">Edit</button>
          <button class="secondary" data-id="${t.id}" data-action="delete">Delete</button>
        </div>
      `;
      toolsContainer.appendChild(card);
    });
  }

  function addOrUpdateTool(e) {
    e.preventDefault();
    const name = nameInput.value.trim();
    if (!name) return;
    const desc = descInput.value.trim();
    const editId = editIdInput.value;
    if (editId) {
      const idx = tools.findIndex(t => t.id === editId);
      if (idx > -1) {
        tools[idx].name = name;
        tools[idx].desc = desc;
      }
    } else {
      const newTool = {
        id: crypto.randomUUID(),
        name,
        desc,
        status: 'Available',
        lastAction: ''
      };
      tools.push(newTool);
    }
    toolForm.reset();
    editIdInput.value = '';
    saveData();
  }

  function handleCardAction(e) {
    const btn = e.target.closest('button');
    if (!btn) return;
    const id = btn.dataset.id;
    const action = btn.dataset.action;
    const tool = tools.find(t => t.id === id);
    if (!tool) return;
    if (action === 'edit') {
      editIdInput.value = tool.id;
      nameInput.value = tool.name;
      descInput.value = tool.desc;
      nameInput.focus();
    } else if (action === 'delete') {
      if (confirm('Delete this tool?')) {
        tools = tools.filter(t => t.id !== id);
        saveData();
      }
    } else if (action === 'checkout') {
      const borrower = prompt('Borrower name:');
      if (borrower) {
        tool.status = `Checked out to ${borrower}`;
        tool.lastAction = `Checked out on ${new Date().toLocaleDateString()}`;
        saveData();
      }
    } else if (action === 'checkin') {
      tool.status = 'Available';
      tool.lastAction = `Checked in on ${new Date().toLocaleDateString()}`;
      saveData();
    } else if (action === 'maintain') {
      const note = prompt('Maintenance note (e.g., cleaned, blade replaced):');
      if (note !== null) {
        tool.lastAction = `Maintenance (${note}) on ${new Date().toLocaleDateString()}`;
        tool.status = 'Available';
        saveData();
      }
    }
  }

  function exportCSV() {
    if (tools.length === 0) {
      alert('No data to export.');
      return;
    }
    const header = ['ID','Name','Description','Status','Last Action'];
    const rows = tools.map(t => [t.id,t.name,t.desc,t.status,t.lastAction]);
    const csvContent = [header, ...rows].map(r => r.map(v=>`"${(v||'').replace(/"/g,'""')}`).join(',')).join('\n');
    const blob = new Blob([csvContent], {type: 'text/csv'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'toolcare-data.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  toolForm.addEventListener('submit', addOrUpdateTool);
  toolsContainer.addEventListener('click', handleCardAction);
  exportBtn.addEventListener('click', exportCSV);

  // Initial render
  renderTools();
})();