(() => {
  const $ = (s) => document.querySelector(s);
  const $$ = (s) => Array.from(document.querySelectorAll(s));

  const storageKey = 'gatherSplitData';
  let state = {event:null, participants:[], expenses:[]};

  function loadState(){
    const saved = localStorage.getItem(storageKey);
    if(saved){
      try{state = JSON.parse(saved);}catch(e){console.error('Corrupt data');}
    }
  }
  function saveState(){
    localStorage.setItem(storageKey, JSON.stringify(state));
  }
  function resetApp(){
    if(confirm('Delete all data for this event?')){
      state = {event:null, participants:[], expenses:[]};
      saveState();
      render();
    }
  }

  function render(){
    // Event setup vs dashboard
    if(state.event){
      $('#event-setup').classList.add('hidden');
      $('#dashboard').classList.remove('hidden');
      $('#event-title').textContent = `${state.event.name} – ${state.event.date}`;
    } else {
      $('#event-setup').classList.remove('hidden');
      $('#dashboard').classList.add('hidden');
    }
    // Participants list
    const pl = $('#participant-list');
    pl.innerHTML = '';
    state.participants.forEach(p=>{
      const li=document.createElement('li');
      li.textContent=p;
      const rm=document.createElement('button');
      rm.textContent='✕';
      rm.className='secondary';
      rm.title='Remove participant';
      rm.onclick=()=>{removeParticipant(p)};
      li.appendChild(rm);
      pl.appendChild(li);
    });
    // Populate payer select
    const payerSel=$('#expense-payer');
    payerSel.innerHTML='';
    state.participants.forEach(p=>{
      const opt=document.createElement('option');
      opt.value=p;opt.textContent=p;payerSel.appendChild(opt);
    });
    // Expenses list
    const el=$('#expense-list');
    el.innerHTML='';
    state.expenses.forEach((e,i)=>{
      const li=document.createElement('li');
      li.textContent=`${e.description}: $${e.amount.toFixed(2)} (paid by ${e.payer})`;
      const rm=document.createElement('button');
      rm.textContent='✕'; rm.className='secondary'; rm.title='Remove expense';
      rm.onclick=()=>{removeExpense(i)};
      li.appendChild(rm);
      el.appendChild(li);
    });
    // Balances
    const bl=$('#balance-list');
    bl.innerHTML='';
    const balances=calculateBalances();
    Object.entries(balances).forEach(([person,amt])=>{
      const li=document.createElement('li');
      const sign = amt>0 ? 'is owed' : 'owes';
      li.textContent=`${person} ${sign} $${Math.abs(amt).toFixed(2)}`;
      bl.appendChild(li);
    });
  }

  function calculateBalances(){
    const totals = {};
    state.participants.forEach(p=>{totals[p]=0;});
    const sum = state.expenses.reduce((a,e)=>a+e.amount,0);
    const equalShare = state.participants.length? sum/state.participants.length : 0;
    state.expenses.forEach(e=>{totals[e.payer] += e.amount;});
    const balances={};
    state.participants.forEach(p=>{balances[p]=totals[p]-equalShare;});
    return balances;
  }

  function addParticipant(name){
    if(!state.participants.includes(name)){
      state.participants.push(name);
      saveState();
      render();
    }
  }
  function removeParticipant(name){
    if(confirm(`Remove ${name} and all related expenses?`)){
      state.participants = state.participants.filter(p=>p!==name);
      state.expenses = state.expenses.filter(e=>e.payer!==name);
      saveState();
      render();
    }
  }
  function addExpense(desc, amount, payer){
    state.expenses.push({description:desc, amount:parseFloat(amount), payer});
    saveState();
    render();
  }
  function removeExpense(idx){
    state.expenses.splice(idx,1);
    saveState();
    render();
  }

  // Event listeners
  $('#event-form').addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#event-name').value.trim();
    const date=$('#event-date').value;
    if(name && date){
      state.event={name,date};
      saveState();
      render();
    }
  });
  $('#reset-event').addEventListener('click',resetApp);
  $('#add-participant-form').addEventListener('submit',e=>{
    e.preventDefault();
    const name=$('#new-participant').value.trim();
    if(name){addParticipant(name);$('#new-participant').value='';}
  });
  $('#add-expense-form').addEventListener('submit',e=>{
    e.preventDefault();
    const desc=$('#expense-desc').value.trim();
    const amt=$('#expense-amt').value;
    const payer=$('#expense-payer').value;
    if(desc && amt && payer){
      addExpense(desc,amt,payer);
      $('#expense-desc').value='';$('#expense-amt').value='';
    }
  });
  $('#export-data').addEventListener('click',()=>{
    const data = JSON.stringify(state, null, 2);
    const blob = new Blob([data],{type:'application/json'});
    const url = URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url; a.download='gather-split-data.json'; a.click();
    URL.revokeObjectURL(url);
  });
  $('#import-data').addEventListener('click',()=>{
    $('#import-file').click();
  });
  $('#import-file').addEventListener('change',e=>{
    const file=e.target.files[0];
    if(!file) return;
    const reader=new FileReader();
    reader.onload=ev=>{
      try{state=JSON.parse(ev.target.result);saveState();render();}
      catch{alert('Invalid JSON file');}
    };
    reader.readAsText(file);
  });

  // Init
  loadState();
  render();
})();