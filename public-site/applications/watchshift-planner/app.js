/* WatchShift Planner – offline‑first shift manager */
const form=document.getElementById('shift-form');
const shiftList=document.getElementById('shift-list');
const badgeList=document.getElementById('badge-list');
const errorEl=document.getElementById('form-error');

let shifts=JSON.parse(localStorage.getItem('shifts'))||[];
let completedCount=JSON.parse(localStorage.getItem('completed'))||0;

function saveData(){
  localStorage.setItem('shifts',JSON.stringify(shifts));
  localStorage.setItem('completed',JSON.stringify(completedCount));
}

function renderShifts(){
  shiftList.innerHTML='';
  if(shifts.length===0){
    shiftList.innerHTML='<li>No upcoming shifts. Add one above.</li>';
    return;
  }
  const now=new Date();
  const sorted=shifts.slice().sort((a,b)=>new Date(a.datetime)-new Date(b.datetime));
  sorted.forEach((s,i)=>{
    const li=document.createElement('li');
    li.className='shift-item';
    const info=document.createElement('span');
    const dt=new Date(s.datetime);
    info.textContent=`${dt.toLocaleDateString()} ${dt.toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'})} – ${s.location}`;
    const btn=document.createElement('button');
    btn.textContent=s.claimed?'Done':'Claim';
    btn.disabled=s.claimed;
    btn.addEventListener('click',()=>{
      s.claimed=true;
      completedCount++;
      saveData();
      renderShifts();
      renderBadges();
    });
    li.appendChild(info);
    li.appendChild(btn);
    shiftList.appendChild(li);
  });
}

function renderBadges(){
  badgeList.innerHTML='';
  const milestones=[5,10,20];
  milestones.forEach(m=>{
    if(completedCount>=m){
      const span=document.createElement('span');
      span.className='badge';
      span.textContent=`${m} Shifts Completed`;
      badgeList.appendChild(span);
    }
  });
  if(completedCount===0){
    badgeList.textContent='No badges yet. Claim shifts to earn them!';
  }
}

form.addEventListener('submit',e=>{
  e.preventDefault();
  errorEl.textContent='';
  const date=document.getElementById('date').value;
  const time=document.getElementById('time').value;
  const location=document.getElementById('location').value.trim();
  if(!date||!time||!location){
    errorEl.textContent='All fields are required.';
    return;
  }
  const datetime=new Date(`${date}T${time}`);
  if(isNaN(datetime)){
    errorEl.textContent='Invalid date or time.';
    return;
  }
  shifts.push({datetime:datetime.toISOString(),location,claimed:false});
  saveData();
  form.reset();
  renderShifts();
});

// Initial render
renderShifts();
renderBadges();
