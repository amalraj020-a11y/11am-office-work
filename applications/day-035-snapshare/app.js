// Simple utility for IndexedDB
const DB_NAME = 'snapshare-db';
const STORE_NAME = 'photos';
let db;
function openDB(){return new Promise((resolve, reject)=>{const request = indexedDB.open(DB_NAME,1);request.onupgradeneeded = e=>{const db = e.target.result;db.createObjectStore(STORE_NAME, {keyPath:'id', autoIncrement:true});};request.onsuccess = e=>{db = e.target.result;resolve();};request.onerror = e=>{reject(e);};});}
function addPhotos(files){return new Promise((resolve, reject)=>{const tx = db.transaction(STORE_NAME,'readwrite');const store = tx.objectStore(STORE_NAME);let count=0;for(const file of files){const reader = new FileReader();reader.onload = ev=>{store.add({blob:ev.target.result, name:file.name});count++;if(count===files.length) resolve();};reader.onerror = reject;reader.readAsArrayBuffer(file);}
});}
function getAllPhotos(){return new Promise((resolve, reject)=>{const tx = db.transaction(STORE_NAME,'readonly');const store = tx.objectStore(STORE_NAME);const request = store.getAll();request.onsuccess = e=>{resolve(e.target.result);};request.onerror = reject;});}
function clearPhotos(){return new Promise((resolve, reject)=>{const tx = db.transaction(STORE_NAME,'readwrite');const store = tx.objectStore(STORE_NAME);const request = store.clear();request.onsuccess = ()=>resolve();request.onerror = reject;});}
// UI handling
document.addEventListener('DOMContentLoaded', async()=>{await openDB();const albumForm=document.getElementById('albumForm');const uploadForm=document.getElementById('uploadForm');const albumSection=document.getElementById('album');const homeSection=document.getElementById('home');let albumId = location.hash.slice(1);
function showAlbum(title){document.getElementById('albumTitle').textContent=title;homeSection.classList.add('hidden');albumSection.classList.remove('hidden');document.getElementById('shareLink').value=location.href;loadGallery();}
if(albumId){const title=decodeURIComponent(albumId.replace(/_/g,' '));showAlbum(title);}
albumForm.addEventListener('submit', e=>{e.preventDefault();const title=document.getElementById('title').value.trim();if(!title) return;const slug=title.replace(/\s+/g,'_');location.hash=slug;albumId=slug;showAlbum(title);});
uploadForm.addEventListener('submit', async e=>{e.preventDefault();const files=document.getElementById('photos').files;if(files.length===0) return;await addPhotos(files);document.getElementById('photos').value='';loadGallery();});
async function loadGallery(){const photos=await getAllPhotos();const gallery=document.getElementById('gallery');gallery.innerHTML='';photos.forEach(p=>{const url=URL.createObjectURL(new Blob([p.blob]));const img=document.createElement('img');img.src=url;img.alt=p.name;gallery.appendChild(img);});}
document.getElementById('copyBtn').addEventListener('click',()=>{navigator.clipboard.writeText(document.getElementById('shareLink').value);});
document.getElementById('clearBtn').addEventListener('click', async()=>{if(confirm('Delete all photos in this album?')){await clearPhotos();loadGallery();}});
document.getElementById('exportBtn').addEventListener('click', async()=>{const photos=await getAllPhotos();if(photos.length===0){alert('No photos to export');return;}import('https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js').then(async JSZipModule=>{const JSZip=JSZipModule.default;const zip=new JSZip();photos.forEach((p,i)=>{zip.file(p.name||`photo_${i}.jpg`, p.blob);});const blob=await zip.generateAsync({type:'blob'});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download='snapshare_album.zip';a.click();URL.revokeObjectURL(url);});});
});