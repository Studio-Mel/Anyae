/* ANYAE V4: progressive enhancements; never change catalog data or configurator state. */
(()=>{'use strict';
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const desktop=matchMedia('(hover:hover) and (pointer:fine)');
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
const raf=fn=>requestAnimationFrame(fn);
const safe=fn=>{try{fn()}catch(e){console.warn('ANYAE microinteraction:',e)}};
function squash(e){const b=e.target.closest('button,.fbtn,.btn');if(!b||reduce.matches)return;b.classList.remove('micro-squash');void b.offsetWidth;b.classList.add('micro-squash')}
document.addEventListener('click',squash,{passive:true});
document.addEventListener('animationend',e=>{if(e.target.classList?.contains('micro-squash'))e.target.classList.remove('micro-squash')});
function magnetic(){
 if(!desktop.matches||reduce.matches)return;
 $$('.fbtn,.hero a.btn,.cta').slice(0,20).forEach(b=>{
  if(b.dataset.microMag)return;b.dataset.microMag='1';b.classList.add('micro-magnetic');
  b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();const x=(e.clientX-r.left-r.width/2)/r.width*9,y=(e.clientY-r.top-r.height/2)/r.height*9;b.style.transform=`translate(${x}px,${y}px)`});
  b.addEventListener('pointerleave',()=>b.style.transform='');
 });
}
function tabGlide(){
 const wrap=$('#pTabs');if(!wrap)return;
 let bar=$('.micro-tab-indicator',wrap);
 if(!bar){bar=document.createElement('span');bar.className='micro-tab-indicator';bar.setAttribute('aria-hidden','true');wrap.prepend(bar)}
 const update=()=>{if(!bar.isConnected)wrap.prepend(bar);const t=wrap.querySelector('[role=tab][aria-selected=true]')||wrap.querySelector('[role=tab]');if(!t)return;const w=wrap.getBoundingClientRect(),r=t.getBoundingClientRect();bar.style.transform=`translate(${r.left-w.left}px,${r.top-w.top}px)`;bar.style.width=r.width+'px';bar.style.height=r.height+'px'};
 const obs=new MutationObserver(()=>raf(update));obs.observe(wrap,{subtree:true,childList:true,attributes:true,attributeFilter:['class','aria-selected']});
 wrap.addEventListener('click',()=>raf(update));window.addEventListener('resize',update,{passive:true});raf(update);
}
function menuOrigin(){
 const menu=$('#menu'),burger=$('#burger');if(!menu||!burger)return;
 burger.addEventListener('click',()=>{
  const r=burger.getBoundingClientRect(),m=menu.getBoundingClientRect();
  menu.style.setProperty('--menu-origin',`${Math.max(0,Math.min(100,(r.left+r.width/2-m.left)/Math.max(1,m.width)*100))}% 0%`);
  if(!reduce.matches){menu.classList.remove('micro-origin-open');void menu.offsetWidth;menu.classList.add('micro-origin-open')}
 });
}
function tilt(){
 if(!desktop.matches||reduce.matches)return;
 const candidates=$$('.product-card,.prod-card,.p-card,.tile,.anyae-tile,.product');
 candidates.slice(0,35).forEach(card=>{
  if(card.dataset.microTilt)return;card.dataset.microTilt='1';card.classList.add('micro-tilt');
  card.addEventListener('pointermove',e=>{const r=card.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;card.style.setProperty('--ry',(x*3).toFixed(2)+'deg');card.style.setProperty('--rx',(-y*3).toFixed(2)+'deg')});
  card.addEventListener('pointerleave',()=>{card.style.setProperty('--ry','0deg');card.style.setProperty('--rx','0deg')});
 });
}
function skeleton(){
 $$('img').forEach(img=>{
  if(img.complete)return;img.classList.add('micro-skeleton');
  const end=()=>img.classList.remove('micro-skeleton');
  img.addEventListener('load',end,{once:true});img.addEventListener('error',end,{once:true});
 });
}
function setup(){safe(magnetic);safe(tabGlide);safe(menuOrigin);safe(tilt);safe(skeleton);safe(search);safe(hearts)}

/* ---------- Search expand : recherche réelle sur les 16 références (A.CANDLES + A.BIJOUX), rien d'inventé ---------- */
function norm(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase()}
function catalog(){const A=window.ANYAE;if(!A)return[];
 const c=(A.CANDLES||[]).map((x,i)=>({kind:'bougie',i,id:x.id,name:x.name,sub:'Bougie'+(x.specs&&x.specs.pierre?' · '+x.specs.pierre:''),hay:norm([x.name,(x.tags||[]).join(' '),x.desc,x.notes&&[x.notes.tete,x.notes.coeur,x.notes.fond].join(' '),x.specs&&x.specs.pierre].join(' '))}));
 const b=(A.BIJOUX||[]).map((x,i)=>({kind:'bijou',i,id:x.id,cat:x.cat,name:x.name,sub:'Bijou',hay:norm([x.name,x.desc,x.cat].join(' '))}));
 return c.concat(b)}
function openItem(it){
 const want=it.kind==='bougie'?'#bougies':'#bijoux';if(location.hash!==want)location.hash=want;
 let n=0;(function tryPick(){n++;
  if(it.kind==='bijou'){const chip=document.querySelector('#jCats .chip[data-cat="'+it.cat+'"]');if(chip&&chip.getAttribute('aria-pressed')!=='true')chip.click()}
  const ul=document.querySelector(it.kind==='bougie'?'#cThumbs':'#jThumbs');const btn=ul&&[...ul.querySelectorAll('.thumb')].find(b=>(b.querySelector('.nm')||b).textContent.trim()===it.name);
  const h2=document.querySelector((it.kind==='bougie'?'#cInfo':'#jInfo')+' h2');
  if(btn&&n>2&&h2&&h2.textContent.trim().startsWith(it.name)&&btn.getAttribute('aria-current')==='true'){const st=document.querySelector(it.kind==='bougie'?'#cStage':'#jStage');st&&st.scrollIntoView({block:'center',behavior:reduce.matches?'auto':'smooth'});return}
  if(btn&&n>2)btn.click();
  if(n<40)setTimeout(tryPick,200)})()}
function search(){
 const top=$('.top .wrap'),burger=$('#burger');if(!top||!burger||$('#sx'))return;
 const box=document.createElement('div');box.className='sx';box.id='sx';
 box.innerHTML='<button class="sx-btn" type="button" aria-expanded="false" aria-controls="sxPanel" aria-label="Rechercher une création"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="M15.5 15.5 21 21"/></svg></button>'+
  '<div class="sx-panel" id="sxPanel" hidden><label class="sr" for="sxIn">Rechercher parmi nos créations</label>'+
  '<input id="sxIn" type="search" autocomplete="off" enterkeyhint="search" placeholder="Bougie, pierre, senteur…" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="sxList">'+
  '<ul id="sxList" role="listbox" aria-label="Résultats"></ul><p class="sx-note" id="sxNote" aria-live="polite"></p></div>';
 top.insertBefore(box,burger);
 const btn=$('.sx-btn',box),panel=$('#sxPanel'),inp=$('#sxIn'),list=$('#sxList'),note=$('#sxNote');let items=[],cur=-1;
 function render(){const q=norm(inp.value.trim());const all=catalog();const fav=favs();
  items=q?all.filter(x=>q.split(/\s+/).every(w=>x.hay.includes(w))).slice(0,8):all.filter(x=>fav.includes(x.kind+':'+x.id)).slice(0,8);
  list.innerHTML='';cur=-1;
  items.forEach((x,k)=>{const li=document.createElement('li');li.id='sxo'+k;li.setAttribute('role','option');li.setAttribute('aria-selected','false');li.innerHTML='<span class="sx-n"></span><span class="sx-s"></span>';li.firstChild.textContent=x.name;li.lastChild.textContent=x.sub;li.addEventListener('click',()=>choose(k));list.appendChild(li)});
  inp.setAttribute('aria-expanded',String(items.length>0));
  note.textContent=q?(items.length?items.length+' résultat'+(items.length>1?'s':''):'Aucune création ne correspond. Essayez une senteur ou une pierre.'):(items.length?'Vos favoris (enregistrés sur cet appareil)':'Tapez un nom, une senteur ou une pierre. Vos favoris apparaîtront ici.')}
 function hi(k){[...list.children].forEach((li,j)=>li.setAttribute('aria-selected',String(j===k)));cur=k;if(k>=0){inp.setAttribute('aria-activedescendant','sxo'+k);list.children[k].scrollIntoView({block:'nearest'})}else inp.removeAttribute('aria-activedescendant')}
 function choose(k){const it=items[k];if(!it)return;close();openItem(it)}
 function open(){panel.hidden=false;box.classList.add('open');btn.setAttribute('aria-expanded','true');render();inp.focus()}
 function close(){box.classList.remove('open');btn.setAttribute('aria-expanded','false');panel.hidden=true;inp.value='';btn.focus({preventScroll:true})}
 btn.addEventListener('click',()=>box.classList.contains('open')?close():open());
 inp.addEventListener('input',render);
 inp.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();hi(Math.min(items.length-1,cur+1))}else if(e.key==='ArrowUp'){e.preventDefault();hi(Math.max(0,cur-1))}else if(e.key==='Enter'){e.preventDefault();choose(cur>=0?cur:0)}else if(e.key==='Escape'){e.preventDefault();close()}});
 document.addEventListener('pointerdown',e=>{if(box.classList.contains('open')&&!box.contains(e.target))close()});
}
/* ---------- Liquid heart : favoris persistants sur l'appareil (localStorage, fonction demandée par la visiteuse, aucune donnée envoyée) ---------- */
const FKEY='anyae-favoris';
function favs(){try{return JSON.parse(localStorage.getItem(FKEY)||'[]')}catch(e){return[]}}
function setFavs(a){try{localStorage.setItem(FKEY,JSON.stringify(a))}catch(e){}}
let hn=0;
function heartBtn(key,name){const b=document.createElement('button');b.type='button';b.className='lheart';const id='lh'+(++hn);
 b.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true"><defs><clipPath id="'+id+'"><path d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></clipPath></defs><g clip-path="url(#'+id+')"><path class="liq" d="M-6 13 q3-2 6 0 t6 0 t6 0 t6 0 t6 0 v20 h-36z"/></g><path class="ol" d="M12 20.5s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 2.7c0 5.6-7.5 10.2-7.5 10.2z"/></svg><span class="sr"></span>';
 const sync=()=>{const on=favs().includes(key);b.setAttribute('aria-pressed',String(on));b.setAttribute('aria-label',(on?'Retirer ':'Ajouter ')+name+(on?' des favoris':' aux favoris'))};
 b.addEventListener('click',()=>{const a=favs();const k=a.indexOf(key);if(k>=0)a.splice(k,1);else a.push(key);setFavs(a);sync();b.classList.remove('pop');void b.offsetWidth;b.classList.add('pop');const sr=b.querySelector('.sr');sr.setAttribute('aria-live','polite');sr.textContent=k>=0?'Retiré des favoris':'Ajouté aux favoris'});
 sync();return b}
function hearts(){const A=window.ANYAE;if(!A)return;
 const hook=(sel,kind,list,attr)=>{const box=$(sel);if(!box)return;
  const put=()=>{const h2=box.querySelector('h2');if(!h2||h2.querySelector('.lheart'))return;const name=h2.textContent.trim();const it=(list()||[]).find(x=>x.name===name);if(!it)return;h2.classList.add('has-heart');h2.appendChild(heartBtn(kind+':'+it.id,it.name))};
  new MutationObserver(put).observe(box,{childList:true,subtree:true});put()};
 hook('#cInfo','bougie',()=>A.CANDLES);hook('#jInfo','bijou',()=>A.BIJOUX)}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
