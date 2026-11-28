'use strict';
const $=id=>document.getElementById(id);
const dishes=[
['entradas','Burrata de temporada','Tomates asados, albahaca y aceite de oliva.',38,'1546069901-ba9599a7e63c'],
['entradas','Bruschetta mediterránea','Pan artesanal, vegetales y hierbas frescas.',28,'1473093295043-cdd812d0e601'],
['principales','Pasta de la casa','Pasta fresca, salsa de temporada y parmesano.',54,'1473093295043-cdd812d0e601'],
['principales','Corte a la brasa','Carne a la parrilla, verduras y salsa de hierbas.',89,'1546833999-b9f581a1996d'],
['principales','Pesca del día','Pescado, cítricos y guarnición de estación.',68,'1467003909585-2f8a72700288'],
['postres','Chocolate artesanal','Postre de cacao con un delicado contraste de texturas.',29,'1563805042-7684c019e1cb']];
function render(category='all'){ $('dishes').innerHTML=dishes.filter(d=>category==='all'||d[0]===category).map(d=>'<article class="dish"><img loading="lazy" src="https://images.unsplash.com/photo-'+d[4]+'?auto=format&fit=crop&w=850&q=80" alt="Fotografía gastronómica ilustrativa"><div class="dish-content"><span class="dish-category">'+d[0]+'</span><div class="dish-meta"><h3>'+d[1]+'</h3><span class="price">S/ '+d[3]+'</span></div><p>'+d[2]+'</p></div></article>').join('')}
render();
document.querySelectorAll('.filters button').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('.filters button').forEach(x=>{x.classList.toggle('active',x===b);x.setAttribute('aria-pressed',String(x===b))});render(b.dataset.category)}));
const limaNow=()=>new Date(Date.now()-5*3600000);
function today(){return limaNow().toISOString().slice(0,10)}
$('date').min=today();$('date').value=today();
function times(){const date=$('date').value;const day=new Date(date+'T00:00:00Z').getUTCDay();const select=$('time');select.replaceChildren();const close=day===0?20:day===5||day===6?23:22;const now=limaNow();if(day!==1&&date>=today()){for(let m=13*60;m<=close*60-60;m+=30){if(date===today()&&m<=now.getUTCHours()*60+now.getUTCMinutes())continue;const time=String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');select.add(new Option(time,time))}}if(!select.options.length){select.add(new Option(day===1?'Cerrado los lunes':'Sin horarios para esta fecha',''));select.setCustomValidity('Selecciona otra fecha.')}else select.setCustomValidity('');$('status').textContent=''}
$('date').addEventListener('change',times);times();
$('booking').addEventListener('submit',e=>{e.preventDefault();if($('date').value<today()||!$('time').value){times();return}const date=new Intl.DateTimeFormat('es-PE',{dateStyle:'long',timeZone:'UTC'}).format(new Date($('date').value+'T00:00:00Z'));$('status').textContent='Simulación completada: '+date+' a las '+$('time').value+', '+$('guests').value+'. No se ha efectuado ninguna reserva real.'});
$('toggle').addEventListener('click',()=>{$('toggle').setAttribute('aria-expanded',String($('nav').classList.toggle('open')))});
$('nav').querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{$('nav').classList.remove('open');$('toggle').setAttribute('aria-expanded','false')}));
document.querySelectorAll('.gallery button').forEach(b=>b.addEventListener('click',()=>{const img=b.querySelector('img');$('large').src=img.src;$('large').alt=img.alt;$('lightbox').showModal()}));
$('close').addEventListener('click',()=>$('lightbox').close());$('lightbox').addEventListener('click',e=>{if(e.target===$('lightbox'))$('lightbox').close()});
