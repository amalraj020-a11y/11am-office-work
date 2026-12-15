(() => {
  const storageKey = 'challengeboard-data';
  let state = {
    challengeName: '',
    participants: [], // {name, total}
    scores: [] // {participant, value}
  };

  const $ = sel => document.querySelector(sel);
  const $$ = sel => document.querySelectorAll(sel);

  // ---------- UI Helpers ----------
  function renderSetup(){
    $('#setup').classList.remove('hidden');
    $('#dashboard').classList.add('hidden');
  }
  function renderDashboard(){
    $('#setup').classList.add('hidden');
    $('#dashboard').classList.remove('hidden');
    $('#challenge-title').textContent = state.challengeName;
    renderParticipants();
    renderLeaderboard();
  }
  function renderParticipants(){
    const list = $('#participant-list');
    list.innerHTML = '';
    const select = $('#score-participant');
    select.innerHTML = '';
    state.participants.forEach(p=>{
      const li = document.createElement('li');
      li.textContent = p.name;
      const rm = document.createElement('button');
      rm.textContent = '✕';
      rm.title = 'Remove participant';
      rm.addEventListener('click',()=>removeParticipant(p.name));
      li.appendChild(rm);
      list.appendChild(li);
      const opt = document.createElement('option');
      opt.value = p.name;
      opt.textContent = p.name;
      select.appendChild(opt);
    });
  }
  function renderLeaderboard(){
    const tbody = $('#leaderboard tbody');
    tbody.innerHTML = '';
    const sorted = [...state.participants].sort((a,b)=>b.total-a.total);
    sorted.forEach((p,i)=>{
      const tr = document.createElement('tr');
      tr.innerHTML = `<td>${i+1}</td><td>${p.name}</td><td>${p.total}</td>`;
      tbody.appendChild(tr);
    });
  }

  // ---------- Data Operations ----------
  function save(){
    localStorage.setItem(storageKey, JSON.stringify(state));
  }
  function load(){
    const raw = localStorage.getItem(storageKey);
    if(raw){
      try{state = JSON.parse(raw);}catch(e){state = {challengeName:'',participants:[],scores:[]};}
    }
  }
  function reset(){
    if(confirm('Delete all data? This cannot be undone.')){
      localStorage.removeItem(storageKey);
      state = {challengeName:'',participants:[],scores:[]};
      renderSetup();
    }
  }
  function addParticipant(name){
    if(state.participants.find(p=>p.name===name))return alert('Participant already exists');
    state.participants.push({name,total:0});
    save();
    renderParticipants();
    renderLeaderboard();
  }
  function removeParticipant(name){
    state.participants = state.participants.filter(p=>p.name!==name);
    state.scores = state.scores.filter(s=>s.participant!==name);
    // recompute totals
    state.participants.forEach(p=>p.total=0);
    state.scores.forEach(s=>{
      const part = state.participants.find(p=>p.name===s.participant);
      if(part) part.total+=s.value;
    });
    save();
    renderParticipants();
    renderLeaderboard();
  }
  function addScore(name, value){
    const num = Number(value);
    if(isNaN(num)||num<0) return alert('Enter a valid non‑negative number');
    state.scores.push({participant:name,value:num});
    const part = state.participants.find(p=>p.name===name);
    if(part) part.total+=num;
    save();
    renderLeaderboard();
  }

  // ---------- Event Listeners ----------
  $('#challenge-form').addEventListener('submit', e=>{
    e.preventDefault();
    const name = $('#challenge-name').value.trim();
    if(!name) return;
    state.challengeName = name;
    save();
    renderDashboard();
  });

  $('#add-participant-form').addEventListener('submit', e=>{
    e.preventDefault();
    const name = $('#new-participant').value.trim();
    if(name) addParticipant(name);
    $('#new-participant').value='';
  });

  $('#score-form').addEventListener('submit', e=>{
    e.preventDefault();
    const participant = $('#score-participant').value;
    const value = $('#score-value').value;
    if(participant && value) addScore(participant, value);
    $('#score-value').value='';
  });

  $('#export-btn').addEventListener('click',()=>{
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'challengeboard-export.json';
    a.click();
    URL.revokeObjectURL(url);
  });

  $('#reset-btn').addEventListener('click',reset);

  // ---------- Init ----------
  load();
  if(state.challengeName){
    renderDashboard();
  }else{
    renderSetup();
  }
})();