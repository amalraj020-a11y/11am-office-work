/* Carpool Splitter – simple offline‑first app */
const form=document.getElementById('tripForm');
const tripList=document.getElementById('tripList');
const formMessage=document.getElementById('formMessage');
const exportBtn=document.getElementById('exportBtn');
const resetBtn=document.getElementById('resetBtn');

let trips=JSON.parse(localStorage.getItem('carpoolTrips'))||[];

function renderTrips(){
  tripList.innerHTML='';
  if(trips.length===0){
    tripList.innerHTML='<li class="trip-item">No trips recorded yet.</li>';
    return;
  }
  trips.slice().reverse().forEach((t,i)=>{
    const li=document.createElement('li');
    li.className='trip-item';
    li.innerHTML=`<span><strong>Date:</strong> ${t.date}</span>
                <span><strong>Distance:</strong> ${t.distance} km</span>
                <span><strong>Total Cost:</strong> $${t.cost}</span>
                <span><strong>Passengers:</strong> ${t.passengers.join(', ')}</span>
                <span><strong>Each Pays:</strong> $${t.share.toFixed(2)}</span>`;
    tripList.appendChild(li);
  });
}

function showMessage(msg, type){
  formMessage.textContent=msg;
  formMessage.className='message '+type;
  setTimeout(()=>{formMessage.textContent='';formMessage.className='message';},3000);
}

form.addEventListener('submit',e=>{
  e.preventDefault();
  const date=document.getElementById('date').value;
  const distance=parseFloat(document.getElementById('distance').value);
  const cost=parseFloat(document.getElementById('cost').value);
  const passengersRaw=document.getElementById('passengers').value;
  if(!date||isNaN(distance)||isNaN(cost)||!passengersRaw.trim()){
    showMessage('Please fill all fields correctly.', 'error');
    return;
  }
  const passengers=passengersRaw.split(',').map(p=>p.trim()).filter(p=>p);
  if(passengers.length===0){
    showMessage('Add at least one passenger.', 'error');
    return;
  }
  const share=cost/passengers.length;
  const trip={date, distance, cost:cost.toFixed(2), passengers, share};
  trips.push(trip);
  localStorage.setItem('carpoolTrips',JSON.stringify(trips));
  renderTrips();
  form.reset();
  showMessage('Trip added successfully!', 'success');
});

exportBtn.addEventListener('click',()=>{
  if(trips.length===0){showMessage('No data to export.', 'error');return;}
  const headers=['Date','Distance(km)','Total Cost($)','Passengers','Each Pays($)'];
  const rows=trips.map(t=>[
    t.date,
    t.distance,
    t.cost,
    t.passengers.join('|'),
    t.share.toFixed(2)
  ].join(','));
  const csv='"'+headers.join('","')+'"\n'+rows.join('\n');
  const blob=new Blob([csv],{type:'text/csv'});
  const url=URL.createObjectURL(blob);
  const a=document.createElement('a');
  a.href=url; a.download='carpool_trips.csv'; a.click();
  URL.revokeObjectURL(url);
});

resetBtn.addEventListener('click',()=>{
  if(confirm('Delete all stored trips? This cannot be undone.')){
    trips=[]; localStorage.removeItem('carpoolTrips'); renderTrips();
    showMessage('All data cleared.', 'success');
  }
});

// Initial render
renderTrips();
