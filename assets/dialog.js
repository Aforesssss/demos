(() => {
  'use strict';
  const get=id=>document.getElementById(id);
  const box=get('ticket'), text=get('sample'), copy=get('copy'), feedback=get('feedback');
  let version=0;

  window.previewRequest=(forMessenger, message)=>{
    if (box.open) return;
    version++;
    get('ticketLabel').textContent=forMessenger?'Сообщение в мессенджер':'Ваша заявка';
    text.textContent=message;
    feedback.textContent='Ничего не отправлено.';
    copy.disabled=false;
    copy.querySelector('span').textContent='Скопировать текст';
    box.showModal();
    box.scrollTop=0;
  };
  get('close').addEventListener('click',()=>box.close());
  box.addEventListener('click',e=>{
    if(e.target!==box)return;
    const r=box.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close();
  });
  box.addEventListener('close',()=>{version++});
  copy.addEventListener('click',async()=>{
    const sample=text.textContent, stamp=version;
    let ok=false;
    const current=()=>box.open && stamp===version && sample===text.textContent;
    if(!current())return;
    try{
      if(navigator.clipboard?.writeText){
        await navigator.clipboard.writeText(sample);
        ok=true;
      }
    }catch{}
    if(!current())return;
    if(!ok){
      text.focus({preventScroll:true});
      const selection=getSelection();
      if(selection){
        const select=()=>{
          const range=document.createRange(); range.selectNodeContents(text);
          selection.removeAllRanges(); selection.addRange(range);
        };
        select();
        try{ok=selection.toString()===sample && document.execCommand('copy')===true}catch{}
        if(ok){selection.removeAllRanges();copy.focus({preventScroll:true})}
        else select();
      }
    }
    if(!current())return;
    copy.querySelector('span').textContent=ok?'Текст скопирован':'Скопировать текст';
    feedback.textContent=ok?'Ничего не отправлено.':'Выделите текст и выберите «Копировать».';
  });
})();

