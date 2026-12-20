/* ===== ACE DUEL HUD: broadcast-style polish =====
   Scoreboard like a TV score bug: glass panel, neon accent edge, a header strip (match format + LIVE), your row
   highlighted, games in gold chips, points in bright chips that pop when they change, and a serving ball.
   Player cards get name plates and team-colored frames (cyan = you, magenta = rival).
   The D-pad and the shot buttons get a glassy look with depth and a glow when pressed. */
(function(){
const css=document.createElement('style');css.id='aceHudCss';css.textContent=`
#lvS{background:linear-gradient(180deg,rgba(18,26,70,.92),rgba(7,11,36,.94))!important;border:0!important;border-radius:12px!important;
  box-shadow:0 0 0 2px rgba(255,255,255,.14),0 0 0 4px rgba(4,6,20,.65),0 6px 18px rgba(0,0,0,.45)!important;-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px)}
#lvS::before{content:'';position:absolute;left:0;top:0;bottom:0;width:4px;background:linear-gradient(180deg,#7fe3ff,#9b5cff 60%,#ff3d7f);z-index:2}
#lvS .lvhd{display:grid;grid-template-columns:1fr 30px 44px;gap:6px;align-items:center;padding:4px 9px 2px 14px;font:900 9px/1.2 Nunito,system-ui,sans-serif;letter-spacing:1.4px;color:#9fb3e8;
  background:linear-gradient(90deg,rgba(127,227,255,.16),rgba(155,92,255,.10) 60%,transparent);border-bottom:1px solid rgba(255,255,255,.10)}
#lvS .lvhd span{text-align:center}#lvS .lvhd .lvlive{text-align:left;display:flex;align-items:center;gap:6px;white-space:nowrap;overflow:hidden}
#lvS .lvhd .lvlive i{width:7px;height:7px;border-radius:50%;background:#ff3d5e;box-shadow:0 0 6px #ff3d5e;animation:hudLive 1.4s infinite}
@keyframes hudLive{50%{opacity:.35}}
#lvS .lvrow{padding:6px 9px 4px 14px!important;text-shadow:0 2px 0 rgba(0,0,0,.35)}
#lvS .lvrow+.lvrow{border-top:1px solid rgba(255,255,255,.07)!important}
#lvS .lvme{background:linear-gradient(90deg,rgba(127,227,255,.22),rgba(127,227,255,0) 70%)!important}
#lvS .lvgm{background:linear-gradient(180deg,#ffe066,#ffb92e);color:#3a1d00!important;border-radius:7px;padding:3px 0 1px;box-shadow:inset 0 -2px 0 rgba(0,0,0,.18),0 1px 0 rgba(0,0,0,.4);text-shadow:none}
#lvS .lvpt{background:linear-gradient(180deg,#ffffff,#dfe6f7)!important;color:#111735!important;border-radius:7px!important;box-shadow:inset 0 -2px 0 rgba(0,0,0,.14),0 1px 0 rgba(0,0,0,.4);text-shadow:none}
#lvS .lvpt.pop,#lvS .lvgm.pop{animation:hudPop .45s cubic-bezier(.2,1.6,.4,1)}
@keyframes hudPop{0%{transform:scale(1.45);filter:brightness(1.4)}100%{transform:none}}
#lvS .lvsv{width:11px!important;height:11px!important;background:radial-gradient(circle at 35% 30%,#ffffb0,#d8f03a 55%,#9fb81a)!important;box-shadow:0 0 8px #e8ff3a,0 1px 0 rgba(0,0,0,.5)!important}
#lvC{border:0!important;box-shadow:0 0 0 2px rgba(0,0,0,.6),0 6px 14px rgba(0,0,0,.4)!important;border-radius:10px!important;background:linear-gradient(180deg,#ffe066,#ffb92e)!important}
#lvC.win{background:linear-gradient(180deg,#5cf09b,#25b866)!important}
/* player cards */
.acePor{border:0!important;border-radius:12px!important;box-shadow:0 0 0 2px #7fe3ff,0 0 0 4px rgba(4,6,20,.7),0 0 16px rgba(127,227,255,.45),0 6px 14px rgba(0,0,0,.45)!important}
.acePor.r{box-shadow:0 0 0 2px #ff5fa2,0 0 0 4px rgba(4,6,20,.7),0 0 16px rgba(255,95,162,.45),0 6px 14px rgba(0,0,0,.45)!important}
.acePor b{background:linear-gradient(180deg,rgba(10,16,50,.2),rgba(6,9,30,.95))!important;letter-spacing:1.2px!important}
.acePor.won{box-shadow:0 0 0 2px #ffd23a,0 0 0 4px rgba(4,6,20,.7),0 0 22px rgba(255,210,58,.9)!important}
.acePor.lost{box-shadow:0 0 0 2px #ff4d5e,0 0 0 4px rgba(4,6,20,.7),0 0 16px rgba(255,77,94,.7)!important;filter:saturate(.6)}
/* controller */
#pad .dp i{background:linear-gradient(180deg,rgba(40,52,110,.55),rgba(12,18,46,.6))!important;border:1.5px solid rgba(255,255,255,.35)!important;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.25),inset 0 -4px 0 rgba(0,0,0,.28),0 4px 12px rgba(0,0,0,.3)!important;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}
#pad .dp .nub{background:radial-gradient(circle at 40% 35%,rgba(255,255,255,.75),rgba(200,215,255,.35) 60%,rgba(255,255,255,.15))!important;box-shadow:0 3px 8px rgba(0,0,0,.35)}
#pad .b{background:radial-gradient(circle at 40% 28%,rgba(80,92,170,.92),rgba(22,28,70,.94) 70%)!important;box-shadow:inset 0 2px 0 rgba(255,255,255,.22),inset 0 -4px 0 rgba(0,0,0,.35),0 5px 12px rgba(0,0,0,.4)!important}
#pad .b.down{background:radial-gradient(circle at 40% 28%,rgba(110,124,210,.95),rgba(30,38,90,.95) 70%)!important;box-shadow:0 0 18px var(--c),inset 0 -1px 0 rgba(0,0,0,.4)!important}
#pad .pw.hot{box-shadow:0 0 12px #ffd23a,0 0 4px #fff}
#booth{background:linear-gradient(180deg,rgba(18,26,70,.92),rgba(7,11,36,.94))!important;border:0!important;box-shadow:0 0 0 2px rgba(255,255,255,.14),0 0 0 4px rgba(4,6,20,.55),0 8px 20px rgba(0,0,0,.45)!important}
`;document.head.appendChild(css);
/* header strip + score pops */
function hook(){const S=document.getElementById('lvS');if(!S){setTimeout(hook,500);return}
  if(!S.querySelector('.lvhd')){const h=document.createElement('div');h.className='lvhd';h.innerHTML='<span class="lvlive"><i></i><em id="hudFmt" style="font-style:normal">LIVE</em></span><span>GAMES</span><span>PTS</span>';
    const tb=S.querySelector('.tb');S.insertBefore(h,tb&&tb.parentNode===S?tb.nextSibling:S.firstChild)}
  ['lvPa','lvPb','lvGa','lvGb'].forEach(id=>{const e=document.getElementById(id);if(!e||e._hud)return;e._hud=1;let last=e.textContent;
    new MutationObserver(()=>{if(e.textContent===last)return;last=e.textContent;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop')}).observe(e,{childList:true,characterData:true,subtree:true})});
  // header text: what kind of match this is
  setInterval(()=>{const f=document.getElementById('hudFmt'),LV=window.LIVE||{};if(!f)return;
    const t=LV.story?'STORY · LIVE':LV.real||LV.room?'ONLINE · LIVE':LV.mode==='2v2'?'DOUBLES · LIVE':'LIVE';if(f.textContent!==t)f.textContent=t},800)}
hook();
/* hit feel: a PERFECT gives a quick flash and a tiny camera kick, a big flat drive a small kick (game feel, like Virtua Tennis) */
const fl=document.createElement('div');fl.style.cssText='position:fixed;inset:0;z-index:15;pointer-events:none;opacity:0;background:radial-gradient(circle at 50% 60%,rgba(255,255,230,.55),rgba(255,255,230,0) 60%);transition:opacity .22s';document.body.appendChild(fl);
let kickT=0;function kick(px,ms){const c=document.getElementById('c');if(!c)return;const t0=performance.now();cancelAnimationFrame(kickT);
  const step=()=>{const k=1-(performance.now()-t0)/ms;if(k<=0){c.style.transform='';return}c.style.transform=`translate(${(Math.random()-.5)*2*px*k}px,${(Math.random()-.5)*2*px*k}px)`;kickT=requestAnimationFrame(step)};step()}
window.ACE_FX={hit(q,ty){if(q==='PERFECT'){fl.style.transition='none';fl.style.opacity='1';requestAnimationFrame(()=>{fl.style.transition='opacity .25s';fl.style.opacity='0'});kick(4,160)}
  else if(ty==='flat')kick(2,110)}};

/* ---------- SOUND that keeps playing (iPhone) ----------
   iPhones mute web-game audio with the ring/silent switch and suspend it after interruptions, while the voices
   (normal audio files) still play, which made sound come and go. Ask for "playback" audio (ignores the silent
   switch, like a video), and wake the audio engine on every touch and whenever the game comes back on screen. */
try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
function wake(){try{if(typeof audioInit==='function')audioInit();if(typeof AC!=='undefined'&&AC&&AC.state!=='running')AC.resume()}catch(e){}}
['pointerdown','touchend','keydown','click'].forEach(t=>window.addEventListener(t,wake,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden)wake()});
/* ---------- CLEAN HUD during points ----------
   While the ball is in play only the essentials stay: score, controls, the ball. Player cards, the level pill and
   the tester button fade out and come back between points. */
const css2=document.createElement('style');css2.textContent=`
body.acePlay #padRot,#padRot.seen{display:none!important}
body.acePlay .acePor,body.acePlay #gPill,body.acePlay .gearPill,body.acePlay #tsBtn{opacity:0!important;pointer-events:none!important;transition:opacity .25s}
.acePor,#tsBtn{transition:opacity .35s}
#lvS{transform-origin:top left}@media (orientation:landscape){#lvS{transform:scale(.86)}}
#booth{max-width:380px!important}#booth .txt,#booth p{font-size:13px!important;line-height:1.25!important}`;document.head.appendChild(css2);
setInterval(()=>{const LV=window.LIVE||{},ph=typeof game!=='undefined'&&game.phase;const on=!!LV.on&&(ph==='incoming'||ph==='outgoing'||ph==='toss'||ph==='wait');document.body.classList.toggle('acePlay',on)},120);
setTimeout(()=>{const r=document.getElementById('padRot');if(r)r.classList.add('seen')},6000);
/* ---------- camera choice in the menu ---------- */
(function camBtn(){const l=document.getElementById('bCourt')||document.getElementById('bLocker');if(!l){setTimeout(camBtn,500);return}if(document.getElementById('bCam'))return;
  const b=document.createElement('button');b.className='btn b1';b.id='bCam';b.style.cssText='font-size:16px;padding:9px 10px 7px;background:#2a1f55;color:#efe6ff';
  const cur=()=>{try{return localStorage.getItem('aceCam')==='tv'?'tv':'close'}catch(e){return'close'}};
  b.textContent=cur()==='tv'?'🎥 CAMERA: TV (WIDE)':'🎥 CAMERA: CLOSE (3RD PERSON)';
  b.onclick=()=>{try{localStorage.setItem('aceCam',cur()==='tv'?'close':'tv')}catch(e){}location.reload()};
  l.parentNode.insertBefore(b,l.nextSibling)})();
})();
