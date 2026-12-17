'use strict';
const one=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)];
const moving=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
const calendar=one('#date'),time=one('#time'),party=one('#party'),button=one('#plunge');
let house='small',water=false,guests=2;
function localDay(){
 const values=new Intl.DateTimeFormat('sv-SE',{timeZone:'Asia/Yekaterinburg',day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(new Date());
 const get=k=>values.find(v=>v.type===k).value;
 return get('year')+'-'+get('month')+'-'+get('day');
}
function human(value,year=false){
 if(!value)return 'Выберите дату';
 const [y,m,d]=value.split('-').map(Number);
 return new Intl.DateTimeFormat('ru-RU',{day:'numeric',month:'long',...(year?{year:'numeric'}:{})}).format(new Date(y,m-1,d))
}
function dateValid(){calendar.min=localDay();return !!calendar.value&&calendar.validity.valid&&calendar.value>=calendar.min}
function guestForm(n){const k=n%10,m=n%100;return m>=11&&m<=14?'человек':k>=2&&k<=4?'человека':'человек'}
function update(){
 const small=house==='small',valid=dateValid(),label=small?'Малая баня':'Большая баня';
 one('#small').setAttribute('aria-pressed',String(small));
 one('#large').setAttribute('aria-pressed',String(!small));
 button.setAttribute('aria-checked',String(water));
 party.value=String(guests);
 one('#minus').disabled=guests<=1;
 one('#plus').disabled=guests>=99;
 one('#dateText').textContent=valid?human(calendar.value):'Выберите дату';
 one('#validate').textContent=valid?'Время, стоимость и купель подтвердит хозяин.':'Укажите сегодняшнюю или будущую дату по Челябинску.';
 one('#validate').classList.toggle('warn',!valid);
 all('[data-house]').forEach(el=>el.setAttribute('aria-pressed',String(el.dataset.house===house)));
 one('#arch').classList.toggle('is-large',!small);
 one('#arch .arch .opening').setAttribute('aria-hidden',String(!small));
 one('#arch .arch .evening').setAttribute('aria-hidden',String(small));
 one('#fromArch span').textContent=small?'Выбрать Малую':'Выбрать Большую';
 const scene=water?'water':house;
 all('.moment img').forEach(el=>{el.classList.toggle('active',el.id==='scene-'+scene);el.setAttribute('aria-hidden',String(el.id!=='scene-'+scene))});
 one('#momentTitle').textContent=water?'После парной':'Тёплый пар';
 if(!water&&!small)one('#momentTitle').textContent='Вечер с друзьями';
 one('#wish').textContent=label+(water?' · Хотим купель':'');
 const ask=guests===1?'Будет один гость.':'Нас будет '+guests+' '+guestForm(guests)+'.';
 one('#message').textContent='Здравствуйте! Свободна ли '+label.toLowerCase()+' '+(valid?human(calendar.value,true)+' ':'')+time.value+'? '+ask+(water?' Можно ли воспользоваться купелью?':'')+' Подскажите, пожалуйста, стоимость и свободные часы.';
 one('#bookingHint').textContent=valid?'Демо без бронирования.':'Сначала выберите дату визита.';
 one('#note').disabled=one('#messenger').disabled=!valid;
}
calendar.min=localDay();
const tomorrow=new Date(calendar.min+'T00:00:00Z');tomorrow.setUTCDate(tomorrow.getUTCDate()+1);
calendar.value=tomorrow.toISOString().slice(0,10);
calendar.addEventListener('change',update);
calendar.addEventListener('input',update);
time.addEventListener('change',update);
for(const el of all('[data-house]'))el.addEventListener('click',()=>{house=el.dataset.house;update()});
for(const k of ['small','large'])one('#'+k).onclick=()=>{house=k;update()};
one('#minus').onclick=()=>{guests=Math.max(1,guests-1);update()};
one('#plus').onclick=()=>{guests=Math.min(99,guests+1);update()};
button.onclick=()=>{water=!water;update()};
calendar.addEventListener('click',()=>{try{if(calendar.showPicker)calendar.showPicker()}catch{}});
one('#check').onclick=e=>{if(!dateValid()){e.preventDefault();update();calendar.focus();calendar.reportValidity()}};
for(const el of all('.demo-actions button'))el.onclick=()=>{
 if(!dateValid()){update();calendar.focus();calendar.reportValidity();return}
 update();
 window.previewRequest(el.id==='messenger',one('#message').textContent);
};
const reviews=[
 ['Чистенько, уютно, всегда хорошо натоплено.','Евгения · 13 января 2025'],
 ['Классный и уютный дворик с качелями.','Анастасия · 20 ноября'],
 ['Очень понравилось после бани окунуться в купель.','Светлана · 27 февраля 2023']
];
let active=0;
function review(d){
 active=(active+d+reviews.length)%reviews.length;
 one('#quote').textContent='«'+reviews[active][0]+'»';
 one('#by').textContent=reviews[active][1];
 all('.pagination i').forEach((el,i)=>el.classList.toggle('now',active===i));
 let voice=one('.voice');voice.classList.remove('fresh');void voice.offsetHeight;voice.classList.add('fresh')
}
one('#prev').onclick=()=>review(-1);one('#next').onclick=()=>review(1);
/* A swipe changes the photograph and the selected room; normal vertical scrolling remains native. */
function onPan(el,swap){
 let x=0,y=0,armed=false;
 el.addEventListener('touchstart',ev=>{
   const t=ev.touches[0];x=t.clientX;y=t.clientY;armed=ev.touches.length===1
 },{passive:true});
 el.addEventListener('touchend',ev=>{
   if(!armed||!ev.changedTouches.length)return;
   const t=ev.changedTouches[0], dx=t.clientX-x,dy=t.clientY-y;
   if(Math.abs(dx)>48&&Math.abs(dx)>Math.abs(dy)*1.5)swap(dx<0?1:-1);
   armed=false
 },{passive:true});
 el.addEventListener('touchcancel',()=>armed=false,{passive:true});
}
onPan(one('#arch'),()=>{house=house==='small'?'large':'small';update()});
onPan(one('.voice'),review);
for(const el of all('[data-house]'))el.addEventListener('keydown',e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
  e.preventDefault();const other=el.dataset.house==='small'?'large':'small';house=other;
  one('[data-house='+other+']').focus({preventScroll:true});update()
 }
});
/* A single bounded animation tick. Only transforms change, not mask paths or background images. */
const grove=one('.forest img'),woodlight=one('.lantern'),shape=one('.arch'),ink=one('.herotext');
let queued=0,offsets={},lastScroll=-1;
function bounds(){
 offsets={h:one('#hero').offsetHeight,top:one('#houses').offsetTop,frame:one('#houses').offsetHeight,view:innerHeight};
 lastScroll=-1;schedule()
}
function run(){
 queued=0;
 const y=scrollY;if(y===lastScroll)return;lastScroll=y;
 if(!moving()){for(const el of [grove,woodlight,shape,ink])el.style.removeProperty('translate');return}
 if(y<offsets.h+64){
  const shift=Math.max(0,Math.min(offsets.h,y));
  grove.style.translate='0 '+Math.round(shift*.105)+'px';
  ink.style.translate='0 '+Math.round(-shift*.038)+'px';
 }
 if(y+offsets.view>offsets.top-18 && y<offsets.top+offsets.frame+40){
  const progress=Math.min(1,Math.max(0,(y-offsets.top+offsets.view)/(offsets.frame+offsets.view)));
  woodlight.style.translate=Math.round((progress-.5)*140)+'px '+Math.round((progress-.5)*72)+'px';
  shape.style.translate='0 '+Math.round((.5-progress)*24)+'px'
 }
}
function schedule(){if(!queued)queued=requestAnimationFrame(run)}
addEventListener('resize',bounds,{passive:true});
addEventListener('scroll',schedule,{passive:true});
document.fonts.ready.then(bounds);
matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',bounds);
bounds();update();
