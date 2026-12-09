(()=>{
  const adminBtn=document.getElementById('adminBtn');
  const shopperBtn=document.getElementById('shopperBtn');
  const adminSec=document.getElementById('adminSection');
  const shopperSec=document.getElementById('shopperSection');
  const scheduleForm=document.getElementById('scheduleForm');
  const scheduleList=document.getElementById('scheduleList');
  const shopperView=document.getElementById('shopperView');

  const STORAGE_KEY='marketmate-data';
  const data=JSON.parse(localStorage.getItem(STORAGE_KEY)||'{}');

  function save(){localStorage.setItem(STORAGE_KEY,JSON.stringify(data));}
  function renderSchedules(){
    scheduleList.innerHTML='';
    Object.keys(data).forEach(date=>{
      const day=data[date];
      const div=document.createElement('div');
      div.className='day';
      const title=document.createElement('h3');
      title.textContent=`${date}`;
      div.appendChild(title);
      const stalls=document.createElement('div');
      stalls.className='stalls';
      day.stalls.forEach((stall,i)=>{
        const s=document.createElement('div');
        s.className='stall';
        const idx=i+1;
        if(stall.vendor){
          s.innerHTML=`<span class="vendor">Stall ${idx}: ${stall.vendor}</span><br><small>${stall.products||''}</small>`;
        } else {
          const claimBtn=document.createElement('button');
          claimBtn.textContent='Claim Stall';
          claimBtn.onclick=()=>openClaimForm(date,i);
          s.appendChild(claimBtn);
        }
        stalls.appendChild(s);
      });
      div.appendChild(stalls);
      scheduleList.appendChild(div);
    });
  }
  function openClaimForm(date,stallIdx){
    const vendor=prompt('Enter your vendor name:');
    if(!vendor) return;
    const products=prompt('List your products (optional):');
    data[date].stalls[stallIdx]={vendor,products};
    save();
    renderSchedules();
    renderShopperView();
  }
  function renderShopperView(){
    const today=new Date().toISOString().split('T')[0];
    const day=data[today];
    shopperView.innerHTML='';
    if(!day){
      shopperView.textContent='No market scheduled for today.';
      return;
    }
    day.stalls.forEach((stall,i)=>{
      const div=document.createElement('div');
      div.className='stall';
      const idx=i+1;
      if(stall.vendor){
        div.innerHTML=`<strong>Stall ${idx}: ${stall.vendor}</strong><br><small>${stall.products||''}</small>`;
      } else {
        div.textContent='Stall '+idx+': (available)';
      }
      shopperView.appendChild(div);
    });
  }
  // Event listeners for navigation
  adminBtn.addEventListener('click',()=>{
    const expanded=adminBtn.getAttribute('aria-expanded')==='true';
    adminBtn.setAttribute('aria-expanded',!expanded);
    adminSec.hidden=expanded;
    shopperSec.hidden=true;
    shopperBtn.setAttribute('aria-expanded','false');
  });
  shopperBtn.addEventListener('click',()=>{
    const expanded=shopperBtn.getAttribute('aria-expanded')==='true';
    shopperBtn.setAttribute('aria-expanded',!expanded);
    shopperSec.hidden=expanded;
    adminSec.hidden=true;
    adminBtn.setAttribute('aria-expanded','false');
    if(!expanded) renderShopperView();
  });
  // Handle schedule creation
  scheduleForm.addEventListener('submit',e=>{
    e.preventDefault();
    const date=document.getElementById('dateInput').value;
    const count=parseInt(document.getElementById('stallCount').value,10);
    if(data[date]){alert('Schedule for this date already exists.');return;}
    data[date]={stalls:Array.from({length:count},()=>({} ))};
    save();
    renderSchedules();
    scheduleForm.reset();
  });
  // Initial render
  renderSchedules();
})();