(() => {
  const form = document.getElementById('postForm');
  const postsContainer = document.getElementById('postsContainer');
  const emptyState = document.getElementById('emptyState');
  const filterSelect = document.getElementById('filterCategory');

  const STORAGE_KEY = 'lf_posts';
  const RESOLVED_KEY = 'lf_resolved';

  function loadPosts(){
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }
  function savePosts(posts){
    localStorage.setItem(STORAGE_KEY, JSON.stringify(posts));
  }
  function renderPosts(){
    const posts = loadPosts();
    const filter = filterSelect.value;
    const filtered = posts.filter(p => {
      if(filter==='all') return true;
      if(filter==='lost' || filter==='found') return p.type===filter;
      return p.category===filter;
    });
    postsContainer.innerHTML='';
    if(filtered.length===0){
      emptyState.style.display='block';
      return;
    }
    emptyState.style.display='none';
    filtered.forEach((post,i)=>{
      const card=document.createElement('div');
      card.className='post-card';
      const title=document.createElement('h3');
      title.textContent=post.title;
      const meta=document.createElement('div');
      meta.className='meta';
      meta.textContent=`${post.type.toUpperCase()} • ${post.category}`;
      const desc=document.createElement('p');
      desc.textContent=post.description;
      const contact=document.createElement('p');
      contact.innerHTML=`<strong>Contact:</strong> ${post.contact}`;
      card.appendChild(title);
      card.appendChild(meta);
      if(post.photoData){
        const img=document.createElement('img');
        img.src=post.photoData;
        img.alt='Item photo';
        card.appendChild(img);
      }
      card.appendChild(desc);
      card.appendChild(contact);
      const actions=document.createElement('div');
      actions.className='actions';
      const resolveBtn=document.createElement('button');
      resolveBtn.textContent='Mark Resolved';
      resolveBtn.addEventListener('click',()=>{resolvePost(i);});
      actions.appendChild(resolveBtn);
      card.appendChild(actions);
      postsContainer.appendChild(card);
    });
  }
  function resolvePost(index){
    const posts=loadPosts();
    const [resolved]=posts.splice(index,1);
    savePosts(posts);
    // store resolved separately (optional)
    const resolvedArr=JSON.parse(localStorage.getItem(RESOLVED_KEY)||'[]');
    resolvedArr.push(resolved);
    localStorage.setItem(RESOLVED_KEY, JSON.stringify(resolvedArr));
    renderPosts();
  }
  function handleForm(e){
    e.preventDefault();
    const type=document.getElementById('type').value;
    const category=document.getElementById('category').value;
    const title=document.getElementById('title').value.trim();
    const description=document.getElementById('description').value.trim();
    const contact=document.getElementById('contact').value.trim();
    const photoInput=document.getElementById('photo');
    if(!title||!description||!contact){
      alert('Please fill all required fields.');
      return;
    }
    const newPost={type,category,title,description,contact};
    const file=photoInput.files[0];
    if(file){
      const reader=new FileReader();
      reader.onload=function(ev){
        newPost.photoData=ev.target.result;
        const posts=loadPosts();
        posts.unshift(newPost);
        savePosts(posts);
        form.reset();
        renderPosts();
      };
      reader.readAsDataURL(file);
    } else {
      const posts=loadPosts();
      posts.unshift(newPost);
      savePosts(posts);
      form.reset();
      renderPosts();
    }
  }
  form.addEventListener('submit',handleForm);
  filterSelect.addEventListener('change',renderPosts);
  // initial render
  renderPosts();
})();