// ===== online polish: live opponent feed, connection light, target chip =====
(function(){const st=document.createElement('style');st.textContent=`
#oppFeed{position:absolute;left:10px;top:150px;max-width:calc(100% - 112px);display:flex;flex-direction:column;gap:5px;pointer-events:none;z-index:2}
#oppFeed .t{align-self:flex-start;padding:5px 11px 5px 9px;border-radius:999px;font:13px 'Russo One',sans-serif;color:#fff;background:rgba(40,16,4,.88);border:1px solid #ff7a3c;box-shadow:0 0 14px rgba(255,122,60,.45);animation:tin .35s cubic-bezier(.2,1.5,.4,1),tout .4s ease-in 2.6s forwards;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%}
#oppFeed .t.x{background:rgba(52,36,0,.9);border-color:#ffc83d;color:#ffe9a8;box-shadow:0 0 16px rgba(255,200,61,.55)}
#oppFeed .t i{display:inline-block;width:8px;height:8px;border-radius:50%;background:#ff7a3c;margin-right:7px;vertical-align:1px}
#oppFeed .tgt{align-self:flex-start;padding:6px 12px;border-radius:12px;font:12px 'Russo One',sans-serif;color:#cfe6ff;background:rgba(5,10,30,.88);border:1px solid #4db8ff;line-height:1.25}
#oppFeed .tgt b{display:block;font-size:18px;color:#fff}
@keyframes tin{0%{transform:translateX(-30px) scale(.8);opacity:0}100%{transform:none;opacity:1}}
@keyframes tout{to{opacity:0;transform:translateY(-6px)}}
#netDot{position:absolute;right:12px;top:12px;width:9px;height:9px;border-radius:50%;background:#3ee07a;box-shadow:0 0 8px #3ee07a;z-index:3;pointer-events:none;display:none}
#netDot.bad{background:#ffc83d;box-shadow:0 0 8px #ffc83d;animation:flick .5s infinite alternate}
.orec{font:13px 'Russo One',sans-serif;color:#c9b6ff;margin:2px 0 6px}`;document.head.appendChild(st);
const stg=$('stage'),feed=document.createElement('div');feed.id='oppFeed';stg.appendChild(feed);const dot=document.createElement('div');dot.id='netDot';stg.appendChild(dot);
let okAt=0,fails=0;const rpc0=rpc;
rpc=async function(fn,args){try{const r=await rpc0(fn,args);okAt=performance.now();fails=0;return r;}catch(e){fails++;throw e;}};
setInterval(()=>{const on=S.mode==='online'&&S.phase!=='over';dot.style.display=on?'block':'none';if(on)dot.classList.toggle('bad',fails>0||performance.now()-okAt>5000);
if(S.mode!=='online'||S.phase==='over'){feed.innerHTML='';}},500);
function toast(txt,big){const t=document.createElement('div');t.className='t'+(big?' x':'');t.innerHTML='<i></i>'+txt;feed.insertBefore(t,feed.querySelector('.tgt'));while(feed.querySelectorAll('.t').length>2)feed.querySelector('.t').remove();setTimeout(()=>t.remove(),3100);}
function nextMax(r){let i=0;for(let f=0;f<9;f++){if(i>=r.length)return 10;if(r[i]===10){i++;continue;}if(i+1>=r.length)return 10-r[i];i+=2;}
const t=r.slice(i),[a,b]=t;if(t.length===0)return 10;if(t.length===1)return a===10?10:10-a;if(t.length===2){if(a===10)return b===10?10:10-b;return a+b===10?10:null;}return null;}
function maxPossible(r){r=r.slice();let n;while(r.length<21&&(n=nextMax(r))!=null)r.push(n);return frameScores(r)[9].c||0;}
function target(){const o=S.players&&S.players[1];let el=feed.querySelector('.tgt');if(!o||!o.done||S.phase==='over'||S.mode!=='online'){if(el)el.remove();return;}
const tg=o.score!=null?o.score:liveOf(1),mx=maxPossible(S.rolls),now=liveScore();if(!el){el=document.createElement('div');el.className='tgt';feed.appendChild(el);}
el.innerHTML=`${esc(o.name)} FINISHED<b>BEAT ${tg}</b>${mx>tg?(now>tg?'You are ahead. Close it out!':'Max possible: '+mx):mx===tg?'A perfect finish ties it':'Out of reach. Finish strong!'}`;}
const ap0=applyOpp;
applyOpp=function(m){const o=S.players&&S.players[1],before=o?(o.rolls||[]).slice():[],wasDone=o&&o.done;ap0(m);
if(!o||S.mode!=='online'||S.phase==='over'){target();return;}const after=o.rolls||[];
if(after.length>before.length){const fa=frameScores(after),fb=frameScores(before),mk=fa.map((f,i)=>marks(f,i)),mb=fb.map((f,i)=>marks(f,i));let ev=null;
mk.forEach((m2,i)=>{m2.forEach((x,j)=>{if(x&&x!==((mb[i]||[])[j]||'')){if(x==='X')ev='X';else if(x==='/'&&ev!=='X')ev='/';else if(x==='-'&&!ev&&j===0)ev='G';}});});
const flat=mk.flat().filter(x=>x!=='');let run=0;for(let i=flat.length-1;i>=0&&flat[i]==='X';i--)run++;const nm=esc(o.name);
if(ev==='X'){toast(run>=3?`${nm}: TURKEY!`:run===2?`${nm}: DOUBLE!`:`${nm} rolled a STRIKE`,true);tone(523,0.09,'triangle',0.05);tone(784,0.12,'triangle',0.05,0.07);}
else if(ev==='/')toast(`${nm} picked up a spare`);else if(ev==='G')toast(`${nm} threw a gutter ball`);
if(!wasDone&&o.done){toast(`${nm} finished with ${o.score!=null?o.score:liveOf(1)}`,true);buzz([20,30,20]);}}
target();};
const ev0=evaluate;evaluate=function(){ev0();if(S.mode==='online')target();};
const om0=onlineMenu;onlineMenu=function(){om0();try{const r=JSON.parse(localStorage.getItem('sd-online')||'null');if(r&&(r.w+r.l+r.t)>0){const p=document.createElement('p');p.className='orec';p.textContent=`Your online record: ${r.w}W · ${r.l}L${r.t?' · '+r.t+'T':''}`;const h=$('ov').querySelector('h1');h&&h.after(p);}}catch(e){}};
$('onlineBtn').replaceWith($('onlineBtn').cloneNode(true));$('onlineBtn').addEventListener('click',()=>onlineMenu());
})();