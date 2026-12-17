/* ===== ACE DUEL TESTER TOOLS =====
   Regular players must swing every ball themselves (no auto-play). Testers get a 🧪 button during matches:
   SKIP & WIN / SKIP & LOSE end the match at once (story goes straight to the next scene), AUTO-PLAY lets the game
   swing for you, and every story chapter is open (story_rest checks ACE_TESTER).
   Who is a tester: an account whose username is in TESTERS (logged in through the in-game account), or this device
   after opening the game once with the tester link (?tester=<code>). ?tester=off turns it off on this device. */
(function(){
const TESTERS=['dominateubro'];
const CODE='acejp-2026';
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}};
try{const q=new URLSearchParams(location.search).get('tester');if(q===CODE)ls('aceTester','1');else if(q==='off'){ls('aceTester',null);ls('aceTesterAuto',null)}}catch(e){}
const on=()=>{if(ls('aceTester')==='1')return true;const u=(ls('aceUser')||'').toLowerCase();return!!u&&TESTERS.includes(u)};
window.ACE_TESTER={on};
const LV=window.LIVE;if(!LV)return;
const css=document.createElement('style');css.textContent=`
#tsBtn{position:fixed;right:calc(max(8px,env(safe-area-inset-right)) + 6px);top:calc(max(8px,env(safe-area-inset-top)) + 96px);z-index:60;font:15px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;padding:6px 10px 4px;font-size:12px;border:3px solid #000;border-radius:10px;background:#ff3d7f;color:#fff;box-shadow:3px 4px 0 #000;display:none}
#tsBtn.on{display:block}@media (orientation:portrait){#tsBtn{top:calc(max(8px,env(safe-area-inset-top)) + 150px)}#tsMenu{top:calc(max(8px,env(safe-area-inset-top)) + 188px)}}
#tsMenu{position:fixed;right:calc(max(8px,env(safe-area-inset-right)) + 6px);top:calc(max(8px,env(safe-area-inset-top)) + 134px);z-index:61;display:none;flex-direction:column;gap:6px;background:#1a1030;border:3px solid #fff;border-radius:14px;padding:10px;box-shadow:6px 7px 0 #000}
#tsMenu.on{display:flex}
#tsMenu button{font:16px/1 'Luckiest Guy',Impact,sans-serif;padding:9px 14px 7px;border:3px solid #000;border-radius:10px;box-shadow:3px 3px 0 #000;cursor:pointer;color:#fff;background:#3a2a60;white-space:nowrap}
#tsMenu .w{background:#2fbf71}#tsMenu .l{background:#c0392b}#tsMenu .a.on{background:#ffd23a;color:#1b1b2a}`;
document.head.appendChild(css);
const B=document.createElement('button');B.id='tsBtn';B.textContent='🧪 TESTER';document.body.appendChild(B);
const M=document.createElement('div');M.id='tsMenu';M.innerHTML=`<button class="w">⏭ SKIP &amp; WIN</button><button class="l">⏭ SKIP &amp; LOSE</button><button class="a">AUTO-PLAY: OFF</button>`;document.body.appendChild(M);
['pointerdown','pointerup','touchstart','touchend','click'].forEach(t=>{B.addEventListener(t,e=>e.stopPropagation());M.addEventListener(t,e=>e.stopPropagation())});
const auto=M.querySelector('.a'),paintA=()=>{const o=ls('aceTesterAuto')==='on';auto.classList.toggle('on',o);auto.textContent='AUTO-PLAY: '+(o?'ON':'OFF')};paintA();
B.onclick=()=>M.classList.toggle('on');
M.querySelector('.w').onclick=()=>{M.classList.remove('on');LV.skipMatch&&LV.skipMatch(true)};
M.querySelector('.l').onclick=()=>{M.classList.remove('on');LV.skipMatch&&LV.skipMatch(false)};
auto.onclick=()=>{ls('aceTesterAuto',ls('aceTesterAuto')==='on'?'off':'on');paintA()};
setInterval(()=>{const show=on()&&!!LV.on;B.classList.toggle('on',show);if(!show)M.classList.remove('on')},400);
})();
