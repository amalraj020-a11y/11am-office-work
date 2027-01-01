// Configuration
const TOTAL_SEATS = 10; // can be changed via admin later
const RESERVE_DURATION_MS = 30 * 60 * 1000; // 30 minutes

// DOM Elements
const totalEl = document.getElementById('totalSeats');
const occupiedEl = document.getElementById('occupiedSeats');
const availableEl = document.getElementById('availableSeats');
const reserveBtn = document.getElementById('reserveBtn');
const messageDiv = document.getElementById('message');
const statusP = document.getElementById('status');

// State handling using localStorage
function loadState(){
  const data = JSON.parse(localStorage.getItem('seatState')) || {occupied:0, reservations:[]};
  // Clean expired reservations
  const now = Date.now();
  data.reservations = data.reservations.filter(r=> now - r.timestamp < RESERVE_DURATION_MS);
  data.occupied = data.reservations.length;
  localStorage.setItem('seatState', JSON.stringify(data));
  return data;
}

function saveReservation(){
  const state = loadState();
  state.reservations.push({timestamp:Date.now()});
  state.occupied = state.reservations.length;
  localStorage.setItem('seatState', JSON.stringify(state));
  return state;
}

function updateUI(){
  const state = loadState();
  totalEl.textContent = TOTAL_SEATS;
  occupiedEl.textContent = state.occupied;
  const available = Math.max(TOTAL_SEATS - state.occupied,0);
  availableEl.textContent = available;
  reserveBtn.disabled = available===0;
  statusP.textContent = state.occupied===0? 'All seats are free.' : `${state.occupied} seat(s) currently occupied.`;
}

function showMessage(text, type){
  messageDiv.textContent = text;
  messageDiv.className = `message ${type}`;
  messageDiv.style.display = 'block';
  setTimeout(()=>{messageDiv.style.display='none';},4000);
}

reserveBtn.addEventListener('click',()=>{
  const state = loadState();
  if(state.occupied >= TOTAL_SEATS){
    showMessage('No seats available right now.', 'error');
    return;
  }
  saveReservation();
  updateUI();
  showMessage('Seat reserved for 30 minutes.', 'success');
});

// Auto‑refresh UI every minute to reflect expirations
setInterval(updateUI, 60*1000);
// Initial render
updateUI();