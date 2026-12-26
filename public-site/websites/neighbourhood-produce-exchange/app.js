(()=>{
  const form=document.getElementById('produce-form');
  const list=document.getElementById('produce-list');
  const filter=document.getElementById('filter');
  const emptyState=document.getElementById('empty-state');
  const message=document.getElementById('form-message');

  const STORAGE_KEY='produceListings';

  function loadListings(){
    const data=localStorage.getItem(STORAGE_KEY);
    return data?JSON.parse(data):[];
  }

  function saveListings(items){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(items));
  }

  function render(){
    const items=loadListings();
    const selected=filter.value;
    const filtered=selected==='All'?items:items.filter(i=>i.category===selected);
    list.innerHTML='';
    if(filtered.length===0){
      emptyState.classList.remove('hidden');
    } else {
      emptyState.classList.add('hidden');
      filtered.forEach((item,i)=>{
        const li=document.createElement('li');
        li.className='list-item';
        li.innerHTML=`<h3>${item.title}</h3>
          <p><strong>Category:</strong> ${item.category}</p>
          <p><strong>Quantity:</strong> ${item.quantity}</p>
          <p>${item.description}</p>
          ${item.photo?`<img src="${item.photo}" alt="${item.title}" style="max-width:100%;height:auto;margin:0.5rem 0;">`:''}
          <button class="contact-btn" data-email="${item.email}">Contact</button>`;
        li.querySelector('.contact-btn').addEventListener('click',e=>{
          const email=e.target.dataset.email;
          const subject=encodeURIComponent('Produce Exchange: '+item.title);
          const body=encodeURIComponent('Hi, I am interested in your listing for '+item.title+'.');
          window.location.href=`mailto:${email}?subject=${subject}&body=${body}`;
        });
        list.appendChild(li);
      });
    }
  }

  form.addEventListener('submit',e=>{
    e.preventDefault();
    const title=document.getElementById('title').value.trim();
    const category=document.getElementById('category').value;
    const quantity=document.getElementById('quantity').value.trim();
    const description=document.getElementById('description').value.trim();
    const email=document.getElementById('email').value.trim();
    const photo=document.getElementById('photo').value.trim();
    if(!title||!category||!quantity||!email){
      showMessage('Please fill in all required fields.',true);
      return;
    }
    const newItem={title,category,quantity,description,email,photo};
    const items=loadListings();
    items.unshift(newItem);
    saveListings(items);
    form.reset();
    render();
    showMessage('Listing added successfully!',false);
  });

  filter.addEventListener('change',render);

  function showMessage(text,isError){
    message.textContent=text;
    message.className=isError?'error':'success';
    message.classList.remove('hidden');
    setTimeout(()=>message.classList.add('hidden'),3000);
  }

  // Initial render
  render();
})();