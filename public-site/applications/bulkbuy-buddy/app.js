(() => {
  const storageKey = 'bulkbuy-buddy-data';
  let state = {order:null, participants:[], items:[]};

  const $ = sel => document.querySelector(sel);
  const $$ = sel => document.querySelectorAll(sel);

  function save(){localStorage.setItem(storageKey, JSON.stringify(state));}
  function load(){const data = localStorage.getItem(storageKey);if(data){state = JSON.parse(data);} }

  function init(){load();render();
    $('#order-form').addEventListener('submit', e=>{e.preventDefault();createOrder();});
    $('#item-form').addEventListener('submit', e=>{e.preventDefault();addItem();});
    $('#participant-form').addEventListener('submit', e=>{e.preventDefault();addParticipant();});
    $('#export-csv').addEventListener('click', exportCSV);
    $('#reset-order').addEventListener('click', resetAll);
  }

  function createOrder(){
    const title = $('#order-title').value.trim();
    const deadline = $('#order-deadline').value;
    if(!title||!deadline){alert('Please fill both fields');return;}
    state.order = {title, deadline};
    state.items = [];
    state.participants = [];
    save();
    render();
  }

  function addItem(){
    const name = $('#item-name').value.trim();
    const price = parseFloat($('#item-price').value);
    const qty = parseInt($('#item-qty').value,10);
    if(!name||isNaN(price)||isNaN(qty)||price<=0||qty<=0){alert('Enter valid item data');return;}
    state.items.push({id:Date.now(), name, price, qty, allocations:[]});
    save();
    render();
    $('#item-form').reset();
  }

  function addParticipant(){
    const name = $('#participant-name').value.trim();
    if(!name){alert('Enter a name');return;}
    const existing = state.participants.find(p=>p.name===name);
    if(existing){alert('Name already joined');return;}
    state.participants.push({name, allocations:[]});
    save();
    render();
    $('#participant-form').reset();
  }

  function render(){
    if(state.order){
      $('#welcome').classList.add('hidden');
      $('#order-view').classList.remove('hidden');
      $('#order-heading').textContent = state.order.title;
      $('#order-deadline-display').textContent = state.order.deadline;
      renderItems();
      renderParticipants();
    } else {
      $('#welcome').classList.remove('hidden');
      $('#order-view').classList.add('hidden');
    }
  }

  function renderItems(){
    const list = $('#items-list');
    list.innerHTML='';
    state.items.forEach(item=>{
      const li=document.createElement('li');
      li.innerHTML = `<span>${item.name} – $${item.price.toFixed(2)} × ${item.qty}</span>`+
        `<button class="secondary" data-id="${item.id}">Allocate</button>`;
      list.appendChild(li);
      li.querySelector('button').addEventListener('click',()=>openAllocate(item.id));
    });
  }

  function openAllocate(itemId){
    const item = state.items.find(i=>i.id===itemId);
    if(state.participants.length===0){alert('No participants yet');return;}
    const participantNames = state.participants.map(p=>p.name).join(', ');
    const input = prompt(`Enter allocations as "Name:qty" separated by commas.\nParticipants: ${participantNames}\nExample: Alice:2, Bob:1`);
    if(!input) return;
    const allocations = input.split(',').map(s=>s.trim()).filter(Boolean);
    let totalAllocated=0;
    const newAllocs=[];
    for(const a of allocations){
      const [name, qtyStr]=a.split(':').map(t=>t.trim());
      const qty=parseInt(qtyStr,10);
      if(!name||isNaN(qty)||qty<=0){alert('Invalid format');return;}
      const participant = state.participants.find(p=>p.name===name);
      if(!participant){alert(`Participant ${name} not found`);return;}
      totalAllocated+=qty;
      newAllocs.push({name, qty});
    }
    if(totalAllocated>item.qty){alert('Allocated more than needed');return;}
    item.allocations = newAllocs;
    // update participant allocations
    newAllocs.forEach(a=>{
      const p = state.participants.find(p=>p.name===a.name);
      const existing = p.allocations.find(al=>al.itemId===item.id);
      if(existing){existing.qty = a.qty;} else {p.allocations.push({itemId:item.id, qty:a.qty});}
    });
    save();
    render();
  }

  function renderParticipants(){
    const list=$('#participants-list');
    list.innerHTML='';
    state.participants.forEach(p=>{
      const total = p.allocations.reduce((sum,al)=>{
        const it=state.items.find(i=>i.id===al.itemId);
        return sum + (it.price*al.qty);
      },0);
      const li=document.createElement('li');
      li.innerHTML = `<span>${p.name} – $${total.toFixed(2)}</span>`;
      list.appendChild(li);
    });
  }

  function exportCSV(){
    let csv='Participant,Item,Qty,Unit Price,Total\n';
    state.participants.forEach(p=>{
      p.allocations.forEach(al=>{
        const it=state.items.find(i=>i.id===al.itemId);
        const line=[p.name,it.name,al.qty,it.price.toFixed(2),(it.price*al.qty).toFixed(2)].join(',');
        csv+=line+'\n';
      });
    });
    const blob=new Blob([csv],{type:'text/csv'});
    const url=URL.createObjectURL(blob);
    const a=document.createElement('a');
    a.href=url;a.download='bulkbuy-summary.csv';
    a.click();
    URL.revokeObjectURL(url);
  }

  function resetAll(){
    if(confirm('Delete all data for this order?')){
      state={order:null, participants:[], items:[]};
      localStorage.removeItem(storageKey);
      render();
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();