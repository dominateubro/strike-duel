/* ===== ACE DUEL ACCOUNT: save your progress to the cloud =====
   Without an account, story progress, levels, DRIP and gear live only on this device (localStorage).
   After every Story chapter a card explains that and offers to make an account (or log in) right there.
   Uses the shared arcade account system (Supabase RPCs eg_signup / eg_login / eg_save / eg_load, game "tennis").
   While logged in, the save is pushed whenever it changes; logging in on a new device pulls it down. */
(function(){
const URL='https://gmbxsdbasitqyxpjhxgb.supabase.co/rest/v1/rpc/',KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtYnhzZGJhc2l0cXl4cGpoeGdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3ODU1MDAsImV4cCI6MjExMjM2MTUwMH0.yYKUO9KCClVjeW7w-AkUeEjg5H4xEKK8GntPUPTgaiE',GAME='tennis';
const SKIP=/^(aceSid|aceUser|aceBoothHeard|aceAccNag)$/;
const ls=k=>{try{return localStorage.getItem(k)}catch(e){return null}},lset=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}};
async function rpc(fn,body){const r=await fetch(URL+fn,{method:'POST',headers:{'Content-Type':'application/json',apikey:KEY,Authorization:'Bearer '+KEY},body:JSON.stringify(body)});
  const t=await r.text();let j=null;try{j=JSON.parse(t)}catch(e){}if(!r.ok)throw new Error((j&&(j.message||j.hint))||'Could not reach the server');return j}
function snap(){const o={};try{for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(/^ace/.test(k)&&!SKIP.test(k))o[k]=localStorage.getItem(k)}}catch(e){}return o}
const sid=()=>ls('aceSid'),user=()=>ls('aceUser');
let last='',busy=false;
async function push(force){if(!sid()||busy)return;const s=snap(),j=JSON.stringify(s);if(!force&&j===last)return;if(j.length>190000)return;busy=true;
  try{await rpc('eg_save',{p_sid:sid(),p_game:GAME,p_data:{v:1,ls:s}});last=j}catch(e){if(/session|login|sign/i.test(e.message)){lset('aceSid',null)}}busy=false}
setInterval(()=>push(false),20000);window.addEventListener('pagehide',()=>push(false));
async function pull(){const r=await rpc('eg_load',{p_sid:sid(),p_game:GAME});const d=r&&r.data;if(!d||!d.ls)return false;
  Object.keys(snap()).forEach(k=>lset(k,null));Object.entries(d.ls).forEach(([k,v])=>{if(/^ace/.test(k)&&!SKIP.test(k))lset(k,String(v))});return true}

/* ---------- the card ---------- */
const css=document.createElement('style');css.textContent=`
#accBox{position:fixed;inset:0;z-index:75;display:flex;align-items:center;justify-content:center;background:rgba(5,3,10,.82);font-family:Nunito,system-ui,sans-serif;color:#fff;padding:12px;box-sizing:border-box;overflow-y:auto}
#accBox.hide{display:none}
#accBox .c{width:min(440px,100%);background:linear-gradient(180deg,#24183a,#120c1e);border:4px solid #fff;border-radius:16px;box-shadow:8px 9px 0 #000,0 0 40px rgba(155,92,255,.4);padding:18px 18px 14px;animation:acIn .35s cubic-bezier(.2,1.4,.4,1)}
@keyframes acIn{from{transform:scale(.8);opacity:0}}
#accBox h3{margin:0 0 6px;font:26px/1.05 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#ffd23a;text-shadow:0 3px 0 #000}
#accBox p{margin:0 0 12px;font-weight:800;font-size:14px;color:#ddd0ff;line-height:1.35}
#accBox input{width:100%;box-sizing:border-box;margin:0 0 8px;font:18px/1 Nunito,sans-serif;font-weight:900;padding:11px 12px;border:3px solid #000;border-radius:10px;background:#fff;color:#1b1b2a;outline:none}
#accBox button{width:100%;margin-top:8px;font:20px/1 'Luckiest Guy',Impact,sans-serif;padding:12px 8px 9px;border:3px solid #000;border-radius:12px;box-shadow:4px 5px 0 #000;cursor:pointer}
#accBox .go{background:linear-gradient(180deg,#ffd23a,#ff9f1c);color:#2a1400}#accBox .alt{background:#8a5cff;color:#fff}#accBox .no{background:#2a2040;color:#ccc;font-size:16px}
#accBox .tabs{display:flex;gap:8px;margin-bottom:10px}#accBox .tabs button{margin:0;font-size:16px;background:#2a2040;color:#bbb;box-shadow:3px 3px 0 #000}#accBox .tabs button.on{background:#ffd23a;color:#1b1b2a}
#accBox .err{min-height:18px;color:#ff8a96;font-weight:900;font-size:13px}#accBox .ok{color:#7dffb0}
@media (max-height:500px){#accBox{align-items:flex-start}#accBox h3{font-size:21px}#accBox input{padding:8px 10px;font-size:16px}#accBox button{padding:9px 8px 7px;font-size:17px}}`;
document.head.appendChild(css);
const B=document.createElement('div');B.id='accBox';B.className='hide';document.body.appendChild(B);
['pointerdown','pointerup','click','keydown'].forEach(t=>B.addEventListener(t,e=>e.stopPropagation()));
let after=null;
function close(){B.classList.add('hide');const f=after;after=null;f&&f()}
function intro(head){B.innerHTML=`<div class="c"><h3>${head||'SAVE YOUR PROGRESS'}</h3>
  <p>Heads up: you're playing as a guest. Your story progress, level, DRIP and gear are only saved on <b>this device</b>. Clear your browser or switch phones and it's gone.<br><br>Make a free account and your progress follows you anywhere.</p>
  <button class="go" id="acMake">MAKE AN ACCOUNT ▸</button><button class="alt" id="acLog">I HAVE AN ACCOUNT</button><button class="no" id="acNo">NOT NOW</button></div>`;
  B.querySelector('#acMake').onclick=()=>form('up');B.querySelector('#acLog').onclick=()=>form('in');B.querySelector('#acNo').onclick=close;B.classList.remove('hide')}
function form(mode){B.innerHTML=`<div class="c"><div class="tabs"><button data-m="up">NEW ACCOUNT</button><button data-m="in">LOG IN</button></div>
  <h3>${mode==='up'?'MAKE AN ACCOUNT':'WELCOME BACK'}</h3><p>${mode==='up'?'Pick a username (3–16 letters, numbers or _) and a password (8+ characters). The same account works across the arcade.':'Log in to load your saved progress on this device.'}</p>
  <input id="acU" maxlength="16" autocomplete="username" autocapitalize="off" spellcheck="false" placeholder="Username"><input id="acP" type="password" maxlength="72" autocomplete="${mode==='up'?'new-password':'current-password'}" placeholder="Password">
  <div class="err"></div><button class="go" id="acGo">${mode==='up'?'CREATE & SAVE ▸':'LOG IN ▸'}</button><button class="no" id="acNo">NOT NOW</button></div>`;
  B.querySelectorAll('.tabs button').forEach(b=>{b.classList.toggle('on',b.dataset.m===mode);b.onclick=()=>form(b.dataset.m)});
  const err=B.querySelector('.err'),go=B.querySelector('#acGo');B.querySelector('#acNo').onclick=close;
  go.onclick=async()=>{const u=B.querySelector('#acU').value.trim(),p=B.querySelector('#acP').value;
    if(!/^[A-Za-z0-9_]{3,16}$/.test(u)){err.textContent='Username: 3–16 letters, numbers or _';return}if(p.length<8){err.textContent='Password needs at least 8 characters';return}
    go.disabled=true;err.className='err';err.textContent=mode==='up'?'Creating your account…':'Logging in…';
    try{const r=await rpc(mode==='up'?'eg_signup':'eg_login',{p_username:u,p_password:p});if(!r||!r.sid)throw new Error('Something went wrong');
      lset('aceSid',r.sid);lset('aceUser',r.username||u);
      if(mode==='in'){let had=false;try{had=await pull()}catch(e){}
        if(had){err.className='err ok';err.textContent='Progress loaded! Restarting…';setTimeout(()=>location.reload(),900);return}}
      await push(true);err.className='err ok';err.textContent='Saved to '+(r.username||u)+'. You’re all set!';refreshBtn();setTimeout(close,1100)}
    catch(e){go.disabled=false;err.className='err';err.textContent=e.message}}
  B.classList.remove('hide');setTimeout(()=>{try{B.querySelector('#acU').focus()}catch(e){}},50)}
function account(){B.innerHTML=`<div class="c"><h3>☁ ${user()}</h3><p>You're logged in. Your progress saves to the cloud automatically.</p>
  <button class="go" id="acSave">SAVE NOW</button><button class="alt" id="acOut">LOG OUT</button><button class="no" id="acNo">CLOSE</button><div class="err"></div></div>`;
  const err=B.querySelector('.err');B.querySelector('#acNo').onclick=close;
  B.querySelector('#acSave').onclick=async()=>{await push(true);err.className='err ok';err.textContent='Saved.'};
  B.querySelector('#acOut').onclick=async()=>{await push(true);try{await rpc('eg_logout',{p_sid:sid()})}catch(e){}lset('aceSid',null);lset('aceUser',null);refreshBtn();close()};B.classList.remove('hide')}

/* after every Story chapter: logged in → save now; guest → the card (then carry on) */
function chapterDone(i,next){if(sid()){push(true);next&&next();return}after=next||null;intro('CHAPTER '+(i+1)+' DONE!')}
function open(){after=null;sid()?account():intro()}
window.ACE_ACCOUNT={open,chapterDone,push,user,loggedIn:()=>!!sid()};

/* a menu button under the Locker, so there's always another place to make an account */
function refreshBtn(){const b=document.getElementById('bAcc');if(b)b.textContent=sid()?'☁ '+user()+' · SAVED':'☁ SAVE PROGRESS · ACCOUNT'}
(function hook(){const l=document.getElementById('bLocker');if(!l){setTimeout(hook,400);return}
  if(!document.getElementById('bAcc')){const b=document.createElement('button');b.className='btn b1';b.id='bAcc';
    b.style.cssText='font-size:16px;padding:9px 10px 7px;background:#2a2040;color:#e8dcff';l.parentNode.insertBefore(b,l.nextSibling);b.onclick=open;refreshBtn()}})();
if(sid())setTimeout(()=>push(true),3000);
})();
