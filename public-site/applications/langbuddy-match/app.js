// Utility functions
function getProfiles(){
  const data = localStorage.getItem('lb_profiles');
  return data ? JSON.parse(data) : [];
}
function saveProfiles(profiles){
  localStorage.setItem('lb_profiles', JSON.stringify(profiles));
}
function parseAvailability(str){
  // Simple parser: split by commas, trim spaces
  return str.split(',').map(s=>s.trim().toLowerCase());
}
function availabilityOverlap(a1,a2){
  // Very naive overlap: any identical token
  return a1.some(slot=>a2.includes(slot));
}
// Form handling
const form=document.getElementById('profile-form');
form.addEventListener('submit',e=>{
  e.preventDefault();
  const name=document.getElementById('name').value.trim();
  const native=document.getElementById('native').value.trim();
  const target=document.getElementById('target').value.trim();
  const avail=document.getElementById('availability').value.trim();
  if(!name||!native||!target||!avail){
    alert('Please fill all fields');
    return;
  }
  const profiles=getProfiles();
  const existing=profiles.find(p=>p.name===name);
  const profile={name,native:native.split(','),target:target.split(','),availability:parseAvailability(avail)};
  if(existing){
    Object.assign(existing,profile);
  } else {
    profiles.push(profile);
  }
  saveProfiles(profiles);
  alert('Profile saved');
  document.getElementById('match-section').classList.remove('hidden');
});
// Matching
document.getElementById('find-matches').addEventListener('click',()=>{
  const profiles=getProfiles();
  if(profiles.length<2){
    alert('Need at least two profiles to find matches. Create another profile in another browser tab.');
    return;
  }
  const myName=document.getElementById('name').value.trim();
  const me=profiles.find(p=>p.name===myName);
  if(!me){
    alert('Save your profile first');
    return;
  }
  const matches=profiles.filter(p=>p.name!==me.name &&
    p.target.some(lang=>me.native.map(l=>l.trim().toLowerCase()).includes(lang.trim().toLowerCase())) &&
    availabilityOverlap(me.availability,p.availability)
  );
  const list=document.getElementById('match-list');
  list.innerHTML='';
  if(matches.length===0){
    list.innerHTML='<li>No matches found. Try adjusting availability or languages.</li>';
    return;
  }
  matches.forEach(m=>{
    const li=document.createElement('li');
    li.textContent=`${m.name} – speaks ${m.native.join(', ')}, wants ${m.target.join(', ')} – available: ${m.availability.join(', ')}`;
    list.appendChild(li);
  });
});
