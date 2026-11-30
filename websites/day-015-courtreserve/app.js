// Utility functions
function loadReservations(){
  const data = localStorage.getItem('courtReservations');
  return data ? JSON.parse(data) : [];
}
function saveReservations(res){
  localStorage.setItem('courtReservations', JSON.stringify(res));
}
function formatDate(dateStr){
  const options = {weekday:'short', month:'short', day:'numeric'};
  return new Date(dateStr).toLocaleDateString(undefined, options);
}
function renderSchedule(){
  const scheduleDiv = document.getElementById('schedule');
  scheduleDiv.innerHTML = '';
  const reservations = loadReservations();
  const courts = ['Basketball','Tennis','Badminton'];
  courts.forEach(court=>{
    const card = document.createElement('div');
    card.className='court-card';
    const title = document.createElement('h3');
    title.textContent = court;
    card.appendChild(title);
    const list = document.createElement('div');
    const filtered = reservations.filter(r=>r.court===court);
    filtered.sort((a,b)=>new Date(a.datetime)-new Date(b.datetime));
    filtered.forEach(r=>{
      const item = document.createElement('div');
      item.className='reservation';
      const dt = new Date(r.datetime);
      item.textContent = `${dt.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} on ${formatDate(r.date)} – ${r.name}`;
      // delete button
      const del = document.createElement('button');
      del.textContent='✕';
      del.style.float='right';
      del.style.background='transparent';
      del.style.border='none';
      del.style.cursor='pointer';
      del.addEventListener('click',()=>{
        const all = loadReservations().filter(item=>item.id!==r.id);
        saveReservations(all);
        renderSchedule();
      });
      item.appendChild(del);
      list.appendChild(item);
    });
    card.appendChild(list);
    scheduleDiv.appendChild(card);
  });
}
// Form handling
document.getElementById('reservation-form').addEventListener('submit',function(e){
  e.preventDefault();
  const court = document.getElementById('court-select').value;
  const date = document.getElementById('date-input').value;
  const time = document.getElementById('time-input').value;
  const name = document.getElementById('name-input').value.trim();
  const errorP = document.getElementById('form-error');
  errorP.textContent='';
  if(!date||!time||!name){
    errorP.textContent='All fields are required.';
    return;
  }
  const datetime = `${date}T${time}`;
  const newRes = {id:Date.now(),court,date,time,name,datetime};
  const all = loadReservations();
  all.push(newRes);
  saveReservations(all);
  this.reset();
  renderSchedule();
});
// Initial render
renderSchedule();
