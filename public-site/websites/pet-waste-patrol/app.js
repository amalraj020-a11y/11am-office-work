document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('volunteerForm');
 const calendarSection=document.getElementById('calendar');
 const pointsSection=document.getElementById('points');
 const pointCount=document.getElementById('pointCount');
 const calendarView=document.getElementById('calendarView');
 let volunteers=JSON.parse(localStorage.getItem('volunteers'))||[];
 let schedule=JSON.parse(localStorage.getItem('schedule'))||generateSampleSchedule();
 let points=JSON.parse(localStorage.getItem('points'))||0;
 function renderCalendar(){
   calendarView.innerHTML='';
   schedule.forEach(item=>{
     const div=document.createElement('div');
     div.className='card';
     div.tabIndex=0;
     div.innerHTML=`<strong>${item.date}</strong><br>${item.task}<br><button data-id='${item.id}'>Done</button>`;
     calendarView.appendChild(div);
   });
 }
 function generateSampleSchedule(){
   const today=new Date();
   const arr=[];
   for(let i=0;i<7;i++){
     const d=new Date(today);
     d.setDate(today.getDate()+i);
     const dateStr=d.toISOString().split('T')[0];
     arr.push({id:i,date:dateStr,task:'Bag drop & pickup'});
   }
   return arr;
 }
 form.addEventListener('submit',e=>{
   e.preventDefault();
   const name=document.getElementById('name').value.trim();
   const email=document.getElementById('email').value.trim();
   if(name&&email){
     volunteers.push({name,email});
     localStorage.setItem('volunteers',JSON.stringify(volunteers));
     form.reset();
     form.parentElement.classList.add('hidden');
     calendarSection.classList.remove('hidden');
     pointsSection.classList.remove('hidden');
     renderCalendar();
   }
 });
 calendarView.addEventListener('click',e=>{
   if(e.target.tagName==='BUTTON'){
     const id=parseInt(e.target.dataset.id,10);
     schedule=schedule.filter(item=>item.id!==id);
     localStorage.setItem('schedule',JSON.stringify(schedule));
     points+=10;
     pointCount.textContent=points;
     localStorage.setItem('points',JSON.stringify(points));
     renderCalendar();
   }
 });
 // initial render if volunteers already exist
 if(volunteers.length>0){
   form.parentElement.classList.add('hidden');
   calendarSection.classList.remove('hidden');
   pointsSection.classList.remove('hidden');
   pointCount.textContent=points;
   renderCalendar();
 }
});