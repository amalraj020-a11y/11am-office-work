// Utility functions
function $(sel){return document.querySelector(sel);}
function $$(sel){return Array.from(document.querySelectorAll(sel));}
// Data model
let db = {pets:[], feedings:[]};
const STORAGE_KEY = 'petfeeder-db';
function loadDB(){const raw=localStorage.getItem(STORAGE_KEY);if(raw){try{db=JSON.parse(raw);}catch(e){console.error('Corrupt data',e);}}
}
function saveDB(){localStorage.setItem(STORAGE_KEY, JSON.stringify(db));}
// Date helpers
function todayKey(){const d=new Date();return d.toISOString().split('T')[0];}
function timeString(date){return date.toTimeString().slice(0,5);}
// Rendering
function renderFeedList(){const list=$('#feed-list');list.innerHTML='';const today=todayKey();
const pending=db.feedings.filter(f=>f.date===today && !f.done);
if(pending.length===0){$('#empty-state').style.display='block';}else{$('#empty-state').style.display='none';}
pending.forEach(f=>{
  const li=document.createElement('li');
  li.className='feed-item';
  li.innerHTML=`<span>${f.petName} – ${f.time}</span><button data-id="${f.id}">Done</button>`;
  list.appendChild(li);
});
}
function renderPets(){/* Not displayed directly; used for feeding creation */}
// Adding pet
$('#pet-form').addEventListener('submit',e=>{e.preventDefault();
  const name=$('#pet-name').value.trim();
  const photo=$('#pet-photo').value.trim();
  if(!name){alert('Name required');return;}
  const pet={id:Date.now(),name,photo};
  db.pets.push(pet);
  saveDB();
  // Prompt to add feeding times for this pet
  openFeedingModal(pet);
  e.target.reset();
});
// Modal handling
const modal=$('#modal');
function openFeedingModal(pet){$('#modal-title').textContent=`Add Feedings for ${pet.name}`;
  const form=$('#modal-form');
  form.innerHTML='';
  const timeLabel=document.createElement('label');
  timeLabel.textContent='Feeding Time (HH:MM)';
  const timeInput=document.createElement('input');
  timeInput.type='time';
  timeInput.required=true;
  const addBtn=document.createElement('button');
  addBtn.type='submit';
  addBtn.textContent='Add Feeding';
  form.appendChild(timeLabel);
  form.appendChild(timeInput);
  form.appendChild(addBtn);
  form.onsubmit=e=>{e.preventDefault();
    const time=timeInput.value;
    if(!time){alert('Time required');return;}
    const feeding={id:Date.now(),petId:pet.id,petName:pet.name,time,date:todayKey(),done:false};
    db.feedings.push(feeding);
    saveDB();
    renderFeedList();
    closeModal();
  };
  modal.classList.remove('hidden');
  modal.setAttribute('aria-hidden','false');
  timeInput.focus();
}
$('#modal-close').addEventListener('click',closeModal);
function closeModal(){modal.classList.add('hidden');modal.setAttribute('aria-hidden','true');}
// Feed done handler
$('#feed-list').addEventListener('click',e=>{if(e.target.tagName==='BUTTON'){
  const id=parseInt(e.target.dataset.id,10);
  const feed=db.feedings.find(f=>f.id===id);
  if(feed){feed.done=true;saveDB();renderFeedList();}
}});
// Settings link – export/import
$('#settings-link').addEventListener('click',e=>{e.preventDefault();
  const exportData=JSON.stringify(db,null,2);
  const blob=new Blob([exportData],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');a.href=url;a.download='petfeeder-backup.json';a.click();
  URL.revokeObjectURL(url);
});
// Init
loadDB();renderFeedList();