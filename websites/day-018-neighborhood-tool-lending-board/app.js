(()=>{
  const STORAGE_KEY='toolBoardData';
  const form=document.getElementById('tool-form');
  const list=document.getElementById('tool-list');

  function loadTools(){
    const data=localStorage.getItem(STORAGE_KEY);
    return data?JSON.parse(data):[];
  }
  function saveTools(tools){
    localStorage.setItem(STORAGE_KEY,JSON.stringify(tools));
  }
  function render(){
    const tools=loadTools();
    list.innerHTML='';
    if(tools.length===0){
      const empty=document.createElement('li');
      empty.textContent='No tools added yet.';
      list.appendChild(empty);
      return;
    }
    tools.forEach((tool,i)=>{
      const li=document.createElement('li');
      li.className='tool-item';
      const img=document.createElement('img');
      img.className='tool-img';
      img.src=tool.img||'https://via.placeholder.com/60';
      img.alt=tool.name;
      const info=document.createElement('div');
      info.className='tool-info';
      const name=document.createElement('div');
      name.className='tool-name';
      name.textContent=tool.name + (tool.borrowed? ' (Borrowed)' : '');
      const desc=document.createElement('div');
      desc.textContent=tool.desc||'';
      info.appendChild(name);
      if(tool.desc) info.appendChild(desc);
      const actions=document.createElement('div');
      actions.className='tool-actions';
      const btn=document.createElement('button');
      btn.textContent=tool.borrowed?'Return':'Borrow';
      btn.className=tool.borrowed?'return':'borrow';
      btn.addEventListener('click',()=>toggleBorrow(i));
      actions.appendChild(btn);
      li.appendChild(img);
      li.appendChild(info);
      li.appendChild(actions);
      list.appendChild(li);
    });
  }
  function toggleBorrow(index){
    const tools=loadTools();
    tools[index].borrowed=!tools[index].borrowed;
    saveTools(tools);
    render();
  }
  form.addEventListener('submit',e=>{
    e.preventDefault();
    const name=document.getElementById('tool-name');
    if(!name.value.trim()){
      alert('Tool name is required.');
      return;
    }
    const desc=document.getElementById('tool-desc').value.trim();
    const img=document.getElementById('tool-img').value.trim();
    const newTool={name:name.value.trim(),desc,img,borrowed:false};
    const tools=loadTools();
    tools.push(newTool);
    saveTools(tools);
    form.reset();
    render();
  });
  // Initial render
  render();
})();