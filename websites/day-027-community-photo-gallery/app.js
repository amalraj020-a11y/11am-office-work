/* Community Photo Gallery – vanilla JS */
const fileInput = document.getElementById('fileInput');
const gallery = document.getElementById('gallery');
const emptyState = document.getElementById('emptyState');
const clearAllBtn = document.getElementById('clearAllBtn');
const STORAGE_KEY = 'communityPhotoGalleryImages';

function loadImages(){
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
}
function saveImages(arr){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(arr));
}
function render(){
  const images = loadImages();
  gallery.innerHTML = '';
  if(images.length===0){
    emptyState.style.display = 'block';
    return;
  }
  emptyState.style.display = 'none';
  images.reverse().forEach((src, idx)=>{ // newest first
    const item = document.createElement('div');
    item.className = 'gallery-item';
    const img = document.createElement('img');
    img.src = src;
    img.alt = 'Community photo '+(idx+1);
    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = '✕';
    del.title = 'Delete photo';
    del.addEventListener('click',()=>{
      const all = loadImages();
      // src is unique enough for demo; in real app use IDs
      const index = all.lastIndexOf(src);
      if(index>-1){all.splice(index,1);saveImages(all);render();}
    });
    item.appendChild(img);
    item.appendChild(del);
    gallery.appendChild(item);
  });
}
function handleFiles(files){
  const promises = [];
  for(const file of files){
    if(!file.type.startsWith('image/')) continue;
    const p = new Promise((res)=>{
      const reader = new FileReader();
      reader.onload = e=>res(e.target.result);
      reader.readAsDataURL(file);
    });
    promises.push(p);
  }
  Promise.all(promises).then(results=>{
    const stored = loadImages();
    stored.push(...results);
    saveImages(stored);
    render();
  });
}
fileInput.addEventListener('change', e=>{
  handleFiles(e.target.files);
  fileInput.value=''; // reset
});
clearAllBtn.addEventListener('click',()=>{
  if(confirm('Delete all stored photos? This cannot be undone.')){
    localStorage.removeItem(STORAGE_KEY);
    render();
  }
});
// Initial render
render();
