/* ===== ACE DUEL ARENA: one signature stadium, in daylight and under the lights =====
   The painted stadium (crowd, roof, camera crews, ball kids, line judge, back wall) comes in a DAY and a NIGHT version,
   upscaled to 4K. Which one you get:
   - Story Mode follows the story: Chapter 1 on a sunny afternoon, the Velvet Circuit chapters at night, the final at dawn/day.
   - Online matches: both players get the same court (picked from the shared match seed).
   - Bot and practice matches: your pick in the menu (DAY / NIGHT / MIX).
   The court surface is the hard court for every match in this arena. */
(function(){
const A=(window.ACE_ASSET!=null?window.ACE_ASSET:''),url=n=>A?A+'art/ace/'+n+'.webp':'art/'+n+'.webp';
const IM={};let want=null;
function load(k,n){const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{i.aceNight=k==='night';i.aceWT=.739;IM[k]=i;if(want===k)apply(k,true)};i.onerror=()=>console.warn('arena',n);i.src=url(n)}
load('day','arena_day');load('night','arena_night');
/* the arena crew (ball kids and the line judge) cut from the same painting, for the court-side spots */
const crew={d:{},n:{}};['d','n'].forEach(v=>['kidL','kidR','judge'].forEach(k=>{const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{if(typeof buildBG==='function'&&typeof W!=='undefined'&&W&&STAD&&STAD.aceWT)buildBG()};i.src=url('crew_'+k+'_'+v);crew[v][k]=i}));
const STORY_NIGHT=[false,true,true,true,true,false];
function pick(){const LV=window.LIVE||{};
  if(LV.story){const ch=window.ACE_STORY_CH;return STORY_NIGHT[ch|0]?'night':'day'}
  if(LV.real||LV.room||LV.mode==='2v2'&&!LV.bots)return (LV.theme||0)%2?'night':'day';
  let p='mix';try{p=localStorage.getItem('aceCourt')||'mix'}catch(e){}
  if(p==='day'||p==='night')return p;return (LV.theme||0)%2?'night':'day'}
function apply(k,rebuild){const im=IM[k];if(!im)return;try{STAD=im}catch(e){return}if(rebuild&&typeof buildBG==='function'&&typeof W!=='undefined'&&W)buildBG()}
const st=window.setTheme||setTheme;
window.setTheme=setTheme=function(k){const LV=window.LIVE||{};
  want=pick();k=want==='night'?'night':'hard';apply(want,false);
  return st(k)};
/* menu pick for offline matches */
(function hook(){const l=document.getElementById('bLocker');if(!l){setTimeout(hook,500);return}if(document.getElementById('bCourt'))return;
  const b=document.createElement('button');b.className='btn b1';b.id='bCourt';b.style.cssText='font-size:16px;padding:9px 10px 7px;background:#123a6b;color:#dff0ff';
  const lab={mix:'🏟 COURT: DAY + NIGHT MIX',day:'☀️ COURT: DAYLIGHT',night:'🌙 COURT: UNDER THE LIGHTS'},order=['mix','day','night'];
  const get=()=>{try{return localStorage.getItem('aceCourt')||'mix'}catch(e){return'mix'}};const paint=()=>b.textContent=lab[get()]||lab.mix;paint();
  b.onclick=()=>{const n=order[(order.indexOf(get())+1)%3];try{localStorage.setItem('aceCourt',n)}catch(e){}paint()};
  l.parentNode.insertBefore(b,l.nextSibling)})();
window.ACE_ARENA={pick,images:IM,crew};
})();
