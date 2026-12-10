/* SeatScout Library – simple offline seat reservation */
const TOTAL_SEATS = 24; // configurable grid size
const seatMapEl = document.getElementById('seat-map');
const reserveSection = document.getElementById('reserve-section');
const selectedSeatSpan = document.getElementById('selected-seat');
const reserveForm = document.getElementById('reserve-form');
const cancelBtn = document.getElementById('cancel-reserve');
const clearBtn = document.getElementById('clear-data');
const exportBtn = document.getElementById('export-data');
const exportOut = document.getElementById('export-output');
let selectedSeat = null;
// Load reservations from localStorage
let reservations = JSON.parse(localStorage.getItem('seatReservations')||'{}');
function saveReservations(){localStorage.setItem('seatReservations',JSON.stringify(reservations));}
function renderMap(){
  seatMapEl.innerHTML='';
  for(let i=1;i<=TOTAL_SEATS;i++){
    const seat = document.createElement('div');
    seat.className='seat';
    seat.textContent=i;
    seat.dataset.id=i;
    if(isSeatReserved(i)) seat.classList.add('reserved');
    seat.addEventListener('click',()=>onSeatClick(i,seat));
    seatMapEl.appendChild(seat);
  }
}
function isSeatReserved(seatId){
  const now = new Date();
  const todayKey = now.toISOString().split('T')[0];
  const dayRes = reservations[todayKey]||{};
  return dayRes[seatId]!==undefined;
}
function onSeatClick(id,el){
  if(el.classList.contains('reserved')) return;
  // deselect previous
  const prev = document.querySelector('.seat.selected');
  if(prev) prev.classList.remove('selected');
  el.classList.add('selected');
  selectedSeat=id;
  selectedSeatSpan.textContent=id;
  reserveSection.classList.remove('hidden');
}
reserveForm.addEventListener('submit',e=>{
  e.preventDefault();
  const date=document.getElementById('date').value;
  const start=document.getElementById('start-time').value;
  const end=document.getElementById('end-time').value;
  if(!date||!start||!end){alert('All fields required');return;}
  if(start>=end){alert('End time must be after start time');return;}
  // store reservation
  if(!reservations[date]) reservations[date]={};
  reservations[date][selectedSeat]={start,end};
  saveReservations();
  alert(`Seat ${selectedSeat} reserved on ${date} from ${start} to ${end}`);
  // reset UI
  document.querySelectorAll('.seat').forEach(s=>s.classList.remove('selected'));
  reserveSection.classList.add('hidden');
  selectedSeat=null;
  renderMap();
});
cancelBtn.addEventListener('click',()=>{
  document.querySelectorAll('.seat').forEach(s=>s.classList.remove('selected'));
  reserveSection.classList.add('hidden');
  selectedSeat=null;
});
clearBtn.addEventListener('click',()=>{
  if(confirm('Delete all reservations?')){reservations={};saveReservations();renderMap();}
});
exportBtn.addEventListener('click',()=>{
  const data=JSON.stringify(reservations, null, 2);
  exportOut.textContent=data;
  exportOut.classList.toggle('hidden');
});
// Initial render
renderMap();
