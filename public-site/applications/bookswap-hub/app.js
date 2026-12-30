(() => {
  const bookForm = document.getElementById('book-form');
  const titleInput = document.getElementById('title');
  const authorInput = document.getElementById('author');
  const coverInput = document.getElementById('cover');
  const formMsg = document.getElementById('form-msg');

  const myBooksList = document.getElementById('my-books-list');
  const catalogList = document.getElementById('catalog-list');
  const incomingList = document.getElementById('incoming-list');
  const myRequestsList = document.getElementById('my-requests-list');

  const emptyMsgs = {
    myBooks: document.querySelector('#my-books .empty-msg'),
    catalog: document.querySelector('#catalog .empty-msg'),
    incoming: document.querySelector('#incoming-requests .empty-msg'),
    myRequests: document.querySelector('#my-requests .empty-msg')
  };

  // Data structures stored in localStorage
  const STORAGE_KEY = 'bookswap-data';
  const defaultData = {myBooks: [], catalog: [], incoming: [], myRequests: []};
  let data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultData;

  function save() {localStorage.setItem(STORAGE_KEY, JSON.stringify(data));}

  function renderList(arr, container, emptyMsg, renderItem) {
    container.innerHTML = '';
    if (arr.length === 0) {emptyMsg.classList.remove('hidden'); return;}
    emptyMsg.classList.add('hidden');
    arr.forEach((item, idx) => {
      const li = document.createElement('li');
      li.appendChild(renderItem(item, idx));
      container.appendChild(li);
    });
  }

  function renderMyBooks() {
    renderList(data.myBooks, myBooksList, emptyMsgs.myBooks, (book) => {
      const div = document.createElement('div');
      div.textContent = `${book.title} – ${book.author}`;
      const btn = document.createElement('button');
      btn.textContent = 'Remove';
      btn.onclick = () => {
        data.myBooks.splice(data.myBooks.findIndex(b=>b.id===book.id),1);
        // also remove from catalog
        data.catalog = data.catalog.filter(b=>b.id!==book.id);
        save();
        renderAll();
      };
      const wrapper = document.createElement('div');
      wrapper.style.display='flex';
      wrapper.style.justifyContent='space-between';
      wrapper.style.width='100%';
      wrapper.appendChild(div);
      wrapper.appendChild(btn);
      return wrapper;
    });
  }

  function renderCatalog() {
    renderList(data.catalog, catalogList, emptyMsgs.catalog, (book) => {
      const info = document.createElement('span');
      info.textContent = `${book.title} – ${book.author}`;
      const btn = document.createElement('button');
      btn.textContent = 'Request';
      btn.onclick = () => openRequestDialog(book);
      const wrapper = document.createElement('div');
      wrapper.style.display='flex';
      wrapper.style.justifyContent='space-between';
      wrapper.style.width='100%';
      wrapper.appendChild(info);
      wrapper.appendChild(btn);
      return wrapper;
    });
  }

  function renderIncoming() {
    renderList(data.incoming, incomingList, emptyMsgs.incoming, (req) => {
      const span = document.createElement('span');
      span.textContent = `${req.book.title} – from ${req.from}`;
      const acceptBtn = document.createElement('button');
      acceptBtn.textContent = 'Accept';
      const declineBtn = document.createElement('button');
      declineBtn.textContent = 'Decline';
      acceptBtn.onclick = () => handleResponse(req.id, true);
      declineBtn.onclick = () => handleResponse(req.id, false);
      const wrapper = document.createElement('div');
      wrapper.style.display='flex';
      wrapper.style.gap='0.5rem';
      wrapper.appendChild(span);
      wrapper.appendChild(acceptBtn);
      wrapper.appendChild(declineBtn);
      return wrapper;
    });
  }

  function renderMyRequests() {
    renderList(data.myRequests, myRequestsList, emptyMsgs.myRequests, (req) => {
      const span = document.createElement('span');
      const status = req.status === 'pending' ? 'Pending' : req.status === 'accepted' ? `Accepted – ${req.meetDate}` : 'Declined';
      span.textContent = `${req.book.title} – ${status}`;
      return span;
    });
  }

  function renderAll() {
    renderMyBooks();
    renderCatalog();
    renderIncoming();
    renderMyRequests();
  };

  function addBook(e){
    e.preventDefault();
    const title = titleInput.value.trim();
    const author = authorInput.value.trim();
    const cover = coverInput.value.trim();
    if(!title||!author){showMsg('Please fill title and author','error');return;}
    const id = Date.now().toString();
    const book = {id,title,author,cover};
    data.myBooks.push(book);
    data.catalog.push(book);
    save();
    bookForm.reset();
    showMsg('Book added!','success');
    renderAll();
  }

  function showMsg(text,type){
    formMsg.textContent=text;
    formMsg.className=`msg ${type}`;
    formMsg.classList.remove('hidden');
    setTimeout(()=>formMsg.classList.add('hidden'),3000);
  }

  function openRequestDialog(book){
    const name = prompt('Enter your name (for the owner to see)');
    if(!name) return;
    const date = prompt('Propose a pickup date (YYYY-MM-DD)');
    if(!date) return;
    const reqId = Date.now().toString();
    const request = {id:reqId,book,from:name,meetDate:date,status:'pending'};
    // add to owner's incoming and requester's list
    data.incoming.push(request);
    data.myRequests.push(request);
    save();
    renderAll();
    alert('Request sent!');
  }

  function handleResponse(reqId, accept){
    const idx = data.incoming.findIndex(r=>r.id===reqId);
    if(idx===-1) return;
    const req = data.incoming[idx];
    req.status = accept ? 'accepted' : 'declined';
    // update counterpart in myRequests
    const myReq = data.myRequests.find(r=>r.id===reqId);
    if(myReq) myReq.status = req.status;
    save();
    renderAll();
  }

  // Initial render
  renderAll();
  // Event listeners
  bookForm.addEventListener('submit',addBook);
})();