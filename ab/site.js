'use strict';
(() => {
  const one = selector => document.querySelector(selector);
  const all = selector => Array.from(document.querySelectorAll(selector));
  const hero = one('#showroom');
  const bar = one('.tabs');
  const tabs = all('[role="tab"]');
  const scenes = tabs.map(tab => document.getElementById(tab.getAttribute('aria-controls')));
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const ticket = one('#ticket');
  const names = {hood:'капот',bumper:'передний бампер',lights:'фары',mirrors:'зеркала'};
  const services = {
    film: {label:'Защитная плёнка', copy:'Оклейка передней части автомобиля. Отдельно можно выбрать капот, бампер, фары и зеркала.', prompt:'Выбрать зоны'},
    polish: {label:'Полировка', copy:'Кузов или фары? Укажите деталь и расскажите, где заметны царапины или потускнел лак.', prompt:'Уточнить стоимость', ask:'полировку кузова или фар'},
    care: {label:'Химчистка', copy:'Сиденья, ковролин или весь салон. Уточните в заявке, какие поверхности нужно очистить.', prompt:'Уточнить стоимость', ask:'химчистку салона'}
  };
  const quotes = [
    ['«Заполировали царапину на кузове. Отполировали фары.»','Вячеслав Т. · Полировка · 25 июня'],
    ['«…мастера работают на совесть: не пропускают ни одного угла.»','Кира И. · Химчистка · 25 октября'],
    ['«Отношение к деталям на высшем уровне.»','Ольга Т. · Мойка днища · 19 июля']
  ];
  let active=0, review=0, selected='film', viewed='film';
  let cleanup, pending=0;
  const picked = new Set();
  function alignPill(animated=true) {
    const link=tabs[active];
    bar.classList.toggle('moving', animated && !motion.matches);
    bar.style.setProperty('--pillX',link.offsetLeft+'px');
    bar.style.setProperty('--pillW',link.offsetWidth+'px');
  }
  function queueResize() {
    cancelAnimationFrame(pending);
    pending=requestAnimationFrame(() => {alignPill(false);pending=0});
  }
  window.addEventListener('resize',queueResize,{passive:true});
  document.fonts.ready.then(queueResize);
  function cleanupScenes(){
    scenes.forEach(s=>s.classList.remove('outgoing','entering'));
  }
  function openScene(index, focus=false, remember=true) {
    if(index<0||index>=scenes.length||ticket.open) return;
    if(index===active) { if(focus) tabs[index].focus({preventScroll:true}); return; }
    clearTimeout(cleanup);
    cleanupScenes();
    const previous=active,old=scenes[previous],next=scenes[index];
    const restoreFocus=focus||old.contains(document.activeElement);
    hero.style.setProperty('--dx',index>previous?1:-1);
    active=index;
    hero.dataset.current=next.id;
    if(remember && location.hash!=='#'+next.id) {
      // Храним только активный раздел. Модель и заметка не попадают в адрес или хранилище.
      try{history.pushState(null,'','#'+next.id)}catch{location.hash=next.id}
    }
    tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(index===i));tab.tabIndex=i===index?0:-1});
    if(restoreFocus)tabs[index].focus({preventScroll:true});
    old.inert=true;
    old.setAttribute('aria-hidden','true');
    old.classList.remove('current');
    next.inert=false;
    next.setAttribute('aria-hidden','false');
    next.classList.add('current');
    if(!motion.matches){
      old.classList.add('outgoing');
      next.classList.add('entering');
      cleanup=setTimeout(cleanupScenes,820);
    }
    one('#next span').textContent=index===3?'В начало':'Далее';
    if(index===3) updateDraft();
    if(index===2&&selected==='film') showService('film');
    alignPill();
  }
  function show(id){openScene(scenes.findIndex(s=>s.id===id))}
  tabs.forEach((t,index)=>t.onclick=()=>openScene(index));
  one('#next').onclick=()=>openScene((active+1)%tabs.length);
  all('[data-go]').forEach(b=>b.onclick=()=>{
    if(b.dataset.go==='zones'||b.closest('#zones'))selected='film';
    show(b.dataset.go);
  });
  document.addEventListener('keydown',e=>{
    if(e.defaultPrevented||ticket.open||e.altKey||e.shiftKey||e.metaKey||e.ctrlKey||e.target.matches('input,textarea,select,[contenteditable=true]'))return;
    if(e.target.closest('.review')&&['ArrowLeft','ArrowRight'].includes(e.key)) {
      rotateReview(e.key==='ArrowRight'?1:-1);e.preventDefault();return;
    }
    const navKeys={ArrowRight:(active+1)%4,ArrowLeft:(active+3)%4,Home:0,End:3};
    if(Object.hasOwn(navKeys,e.key)){e.preventDefault();openScene(navKeys[e.key],true)}
  });
  // Горизонтальные жесты распознаём лишь после доминирующего смещения.
  const main=one('main');
  let drag=null, blockUntil=0;
  function resetDrag(){drag=null}
  main.addEventListener('pointerdown',e=>{
    if(!e.isPrimary){resetDrag();return}
    if(e.pointerType==='mouse'||ticket.open||e.target.closest('input,textarea,dialog,select,[contenteditable=true]'))return;
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,when:e.timeStamp,horizontal:false};
  },{passive:true});
  main.addEventListener('pointermove',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(Math.abs(dy)>12 && Math.abs(dy)>Math.abs(dx)*.93){resetDrag();return}
    if(Math.abs(dx)>12&&Math.abs(dx)>1.3*Math.abs(dy))drag.horizontal=true;
  },{passive:true});
  main.addEventListener('pointercancel',resetDrag);
  main.addEventListener('pointerup',e=>{
    if(!drag||e.pointerId!==drag.id)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y,dt=Math.max(e.timeStamp-drag.when,1);
    const horizontal=drag.horizontal||Math.abs(dx)>34;resetDrag();
    if(!horizontal||Math.abs(dx)<=1.4*Math.abs(dy))return;
    if(Math.abs(dx)>Math.min(innerWidth*.16,72)||(Math.abs(dx)>30&&Math.abs(dx)/dt>.45)){
      blockUntil=performance.now()+240;
      openScene(active+(dx<0?1:-1));
    }
  });
  main.addEventListener('click',e=>{
    if(performance.now()<blockUntil&&e.detail!==0){e.stopImmediatePropagation();e.preventDefault()}
  },true);
  function nameList(array){
    if(array.length<2)return array.join('');
    return array.slice(0,-1).join(', ')+' и '+array.at(-1);
  }
  const clean = input => input.trim().replace(/\s+/gu,' ');
  const sentence = text => text && (!/[.?!…]$/.test(text)?text+'.':text);
  function updateDraft(){
    const items=Array.from(picked,k=>names[k]);
    const vehicle=clean(one('#model').value);
    const note=clean(one('#comment').value);
    let intent,subject;
    if(selected==='film'){
      subject=items.length?'Оклейка: '+items.join(', '):'Подбор защитной плёнки';
      intent=items.length?'Хочу оклеить плёнкой '+nameList(items)+'.':'Хочу подобрать защитную плёнку для передней части автомобиля.';
    }else{
      subject=services[selected].label;
      intent='Хочу уточнить цену на '+services[selected].ask+'.';
    }
    one('#scope').textContent=subject;
    one('#sample').textContent=['Здравствуйте!',vehicle?sentence('Машина: '+vehicle):'',intent,sentence(note),'Сколько это будет стоить и когда можно подъехать?'].filter(Boolean).join(' ');
  }
  function draw(){
    const number=picked.size;
    for(const node of all('[data-zone],[data-part]')){
      const pressed=picked.has(node.dataset.zone||node.dataset.part);
      node.setAttribute('aria-pressed',String(pressed));
      node.querySelector('use').setAttribute('href',pressed?'#check':'#plus');
    }
    all('[data-tint]').forEach(p=>p.classList.toggle('is-on',picked.has(p.dataset.tint)));
    one('#zones').style.setProperty('--lights',number*.25);
    one('#quantity').textContent='Выбрано '+number+' из 4';
    one('#clear').disabled=!number;
    updateDraft();
  }
  for(const node of all('[data-zone],[data-part]')){
    const key=node.dataset.zone||node.dataset.part;
    const path=one('[data-tint="'+key+'"]');
    node.onclick=()=>{selected='film';picked.has(key)?picked.delete(key):picked.add(key);draw()};
    node.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')path.classList.add('hover')});
    node.addEventListener('pointerleave',()=>path.classList.remove('hover'));
    node.addEventListener('focus',()=>{if(node.matches(':focus-visible'))path.classList.add('hover')});
    node.addEventListener('blur',()=>path.classList.remove('hover'));
  }
  one('#clear').onclick=()=>{selected='film';picked.clear();draw()};
  function showService(key){
    viewed=key;
    for(const node of all('[data-service]'))node.setAttribute('aria-pressed',String(node.dataset.service===viewed));
    for(const img of all('[data-photo]'))img.classList.toggle('shown',img.dataset.photo===viewed);
    one('#details').textContent=services[viewed].copy;
    one('#selectService span').textContent=services[viewed].prompt;
  }
  all('[data-service]').forEach(el=>el.onclick=()=>{
    showService(el.dataset.service);
    selected=viewed;
    updateDraft();
  });
  one('#selectService').onclick=()=>{selected=viewed;show(viewed==='film'?'zones':'contact')};
  function rotateReview(delta) {
    review=(review+delta+quotes.length)%quotes.length;
    const box=one('#opinion');
    box.classList.remove('revealing');
    box.querySelector('blockquote').textContent=quotes[review][0];
    box.querySelector('figcaption').textContent=quotes[review][1];
    if(!motion.matches)requestAnimationFrame(()=>box.classList.add('revealing'));
  }
  one('#prevReview').onclick=()=>rotateReview(-1);
  one('#nextReview').onclick=()=>rotateReview(1);
  one('#edit').onclick=()=>show(selected==='film'?'zones':'services');
  one('#model').addEventListener('input',updateDraft);
  one('#comment').addEventListener('input',updateDraft);
  one('#requestForm').addEventListener('submit',e=>{
    e.preventDefault(); updateDraft();
    window.previewRequest(e.submitter?.id==='messenger',one('#sample').textContent);
  });
  function route(){
    const index=scenes.findIndex(s=>s.id===location.hash.slice(1));
    if(ticket.open)ticket.close();
    openScene(index===-1?0:index,false,false);
  }
  window.addEventListener('hashchange',route);
  draw();route();alignPill(false);
})();

