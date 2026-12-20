(() => {'use strict';
const $=q=>document.querySelector(q), $$=q=>Array.from(document.querySelectorAll(q));
const T={ru:{credit:'Концепт B · 2026',edition:'Авторская коллекция · 2026',skip:'Перейти к подборке',navWorks:'Работы',navServices:'Направления',navLabel:'Навигация',tgLabel:'Написать в Telegram: @Afores1',contact:'Связь',eyebrow:'Интерактивный веб · Дизайн · Моушн',heroDesc:'Проектирую сайты и показываю продукты в действии.',film:'Смотреть подборку',drag:'Тяните стену в любую сторону',dragTouch:'Свайп вбок или тяните за крест',dragGrip:'Тяните за крест в любую сторону',list:'Открыть список',wallLabel:'Стена проектов. Перемещайте стрелками, Enter открывает выбранную работу.',openCase:'Открыть работу',caseCard:'Карточка проекта',close:'Закрыть',demoNote:'Самостоятельный демонстрационный прототип. Заявки не отправляются.',seqLabel:'Подборка работ',frame:'Кадр',gallery:'Галерея работ Afores',screenAlt:'Интерфейс демо: ',work:'Работа: '},en:{credit:'Concept B · 2026',edition:'Personal collection · 2026',skip:'Skip to selected work',navWorks:'Work',navServices:'Practice',navLabel:'Navigation',tgLabel:'Message @Afores1 on Telegram',contact:'Contact',eyebrow:'Interactive web · Design · Motion',heroDesc:'I design websites that put the product in your hands.',film:'Watch the selection',drag:'Drag the wall in any direction',dragTouch:'Swipe sideways or drag the grip',dragGrip:'Drag from the grip in any direction',list:'Browse the index',wallLabel:'Project wall. Move with the arrow keys. Press Enter to open the selected work.',openCase:'Open project',caseCard:'Project notes',close:'Close',demoNote:'Independent demonstration prototype. No enquiries are sent.',seqLabel:'Selected works',frame:'Frame',gallery:'Afores work gallery',screenAlt:'Demo interface: ',work:'Project: '}};
const P=[
 {slug:'vista', ru:['Виста','Интерьер · Примерка','Разложите стол, поверните его и проверьте, сколько места останется для прохода.'], en:['Vista','Interiors · Fitting tool','Extend the table, turn it and check how much room is left to walk around it.']},
 {slug:'ab',ru:['АБ Детейлинг','Авто · Конфигуратор','Отметьте фары, зеркала или капот. Выбранные зоны появятся в запросе на защитную плёнку.'],en:['AB Detailing','Automotive · Configurator','Choose the headlights, mirrors or bonnet. The selected panels appear in a paint protection film enquiry.']},
 {slug:'bath',ru:['УДачные','Бани · Подбор визита','Сравните Малую и Большую бани. Укажите дату, гостей и купель, чтобы увидеть готовый запрос.'],en:['Udachnye Baths','Hospitality · Visit planner','Compare the small and large bathhouses. Set a date, party size and plunge pool to preview your enquiry.']},
 {slug:'pdr',ru:['PDR Авто Студия','Авто · Оценка вмятины','Укажите деталь кузова и откройте подсказки для трёх ракурсов: общий вид, под углом и крупно.'],en:['PDR Auto Studio','Automotive · Dent enquiry','Pick the dented panel and open the guide to three photo angles: wide, diagonal and close-up.']},
 {slug:'d108',ru:['Детейлинг 108','Авто · Выбор услуги','Посмотрите, какие элементы кузова защитить плёнкой, и соберите запрос с выбранными зонами.'],en:['Detailing 108','Automotive · Service selector','See which panels can be protected with film and put the selected areas into an enquiry.']},
 {slug:'strokino',ru:['Строкино','Бани · Сценарий отдыха','Выберите два или три часа, укажите гостей и добавьте бассейн с бильярдом в свой сценарий.'],en:['Strokino Bath','Hospitality · Session planner','Choose a two or three hour session, set your party size and add the pool and billiards to your visit.']},
 {slug:'asia-spa',ru:['Азия Тайм Спа','СПА · Планировщик визита','Соберите спа-свидание для двоих: ритуалы, дата, повод и романтическое оформление в одной заявке.'],en:['Asia Time Spa','Spa · Couple visit planner','Plan a 130-minute spa date for two: rituals, preferred time, occasion and romantic decor in one enquiry.']},
 {slug:'beloe-oblako',ru:['Белое Облако Групп','Ремонт · Архитектурный бриф','Выберите маршрут с проектом или с нуля, укажите площадь и отметьте комнаты прямо на плане.'],en:['Beloe Oblako Group','Interiors · Architectural brief','Choose between an existing design or turnkey project, enter the area and click rooms directly on the floor plan.']},
 {slug:'artifact',ru:['ARTIFACT','Десктоп · AI-галерея','Локальная библиотека артов для Windows: мгновенный поиск по тегам и смыслу CLIP, персонажи, дубликаты и EN / RU интерфейс.'],en:['ARTIFACT','Desktop · AI Art Library','Local-first desktop art library for Windows: instant tag & CLIP semantic search, character sets, duplicate review, and EN / RU UI.']},
 {slug:'chrono',ru:['CHRONO // 01','3D · Интерактивные часы','Механический турбийон прямо в браузере без 3D-файлов: три отделки корпуса, живое движение шестерёнок и разбор на семь слоёв.'],en:['CHRONO // 01','3D · Interactive timepiece','Mechanical tourbillon watch built right in the browser with zero external 3D files: three finishes, moving gears and a 7-layer explode view.']},
 {slug:'porsche911',ru:['911 // MULTIVERSE','Авто · 3D-студия','Интерактивный шоурум Porsche 911 Turbo S и GT3 RS: пять визуальных миров, разделение экрана шторкой, буст, свой номер и 4K-постеры.'],en:['911 // MULTIVERSE','Automotive · 3D studio','Interactive Porsche 911 Turbo S & GT3 RS studio: five visual worlds, live split-screen styles, boost flames, custom plate and 4K posters.']}
];
const art=(p,detail=false)=>'assets/work/'+p.slug+(detail?'-detail':'')+'.webp';const dest=p=>p.slug+'/index.html';
let L='ru',currentScene=0,wallReady=false;const mq=window.matchMedia('(prefers-reduced-motion: reduce)'),wantedLang=new URLSearchParams(location.search).get('lang');if(wantedLang==='en')L='en';
const el=(tag,c,txt)=>{const a=document.createElement(tag);if(c)a.className=c;if(txt!==undefined)a.textContent=txt;return a};const txt=(sel,v)=>$(sel).textContent=v;
const sheet=$('#cinema');const cinema=window.makeAforesCinema({P,art,dest,language:()=>L,switchLanguage:lang});
function showCase(i,back){cinema.show(i,back)}function fillSheet(){cinema.refresh()}
const lower=window.makeNoirLower({P,art,open:(i,back)=>showCase(i,back),mq});
const sceneScroll=lower.queue;
$('#toList').addEventListener('click',()=>document.getElementById('all-works').scrollIntoView({behavior:mq.matches?'instant':'smooth'}));
/* Wall renderer: only the sampled camera/object identity is updated in input handlers.
   Each real thumbnail has a baked warm ink print; only a selected cell adds its colour underprint. */
const wall=$('#wall'),field=$('#field'),wallGrip=$('#wallGrip');
const allFrames=[[0, "vista-hero"], [0, "vista-detail"], [1, "ab-hero"], [1, "ab-detail"], [2, "bath-hero"], [2, "bath-detail"], [3, "pdr-hero"], [3, "pdr-detail"], [4, "d108-hero"], [4, "d108-detail"], [5, "strokino-hero"], [5, "strokino-detail"], [6, "asia-spa-hero"], [6, "asia-spa-detail"], [6, "asia-spa-tea"], [6, "asia-spa-heat"], [7, "beloe-oblako-hero"], [7, "beloe-oblako-detail"], [7, "beloe-oblako-stair"], [7, "beloe-oblako-room"], [8, "artifact-hero"], [8, "artifact-detail"], [9, "chrono-hero"], [9, "chrono-detail"], [10, "porsche911-hero"], [10, "porsche911-detail"], [10, "porsche911-ronin"], [0, "vista-room"], [0, "vista-surface"], [1, "auto-zones"], [1, "auto-film"], [4, "auto-interior"], [4, "auto-hero"], [3, "auto-detail"], [3, "auto-optic"], [2, "sauna-sauna"], [2, "sauna-small"], [2, "sauna-steam"], [2, "sauna-water"], [5, "sauna-hot"], [5, "sauna-warm"], [5, "sauna-hero"]].map(([idx,code])=>({idx,code,ink:'assets/wall/'+code+'-k.webp',color:'assets/wall/'+code+'-c.webp'}));
const nicheByProject=['interior','auto','retreat','auto','auto','retreat','retreat','interior','interior','interior','auto'];
const groups=['auto','retreat','interior'].map(n=>allFrames.filter(v=>nicheByProject[v.idx]===n));
const theta=12*Math.PI/180,co=Math.cos(theta),si=Math.sin(theta),mod=(n,m)=>(n%m+m)%m;
let W=310,H=185,cols=1,rows=1,width=0,height=0,gridKey='',pool=[],frame=0,last=0;
let x=0,y=0,vx=0,vy=0,px=0,py=0,tx=0,ty=0;
let enabled=true,held=null,picked=null,wanted=null,selectCentre=false,dragClass=false,geometryDirty=true;
const byElement=new WeakMap();
function tileFor(node){return byElement.get(node?.closest?.('.tile'))||null}
function makeTile(){
 const b=el('button','tile'),f=el('span','tileFrame'),m=el('span','tileMedia'),im=el('img'),lab=el('span','tileCaption'),name=el('span'),no=el('i');
 b.type='button';b.tabIndex=-1;im.alt='';im.decoding='async';im.draggable=false;m.append(im);lab.append(name,no);f.append(m,lab);b.append(f);field.append(b);
 const cell={b,im,name,no,frame:null,worldC:NaN,worldR:NaN,lang:'',idx:-1,release:0};byElement.set(b,cell);return cell;
}
// (C+2R) mod 3 is a proper colouring of the infinite rectangular lattice:
// horizontal neighbours differ by 1, vertical neighbours by 2, including negatives and wrap seams.
function frameAt(C,R){const g=mod(C+2*R,3),items=groups[g];
 const bank=Math.floor((C+2*R)/3),stride=[7,4,3][g];
 return items[mod(bank*stride+R*5+Math.floor(R/3)*2,items.length)]}
function geometry(){
 geometryDirty=false;const w=wall.clientWidth,h=wall.clientHeight;
 if(width===w&&height===h)return;width=w;height=h;
 W=w<700?Math.min(230,w*.54+8):Math.max(275,Math.min(375,w*.239));H=Math.round(W*.617);
 cols=2*(Math.ceil((w*co+h*si)/(2*W))+1)+1;rows=2*(Math.ceil((h*co+w*si)/(2*H))+1)+1;
 const keep=cols*rows;while(pool.length<keep)pool.push(makeTile());while(pool.length>keep){const t=pool.pop();clearTimeout(t.release);t.b.remove()}
 field.style.setProperty('--cw',W+'px');field.style.setProperty('--rh',H+'px');
 for(const t of pool)t.worldC=NaN;
 gridKey='';x=.07*W;y=-.32*H;wanted=null;wallReady=true;
}
function drawWall(){
 if(geometryDirty)geometry();
 const bx=Math.floor(-x/W),by=Math.floor(-y/H);
 field.style.transform='translate3d('+(x+px).toFixed(2)+'px,'+(y+py).toFixed(2)+'px,0)';
 const nextKey=bx+','+by+','+L;
 if(gridKey===nextKey)return;
 gridKey=nextKey;
 const halfC=(cols-1)/2,halfR=(rows-1)/2;
 for(let R=by-halfR;R<=by+halfR;R++)for(let C=bx-halfC;C<=bx+halfC;C++){
  const t=pool[mod(R,rows)*cols+mod(C,cols)],isNew=(t.worldC!==C||t.worldR!==R);
  if(!isNew&&t.lang===L)continue;
  const item=frameAt(C,R),p=P[item.idx];
  if(isNew){
   t.worldC=C;t.worldR=R;t.b.dataset.col=C;t.b.dataset.row=R;
   t.b.style.transform='translate3d('+(C*W-W*.5)+'px,'+(R*H-H*.5)+'px,0)';
   if(item!==t.frame){
    if(wanted===t)wanted=null;
    t.frame=item;t.idx=item.idx;t.b.dataset.project=p.slug;t.b.dataset.niche=nicheByProject[item.idx];t.b.dataset.variant=item.code;
    t.im.src=item.ink;t.no.textContent=String(item.idx+1).padStart(2,'0');
   }
  }
  t.lang=L;t.name.textContent=p[L][0];t.b.setAttribute('aria-label',T[L].openCase+': '+p[L][0]);
 }
}
function nearest(){// invert the tilted plane at a stable right-of-centre selection point; no layout reads
 const sx=width*.18,sy=-height*.055;
 const C=Math.round((co*sx-si*sy-x-px)/W),R=Math.round((si*sx+co*sy-y-py)/H);
 return pool[mod(R,rows)*cols+mod(C,cols)]
}
function renderPick(){
 if(selectCentre){selectCentre=false;wanted=nearest();if(wanted)txt('#wall-status',T[L].work+P[wanted.idx][L][0])}
 if(picked===wanted)return;
 const old=picked;picked=wanted;
 if(old){old.b.classList.remove('bloom');clearTimeout(old.release);old.release=setTimeout(()=>{if(old!==picked)old.b.style.removeProperty('--colour-art')},185)}
 if(picked?.frame){clearTimeout(picked.release);picked.b.style.setProperty('--colour-art','url("'+picked.frame.color+'")');picked.b.classList.add('bloom')}
}
function wallTick(now){
 frame=0;if(!enabled||document.hidden)return;
 const dt=last?Math.max(.35,Math.min(2.4,(now-last)/16.67)):1;last=now;
 if(!held){const f=Math.pow(.9,dt);x+=vx*dt;y+=vy*dt;vx*=f;vy*=f;if(Math.abs(vx)+Math.abs(vy)<.12)vx=vy=0}
 const f=Math.min(1,.21*dt);px+=f*(tx-px);py+=f*(ty-py);if(Math.abs(tx-px)+Math.abs(ty-py)<.08){px=tx;py=ty}
 if(!!held?.drag!==dragClass){dragClass=!!held?.drag;wall.classList.toggle('is-dragging',dragClass)}
 drawWall();renderPick();
 if((!held&&(vx||vy))||px!==tx||py!==ty)requestTick();else last=0;
}
function requestTick(){if(!frame&&enabled&&!document.hidden)frame=requestAnimationFrame(wallTick)}
function wallLayout(){geometryDirty=true;requestTick();sceneScroll()}
wall.addEventListener('pointerover',e=>{if(e.pointerType==='mouse'&&!held){wanted=tileFor(e.target);requestTick()}});
wall.addEventListener('pointerout',e=>{if(!wall.contains(e.relatedTarget)&&!held){wanted=null;tx=ty=0;requestTick()}});
function startDrag(e){
 if(e.button!==0||held||(e.pointerType && !e.isPrimary))return;
 const host=e.currentTarget,grip=host===wallGrip,reservesPage=!grip&&(e.pointerType==='touch'||e.pointerType==='pen');
 const t=grip?null:tileFor(e.target);
 held={id:e.pointerId,host,reservesPage,pageGesture:false,x:e.clientX,y:e.clientY,lastX:e.clientX,lastY:e.clientY,time:e.timeStamp,drag:false,candidate:t};
 vx=vy=tx=ty=0;
 if(t&&!reservesPage)wanted=t;
 // Mouse and the grip own the full gesture. Ordinary touch uses implicit capture;
 // native scroll/pinch cancels it, rather than a JS-emulated page scroll.
 if(!reservesPage)try{host.setPointerCapture(e.pointerId)}catch{}
 requestTick();
}
function moveDrag(e){
 if(!held){if(e.currentTarget===wall&&e.pointerType==='mouse'&&!mq.matches){tx=(e.clientX/Math.max(1,width)-.5)*7;ty=((e.clientY+window.scrollY)/Math.max(1,height)-.5)*5;requestTick()}return}
 if(e.pointerId!==held.id||held.pageGesture)return;
 const h=held,ex=e.clientX,ey=e.clientY,totalX=ex-h.x,totalY=ey-h.y,dt=Math.max(9,e.timeStamp-h.time);
 let dx=ex-h.lastX,dy=ey-h.lastY;
 if(!h.drag&&Math.hypot(totalX,totalY)>6){
  if(h.reservesPage&&Math.abs(totalY)>Math.abs(totalX)){h.pageGesture=true;return}
  h.drag=true;wanted=null;dx=totalX;dy=totalY;
 }
 if(h.drag){const lx=co*dx-si*dy,ly=si*dx+co*dy;x+=lx;y+=ly;vx=Math.max(-48,Math.min(48,.26*vx+.74*lx/dt*16.67));vy=Math.max(-48,Math.min(48,.26*vy+.74*ly/dt*16.67))}
 h.lastX=ex;h.lastY=ey;h.time=e.timeStamp;requestTick();
}
function release(e,cancel=false){
 if(!held||e.pointerId!==held.id)return;
 const h=held;held=null;
 try{if(h.host.hasPointerCapture(e.pointerId))h.host.releasePointerCapture(e.pointerId)}catch{}
 if(mq.matches||e.timeStamp-h.time>120||cancel||h.pageGesture)vx=vy=0;
 if(!cancel&&!h.pageGesture&&!h.drag&&h.candidate&&Math.hypot(e.clientX-h.x,e.clientY-h.y)<8){vx=vy=0;wanted=h.candidate;showCase(h.candidate.idx,wall)}
 requestTick();
}
for(const host of [wall,wallGrip]){
 host.addEventListener('pointerdown',startDrag);
 host.addEventListener('pointermove',moveDrag);
 host.addEventListener('pointerup',e=>release(e));
 host.addEventListener('pointercancel',e=>release(e,true));
 host.addEventListener('lostpointercapture',e=>release(e,true));
}
wall.addEventListener('click',e=>{const t=tileFor(e.target);if(e.detail===0&&t&&!sheet.open)showCase(t.idx,wall)});
wall.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();const t=picked||nearest();if(t)showCase(t.idx,wall);return}
 const a={ArrowLeft:[W,0],ArrowRight:[-W,0],ArrowUp:[0,H],ArrowDown:[0,-H]}[e.key];if(!a)return;e.preventDefault();vx=vy=0;x+=a[0];y+=a[1];selectCentre=true;requestTick();
});wall.addEventListener('focus',()=>{if(!sheet.open){selectCentre=true;requestTick()}});wall.addEventListener('blur',()=>{if(!sheet.open){wanted=null;requestTick()}});
new IntersectionObserver(es=>{enabled=es[0].isIntersecting;if(!enabled){if(frame)cancelAnimationFrame(frame);frame=0;vx=vy=tx=ty=px=py=0;last=0}else requestTick()}).observe(wall);
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(frame)cancelAnimationFrame(frame);frame=0;vx=vy=0;last=0}else requestTick()});
new ResizeObserver(wallLayout).observe(wall);
$('.mobileNav').addEventListener('click',e=>{if(e.target.closest('a'))$('.mobileNav').open=false});window.addEventListener('keydown',e=>{if(e.key==='Escape')$('.mobileNav').open=false});
function lang(lang){if(L!==lang)txt('#wall-status','');L=lang;document.documentElement.lang=L;document.title='AFORES · '+(L==='ru'?'Интерактивный веб':'Interactive web');$$('[data-t]').forEach(n=>n.textContent=T[L][n.dataset.t]);$$('[data-a]').forEach(n=>n.setAttribute('aria-label',T[L][n.dataset.a]));$$('[data-title]').forEach(n=>n.title=T[L][n.dataset.title]);$$('[data-lang]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.lang===L)));lower.language(L);fillSheet();if(wallReady)requestTick();}
window.addEventListener('message',e=>{if(window.parent!==window&&e.source===window.parent&&e.data?.type==='afores:preview-language'&&['ru','en'].includes(e.data.lang))lang(e.data.lang)});
$$('[data-lang]').forEach(b=>b.addEventListener('click',()=>{lang(b.dataset.lang);try{const u=new URL(location.href);u.searchParams.set('lang',L);history.replaceState(null,'',u)}catch{}}));lang(L);wallLayout();
})();
