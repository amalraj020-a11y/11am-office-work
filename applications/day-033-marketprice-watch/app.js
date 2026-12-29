(() => {
  const form = document.getElementById('entryForm');
  const storeInput = document.getElementById('store');
  const itemInput = document.getElementById('item');
  const priceInput = document.getElementById('price');
  const formMessage = document.getElementById('formMessage');
  const entriesList = document.getElementById('entriesList');
  const emptyState = document.getElementById('emptyState');
  const searchInput = document.getElementById('searchInput');
  const chartSection = document.querySelector('.chart-section');
  const chartTitle = document.getElementById('chartTitle');
  const priceChart = document.getElementById('priceChart');
  const closeChartBtn = document.getElementById('closeChart');
  const exportBtn = document.getElementById('exportBtn');
  const importInput = document.getElementById('importInput');
  const importMessage = document.getElementById('importMessage');

  const STORAGE_KEY = 'mpw_entries';

  function loadEntries() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveEntries(entries) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  }

  function renderList(filter = '') {
    const entries = loadEntries();
    const filtered = entries.filter(e =>
      e.store.toLowerCase().includes(filter) || e.item.toLowerCase().includes(filter)
    );
    entriesList.innerHTML = '';
    if (filtered.length === 0) {
      emptyState.style.display = 'block';
    } else {
      emptyState.style.display = 'none';
      filtered.forEach((e, idx) => {
        const li = document.createElement('li');
        li.innerHTML = `<span>${e.item} @ ${e.store} – ₹${e.price.toFixed(2)} <small>(${new Date(e.date).toLocaleDateString()})</small></span>`;
        const viewBtn = document.createElement('button');
        viewBtn.textContent = 'History';
        viewBtn.addEventListener('click', () => showChart(e.item));
        li.appendChild(viewBtn);
        entriesList.appendChild(li);
      });
    }
  }

  function showChart(itemName) {
    const entries = loadEntries().filter(e => e.item.toLowerCase() === itemName.toLowerCase());
    if (entries.length === 0) return;
    const sorted = entries.sort((a, b) => new Date(a.date) - new Date(b.date));
    const labels = sorted.map(e => new Date(e.date).toLocaleDateString());
    const data = sorted.map(e => e.price);
    chartTitle.textContent = `Price History for "${itemName}"`;
    const ctx = priceChart.getContext('2d');
    // Simple line chart using Canvas API (no external lib)
    const width = priceChart.width;
    const height = priceChart.height;
    ctx.clearRect(0,0,width,height);
    const padding = 40;
    const maxPrice = Math.max(...data) * 1.1;
    const minPrice = Math.min(...data) * 0.9;
    const yScale = (height - 2*padding) / (maxPrice - minPrice);
    const xStep = (width - 2*padding) / (labels.length-1 || 1);
    ctx.beginPath();
    ctx.moveTo(padding, height - padding - (data[0]-minPrice)*yScale);
    data.forEach((price,i)=>{
      const x = padding + i*xStep;
      const y = height - padding - (price-minPrice)*yScale;
      ctx.lineTo(x,y);
    });
    ctx.strokeStyle = '#2980b9';
    ctx.lineWidth = 2;
    ctx.stroke();
    // axes
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padding, padding);
    ctx.lineTo(padding, height - padding);
    ctx.lineTo(width - padding, height - padding);
    ctx.stroke();
    chartSection.hidden = false;
  }

  closeChartBtn.addEventListener('click',()=>{chartSection.hidden=true;});

  form.addEventListener('submit', e=>{
    e.preventDefault();
    const store = storeInput.value.trim();
    const item = itemInput.value.trim();
    const price = parseFloat(priceInput.value);
    if (!store||!item||isNaN(price)||price<0) {
      formMessage.textContent = 'Please fill all fields with valid data.';
      formMessage.className = 'message error';
      return;
    }
    const entries = loadEntries();
    entries.push({store,item,price,date:new Date().toISOString()});
    saveEntries(entries);
    formMessage.textContent = 'Entry saved!';
    formMessage.className = 'message success';
    form.reset();
    renderList(searchInput.value.trim().toLowerCase());
  });

  searchInput.addEventListener('input',()=>{
    renderList(searchInput.value.trim().toLowerCase());
  });

  exportBtn.addEventListener('click',()=>{
    const data = localStorage.getItem(STORAGE_KEY) || '[]';
    const blob = new Blob([data],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url; a.download = 'marketprice-data.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  importInput.addEventListener('change', e=>{
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = ev=>{
      try {
        const imported = JSON.parse(ev.target.result);
        if (!Array.isArray(imported)) throw new Error('Invalid format');
        saveEntries(imported);
        importMessage.textContent = 'Data imported successfully.';
        importMessage.className = 'message success';
        renderList(searchInput.value.trim().toLowerCase());
      } catch(err) {
        importMessage.textContent = 'Import failed: '+err.message;
        importMessage.className = 'message error';
      }
    };
    reader.readAsText(file);
  });

  // Initial render
  renderList();
})();