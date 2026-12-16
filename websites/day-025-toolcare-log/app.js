(() => {
  const toolListEl = document.getElementById('tool-list');
  const maintenanceSection = document.getElementById('maintenance-section');
  const toolSection = document.getElementById('tool-section');
  const maintenanceListEl = document.getElementById('maintenance-list');
  const maintenanceTitle = document.getElementById('maintenance-title');
  const addToolBtn = document.getElementById('add-tool-btn');
  const addMaintBtn = document.getElementById('add-maintenance-btn');
  const backBtn = document.getElementById('back-to-tools');

  const STORAGE_KEY = 'toolcare-data';
  let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {tools: []};
  let currentToolId = null;

  function save() {localStorage.setItem(STORAGE_KEY, JSON.stringify(data));}

  function renderTools() {
    toolListEl.innerHTML = '';
    if (data.tools.length === 0) {
      toolListEl.innerHTML = '<li class="card">No tools added yet.</li>';
      return;
    }
    data.tools.forEach(tool => {
      const li = document.createElement('li');
      li.className = 'card';
      li.innerHTML = `<h3>${tool.name}</h3>
        <p>Location: ${tool.location || 'N/A'}</p>
        <p>Status: <span class="status-badge ${tool.due ? 'status-due' : 'status-ok'}">${tool.due ? 'Service Due' : 'OK'}</span></p>`;
      li.tabIndex = 0;
      li.setAttribute('role','button');
      li.addEventListener('click', () => openMaintenance(tool.id));
      li.addEventListener('keypress', e=>{if(e.key==='Enter')openMaintenance(tool.id)});
      toolListEl.appendChild(li);
    });
  }

  function openMaintenance(toolId) {
    currentToolId = toolId;
    const tool = data.tools.find(t=>t.id===toolId);
    maintenanceTitle.textContent = `Maintenance for ${tool.name}`;
    renderMaintenance(tool);
    toolSection.classList.add('hidden');
    maintenanceSection.classList.remove('hidden');
  }

  function renderMaintenance(tool) {
    maintenanceListEl.innerHTML = '';
    if (!tool.maintenance || tool.maintenance.length===0) {
      maintenanceListEl.innerHTML = '<li class="card">No records yet.</li>';
      return;
    }
    tool.maintenance.slice().reverse().forEach(rec => {
      const li = document.createElement('li');
      li.className = 'card';
      li.innerHTML = `<p><strong>${rec.date}</strong> – ${rec.description}</p>` +
        (rec.cost ? `<p>Cost: $${rec.cost}</p>` : '');
      maintenanceListEl.appendChild(li);
    });
  }

  function addTool() {
    const name = prompt('Tool name (e.g., "Cordless Drill")');
    if (!name) return;
    const location = prompt('Where is it stored? (optional)');
    const interval = parseInt(prompt('Service interval in days (optional, leave blank for none)')||'0',10);
    const id = Date.now().toString();
    data.tools.push({id, name, location, interval: isNaN(interval)?0:interval, maintenance: [], due:false});
    save();
    renderTools();
  }

  function addMaintenance() {
    const tool = data.tools.find(t=>t.id===currentToolId);
    const date = new Date().toISOString().split('T')[0];
    const description = prompt('Describe the maintenance performed');
    if (!description) return;
    const costInput = prompt('Cost (optional)');
    const cost = costInput ? parseFloat(costInput).toFixed(2) : null;
    tool.maintenance.push({date, description, cost});
    // calculate next due flag
    if (tool.interval > 0) {
      const lastDate = new Date(date);
      const nextDue = new Date(lastDate);
      nextDue.setDate(nextDue.getDate() + tool.interval);
      const today = new Date();
      tool.due = today >= nextDue;
    }
    save();
    renderMaintenance(tool);
    renderTools();
  }

  function backToTools() {
    maintenanceSection.classList.add('hidden');
    toolSection.classList.remove('hidden');
  }

  // Export / Reset utilities (optional UI could be added later)
  window.ToolCare = {
    exportData(){return JSON.stringify(data,null,2);},
    importData(json){try{data=JSON.parse(json);save();renderTools();}catch(e){alert('Invalid JSON');}}
  };

  // Initial render and event bindings
  renderTools();
  addToolBtn.addEventListener('click', addTool);
  addMaintBtn.addEventListener('click', addMaintenance);
  backBtn.addEventListener('click', backToTools);
})();