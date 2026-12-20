/* Afores / cutroom, practice, visual archive. No external runtime. */
'use strict';
window.makeNoirLower = function({P,art,open,mq}) {
const one=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),card=(t,c,content)=>{const a=document.createElement(t);if(c)a.className=c;if(content!==undefined)a.textContent=content;return a}, num=n=>String(n).padStart(2,'0'),cap=(x,lo=0,hi=1)=>Math.max(lo,Math.min(hi,x)), smooth=x=>x*x*(3-2*x);
const phrase={
 ru:{selection:'Избранные работы',reel:'Три интерфейса',nextPractice:'К направлениям ↓',open:'Открыть работу ↗',part:'Фрагмент интерфейса',detail:'Фрагмент',studio:'Практика студии',what:'Что я делаю',practiceIntro:'Четыре способа превратить идею в вещь, которой можно пользоваться.',index:'Визуальный архив',allWorks:'Все работы',shown:'в подборке',filterHelp:'Фильтр работ',see:'Открыть',contactK:'Связь',availability:'Открыт к новым проектам · 2026',connect1:'Обсудим',connect2:'проект',brief:'Сайты, интерактивные интерфейсы и моушн — от первого прототипа до запуска. Напишите в Telegram, отвечу лично.',telegramLabel:'Написать @Afores1 в Telegram',directReply:'Отвечаю лично',writeTg:'Написать в Telegram',lineNote:'Прямой Telegram · без менеджеров и анкет',formatsLabel:'Форматы работы',formatWeb:'Сайты',formatUI:'Интерфейсы',formatMotion:'Моушн / Reels',formatRedesign:'Редизайн',copyHandle:'Скопировать @Afores1',copy:'Скопировать',copied:'Скопировано',copyManual:'Выделите @Afores1',elsewhere:'На других площадках',backUp:'Наверх ↑',includes:'Что входит',result:'На выходе',sample:'Этюд',serviceLabel:'Направление',archivePreview:'Посмотреть работу'},
 en:{selection:'Selected work',reel:'Three interfaces',nextPractice:'To practice ↓',open:'Open project ↗',part:'Interface detail',detail:'Detail',studio:'Studio practice',what:'What I do',practiceIntro:'Four ways to turn an idea into something you can actually use.',index:'Visual archive',allWorks:'All work',shown:'in view',filterHelp:'Filter work',see:'Open',contactK:'Contact',availability:'Open to new projects · 2026',connect1:'Start a',connect2:'project',brief:'Websites, interactive interfaces and motion — from first prototype to launch. Message me on Telegram directly.',telegramLabel:'Message @Afores1 on Telegram',directReply:'Direct reply',writeTg:'Message on Telegram',lineNote:'Direct Telegram · no account managers or forms',formatsLabel:'Project formats',formatWeb:'Websites',formatUI:'Interfaces',formatMotion:'Motion / Reels',formatRedesign:'Redesign',copyHandle:'Copy @Afores1',copy:'Copy',copied:'Copied',copyManual:'Select @Afores1',elsewhere:'Other platforms',backUp:'Back to top ↑',includes:'In the work',result:'What you get',sample:'Study',serviceLabel:'Practice',archivePreview:'View project'}
};
const idxs=[0,1,2],focus={
 ru:[
 ['Проверить проход, пока стол ещё не в комнате.','Точная примерка','Поворот и раскладка'],
 ['Выбрать детали кузова и сразу увидеть их в заявке.','Карта защиты','Выбор зон'],
 ['Сложить свой визит из бани, купели и времени.','Сценарий визита','Выбор купели']],
 en:[
 ['Check the clearance before the table enters the room.','Room fitting','Turn and extend'],
 ['Pick body panels and carry that choice into the enquiry.','Protection map','Panel selection'],
 ['Build a visit around the bathhouse, pool and time.','Visit planner','Pool selection']]
};
const practices={
 ru:[
 ['Интерактивные сайты и лендинги','Покажем продукт в движении, не пряча действие за красивым первым экраном.','Композиция, кастомные анимации, адаптив, путь до заявки.','Лендинг, готовый к запуску.','Веб / композиция'],
 ['Веб-приложения и инструменты для бизнеса','Сделаем выбор услуги или расчёт понятным до звонка.','Конфигуратор, калькулятор, кабинет или внутренний сервис.','Рабочий интерфейс для клиента или команды.','Интерфейс / логика'],
 ['Моушн, продающие Reels и визуал','Сначала покажем продукт в действии. Потом дадим причину смотреть дальше.','Сценарий, монтаж в ритм, титры и графика.','Ролик или серия креативов под площадку.','Моушн / ритм'],
 ['Редизайн и AI-прототипы под ключ','Сначала проверим сценарий на живом прототипе, потом доведём выбранную версию.','Разбор текущего сайта, прототип, интерфейс и адаптив.','От тестовой версии до готового запуска.','Прототип / запуск']],
 en:[
 ['Interactive websites & landing pages','Show the product in motion without hiding the next step behind the hero.','Composition, custom motion, responsive layouts and the path to enquiry.','A landing page ready to launch.','Web / composition'],
 ['Web apps & business tools','Make a service choice or a quote clear before anyone needs to call.','Configurators, calculators, client portals and internal tools.','A working interface for your customer or team.','Interface / logic'],
 ['Motion, selling Reels & visual production','Put the product in action first. Give the viewer a reason to keep watching.','A script, rhythmic cuts, titles and motion graphics.','A finished film or a series of platform-ready creatives.','Motion / rhythm'],
 ['Redesigns & turnkey AI prototypes','Try a working prototype first, then take the chosen direction to launch.','Review the current site, prototype the flow, design and adapt it.','A tested prototype through to a finished launch.','Prototype / launch']]
};
const facets={ru:['Все','Интерфейсы','Авто','Отдых','Интерьер'],en:['All','Interfaces','Automotive','Retreats','Interiors']};
const marks=[[1,4],[1,2],[3],[1,2],[2],[3],[1,3],[1,4],[1],[1],[1,2]];
const tags={ru:[['2D-примерка','Габариты'],['Зоны плёнки','Запрос'],['Подбор бани','Визит'],['Гид по фото','Выбор детали'],['Пакеты оклейки','Зоны'],['Длительность','Гости'],['Спа-свидание','Оформление'],['CAD-план','Маршрут'],['AI + CLIP','Windows · GitHub'],['3D-турбийон','7 слоёв'],['5 миров · 3D','4K-постеры']],en:[['2D fitting','Clearance'],['Film zones','Enquiry'],['Bath selection','Visit'],['Photo guide','Panel choice'],['Film packages','Zones'],['Session length','Guests'],['Spa date','Add-ons'],['CAD plan','Brief flow'],['AI + CLIP','Windows · GitHub'],['3D tourbillon','7 layers'],['5 worlds · 3D','4K posters']]};
const shades=['#9c745a','#b04156','#5b8a85'];
const seq=one('#chapters'),stage=one('#screen'),film=one('#cutFrames'),reelExit=one('.cut-rail a'),garden=one('.garden'),tint=one('.cut-tint'),desktop=matchMedia('(min-width: 760px)'),lowHeight=matchMedia('(max-height: 520px)'),fine=matchMedia('(hover: hover) and (pointer: fine)');
const lighting=shades.map(col=>{const el=card('i');el.style.setProperty('--tone',col);tint.append(el);return el});
let lang='ru',service=0,filter=0,preview=0,drawn=-1,lastPaint=-9,start=0,range=1,stickyH=0,measured=false,progress=0,target=0,raf=0,prevTime=0,active=false,tiltX=0,tiltY=0,wantTiltX=0,wantTiltY=0,cards=[],reelDirty=true,copyTimer,linearStops=[];
// Only collapse sticky choreography when viewport height is physically too short to stage it.
const linearMode=()=>lowHeight.matches;
function ink(node,value){node.style.opacity=value;const hit=value>.12?'auto':'none';if(node.style.pointerEvents!==hit)node.style.pointerEvents=hit}
const snap=(img,p,detail=false)=>{img.src=art(p,detail);img.alt='';img.decoding='async';img.draggable=false;return img};
function renderCuts(){
 cards=[];film.replaceChildren();idxs.forEach((id,j)=>{
  const p=P[id],c=card('article','cut');c.dataset.case=p.slug;c.style.setProperty('--tone',shades[j]);
  const cp=card('div','cut-copy'),superline=card('div','cut-tag mask-line'),tag=card('span',null,p[lang][1]),h=card('h3','mask-line'),title=card('span',null,p[lang][0]),lead=card('p','cut-lead mask-line'),line=card('span',null,focus[lang][j][0]),buttonClip=card('div','mask-action'),action=card('button','visit-button',phrase[lang].open);
  superline.append(tag);h.append(title);lead.append(line);action.type='button';action.setAttribute('aria-label',phrase[lang].open+' '+p[lang][0]);
  const show=()=>open(id,action.tabIndex===0?action:reelExit);
  action.onclick=show;action.onmousedown=e=>{if(action.tabIndex<0)e.preventDefault()};buttonClip.append(action);cp.append(superline,h,lead,buttonClip);
  const scene=card('div','cut-scene'),tilt=card('div','cut-tilt'),plate=card('div','cut-plate');plate.setAttribute('aria-hidden','true');plate.onclick=show;
  const main=snap(card('img','plate-image'),p),shine=card('span','plate-light'),bottom=card('span','film-caption');bottom.append(card('span',null,'AF / '+num(j+1)),card('span',null,focus[lang][j][1]));plate.append(main,shine,bottom);
  const inset=card('div','cut-inset'),insetInner=card('div','cut-inset-inner');inset.setAttribute('aria-hidden','true');inset.onclick=show;insetInner.append(snap(card('img'),p,true),card('span',null,focus[lang][j][2]));inset.append(insetInner);tilt.append(plate);scene.append(tilt,inset);c.append(cp,scene);film.append(c);
  cards.push({c,parts:[tag,title,line,action],action,tilt,main,shine,inset,insetInner,plate,visible:null});
 });drawn=-1;lastPaint=-9;reelDirty=true;measure(true);queue()
}
function position(y){
 if(linearMode()&&linearStops.length===idxs.length){const aim=y+innerHeight*.45;return Math.max(0,linearStops.filter((v,j)=>j>0&&aim>=v).length)}
 if(y<start){
  const approach=cap((y-(start-stickyH*.65))/(stickyH*.65));
  return -0.55*(1-approach);
 }
 return cap((y-start)/range)*2;
}
function measure(force=false){start=seq.getBoundingClientRect().top+scrollY;stickyH=Math.max(1,stage.clientHeight);range=Math.max(1,seq.offsetHeight-stickyH);linearStops=linearMode()?cards.map(x=>scrollY+x.c.getBoundingClientRect().top):[];target=position(scrollY);if(force||!measured)progress=target;measured=true}
function queue(){if(document.hidden||raf)return;raf=requestAnimationFrame(frame)}
function sceneScroll(){if(!measured)return;const y=scrollY;target=position(y);if(active||y>=start-stickyH-140&&y<=start+range+stickyH+140)queue();}
function frame(time){
 raf=0;if(!measured||!cards.length)return;target=position(scrollY);const delta=prevTime?Math.min(time-prevTime,60):16;prevTime=time;const k=1-Math.exp(-delta/68);
 if(linearMode()){progress=target;tiltX=tiltY=wantTiltX=wantTiltY=0;}else{progress+=k*(target-progress);tiltX+=k*(wantTiltX-tiltX);tiltY+=k*(wantTiltY-tiltY)}
 if(Math.abs(target-progress)<.0003)progress=target;if(Math.abs(tiltX-wantTiltX)<.01)tiltX=wantTiltX;if(Math.abs(tiltY-wantTiltY)<.01)tiltY=wantTiltY;
 if(reelDirty||progress!==lastPaint){paint(progress);lastPaint=progress;reelDirty=false}
 cards.forEach((v,i)=>{
  if(i===drawn&&!linearMode()&&fine.matches){
   v.tilt.style.transform='perspective(1100px) rotateY('+tiltX.toFixed(2)+'deg) rotateX('+tiltY.toFixed(2)+'deg)';
   v.shine.style.transform='translate3d('+(tiltX*8).toFixed(2)+'%,'+(-tiltY*6).toFixed(2)+'%,0)';
   v.insetInner.style.transform='translate3d('+(tiltX*2.4).toFixed(2)+'px,'+(-tiltY*2.1).toFixed(2)+'px,0)';
  }else if(v.tilt.style.transform){
   v.tilt.style.transform='';v.shine.style.transform='';v.insetInner.style.transform='';
  }
 });
 if(active&&(progress!==target||tiltX!==wantTiltX||tiltY!==wantTiltY))queue();else prevTime=0;
}
function paint(v){
 const linear=linearMode(),vc=cap(v,0,2),selected=Math.min(2,Math.max(0,Math.round(vc)));seq.classList.toggle('cut-linear',linear);
 if(linear){
  for(const x of cards){
   x.action.tabIndex=0;x.c.removeAttribute('aria-hidden');x.c.style.removeProperty('visibility');x.c.style.removeProperty('z-index');x.visible=null;
   for(const node of [x.plate,x.main,x.inset,x.insetInner,x.tilt,x.shine,...x.parts]){node.style.removeProperty('transform');node.style.removeProperty('opacity');node.style.removeProperty('clip-path');node.style.removeProperty('pointer-events')}
  }
  garden.style.removeProperty('transform');tint.style.removeProperty('transform');lighting.forEach(n=>n.style.removeProperty('opacity'));
 }else{
  const changing=selected!==drawn||reelDirty;
  const moveFocus=changing&&cards.some((x,j)=>j!==selected&&x.action===document.activeElement);
  garden.style.transform='translate3d(0,'+(-1.6-vc*3.8).toFixed(3)+'%,0) scale('+(1.10+vc*.03).toFixed(4)+')';
  tint.style.transform='translate3d('+(vc*3.4-3.2).toFixed(2)+'%,'+(-vc*2.1).toFixed(2)+'%,0)';
  lighting.forEach((n,j)=>{n.style.opacity=String(Math.max(0,1-Math.abs(vc-j)))});
  cards.forEach((x,j)=>{
   const d=v-j,visible=Math.abs(d)<1.02;
   if(visible!==x.visible){x.c.style.visibility=visible?'visible':'hidden';x.c.style.zIndex=String(2+j);x.visible=visible}
   if(!visible)return;
   const incoming=d<0,i=cap(-d,0,1),o=cap(d,0,1),arrive=1-i,n=val=>Number(val.toFixed(4));
   const iEase=smooth(i),oEase=smooth(o);
   // Main plate: pronounced 3D kinetic sweep-in from right-below, receding upward on exit.
   const px=17*iEase-8*oEase,py=24*iEase-21*oEase,sc=1-.15*iEase-.12*oEase,ry=-15*iEase+7*oEase,rz=2.6*iEase-1.8*oEase,rx=5*iEase+7*oEase;
   x.plate.style.transform='perspective(1200px) translate3d('+n(px)+'vw,'+n(py)+'vh,0) scale('+n(sc)+') rotateY('+n(ry)+'deg) rotateX('+n(rx)+'deg) rotateZ('+n(rz)+'deg)';
   ink(x.plate,n(incoming?smooth(cap((arrive-.04)*1.45)):1-smooth(cap((o-.06)/.72))));
   const clipIn=j===0&&incoming?0:iEase;
   x.plate.style.clipPath=clipIn>0.002?'inset('+n(clipIn*14)+'% '+n(clipIn*3)+'% '+n(clipIn*4)+'% '+n(clipIn*46)+'% round '+n(10+clipIn*18)+'px)':'none';
   x.main.style.transform='scale('+n(1.02+.085*Math.abs(d))+') translate3d('+n(-2.4*d)+'%, '+n(-3.2*d)+'%, 0)';
   // Detached secondary detail card: stronger foreground parallax & staggered arrival.
   const lag=smooth(1-cap((arrive-.08)/.92)),lift=smooth(cap(o/.82));
   const ix=96*lag-52*lift,iy=158*lag-148*lift,isc=1-.19*lag-.08*lift,irz=6.2*lag-4.2*lift;
   x.inset.style.transform='translate3d('+n(ix)+'px,'+n(iy)+'px,0) scale('+n(isc)+') rotateZ('+n(irz)+'deg)';
   ink(x.inset,n(incoming?smooth(cap((arrive-.11)/.68)):1-smooth(cap(o/.68))));
   // Staggered editorial copy reveal + directional slide-out.
   x.parts.forEach((node,k)=>{
    const step=incoming?smooth(cap((arrive-.14-k*.052)/.42)):1-smooth(cap((o-k*.035)/.48));
    const shiftY=(incoming?1:-1)*(1-step)*118;
    const shiftX=(incoming?1:-1)*(1-step)*14;
    node.style.transform='translate3d('+n(shiftX)+'px,'+n(shiftY)+'%,0)';
    if(node===x.action)ink(node,n(step));else node.style.opacity=n(step);
   });
  });
  if(changing){
   const current=cards[selected];current.c.removeAttribute('aria-hidden');current.action.tabIndex=0;
   if(moveFocus)current.action.focus({preventScroll:true});
   cards.forEach((x,j)=>{if(j!==selected){x.action.tabIndex=-1;x.c.setAttribute('aria-hidden','true')}});
  }
 }
 if(drawn!==selected){
  drawn=selected;
  const counter=one('#cutNo');
  counter.textContent=num(selected+1);
  counter.animate([{opacity:.35,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)'}],{duration:240,easing:'cubic-bezier(.22,1,.36,1)'});
 }
}
const enter=()=>{wantTiltX=wantTiltY=0;queue()};film.addEventListener('pointermove',ev=>{if(!fine.matches||linearMode()||ev.pointerType!=='mouse')return;const p=ev.target.closest('.cut-scene');if(!p){enter();return}const r=p.getBoundingClientRect();wantTiltX=6*(cap((ev.clientX-r.left)/r.width)-.5);wantTiltY=-5*(cap((ev.clientY-r.top)/r.height)-.5);queue()});film.addEventListener('pointerleave',enter);
new IntersectionObserver(es=>{active=es[0].isIntersecting;if(active){measure(true);queue()}else{wantTiltX=wantTiltY=0;prevTime=0}},{rootMargin:'260px'}).observe(seq);addEventListener('scroll',sceneScroll,{passive:true});addEventListener('resize',()=>{measure(true);reelDirty=true;queue()},{passive:true});document.fonts?.ready.then(()=>{measure(true);queue()});document.addEventListener('visibilitychange',()=>{if(!document.hidden){measure(true);queue()}else if(raf){cancelAnimationFrame(raf);raf=0}});lowHeight.addEventListener('change',()=>{measure(true);reelDirty=true;queue()});
const imagery=['assets/vista/room.webp','assets/work/pdr-detail.webp','assets/auto/hero.webp','assets/work/ab-detail.webp'];
function detailDOM(i){const value=practices[lang][i],d=phrase[lang];const el=card('div','service-piece');el.dataset.service=String(i);const picture=card('div','practice-picture');picture.setAttribute('aria-hidden','true');const im=card('img');im.alt='';im.src=imagery[i];im.decoding='async';picture.append(im);
 if(i===2){const strips=card('div','edit-strip');for(let j=0;j<7;j++)strips.append(card('i'));picture.append(strips)}
 const ident=card('div','practice-caption');ident.append(card('span',null,d.sample+' / '+num(i+1)),card('span',null,value[4]));picture.append(ident);el.append(picture,card('p','practice-intent',value[1]));const info=card('dl','practice-spec');info.append(card('dt',null,d.includes),card('dd',null,value[2]),card('dt',null,d.result),card('dd',null,value[3]));el.append(info);return el}
function activeService(i,allowClose=false){const prev=service;service=(!desktop.matches&&allowClose&&service===i)?-1:i;
 all('.service-choice').forEach((b,j)=>{const on=service===j;b.setAttribute('aria-expanded',String(on));b.classList.toggle('chosen',on);b.querySelector('.service-ind').textContent=on?'−':'+';const detail=b.nextElementSibling;detail.hidden=!on||desktop.matches;if(!detail.hidden)detail.replaceChildren(detailDOM(j));else detail.replaceChildren()});
 const zone=one('#serviceDetail');if(desktop.matches&&service>=0){zone.replaceChildren(detailDOM(service));if(prev!==service)zone.firstChild.animate([{opacity:.45,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:190,easing:'cubic-bezier(.22,1,.36,1)'})}else zone.replaceChildren()}
function renderServices(){const list=one('#serviceList');list.replaceChildren();practices[lang].forEach((x,i)=>{const b=card('button','service-choice');b.type='button';b.id='practice-choice-'+i;b.setAttribute('aria-controls',desktop.matches?'serviceDetail':'practice-line-'+i);b.append(card('span','service-num',num(i+1)),card('span','service-name',x[0]),card('b','service-ind','+'));const detail=card('div','practice-mobile');detail.id='practice-line-'+i;detail.setAttribute('role','region');detail.setAttribute('aria-labelledby',b.id);detail.hidden=true;b.onclick=()=>activeService(i,true);b.onpointerenter=e=>{if(desktop.matches&&e.pointerType==='mouse'&&service!==i)activeService(i)};b.onfocus=()=>{if(desktop.matches&&service!==i)activeService(i)};list.append(b,detail)});if(desktop.matches&&service<0)service=0;activeService(service)}
desktop.addEventListener('change',renderServices);
function archiveBuild(focusTarget=false){const f=one('#archiveFilters');f.replaceChildren();facets[lang].forEach((x,i)=>{const n=card('button','index-filter',x);n.type='button';n.dataset.filter=i;n.setAttribute('aria-pressed',String(filter===i));n.onclick=()=>{if(i!==filter){filter=i;archiveBuild(true)}};f.append(n)});if(focusTarget)f.children[filter].focus({preventScroll:true});
 const ids=P.map((_,i)=>i).filter(i=>!filter||marks[i].includes(filter));one('#visibleCount').textContent=num(ids.length)+' / '+num(P.length)+' · '+phrase[lang].shown;const list=one('#workList');list.replaceChildren();if(!ids.includes(preview))preview=ids[0];
 for(const i of ids){const data=P[i];const b=card('button','catalog-item');b.type='button';b.dataset.project=data.slug;b.append(card('span','catalog-no',num(i+1)),card('strong',null,data[lang][0]),card('small',null,tags[lang][i][0]),card('b',null,'↗'));b.onclick=()=>open(i,b);b.onpointerenter=e=>{if(e.pointerType==='mouse'&&preview!==i)showPreview(i)};b.onfocus=()=>showPreview(i);list.append(b)}showPreview(preview)
}
function showPreview(i){preview=i;const p=P[i],b=one('#archivePreview');all('.catalog-item').forEach(x=>x.classList.toggle('selected',x.dataset.project===p.slug));b.replaceChildren();b.dataset.project=p.slug;b.setAttribute('aria-label',phrase[lang].archivePreview+': '+p[lang][0]);const im=snap(card('img','archive-shot'),p,i>=3),legend=card('span','archive-legend');legend.append(card('span','archive-badge',p[lang][1]),card('strong',null,p[lang][0]),card('span','archive-tags',tags[lang][i].join(' · ')));b.append(im,legend,card('span','archive-open','↗'));b.onclick=()=>open(i,b);im.animate([{opacity:.35,transform:'scale(1.016)'},{opacity:1,transform:'scale(1)'}],{duration:190})}
const signalCard=one('#signalCard');
if(signalCard&&fine.matches){
 signalCard.addEventListener('pointermove',e=>{const r=signalCard.getBoundingClientRect();signalCard.style.setProperty('--mx',((e.clientX-r.left)/r.width*100).toFixed(1)+'%');signalCard.style.setProperty('--my',((e.clientY-r.top)/r.height*100).toFixed(1)+'%')});
}
one('#copyHandle').addEventListener('click',async()=>{clearTimeout(copyTimer);let ok=false;try{await navigator.clipboard.writeText('@Afores1');ok=true}catch{const box=card('textarea');box.value='@Afores1';box.setAttribute('readonly','');box.style.cssText='position:fixed;left:0;top:0;opacity:0';document.body.append(box);box.select();try{ok=document.execCommand('copy')}catch{}box.remove();one('#copyHandle').focus({preventScroll:true})}one('#copyText').textContent=ok?phrase[lang].copied:phrase[lang].copyManual;copyTimer=setTimeout(()=>{one('#copyText').textContent=phrase[lang].copy},1800)});
function language(l){lang=l;all('[data-l]').forEach(x=>x.textContent=phrase[lang][x.dataset.l]);all('[data-la]').forEach(x=>x.setAttribute('aria-label',phrase[lang][x.dataset.la]));renderCuts();renderServices();archiveBuild();}
return {language,queue:sceneScroll}
};
