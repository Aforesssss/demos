/* A local screening room. No remote frames, data collection, posts or permission prompts. */
(() => {'use strict';
const words={
ru:{caseLabel:'Зал просмотра',close:'Закрыть',done:'Что сделано',open:'Открыть работу',prev:'Предыдущая',next:'Следующая',screen:'Превью',desktop:'Десктоп',phone:'Телефон (390px)',previewModes:'Размер экрана проекта',pop:'Открыть работу в новой вкладке',retry:'Повторить',poster:'К постеру',tryLocal:'Показать здесь',fileposter:'Локальная копия. Откройте отдельно или покажите внутри окна.',load:'Загружаем превью…',live:'Живой проект. Можно нажимать и листать.',local:'Живой локальный проект. Можно нажимать и переключать вид.',fileDraftPoster:'Локальный файл. Откройте работу отдельно, чтобы собрать демо-заявку.',focusStart:'К началу окна',failed:'Превью недоступно. Постер и отдельная ссылка сохранены.',manual:'Показан постер. Работу можно открыть отдельно.',frame:'Интерактивная работа: ',picture:'Кадр из проекта: ',prevTitle:'Предыдущая работа',nextTitle:'Следующая работа'},
en:{caseLabel:'Screening room',close:'Close',done:'Inside the project',open:'Open project',prev:'Previous',next:'Next',screen:'Preview',desktop:'Desktop',phone:'Phone (390px)',previewModes:'Project viewport size',pop:'Open project in a new tab',retry:'Try again',poster:'Show poster',tryLocal:'Preview here',fileposter:'Local copy (RU). Open the project separately or preview it here.',load:'Loading preview…',live:'Live project, in Russian. Try the controls.',local:'Live local preview (RU). Try the controls or switch viewport.',fileDraftPoster:'Local file (RU). Open the project in a new tab to try the enquiry.',focusStart:'Back to start of the dialog',failed:'Preview unavailable. The poster and project link are still here.',manual:'Showing the poster. You can open the project in a new tab.',frame:'Interactive project: ',picture:'Project still: ',prevTitle:'Previous project',nextTitle:'Next project'}
};
const work={
vista:{title:'виста',ru:['Две модели стола можно сложить, разложить и повернуть в плане комнаты.','Размеры комнаты меняются отдельно. Свободный проход пересчитывается в сантиметрах.'],en:['Fold, extend and turn either of two tables on the room plan.','Change the room dimensions and see the remaining clearance in centimetres.']},
ab:{title:'аб детейлинг',ru:['Капот, бампер, фары и зеркала выбираются прямо на кузове.','Из отмеченных зон собирается запрос на расчёт защитной плёнки.'],en:['Select the bonnet, bumper, headlights and mirrors directly on the car.','The selected areas become a paint protection film enquiry.']},
bath:{title:'удачные',ru:['Малую и Большую бани можно сравнить до выбора времени визита.','Дата, число гостей и купель собираются в один запрос хозяину.'],en:['Compare the small and large bathhouses before planning a visit.','The date, party size and plunge pool selection form one enquiry for the host.']},
pdr:{title:'pdr авто студия',ru:['Отметьте деталь с вмятиной: капот, дверь, крыло или крышу.','Подсказка показывает, какие фото нужны для оценки: общий план, ракурс сбоку и крупная деталь.'],en:['Mark the dented panel: bonnet, door, wing or roof.','A photo guide shows the three views needed for an estimate: wide, angled and close-up.']},
d108:{title:'детейлинг 108',ru:['В одном шоуруме собраны плёнка, полировка и антидождь.','При выборе плёнки клиент отмечает зоны кузова и получает текст запроса.'],en:['Browse paint protection film, polishing and water-repellent glass treatment in one showroom.','For a film enquiry, select the body panels and preview the request.']},
strokino:{title:'строкино',ru:['Можно выбрать два или три часа и указать число гостей.','Бассейн и бильярд добавляются в тот же запрос вместе с датой визита.'],en:['Choose a two or three hour session and set the party size.','Add the pool and billiards to the same enquiry as the visit date.']},
'asia-spa':{title:'азия тайм спа',ru:['Переключение трёх ритуалов, быстрый выбор даты, времени дня и повода визита.','Романтическое оформление сразу пересчитывает ориентир стоимости и попадает в заявку администратору.'],en:['Switch between the three rituals, pick a preferred date, time of day and occasion.','Adding romantic decor updates the guide price live and carries straight into the concierge enquiry.']},
'beloe-oblako':{title:'белое облако',ru:['Два разных входа: ремонт по готовому проекту или дизайн + ремонт под ключ.','На интерактивном архитектурном плане можно переключать квартиру и дом, вводить площадь и кликать нужные комнаты.'],en:['Two clear entry paths: renovation from existing drawings or design + build from scratch.','Switch between apartment and house on the interactive floor plan, set the area and toggle rooms directly on the CAD view.']},
artifact:{title:'artifact',ru:['Локальный органайзер артов для Windows (Electron + React + SQLite) с переключением RU / EN, встроенным гайдом и живым веб-превью.','Мгновенный поиск по тегам и смыслу (CLIP), локальный WD Tagger, обучаемые наборы персонажей, дубликаты и открытый код на GitHub.'],en:['Local-first desktop art library for Windows (Electron + React + SQLite) with instant EN / RU toggle, built-in guide, and live web demo.','Instant tag search, CLIP semantic search, local WD Tagger, trainable character sets, duplicate review, and open-source release on GitHub.']},
chrono:{title:'chrono',ru:['Весь корпус, циферблат, стрелки и шестерёнки турбийона строятся прямо в браузере без внешних 3D-моделей.','Можно переключать три отделки корпуса (карбон, титан, розовое золото), менять студийный свет и разбирать часы ползунком на семь слоёв.'],en:['Case, dial, hands and moving tourbillon gears are generated right in the browser with no external 3D model files.','Switch between three finishes (carbon, titanium, rose gold), change studio lighting and pull the explode slider across seven layers.']},
porsche911:{title:'911 // multiverse',ru:['Две модели Porsche 911 (Turbo S и GT3 RS) в пяти визуальных мирах: ночной тоннель Токио, манга-дрифт, самурайская тушь, затмение и аэротруба.','Можно смешивать два стиля шторкой на одном экране, жать буст, замораживать кадр, вписывать свой текст на номер и сохранять 4K-постер.'],en:['Switch between Porsche 911 Turbo S and GT3 RS across five worlds: Tokyo expressway, manga drift, Japanese ink-wash, solar eclipse and airflow tunnel.','Blend two styles live with the split-screen slider, hold boost, freeze time, customize the licence plate and export a 4K PNG poster.']}
};
window.makeAforesCinema=({P,art,dest,language,switchLanguage})=>{
const d=document.querySelector('#cinema'),q=s=>d.querySelector(s),all=s=>Array.from(d.querySelectorAll(s));
const stage=q('#cinStage'),box=q('#cinFrameBox'),poster=q('#cinPoster'),status=q('#cinStatus'),retry=q('#cinRetry');
let frame=q('iframe'),i=null,returnTo=null,returnSelector='',mode='desktop',token=0,timer=0,phase='idle',oldOverflow='',outsideDown=false,localEmbed=false;
const copy=()=>words[language()],fileMode=location.protocol==='file:',blank='about:blank',drafts=new Set(['ab','d108','pdr']);
function setPhase(value){phase=value;d.dataset.state=value==='local'?'live':value;d.dataset.verification=value;updateReadout()}
function updateReadout(){const w=copy();status.textContent=w[phase]||'';retry.hidden=!['failed','manual','fileposter'].includes(phase);retry.textContent=phase==='fileposter'?w.tryLocal:w.retry}
function layout(){
 if(!d.open)return;const sw=stage.clientWidth,sh=stage.clientHeight;if(!sw||!sh)return;
 const small=matchMedia('(max-width:767px)').matches;
 const padX=mode==='phone'?(small?10:24):0,padY=mode==='phone'?(small?10:18):0;
 const aw=Math.max(120,sw-padX),ah=Math.max(120,sh-padY);
 const fw=mode==='desktop'?1152:390;
 const fh=mode==='desktop'?720:(small?Math.min(780,Math.max(540,Math.round(ah*390/aw))):780);
 const scale=Math.min(aw/fw,ah/fh);
 box.style.width=Math.round(fw*scale)+'px';box.style.height=Math.round(fh*scale)+'px';
 frame.style.width=fw+'px';frame.style.height=fh+'px';frame.style.transform='scale('+scale.toFixed(5)+')';
 d.dataset.viewport=mode;
 all('[data-mode]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.mode===mode)));
}
function refresh(){
 if(i===null)return;const p=P[i],lang=language(),w=copy(),v=p[lang];
 all('[data-c]').forEach(n=>{n.textContent=w[n.dataset.c]});all('[data-c-lang]').forEach(n=>n.setAttribute('aria-pressed',String(n.dataset.cLang===lang)));
 q('#cinNumber').textContent=String(i+1).padStart(2,'0')+' / '+String(P.length).padStart(2,'0');q('#cinCat').textContent=v[1];q('#cinName').textContent=v[0];
 q('#cinBullets').replaceChildren(...work[p.slug][lang].map(s=>{const l=document.createElement('li');l.textContent=s;return l}));
 for(const a of [q('#cinOpen'),q('#cinPop')]){a.setAttribute('href',dest(p));a.title=w.pop}q('#cinPop').setAttribute('aria-label',w.pop);
 q('#cinModes').setAttribute('aria-label',w.previewModes);q('#cinPrev').setAttribute('aria-label',w.prevTitle);q('#cinNext').setAttribute('aria-label',w.nextTitle);
 frame.title=w.frame+v[0];poster.alt=w.picture+v[0];if(poster.getAttribute('src')!==art(p))poster.src=art(p);updateReadout();layout();
}
// The three local automotive demos use a submit listener to render a local ticket.
 // Sandbox keeps native forms off. Reuse that listener's UI via a synthetic, non-navigating event.
function wireLocalDraft(doc,p){
 if(!drafts.has(p.slug))return;
 const form=doc.getElementById('requestForm'),v=doc.defaultView;
 if(!form||typeof v?.previewRequest!=='function')return;
 const showDraft=btn=>{
   if(btn?.form===form&&!btn.disabled&&form.reportValidity())
     form.dispatchEvent(new v.SubmitEvent('submit',{bubbles:true,cancelable:true,submitter:btn}));
 };
 form.addEventListener('click',e=>{
   const btn=e.target.closest?.('button:is(#reviewDraft,#messenger)');
   if(btn?.form!==form)return;
   e.preventDefault();showDraft(btn);
 });
 form.addEventListener('keydown',e=>{
   if(e.key!=='Enter'||e.isComposing||e.defaultPrevented||!e.target.matches('input:is(#model,#comment)'))return;
   e.preventDefault();showDraft(doc.getElementById('reviewDraft'));
 });
}
function resetFrame(){clearTimeout(timer);++token;frame.onload=null;frame.onerror=null;frame.tabIndex=-1;frame.src=blank}
function load(){
 if(!d.open||i===null)return;resetFrame();const generation=token,p=P[i],url=dest(p);
 // Start with a new browsing context. Stale loads from a previous project cannot clear its poster.
 const fresh=document.createElement('iframe');fresh.id='cinIframe';fresh.setAttribute('sandbox','allow-scripts allow-same-origin');fresh.referrerPolicy='no-referrer';fresh.tabIndex=-1;fresh.title=copy().frame+p[language()][0];
 frame.replaceWith(fresh);frame=fresh;const isCurrent=()=>d.open&&generation===token&&frame===fresh;
 const fail=()=>{if(!isCurrent())return;resetFrame();setPhase('failed')};
 fresh.onerror=fail;
 fresh.onload=()=>{
   if(!isCurrent())return;
   if(fileMode){
     clearTimeout(timer);fresh.tabIndex=0;setPhase('local');layout();return;
   }
   try{
     const doc=fresh.contentDocument;
     if(!doc||doc.location.href===blank)return;
     const actual=new URL(doc.location.href),wanted=new URL(url,location.href);
     if(actual.origin!==location.origin||actual.pathname!==wanted.pathname||!doc.body||!doc.title.toLocaleLowerCase().includes(work[p.slug].title)){fail();return}
     wireLocalDraft(doc,p);clearTimeout(timer);fresh.tabIndex=0;setPhase('live');layout();
     doc.addEventListener('keydown',e=>{if(e.key==='Escape'&&!e.defaultPrevented&&!doc.querySelector('dialog[open],[aria-modal=true]:not([hidden])')){e.preventDefault();close()}});
   }catch(_){fail()}
 };
 timer=setTimeout(fail,5200);setPhase('load');fresh.setAttribute('src',url);layout();
}
function select(index){
 i=(index+P.length)%P.length;refresh();q('.cinScroll').scrollTop=0;load();
}
function show(index,back){
 if(!Number.isInteger(index)||!P[index])return;
 if(!d.open){returnTo=back&&back.isConnected?back:document.activeElement;const cut=returnTo?.closest('.cut');returnSelector=returnTo?.id?'#'+CSS.escape(returnTo.id):returnTo?.matches('.catalog-item')?'.catalog-item[data-project="'+P[index].slug+'"]':cut?'.cut[data-case="'+P[index].slug+'"] '+(returnTo.matches('.cut-plate')?'.cut-plate':'.visit-button'):'#archivePreview';oldOverflow=document.documentElement.style.overflow;document.documentElement.style.overflow='hidden';mode=matchMedia('(max-width:767px)').matches?'phone':'desktop';localEmbed=false;d.showModal();q('#cinClose').focus({preventScroll:true})}
 select(index);
}
function close(){if(!d.open)return;resetFrame();d.close();setPhase('idle');document.documentElement.style.overflow=oldOverflow;i=null;const b=returnTo;returnTo=null;(b&&b.isConnected?b:document.querySelector(returnSelector)||document.querySelector('#archivePreview'))?.focus({preventScroll:true})}
q('#cinClose').onclick=close;q('#cinPrev').onclick=()=>select(i-1);q('#cinNext').onclick=()=>select(i+1);
all('[data-mode]').forEach(n=>n.onclick=()=>{mode=n.dataset.mode;layout()});
all('[data-c-lang]').forEach(n=>n.onclick=()=>switchLanguage(n.dataset.cLang));
retry.onclick=()=>{if(fileMode&&phase==='local'){localEmbed=false;resetFrame();setPhase('fileposter')}else{if(fileMode)localEmbed=true;load()}};
q('#cinCycleEnd').addEventListener('focus',()=>q('[data-c-lang=ru]').focus({preventScroll:true}));
d.addEventListener('cancel',e=>{e.preventDefault();close()});
const isOutside=e=>{const r=d.getBoundingClientRect();return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
d.addEventListener('pointerdown',e=>{outsideDown=e.target===d&&isOutside(e)});
d.addEventListener('pointerup',e=>{if(outsideDown&&e.target===d&&isOutside(e))close();outsideDown=false});
d.addEventListener('keydown',e=>{
 if(e.defaultPrevented||e.metaKey||e.altKey||e.ctrlKey)return;
 if(e.key==='Escape'){e.preventDefault();close();return}
 if(e.key==='Tab'){
   const f=all('button:not([disabled]):not(#cinCycleEnd),a[href],iframe[tabindex="0"]').filter(n=>!n.hidden&&n.getClientRects().length);
   if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f.at(-1)?.focus()}else if(!e.shiftKey&&document.activeElement===f.at(-1)){e.preventDefault();f[0]?.focus()}return;
 }
 if(e.target.matches('iframe,input,textarea,select,[contenteditable=true]'))return;
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();select(i+(e.key==='ArrowRight'?1:-1))}
});
new ResizeObserver(layout).observe(stage);return {show,refresh};
};
})();
