
// SETTINGS: leave empty to keep the built-in short CV
const pdf = "";
const email = "";
// BEYOND: set photo to a local file such as "photos/beijing.jpg"
const archive = [
 {title:"Low tide",photo:""},
 {title:"A bend in the path",photo:""},
 {title:"After the rain",photo:""}
];
const $=s=>document.querySelector(s);
const modal=$('dialog'), viewer=$('#viewer');
function show(label,...nodes){
 $('#label').textContent=label;
 viewer.replaceChildren(...nodes);
 modal.showModal();
}
modal.onclick=e=>{if(e.target===modal)modal.close()};
function make(tag,text){const el=document.createElement(tag);el.textContent=text;return el}
if(email){const a=make('a','Email ↗');a.href='mailto:'+email;$('.links').prepend(a)}
document.querySelectorAll('.cv').forEach(a=>{
 if(pdf){a.href=pdf;a.textContent='CV ↗';return}
 a.onclick=e=>{
  e.preventDefault();
  const print=make('button','Print / Save PDF ↗');print.onclick=()=>window.print();
  const edu=$('#experience').cloneNode(true);edu.removeAttribute('id');
  show('Curriculum vitae',make('h2','Xiaoran Shi'),make('p',$('.intro').textContent),make('p',email||'github.com/xiaoran-shi'),edu,print);
 }
});
function sketch(k){
 let d='';
 for(let n=0;n<36;n++){
 const y=108+n*5;
 if(k===0)d+='<path d="M-5 '+y+' Q90 '+(y-32+n*.8)+' 180 '+(y+3)+' T370 '+(y-13)+'"/>';
 if(k===1)d+='<path d="M'+(30+n*8)+' 280 C410 140 0 130 '+(70+n*7)+' -10"/>';
 if(k===2)d+='<ellipse cx="'+(181+n*.8)+'" cy="'+(145+n*.8)+'" rx="'+(6+n*6)+'" ry="'+(3+n*2.8)+'"/>';
 }
 return '<svg viewBox="0 0 360 270" aria-hidden="true"><rect width="360" height="270" fill="'+['#e3e9df','#eee1cf','#244c49'][k]+'"/><circle cx="'+[249,76,188][k]+'" cy="'+[61,75,109][k]+'" r="22" fill="'+(k===2?'#efd7ac':'#b55539')+'"/><g fill="none" stroke="'+['#35655f','#91472e','#b5d1be'][k]+'" stroke-width="1.1">'+d+'</g></svg>';
}
archive.forEach(({title,photo},i)=>{
 const b=make('button','');
 if(photo){const img=new Image();img.src=photo;img.alt='';b.append(img)}
 else b.innerHTML=sketch(i%3);
 b.append(make('span',title+' ↗'));
 b.onclick=()=>show('Beyond / '+String(i+1).padStart(2,'0'),b.firstElementChild.cloneNode(true),make('h3',title));
 $('.gallery').append(b);
});
function highlight(){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.getAttribute('href')===(location.hash||'#home')))}
window.addEventListener('hashchange',highlight);highlight();
