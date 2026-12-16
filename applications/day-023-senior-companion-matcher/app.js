/* Senior Companion Matcher – simple offline‑first matching app */
const seniorForm=document.getElementById('senior-form');
const volunteerForm=document.getElementById('volunteer-form');
const seniorList=document.getElementById('senior-list');
const volunteerList=document.getElementById('volunteer-list');
const matchesList=document.getElementById('matches-list');
const exportBtn=document.getElementById('export-btn');
const importBtn=document.getElementById('import-btn');
const importInput=document.getElementById('import-input');
const resetBtn=document.getElementById('reset-btn');

let seniors=[];let volunteers=[];let matches=[];

function loadData(){
  seniors=JSON.parse(localStorage.getItem('seniors')||'[]');
  volunteers=JSON.parse(localStorage.getItem('volunteers')||'[]');
  matches=JSON.parse(localStorage.getItem('matches')||'[]');
  renderAll();
}
function saveData(){
  localStorage.setItem('seniors',JSON.stringify(seniors));
  localStorage.setItem('volunteers',JSON.stringify(volunteers));
  localStorage.setItem('matches',JSON.stringify(matches));
}
function renderList(arr, ul, type){
  ul.innerHTML='';
  arr.forEach((item,i)=>{
    const li=document.createElement('li');
    li.textContent=`${item.name} – ${item.slots}`;
    const del=document.createElement('button');
    del.textContent='✕';
    del.title='Remove';
    del.style.background='transparent';
    del.style.color='#c0392b';
    del.style.border='none';
    del.style.cursor='pointer';
    del.addEventListener('click',()=>{
      if(type==='senior'){seniors.splice(i,1);}else{volunteers.splice(i,1);} 
      recomputeMatches();
      saveData();
      renderAll();
    });
    li.appendChild(del);
    ul.appendChild(li);
  });
}
function renderMatches(){
  matchesList.innerHTML='';
  if(matches.length===0){matchesList.innerHTML='<li>No matches yet.</li>';return;}
  matches.forEach(m=>{
    const li=document.createElement('li');
    li.textContent=`${m.senior} ⇄ ${m.volunteer} @ ${m.slot}`;
    matchesList.appendChild(li);
  });
}
function renderAll(){
  renderList(seniors, seniorList, 'senior');
  renderList(volunteers, volunteerList, 'volunteer');
  renderMatches();
}
function parseSlots(str){
  // simple split by comma, trim spaces
  return str.split(',').map(s=>s.trim()).filter(Boolean);
}
function slotsOverlap(seniorSlots, volunteerSlots){
  const setV=new Set(volunteerSlots.map(s=>s.toLowerCase()));
  for(const s of seniorSlots){
    if(setV.has(s.toLowerCase())) return s; // return first common slot
  }
  return null;
}
function recomputeMatches(){
  matches=[];
  seniors.forEach(s=>{
    const sSlots=parseSlots(s.slots);
    volunteers.forEach(v=>{
      const vSlots=parseSlots(v.slots);
      const common=slotsOverlap(sSlots,vSlots);
      if(common){
        matches.push({senior:s.name, volunteer:v.name, slot:common});
      }
    });
  });
}
seniorForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('senior-name').value.trim();
  const slots=document.getElementById('senior-slots').value.trim();
  if(!name||!slots) return;
  const existing=seniors.findIndex(s=>s.name.toLowerCase()===name.toLowerCase());
  if(existing>=0){seniors[existing].slots=slots;}else{seniors.push({name, slots});}
  seniorForm.reset();
  recomputeMatches();
  saveData();
  renderAll();
});
volunteerForm.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('volunteer-name').value.trim();
  const slots=document.getElementById('volunteer-slots').value.trim();
  if(!name||!slots) return;
  const existing=volunteers.findIndex(v=>v.name.toLowerCase()===name.toLowerCase());
  if(existing>=0){volunteers[existing].slots=slots;}else{volunteers.push({name, slots});}
  volunteerForm.reset();
  recomputeMatches();
  saveData();
  renderAll();
});
exportBtn.addEventListener('click',()=>{
  const data={seniors, volunteers, matches};
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download='senior-companion-schedule.json';
  a.click();
  URL.revokeObjectURL(url);
});
importBtn.addEventListener('click',()=>importInput.click());
importInput.addEventListener('change',e=>{
  const file=e.target.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=ev=>{
    try{
      const data=JSON.parse(ev.target.result);
      seniors=data.seniors||[];volunteers=data.volunteers||[];matches=data.matches||[];
      saveData();
      renderAll();
    }catch(err){alert('Invalid JSON file');}
  };
  reader.readAsText(file);
});
resetBtn.addEventListener('click',()=>{
  if(confirm('Delete all data? This cannot be undone.')){
    localStorage.clear();
    seniors=[];volunteers=[];matches=[];
    renderAll();
  }
});
loadData();