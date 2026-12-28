const $=s=>document.querySelector(s), all=s=>[...document.querySelectorAll(s)];
function syncReelVideo(zh){
  const v=document.querySelector('video[data-en]');
  if(!v)return;
  const target=zh?v.dataset.zh:v.dataset.en;
  if(v.getAttribute('src')!==target){
    const wasPlaying=!v.paused;
    const t=v.currentTime||0;
    v.setAttribute('src',target);
    v.load();
    if(t>0)v.addEventListener('loadedmetadata',()=>{try{v.currentTime=Math.min(t,v.duration||t)}catch{}},{once:true});
    if(wasPlaying)v.play().catch(()=>{});
  }
}
function language(zh){
  document.documentElement.lang=zh?'zh':'en';
  if($('#lang'))$('#lang').textContent=zh?'EN':'中文';
  all('a[href*=".html"]').forEach(a=>{
    let u=new URL(a.href,location.href);
    if(!u.pathname.endsWith('.html'))return;
    if(zh)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
    a.href=u.href;
  });
  syncReelVideo(zh);
}
language(new URL(location.href).searchParams.get('lang')==='zh');
if($('#lang'))$('#lang').onclick=()=>{
  let zh=document.documentElement.lang!=='zh';
  language(zh);
  let u=new URL(location.href);
  if(zh)u.searchParams.set('lang','zh');else u.searchParams.delete('lang');
  try{history.replaceState({},'',u)}catch{}
};
const modal=$('dialog');
if(modal){
  let i=0;const items=all('.slide');
  function step(delta){i=(i+delta+items.length)%items.length;items.forEach((el,n)=>el.hidden=i!==n)}
  if($('#prev'))$('#prev').onclick=()=>step(-1);
  if($('#next'))$('#next').onclick=()=>step(1);
  if($('#play'))$('#play').onclick=()=>{
    syncReelVideo(document.documentElement.lang==='zh');
    modal.showModal();
    modal.querySelector('video').play().catch(()=>{});
  };
  if($('#close'))$('#close').onclick=()=>modal.close();
  modal.onclose=()=>modal.querySelector('video').pause();
}
all('.switch button').forEach((btn,index)=>btn.onclick=()=>{
  all('.switch button').forEach((t,i)=>t.setAttribute('aria-pressed',i===index));
  all('.bars').forEach((t,i)=>t.hidden=i!==index)
});
