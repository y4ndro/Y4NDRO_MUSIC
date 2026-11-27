const phone='525582104381';
function whatsapp(service=''){return 'https://wa.me/'+phone+'?text='+encodeURIComponent(service?'Hola, me interesa el servicio/paquete de '+service+'. ¿Podemos hablar de mi proyecto?':'Hola, me interesa trabajar en un proyecto musical con Y4NDRO.');}
function wireLinks(){document.querySelectorAll('[data-wa]').forEach(a=>{a.href=whatsapp(a.dataset.service);a.target='_blank';a.rel='noopener noreferrer';});}
const packages={
 full:[['Prime','$4,000','Beat personalizado, grabación de 2 horas, mezcla y masterización.'],['Artist','$13,000','4 beats personalizados, grabación de 8 horas, mezcla y masterización de 4 canciones.'],['Album','Cotizar','8 o más canciones. Cotización por WhatsApp.'],['Personalizado','Cotizar','Un paquete adaptado al número de canciones y necesidades de tu proyecto.']],
 beats:[['Starter','$3,000','3 beats personalizados.'],['Creator','$4,800','5 beats personalizados.'],['Ultra','Cotizar','Más de 5 beats personalizados.']],
 mix:[['Single','$1,800','Mezcla y masterización de una canción.'],['EP','$5,000','Mezcla y masterización de 3 canciones.'],['LP','$8,000','Mezcla y masterización de 5 canciones.']]
};
const packageList=document.getElementById('packages');
function renderPackages(category){
 packageList.replaceChildren();
 packages[category].forEach(([title,price,desc],index)=>{
  const card=document.createElement('article');
  card.innerHTML='<span class="number">0'+(index+1)+'</span><h3></h3><div class="price"></div><p></p><a class="button ghost" data-wa>Elegir paquete ↗</a>';
  card.querySelector('h3').textContent=title;
  card.querySelector('.price').textContent=price;
  if(price.startsWith('$')){const small=document.createElement('small');small.textContent=' MXN';card.querySelector('.price').append(small);}
  card.querySelector('p').textContent=desc;
  card.querySelector('a').dataset.service=title;
  packageList.append(card);
 });
 wireLinks();
}
document.querySelectorAll('.tab').forEach(button=>button.addEventListener('click',()=>{
 document.querySelectorAll('.tab').forEach(tab=>{tab.classList.toggle('active',tab===button);tab.setAttribute('aria-pressed',String(tab===button));});
 renderPackages(button.dataset.category);
}));
renderPackages('full');
const trackList=document.getElementById('tracks');
const tracks=window.Y4NDRO_TRACKS||[];
if(tracks.length){
 trackList.replaceChildren();
 tracks.forEach((track,index)=>{
  const row=document.createElement('div');row.className='track';
  const title=document.createElement('div');title.className='track-name';title.textContent=String(index+1).padStart(2,'0')+' / '+track.title;
  const player=document.createElement('audio');player.controls=true;player.preload='none';player.src=track.src;player.setAttribute('aria-label','Escuchar '+track.title);
  player.addEventListener('play',()=>document.querySelectorAll('audio').forEach(other=>{if(other!==player)other.pause();}));
  player.addEventListener('error',()=>{if(!row.querySelector('.audio-error')){const p=document.createElement('p');p.className='audio-error';p.textContent='No se pudo reproducir este archivo.';row.append(p);}});
  row.append(title,player);trackList.append(row);
 });
}
const menu=document.querySelector('.menu'),nav=document.querySelector('#navlinks');
menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false');}));
document.getElementById('year').textContent=new Date().getFullYear();
