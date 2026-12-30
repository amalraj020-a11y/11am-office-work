// Data structures
let plots = [];
let bookings = [];

// DOM elements
const plotList = document.getElementById('plot-list');
const emptyPlots = document.getElementById('empty-plots');
const addPlotBtn = document.getElementById('add-plot-btn');
const bookingSection = document.getElementById('booking-section');
const bookingTitle = document.getElementById('booking-title');
const bookingForm = document.getElementById('booking-form');
const startInput = document.getElementById('book-start');
const endInput = document.getElementById('book-end');
const cancelBookingBtn = document.getElementById('cancel-booking');
const errorMsg = document.getElementById('booking-error');
let activePlotId = null;

// Local storage keys
const PLOTS_KEY = 'gardenPlots';
const BOOKINGS_KEY = 'gardenBookings';

function loadData(){
  const p = localStorage.getItem(PLOTS_KEY);
  const b = localStorage.getItem(BOOKINGS_KEY);
  plots = p ? JSON.parse(p) : [];
  bookings = b ? JSON.parse(b) : [];
}
function saveData(){
  localStorage.setItem(PLOTS_KEY, JSON.stringify(plots));
  localStorage.setItem(BOOKINGS_KEY, JSON.stringify(bookings));
}
function renderPlots(){
  plotList.innerHTML='';
  if(plots.length===0){
    emptyPlots.classList.remove('hidden');
    return;
  }
  emptyPlots.classList.add('hidden');
  plots.forEach(p=>{
    const li=document.createElement('li');
    li.className='card';
    li.innerHTML=`
      <h3>${p.name}</h3>
      <p>Size: ${p.size} sq ft</p>
      <p>${p.description}</p>
      <div class="actions">
        <button class="secondary" data-id="${p.id}" data-action="book">Book</button>
        <button class="secondary" data-id="${p.id}" data-action="remove">✕</button>
      </div>
    `;
    plotList.appendChild(li);
  });
}
function addPlot(){
  const name=prompt('Plot name (e.g., "North Bed 3")');
  if(!name) return;
  const size=prompt('Size in square feet');
  if(!size) return;
  const description=prompt('Short description');
  const id=Date.now().toString();
  plots.push({id,name,size,description});
  saveData();
  renderPlots();
}
function removePlot(id){
  if(!confirm('Delete this plot and all its bookings?')) return;
  plots = plots.filter(p=>p.id!==id);
  bookings = bookings.filter(b=>b.plotId!==id);
  saveData();
  renderPlots();
}
function openBooking(plotId){
  activePlotId=plotId;
  const plot=plots.find(p=>p.id===plotId);
  bookingTitle.textContent=`Book "${plot.name}"`;
  startInput.value='';
  endInput.value='';
  errorMsg.classList.add('hidden');
  bookingSection.classList.remove('hidden');
}
function closeBooking(){
  bookingSection.classList.add('hidden');
  activePlotId=null;
}
function datesOverlap(aStart,aEnd,bStart,bEnd){
  return !(aEnd<bStart || aStart>bEnd);
}
function handleBooking(e){
  e.preventDefault();
  const start=new Date(startInput.value);
  const end=new Date(endInput.value);
  if(end<start){
    errorMsg.textContent='End date cannot be before start date.';
    errorMsg.classList.remove('hidden');
    return;
  }
  // conflict check
  const conflict=bookings.some(b=>b.plotId===activePlotId && datesOverlap(start,b.start,end,b.end));
  if(conflict){
    errorMsg.textContent='Selected dates overlap with an existing booking.';
    errorMsg.classList.remove('hidden');
    return;
  }
  bookings.push({plotId:activePlotId,start,end});
  saveData();
  closeBooking();
  alert('Booking saved!');
}
// Event delegation for plot actions
plotList.addEventListener('click',e=>{
  const btn=e.target.closest('button');
  if(!btn) return;
  const id=btn.dataset.id;
  const action=btn.dataset.action;
  if(action==='remove') removePlot(id);
  else if(action==='book') openBooking(id);
});
addPlotBtn.addEventListener('click',addPlot);
bookingForm.addEventListener('submit',handleBooking);
cancelBookingBtn.addEventListener('click',closeBooking);

// Init
loadData();
renderPlots();