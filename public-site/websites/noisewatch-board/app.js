document.addEventListener('DOMContentLoaded',()=>{
  const form=document.getElementById('log-form');
  const typeSelect=document.getElementById('type');
  const severityInput=document.getElementById('severity');
  const notesInput=document.getElementById('notes');
  const tableBody=document.querySelector('#incidents-table tbody');
  const filterType=document.getElementById('filter-type');
  const filterSeverity=document.getElementById('filter-severity');
  const exportBtn=document.getElementById('export-csv');
  const calendarDiv=document.getElementById('calendar');

  const STORAGE_KEY='noisewatch-incidents';
  let incidents=JSON.parse(localStorage.getItem(STORAGE_KEY)||'[]');

  function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(incidents));}

  function renderTable(){
    const filtered=incidents.filter(i=>{
      const typeMatch=filterType.value==='all'||i.type===filterType.value;
      const sevMatch=i.severity>=parseInt(filterSeverity.value,10);
      return typeMatch&&sevMatch;
    });
    tableBody.innerHTML='';
    filtered.forEach(i=>{
      const tr=document.createElement('tr');
      tr.innerHTML=`<td>${i.date}</td><td>${i.type}</td><td>${i.severity}</td><td>${i.notes||''}</td>`;
      tableBody.appendChild(tr);
    });
  }

  function renderCalendar(){
    // Simple month view of current month
    const now=new Date();
    const year=now.getFullYear();
    const month=now.getMonth();
    const firstDay=new Date(year,month,1).getDay();
    const daysInMonth=new Date(year,month+1,0).getDate();
    const counts={};
    incidents.forEach(i=>{
      const d=new Date(i.date);
      if(d.getFullYear()===year && d.getMonth()===month){
        const day=d.getDate();
        counts[day]=(counts[day]||0)+1;
      }
    });
    calendarDiv.innerHTML='';
    // fill leading blanks
    for(let i=0;i<firstDay;i++){
      const blank=document.createElement('div');
      blank.className='day-cell';
      calendarDiv.appendChild(blank);
    }
    for(let d=1;d<=daysInMonth;d++){
      const cell=document.createElement('div');
      const cnt=counts[d]||0;
      cell.className='day-cell';
      cell.dataset.count=cnt;
      cell.textContent=d;
      calendarDiv.appendChild(cell);
    }
  }

  form.addEventListener('submit',e=>{
    e.preventDefault();
    const type=typeSelect.value;
    const severity=parseInt(severityInput.value,10);
    const notes=notesInput.value.trim();
    if(!type||isNaN(severity)||severity<1||severity>5){
      alert('Please fill all required fields correctly.');
      return;
    }
    const incident={
      date:new Date().toISOString().split('T')[0],
      type,
      severity,
      notes
    };
    incidents.unshift(incident);
    save();
    renderTable();
    renderCalendar();
    form.reset();
  });

  filterType.addEventListener('change',renderTable);
  filterSeverity.addEventListener('input',renderTable);

  exportBtn.addEventListener('click',()=>{
    const csvHeaders='Date,Type,Severity,Notes';
    const rows=incidents.map(i=>`"${i.date}","${i.type}","${i.severity}","${i.notes||''}"`);
    const csv=[csvHeaders,...rows].join('\n');
    const blob=new Blob([csv],{type:'text/csv'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download='noise_incidents.csv';
    a.click();
    URL.revokeObjectURL(url);
  });

  // Initial render
  renderTable();
  renderCalendar();
});