/* SnapCollage core logic */
const addBtn=document.getElementById('addBtn');
const fileInput=document.getElementById('fileInput');
const grid=document.getElementById('grid');
const titleInput=document.getElementById('titleInput');
const downloadBtn=document.getElementById('downloadBtn');
const banner=document.getElementById('banner');
let images=[];

addBtn.addEventListener('click',()=>fileInput.click());
fileInput.addEventListener('change',handleFiles);

downloadBtn.addEventListener('click',downloadCollage);

function handleFiles(){
  const files=Array.from(this.files);
  const remaining=9-images.length;
  const toAdd=files.slice(0,remaining);
  toAdd.forEach(f=>{
    const reader=new FileReader();
    reader.onload=e=>{
      images.push(e.target.result);
      renderGrid();
    };
    reader.readAsDataURL(f);
  });
  this.value='';
}

function renderGrid(){
  grid.innerHTML='';
  images.forEach((src,i)=>{
    const img=document.createElement('img');
    img.src=src;
    img.draggable=true;
    img.dataset.index=i;
    img.addEventListener('dragstart',dragStart);
    img.addEventListener('dragover',dragOver);
    img.addEventListener('drop',drop);
    img.addEventListener('dragend',dragEnd);
    grid.appendChild(img);
  });
}

let dragSrcIdx=null;
function dragStart(e){
  dragSrcIdx=parseInt(e.target.dataset.index);
  e.target.classList.add('dragging');
}
function dragOver(e){
  e.preventDefault();
}
function drop(e){
  e.preventDefault();
  const targetIdx=parseInt(e.target.dataset.index);
  if(dragSrcIdx===null||dragSrcIdx===targetIdx) return;
  // swap
  [images[dragSrcIdx],images[targetIdx]]=[images[targetIdx],images[dragSrcIdx]];
  renderGrid();
}
function dragEnd(e){
  e.target.classList.remove('dragging');
  dragSrcIdx=null;
}

function downloadCollage(){
  if(images.length===0){alert('Add at least one photo first.');return;}
  const canvas=document.createElement('canvas');
  const cols=3, rows=3;
  const cellSize=300; // fixed size for simplicity
  canvas.width=cols*cellSize;
  canvas.height=rows*cellSize+60; // extra space for title
  const ctx=canvas.getContext('2d');
  ctx.fillStyle='#fff';
  ctx.fillRect(0,0,canvas.width,canvas.height);
  // draw images
  images.forEach((src,idx)=>{
    const img=new Image();
    img.src=src;
    const col=idx%cols;
    const row=Math.floor(idx/cols);
    img.onload=()=>{
      ctx.drawImage(img, col*cellSize, row*cellSize, cellSize, cellSize);
      if(idx===images.length-1) finalize();
    };
  });
  // if fewer images than cells, still finalize after loop
  if(images.length===0) finalize();
  function finalize(){
    // title
    const title=titleInput.value.trim();
    if(title){
      ctx.fillStyle='#000';
      ctx.font='30px Arial';
      ctx.textAlign='center';
      ctx.fillText(title, canvas.width/2, canvas.height-20);
    }
    canvas.toBlob(blob=>{
      const link=document.createElement('a');
      link.href=URL.createObjectURL(blob);
      link.download='snapcollage.png';
      link.click();
    });
  }
}

// Initial render (empty state)
renderGrid();