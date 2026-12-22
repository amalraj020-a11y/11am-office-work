(() => {
  const STORAGE_KEY = 'outagewatch-reports';
  const form = document.getElementById('outageForm');
  const tableBody = document.querySelector('#reportsTable tbody');
  const emptyState = document.getElementById('emptyState');
  const formMessage = document.getElementById('formMessage');
  const filterBtn = document.getElementById('filterBtn');
  const resetBtn = document.getElementById('resetBtn');
  const exportBtn = document.getElementById('exportBtn');

  function loadReports() {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

  function saveReports(reports) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(reports));
  }

  function render(reports) {
    tableBody.innerHTML = '';
    if (reports.length === 0) {
      emptyState.style.display = 'block';
      return;
    }
    emptyState.style.display = 'none';
    reports.forEach(r => {
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${escapeHTML(r.location)}</td>
        <td>${new Date(r.startTime).toLocaleString()}</td>
        <td>${escapeHTML(r.notes || '')}</td>
      `;
      tableBody.appendChild(tr);
    });
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"]/g, s => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[s]));
  }

  function addReport(e) {
    e.preventDefault();
    const location = form.location.value.trim();
    const startTime = form.startTime.value;
    const notes = form.notes.value.trim();
    if (!location || !startTime) {
      formMessage.textContent = 'Please fill required fields.';
      formMessage.style.color = '#e74c3c';
      return;
    }
    const reports = loadReports();
    reports.unshift({location, startTime, notes});
    saveReports(reports);
    render(reports);
    form.reset();
    formMessage.textContent = 'Report added.';
    formMessage.style.color = '#27ae60';
  }

  function applyFilter() {
    const from = document.getElementById('dateFrom').value;
    const to = document.getElementById('dateTo').value;
    let reports = loadReports();
    if (from) {
      const fromDate = new Date(from);
      reports = reports.filter(r => new Date(r.startTime) >= fromDate);
    }
    if (to) {
      const toDate = new Date(to);
      // include whole day
      toDate.setHours(23,59,59,999);
      reports = reports.filter(r => new Date(r.startTime) <= toDate);
    }
    render(reports);
  }

  function resetFilter() {
    document.getElementById('dateFrom').value = '';
    document.getElementById('dateTo').value = '';
    render(loadReports());
  }

  function exportJSON() {
    const data = JSON.stringify(loadReports(), null, 2);
    const blob = new Blob([data], {type: 'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'outage_reports.json';
    a.click();
    URL.revokeObjectURL(url);
  }

  // Initial render
  render(loadReports());

  // Event listeners
  form.addEventListener('submit', addReport);
  filterBtn.addEventListener('click', applyFilter);
  resetBtn.addEventListener('click', resetFilter);
  exportBtn.addEventListener('click', exportJSON);
})();