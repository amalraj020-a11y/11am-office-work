(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const state = {
    league: null,
    teams: [],
    matches: [],
    rsvps: {},
    results: {}
  };

  // ---------- Utility ----------
  function saveState(){
    localStorage.setItem('sports-league-state', JSON.stringify(state));
  }
  function loadState(){
    const saved = localStorage.getItem('sports-league-state');
    if(saved){Object.assign(state, JSON.parse(saved));}
  }
  function resetAll(){
    if(confirm('Delete all league data?')){
      localStorage.removeItem('sports-league-state');
      location.reload();
    }
  }

  // ---------- League Creation ----------
  $('#league-form').addEventListener('submit', e=>{
    e.preventDefault();
    const sport = $('#sport').value.trim();
    const season = $('#season').value.trim();
    const count = parseInt($('#team-count').value,10);
    if(!sport||!season||isNaN(count)||count<2||count>8){alert('Please fill all fields correctly.');return;}
    state.league = {sport, season, count};
    saveState();
    renderTeamSetup();
  });

  function renderTeamSetup(){
    $('#welcome').classList.add('hidden');
    const form = $('#teams-form');
    form.innerHTML='';
    for(let i=0;i<state.league.count;i++){
      const label=document.createElement('label');
      label.textContent=`Team ${i+1} Name`;
      const input=document.createElement('input');
      input.type='text';
      input.required=true;
      input.placeholder='Team name';
      input.dataset.idx=i;
      form.append(label,input);
    }
    $('#team-setup').classList.remove('hidden');
  }

  $('#create-schedule').addEventListener('click',()=>{
    const inputs = $$('#teams-form input');
    const names = inputs.map(inp=>inp.value.trim()).filter(Boolean);
    if(names.length!==state.league.count){alert('Enter all team names.');return;}
    state.teams = names.map((name,i)=>({name, color:`hsl(${i*40},70%,60%)`}));
    generateRoundRobin();
    saveState();
    renderSchedule();
  });

  // ---------- Schedule Generation ----------
  function generateRoundRobin(){
    const teams = state.teams.map(t=>t.name);
    const n = teams.length;
    const rounds = n-1;
    const matches=[];
    const arr = teams.slice();
    if(n%2===1){arr.push('Bye');}
    const half = arr.length/2;
    for(let round=0; round<rounds; round++){
      for(let i=0;i<half;i++){
        const home = arr[i];
        const away = arr[arr.length-1-i];
        if(home!=='Bye' && away!=='Bye'){
          matches.push({home, away, round: round+1, date: null, venue: null});
        }
      }
      // rotate
      arr.splice(1,0,arr.pop());
    }
    state.matches = matches;
  }

  // ---------- Rendering Schedule ----------
  function renderSchedule(){
    $('#team-setup').classList.add('hidden');
    const list = $('#match-list');
    list.innerHTML='';
    state.matches.forEach((m,idx)=>{
      const li=document.createElement('li');
      const info=document.createElement('div');
      info.className='match-info';
      info.textContent=`Round ${m.round}: ${m.home} vs ${m.away}`;
      const rsvpBtn=document.createElement('button');
      rsvpBtn.className='rsvp-btn';
      rsvpBtn.textContent=state.rsvps[idx]?"Going":"RSVP";
      if(state.rsvps[idx]) rsvpBtn.classList.add('active');
      rsvpBtn.addEventListener('click',()=>{toggleRsvp(idx,rsvpBtn);});
      const resultBtn=document.createElement('button');
      resultBtn.textContent='Result';
      resultBtn.style.marginLeft='8px';
      resultBtn.addEventListener('click',()=>{recordResult(idx);});
      li.append(info,rsvpBtn,resultBtn);
      list.appendChild(li);
    });
    $('#schedule').classList.remove('hidden');
  }

  function toggleRsvp(idx,btn){
    state.rsvps[idx]=!state.rsvps[idx];
    btn.textContent=state.rsvps[idx]?"Going":"RSVP";
    btn.classList.toggle('active',state.rsvps[idx]);
    saveState();
  }

  function recordResult(idx){
    const homeScore=prompt('Home team score');
    const awayScore=prompt('Away team score');
    const h=parseInt(homeScore,10);
    const a=parseInt(awayScore,10);
    if(isNaN(h)||isNaN(a)){alert('Invalid scores');return;}
    state.results[idx]={home:h,away:a};
    computeStandings();
    saveState();
    alert('Result saved');
  }

  function computeStandings(){
    const standings={};
    state.teams.forEach(t=>{standings[t.name]={points:0, gf:0, ga:0};});
    Object.values(state.results).forEach((res,matchIdx)=>{
      const match=state.matches[matchIdx];
      const home=match.home, away=match.away;
      standings[home].gf+=res.home; standings[home].ga+=res.away;
      standings[away].gf+=res.away; standings[away].ga+=res.home;
      if(res.home>res.away){standings[home].points+=3;}
      else if(res.home<res.away){standings[away].points+=3;}
      else {standings[home].points+=1; standings[away].points+=1;}
    });
    console.table(standings);
  }

  $('#reset-league').addEventListener('click',resetAll);

  // ---------- Init ----------
  loadState();
  if(state.league){
    if(state.teams.length){renderSchedule();} else {renderTeamSetup();}
  }
})();