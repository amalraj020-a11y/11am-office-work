(function(){
  const STORAGE_KEY='workshopHubData';
  const sections={create:document.getElementById('create'),list:document.getElementById('list'),about:document.getElementById('about')};
  const nav={create:document.getElementById('nav-create'),list:document.getElementById('nav-list'),about:document.getElementById('nav-about')};
  function showSection(name){Object.values(sections).forEach(s=>s.classList.add('hidden'));sections[name].classList.remove('hidden');}
  nav.create.addEventListener('click',e=>{e.preventDefault();showSection('create');});
  nav.list.addEventListener('click',e=>{e.preventDefault();showSection('list');renderList();});
  nav.about.addEventListener('click',e=>{e.preventDefault();showSection('about');});
  // Form handling
  const form=document.getElementById('workshop-form');
  form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity())return;const data={title:form.title.value.trim(),desc:form.desc.value.trim(),date:form.date.value,time:form.time.value,location:form.location.value.trim(),capacity:parseInt(form.capacity.value),rsvps:0,id:Date.now()};saveWorkshop(data);form.reset();alert('Workshop saved!');showSection('list');renderList();});
  // LocalStorage helpers
  function loadWorkshops(){const json=localStorage.getItem(STORAGE_KEY);return json?JSON.parse(json):[];}
  function saveWorkshops(arr){localStorage.setItem(STORAGE_KEY,JSON.stringify(arr));}
  function saveWorkshop(ws){const arr=loadWorkshops();arr.push(ws);saveWorkshops(arr);}
  function updateWorkshop(updated){let arr=loadWorkshops();arr=arr.map(ws=>ws.id===updated.id?updated:ws);saveWorkshops(arr);}
  // Render list
  const listEl=document.getElementById('workshop-list');
  const emptyState=document.getElementById('empty-state');
  function renderList(){listEl.innerHTML='';const workshops=loadWorkshops().sort((a,b)=>new Date(a.date+" "+a.time)-new Date(b.date+" "+b.time));if(workshops.length===0){emptyState.classList.remove('hidden');return;}emptyState.classList.add('hidden');workshops.forEach(ws=>{const li=document.createElement('li');li.className='workshop-item';li.innerHTML=`<h3>${ws.title}</h3>
<p>${ws.desc}</p>
<p><strong>When:</strong> ${ws.date} ${ws.time}</p>
<p><strong>Where:</strong> ${ws.location}</p>
<p><strong>Seats:</strong> ${ws.rsvps}/${ws.capacity}</p>`;
 const btn=document.createElement('button');btn.textContent='RSVP';btn.className='rsvp-btn';btn.disabled=ws.rsvps>=ws.capacity;btn.addEventListener('click',()=>{ws.rsvps++;updateWorkshop(ws);renderList();});
 li.appendChild(btn);
 listEl.appendChild(li);
});}
  // Initial view
  showSection('list');renderList();
})();