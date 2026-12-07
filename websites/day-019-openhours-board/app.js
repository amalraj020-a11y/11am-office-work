// Sample data if no localStorage
const sampleData = [
  {name:"Sunrise Café",category:"food",hours:"7 am‑3 pm",notes:"Closed Mon"},
  {name:"Wellness Clinic",category:"health",hours:"9 am‑5 pm",notes:""},
  {name:"Quick Fix Repair",category:"services",hours:"8 am‑6 pm",notes:"Holiday hours: 10 am‑2 pm"}
];

function loadData(){
  const stored = localStorage.getItem('openhoursData');
  return stored ? JSON.parse(stored) : sampleData;
}

function saveData(data){
  localStorage.setItem('openhoursData', JSON.stringify(data));
}

let businesses = loadData();

const listEl = document.getElementById('list');
const searchEl = document.getElementById('search');
const filterEl = document.getElementById('categoryFilter');
const ownerToggle = document.getElementById('ownerToggle');
const ownerSection = document.getElementById('ownerSection');
const ownerForm = document.getElementById('ownerForm');
const jsonOutput = document.getElementById('jsonOutput');

function render(){
  const query = searchEl.value.toLowerCase();
  const cat = filterEl.value;
  const filtered = businesses.filter(b=>{
    const matchName = b.name.toLowerCase().includes(query);
    const matchCat = cat==='all' || b.category===cat;
    return matchName && matchCat;
  });
  listEl.innerHTML = '';
  if(filtered.length===0){
    listEl.innerHTML = '<p>No results found.</p>';
    return;
  }
  filtered.forEach(b=>{
    const card = document.createElement('div');
    card.className='business-card';
    card.innerHTML = `<h3>${b.name}</h3>`+
      `<p><strong>Hours:</strong> ${b.hours}</p>`+
      (b.notes?`<p><em>${b.notes}</em></p>`:'');
    listEl.appendChild(card);
  });
}

searchEl.addEventListener('input',render);
filterEl.addEventListener('change',render);

ownerToggle.addEventListener('click',()=>{
  const expanded = ownerToggle.getAttribute('aria-expanded')==='true';
  ownerToggle.setAttribute('aria-expanded',!expanded);
  ownerSection.classList.toggle('hidden');
  ownerSection.setAttribute('aria-hidden',expanded);
});

ownerForm.addEventListener('submit',e=>{
  e.preventDefault();
  const newEntry = {
    name: document.getElementById('bName').value.trim(),
    category: document.getElementById('bCategory').value,
    hours: document.getElementById('bHours').value.trim(),
    notes: document.getElementById('bNotes').value.trim()
  };
  // Simple validation
  if(!newEntry.name||!newEntry.hours){
    alert('Name and Hours are required');
    return;
  }
  // Add or replace existing by name
  const index = businesses.findIndex(b=>b.name.toLowerCase()===newEntry.name.toLowerCase());
  if(index>=0){businesses[index]=newEntry;} else {businesses.push(newEntry);}  
  saveData(businesses);
  const json = JSON.stringify(newEntry, null, 2);
  jsonOutput.textContent = json;
  render();
  ownerForm.reset();
});

render();
