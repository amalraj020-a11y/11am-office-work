// PT Meet Planner JavaScript
const slotForm=document.getElementById('slot-form');
const slotList=document.getElementById('slot-list');
const slotSelect=document.getElementById('slot-select');
const claimForm=document.getElementById('claim-form');
const confirmedTable=document.querySelector('#confirmed-table tbody');
const exportBtn=document.getElementById('export-btn');

let slots=JSON.parse(localStorage.getItem('pt_slots'))||[];
let claims=JSON.parse(localStorage.getItem('pt_claims'))||[];

function saveData(){localStorage.setItem('pt_slots',JSON.stringify(slots));localStorage.setItem('pt_claims',JSON.stringify(claims));}
function renderSlots(){slotList.innerHTML='';slotSelect.innerHTML='';slots.forEach((s,i)=>{if(!claims.find(c=>c.slotIndex===i)){
 const li=document.createElement('li');
 li.textContent=`${s.date} ${s.time} (${s.duration} min)`;
 li.dataset.idx=i;
 slotList.appendChild(li);
 const opt=document.createElement('option');
 opt.value=i;opt.textContent=li.textContent;slotSelect.appendChild(opt);
 }
});}
function renderClaims(){confirmedTable.innerHTML='';claims.forEach(c=>{const s=slots[c.slotIndex];const tr=document.createElement('tr');
 tr.innerHTML=`<td>${c.parent}</td><td>${s.date}</td><td>${s.time}</td><td>${s.duration}</td>`;
 confirmedTable.appendChild(tr);
});}

slotForm.addEventListener('submit',e=>{e.preventDefault();
 const date=document.getElementById('date').value;
 const time=document.getElementById('time').value;
 const duration=parseInt(document.getElementById('duration').value,10);
 if(date && time && duration){slots.push({date,time,duration});saveData();renderSlots();slotForm.reset();}
});

claimForm.addEventListener('submit',e=>{e.preventDefault();
 const parent=document.getElementById('parent-name').value.trim();
 const slotIdx=parseInt(slotSelect.value,10);
 if(parent && !isNaN(slotIdx)){
 claims.push({parent,slotIndex:slotIdx});
 saveData();
 renderSlots();
 renderClaims();
 claimForm.reset();
 }
});

exportBtn.addEventListener('click',()=>{let csv='Parent,Date,Time,Duration\n';
 claims.forEach(c=>{const s=slots[c.slotIndex];csv+=`"${c.parent}","${s.date}","${s.time}","${s.duration}"\n`;});
 const blob=new Blob([csv],{type:'text/csv'});
 const url=URL.createObjectURL(blob);
 const a=document.createElement('a');a.href=url;a.download='pt_meetings.csv';a.click();URL.revokeObjectURL(url);
});

// Initial render
renderSlots();
renderClaims();
