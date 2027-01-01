/* Simple offline‑first scheduler */
const routeListEl = document.getElementById('route-list');
const emptyStateEl = document.getElementById('empty-state');
const addBtn = document.getElementById('add-route-btn');
const exportBtn = document.getElementById('export-btn');
const importBtn = document.getElementById('import-btn');
const importInput = document.getElementById('import-input');

let routes = [];

function loadRoutes(){
  const data = localStorage.getItem('pw_routes');
  if(data){
    try{routes=JSON.parse(data);}catch(e){routes=[];}
  }
  render();
}

function saveRoutes(){
  localStorage.setItem('pw_routes',JSON.stringify(routes));
}

function render(){
  routeListEl.innerHTML='';
  if(routes.length===0){emptyStateEl.style.display='block';return;}
  emptyStateEl.style.display='none';
  routes.forEach((r,i)=>{
    const li=document.createElement('li');
    const info=document.createElement('span');
    info.textContent=`${r.name} – ${r.day}`;
    const actions=document.createElement('div');
    const startBtn=document.createElement('button');
    startBtn.textContent='Start';
    startBtn.className='secondary';
    startBtn.onclick=()=>scheduleNotification(r);
    const logBtn=document.createElement('button');
    logBtn.textContent='Log Done';
    logBtn.className='secondary';
    logBtn.onclick=()=>logPickup(i);
    const delBtn=document.createElement('button');
    delBtn.textContent='✕';
    delBtn.title='Delete';
    delBtn.onclick=()=>{routes.splice(i,1);saveRoutes();render();};
    actions.append(startBtn,logBtn,delBtn);
    li.append(info,actions);
    routeListEl.appendChild(li);
  });
}

function addRoute(){
  const name=prompt('Route name (e.g., "Maple St West")');
  if(!name) return;
  const day=prompt('Day of week (e.g., "Saturday")');
  if(!day) return;
  routes.push({name,day,log:[]});
  saveRoutes();
  render();
}

function scheduleNotification(route){
  if(!('Notification' in window)) return alert('This browser does not support notifications.');
  Notification.requestPermission().then(p=>{
    if(p!=='granted') return alert('Permission denied.');
    const now=new Date();
    const notifTime=new Date(now.getTime()+5000); // demo: 5 sec later
    const delay=notifTime.getTime()-now.getTime();
    setTimeout(()=>{
      new Notification('Pet Waste Patrol',{
        body:`Time for your ${route.name} route!`,
        icon:'data:image/svg+xml;base64,PHN2ZyBmaWxsPSIjMmM3YTdiIiB2aWV3Qm94PSIwIDAgMjQgMjQiIHdpZHRoPSIyNCIgaGVpZ2h0PSIyNCI+PHBhdGggZD0iTTExIDJoM2wxLjUgM0gxMXYtM3ptMiAyMGMtNS41IDAtMTAuMy0yLjQtMTMuMi02LjNsMi44LTIuOGM1LjEgNS41IDEyLjkgNS41IDE4IDBsMi44IDIuOGMtMi45IDQuNi04LjcgNy0xNC4yIDd6Ii8+PC9zdmc+'
      });
    },delay);
    alert('Notification scheduled for 5 seconds from now (demo).');
  });
}

function logPickup(index){
  const date=new Date().toLocaleString();
  routes[index].log.push(date);
  saveRoutes();
  alert(`Pickup logged at ${date}`);
}

function exportData(){
  const data=JSON.stringify(routes, null, 2);
  const blob=new Blob([data],{type:'application/json'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url;a.download='pet-waste-patrol.json';
  a.click();
  URL.revokeObjectURL(url);
}

function importData(){
  importInput.click();
}

importInput.addEventListener('change',e=>{
  const file=e.target.files[0];
  if(!file) return;
  const reader=new FileReader();
  reader.onload=ev=>{
    try{routes=JSON.parse(ev.target.result);saveRoutes();render();}
    catch{alert('Invalid JSON file');}
  };
  reader.readAsText(file);
});

addBtn.onclick=addRoute;
exportBtn.onclick=exportData;
importBtn.onclick=importData;

loadRoutes();