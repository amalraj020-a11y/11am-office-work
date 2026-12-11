/* GrantTrack Lite – core logic */
const STORAGE_KEY = 'granttrack-data';
let grants = [];

function loadData(){
  const raw = localStorage.getItem(STORAGE_KEY);
  if(raw){
    try{ grants = JSON.parse(raw); }
    catch(e){ console.error('Corrupt data',e); grants = []; }
  }
}
function saveData(){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(grants));
}
function formatDate(d){ return new Date(d).toLocaleDateString(); }
function createBadge(grant){
  const today = new Date();
  const deadline = new Date(grant.deadline);
  const badge = document.createElement('span');
  badge.className = 'badge';
  if(deadline < today && grant.status !== 'Awarded'){
    badge.classList.add('overdue');
    badge.textContent = 'Overdue';
  } else {
    badge.classList.add('upcoming');
    badge.textContent = 'Due ' + formatDate(grant.deadline);
  }
  return badge;
}
function renderList(){
  const list = document.getElementById('grant-list');
  list.innerHTML = '';
  if(grants.length===0){
    const empty = document.createElement('p');
    empty.textContent = 'No grants added yet.';
    list.appendChild(empty);
    return;
  }
  grants.forEach((g,i)=>{
    const li = document.createElement('li');
    li.className='grant-item';
    const header = document.createElement('div');
    header.className='grant-header';
    const title = document.createElement('span');
    title.className='grant-title';
    title.textContent = g.title;
    header.appendChild(title);
    header.appendChild(createBadge(g));
    li.appendChild(header);
    const details = document.createElement('div');
    details.innerHTML = `<p>Status: ${g.status}</p><p>Deadline: ${formatDate(g.deadline)}</p>`;
    if(g.notes){ details.innerHTML += `<p>Notes: ${g.notes}</p>`; }
    if(g.attachment){
      const a = document.createElement('a');
      a.href = g.attachment.data;
      a.download = g.attachment.name;
      a.textContent = '📎 ' + g.attachment.name;
      details.appendChild(a);
    }
    li.appendChild(details);
    const actions = document.createElement('div');
    actions.className='actions';
    const editBtn = document.createElement('button');
    editBtn.textContent='Edit';
    editBtn.onclick=()=>editGrant(i);
    const delBtn = document.createElement('button');
    delBtn.textContent='Delete';
    delBtn.className='delete';
    delBtn.onclick=()=>{ if(confirm('Delete this grant?')){ grants.splice(i,1); saveData(); renderList(); } };
    actions.appendChild(editBtn);
    actions.appendChild(delBtn);
    li.appendChild(actions);
    list.appendChild(li);
  });
}
function editGrant(index){
  const grant = grants[index];
  document.getElementById('title').value = grant.title;
  document.getElementById('deadline').value = grant.deadline;
  document.getElementById('status').value = grant.status;
  document.getElementById('notes').value = grant.notes || '';
  // Remove old entry; on submit a new one will be added.
  grants.splice(index,1);
  saveData();
  renderList();
  window.scrollTo({top:0,behavior:'smooth'});
}
function handleForm(e){
  e.preventDefault();
  const form = e.target;
  const title = form.title.value.trim();
  const deadline = form.deadline.value;
  const status = form.status.value;
  const notes = form.notes.value.trim();
  const fileInput = form.attachment;
  const newGrant = {title,deadline,status,notes};
  if(fileInput.files.length>0){
    const file = fileInput.files[0];
    const reader = new FileReader();
    reader.onload = function(ev){
      newGrant.attachment = {name:file.name, data:ev.target.result};
      grants.push(newGrant);
      saveData();
      renderList();
      form.reset();
    };
    reader.readAsDataURL(file);
  } else {
    grants.push(newGrant);
    saveData();
    renderList();
    form.reset();
  }
}
document.addEventListener('DOMContentLoaded',()=>{
  loadData();
  renderList();
  const form = document.getElementById('grant-form');
  form.addEventListener('submit',handleForm);
});
