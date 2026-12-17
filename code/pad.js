/* ===== ACE DUEL CONTROLLER =====
   Hold the phone sideways like a controller. Left thumb: a D-pad that moves your player (you run to the ball yourself).
   Right thumb: the four face buttons, one per swing. TAP a button to get ready: your player takes the racket back and
   swings by themselves when the ball arrives. Tap early for a cleaner, harder shot; a late tap is rushed. The D-pad
   direction when the ball arrives aims (left/right; up = deep, down = short).  △ LOB  ○ SLICE  ✕ FLAT  □ TOPSPIN
   Serve: tap to toss, tap again at the top.
   A Bluetooth PS5 controller (Gamepad API) works in STORY MODE ONLY. Live matches and practice take on-screen controls
   only, so nobody gets an edge from extra hardware. The Story Mode screen has the pairing steps and a button test.
   Swipe controls stay available as an option; the old arcade modes sit under ARCADE MODES on the menu. */
(function(){
const LV=window.LIVE;if(!LV)return;
let saved=null;try{saved=localStorage.getItem('aceCtl')}catch(e){}
LV.ctl=saved==='swipe'?'swipe':'pad';
const BTN={tri:{t:'lob',lab:'LOB',sym:'△',col:'#35d07f'},cir:{t:'slice',lab:'SLICE',sym:'○',col:'#ff4d5e'},
           crs:{t:'flat',lab:'FLAT',sym:'✕',col:'#4aa8ff'},sq:{t:'topspin',lab:'TOPSPIN',sym:'□',col:'#ff6fd0'}};
const st={x:0,y:0},padTouch={},keys={};

/* ---------- on-screen controller ---------- */
const css=document.createElement('style');css.textContent=`
#pad{position:fixed;inset:0;z-index:18;pointer-events:none;display:none;font-family:'Luckiest Guy',Impact,sans-serif;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}
#pad *{-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}
#pad.on{display:block}
#pad .dp{position:absolute;left:max(14px,env(safe-area-inset-left));bottom:max(14px,env(safe-area-inset-bottom));width:var(--d);height:var(--d);pointer-events:auto;touch-action:none}
#pad .dp i{position:absolute;background:rgba(15,22,48,.45);border:2px solid rgba(255,255,255,.55);box-shadow:inset 0 -3px 0 rgba(0,0,0,.25)}
#pad .dp .h{left:0;right:0;top:33.3%;height:33.3%;border-radius:10px}#pad .dp .v{top:0;bottom:0;left:33.3%;width:33.3%;border-radius:10px}
#pad .dp b{position:absolute;color:rgba(255,255,255,.85);font-size:calc(var(--d)*.13);line-height:1;transform:translate(-50%,-50%)}
#pad .dp .on{color:#ffd23a;text-shadow:0 0 8px #ffd23a}
#pad .dp .nub{position:absolute;left:50%;top:50%;width:26%;height:26%;margin:-13% 0 0 -13%;border-radius:50%;background:rgba(255,255,255,.35);transition:transform .05s}
#pad .fb{position:absolute;right:max(14px,env(safe-area-inset-right));bottom:max(14px,env(safe-area-inset-bottom));width:var(--d);height:var(--d);pointer-events:none}
#pad .b{position:absolute;width:38%;height:38%;border-radius:50%;pointer-events:auto;touch-action:none;display:flex;flex-direction:column;align-items:center;justify-content:center;
  background:radial-gradient(circle at 40% 30%,rgba(58,66,112,.82),rgba(20,26,54,.82));border:3px solid rgba(255,255,255,.7);box-shadow:0 4px 0 rgba(0,0,0,.4);color:var(--c);transition:box-shadow .12s,border-color .12s}
#pad .fb.ready .b{border-color:#ffd23a;animation:padGlow .55s ease-in-out infinite alternate}
@keyframes padGlow{from{box-shadow:0 4px 0 rgba(0,0,0,.4),0 0 0 0 rgba(255,210,58,.0)}to{box-shadow:0 4px 0 rgba(0,0,0,.4),0 0 0 6px rgba(255,210,58,.45)}}
@media (prefers-reduced-motion:reduce){#pad .fb.ready .b{animation:none;box-shadow:0 0 0 4px rgba(255,210,58,.5)}}
#pad .b span{font:900 calc(var(--d)*.17)/1 system-ui,sans-serif}#pad .b small{font-size:calc(var(--d)*.065);letter-spacing:.3px;color:#fff;margin-top:2px}
#pad .b.down{transform:translateY(3px);box-shadow:0 1px 0 rgba(0,0,0,.45);background:radial-gradient(circle at 40% 30%,#5a63a0,#242c58)}
#pad .b.load{box-shadow:0 0 0 4px var(--c),0 1px 0 rgba(0,0,0,.45)}
#pad .tri{left:31%;top:0}#pad .crs{left:31%;bottom:0}#pad .sq{left:0;top:31%}#pad .cir{right:0;top:31%}
#pad .pw{position:absolute;right:calc(max(14px,env(safe-area-inset-right)) + var(--d)*.1);bottom:calc(max(14px,env(safe-area-inset-bottom)) + var(--d) + 8px);width:calc(var(--d)*.8);height:9px;border-radius:5px;background:rgba(0,0,0,.4);border:2px solid rgba(255,255,255,.6);overflow:hidden;opacity:0;transition:opacity .1s}
#pad .pw.on{opacity:1}#pad .pw i{display:block;height:100%;width:0;background:linear-gradient(90deg,#35d07f,#ffd23a,#ff4d5e)}
#padRot{position:fixed;left:50%;top:calc(max(8px,env(safe-area-inset-top)) + 72px);transform:translateX(-50%);z-index:19;pointer-events:none;font:12px/1.2 Nunito,sans-serif;font-weight:800;color:#fff;background:rgba(0,0,0,.45);padding:5px 10px;border-radius:9px;display:none;white-space:nowrap}
#padRot.on{display:block}
`;document.head.appendChild(css);
const pad=document.createElement('div');pad.id='pad';
pad.innerHTML=`<div class="dp"><i class="h"></i><i class="v"></i><b style="left:50%;top:15%">▲</b><b style="left:50%;top:85%">▼</b><b style="left:15%;top:50%">◀</b><b style="left:85%;top:50%">▶</b><div class="nub"></div></div>
<div class="pw"><i></i></div>
<div class="fb">${Object.entries(BTN).map(([k,b])=>`<div class="b ${k}" data-k="${k}" style="--c:${b.col}"><span>${b.sym}</span><small>${b.lab}</small></div>`).join('')}</div>`;
document.body.appendChild(pad);
const rot=document.createElement('div');rot.id='padRot';rot.textContent='Turn your phone sideways to play like a controller';document.body.appendChild(rot);
const fb=pad.querySelector('.fb'),dp=pad.querySelector('.dp'),nub=pad.querySelector('.nub'),pw=pad.querySelector('.pw'),pwi=pad.querySelector('.pw i'),arrows=[...dp.querySelectorAll('b')];
function size(){const s=Math.min(innerWidth,innerHeight);pad.style.setProperty('--d',Math.round(Math.max(118,Math.min(178,s*(innerWidth>innerHeight?.42:.3))))+'px')}
size();addEventListener('resize',size);
['pointerdown','pointerup','pointermove','pointercancel'].forEach(t=>pad.addEventListener(t,e=>e.stopPropagation()));
// holding a button must never trigger the phone's zoom, magnifier or text selection
['touchstart','touchmove','touchend'].forEach(t=>pad.addEventListener(t,e=>{e.stopPropagation();if(e.target.closest('.b,.dp'))e.preventDefault()},{passive:false}));
['gesturestart','gesturechange','dblclick'].forEach(t=>document.addEventListener(t,e=>{if(LV.on)e.preventDefault()},{passive:false}));
document.addEventListener('selectstart',e=>{if(LV.on)e.preventDefault()});
pad.addEventListener('contextmenu',e=>e.preventDefault());
// D-pad: one touch area, 8 directions, slide the thumb without lifting
// sticky directions: the thumb has to move clearly past a boundary to switch, so you don't flicker between
// "left" and "up-left" while running; diagonals are normalised so every direction runs at the same speed
let dpOct=null;
function dpSet(e){const r=dp.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5,l=Math.hypot(dx,dy);
  if(l<.1){padTouch.x=0;padTouch.y=0;dpOct=null;return}
  const a=Math.atan2(dy,dx),Q=Math.PI/4;let o=Math.round(a/Q);
  if(dpOct!==null){let d=a-dpOct*Q;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<Q*.5+.16)o=dpOct}
  dpOct=((o%8)+8)%8;const ang=dpOct*Q;padTouch.x=Math.round(Math.cos(ang)*100)/100;padTouch.y=-Math.round(Math.sin(ang)*100)/100}
dp.addEventListener('pointerdown',e=>{e.preventDefault();padTouch.id=e.pointerId;try{dp.setPointerCapture(e.pointerId)}catch(_){}dpSet(e)});
dp.addEventListener('pointermove',e=>{if(padTouch.id===e.pointerId)dpSet(e)});
const dpEnd=e=>{if(padTouch.id===e.pointerId){padTouch.id=null;padTouch.x=padTouch.y=0;dpOct=null}};
dp.addEventListener('pointerup',dpEnd);dp.addEventListener('pointercancel',dpEnd);
pad.querySelectorAll('.b').forEach(el=>{const k=el.dataset.k;
  el.addEventListener('pointerdown',e=>{e.preventDefault();try{el.setPointerCapture(e.pointerId)}catch(_){}press(k)});
  const up=e=>{release(k)};el.addEventListener('pointerup',up);el.addEventListener('pointercancel',up)});

/* ---------- keyboard and Bluetooth controller ---------- */
const KMAP={KeyI:'tri',KeyL:'cir',KeyK:'crs',KeyJ:'sq'};
const extOK=()=>!!LV.story||!!window.__devKeys;// outside hardware: Story Mode only (devKeys = local testing)
addEventListener('keydown',e=>{if(!LV.on||LV.ctl!=='pad'||!extOK())return;keys[e.code]=1;if(KMAP[e.code]&&!e.repeat)press(KMAP[e.code]);if(/Arrow|Key[WASD]/.test(e.code))e.preventDefault()},true);
addEventListener('keyup',e=>{keys[e.code]=0;if(KMAP[e.code])release(KMAP[e.code])},true);
const GP={0:'crs',1:'cir',2:'sq',3:'tri'},gpPrev={};
const storyPadOn=()=>{try{return localStorage.getItem('aceStoryPad')!=='off'}catch(e){return true}};
function pollGamepad(){let gx=0,gy=0;if(!extOK()||!storyPadOn())return{x:0,y:0};const pads=navigator.getGamepads?navigator.getGamepads():[];
  for(const g of pads){if(!g)continue;const ax=g.axes[0]||0,ay=g.axes[1]||0;if(Math.abs(ax)>.25)gx=ax;if(Math.abs(ay)>.25)gy=-ay;
    const b=i=>g.buttons[i]&&g.buttons[i].pressed;if(b(14))gx=-1;if(b(15))gx=1;if(b(12))gy=1;if(b(13))gy=-1;
    for(const i in GP){const p=!!b(+i),id=g.index+':'+i;if(p&&!gpPrev[id])press(GP[i]);if(!p&&gpPrev[id])release(GP[i]);gpPrev[id]=p}}
  return{x:gx,y:gy}}

/* ---------- stick state, movement and aim ---------- */
function readStick(){const g=pollGamepad();let x=padTouch.x||0,y=padTouch.y||0;
  if(extOK()){if(keys.ArrowLeft||keys.KeyA)x=-1;if(keys.ArrowRight||keys.KeyD)x=1;if(keys.ArrowUp||keys.KeyW)y=1;if(keys.ArrowDown||keys.KeyS)y=-1}
  if(g.x||g.y){x=g.x;y=g.y}const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}st.x=x;st.y=y;
  nub.style.transform=`translate(${x*120}%,${-y*120}%)`;
  arrows[0].classList.toggle('on',y>.3);arrows[1].classList.toggle('on',y<-.3);arrows[2].classList.toggle('on',x<-.3);arrows[3].classList.toggle('on',x>.3)}
function aimNow(){// left/right aims across the court, up = deep, down = short
  return{ax:clamp(st.x*1.15,-1.25,1.25),len:st.y>.3?1:st.y<-.3?.28:.68}}
function showAim(on){// feeds the game's own aim marker while a swing is loaded
  if(!on){if(ptr&&ptr.pad)ptr=null;return}const a=aimNow(),sx=Math.min(W,560)*.3,sy=Math.min(H,820)*.3;
  ptr={pad:1,x0:0,y0:0,x:a.ax*sx,y:-(a.len*sy+20),pts:[]}}

/* ---------- buttons: tap to get ready, the swing happens at contact ---------- */
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
let queued=null;// the shot you are ready for: {k, t}
// Circle (slice) with Down held = DROP SHOT
const styOf=(k,p)=>{const t=BTN[k].t;if(t==='slice'&&st.y<-.3&&game.phase!=='toss')return{t:'drop',pow:0,cv:0};return t==='lob'?{t,pow:0,cv:0}:t==='slice'?{t,pow:.2,cv:st.x>.3?-.8:st.x<-.3?.8:(Math.random()<.5?-.6:.6)}:t==='topspin'?{t,pow:p*.6,cv:0}:{t:'flat',pow:p,cv:0}};
function mark(){pad.querySelectorAll('.b').forEach(e=>e.classList.toggle('load',!!queued&&e.dataset.k===queued.k))}
function press(k){if(!LV.on||LV.ctl!=='pad')return;pad.querySelector('.'+k).classList.add('down');buzz(8);
  const ph=game.phase;
  if(ph==='serveReady'){LV.toss&&LV.toss();serveHold={k,t:performance.now()};return}  // serve: press to toss (hold for the power meter)...
  if(ph==='toss'&&!game.swung){LV.swing&&LV.swing(aimNow(),styOf(k,.55));return}       // ...tap again at the top
  if(ph==='post'||ph==='fault')return;
  // rally: get ready. A second button just changes the shot; the preparation time keeps counting
  queued={k,t:queued?queued.t:performance.now()};mark()}
/* SERVE POWER METER (Virtua Tennis style): press and HOLD to toss, the meter fills as the ball rises, let go to hit.
   Let go right at the top = full power and a PERFECT serve; early = softer; too late = fault. A quick tap still works
   the old way (tap to toss, tap again at the top). */
let serveHold=null;const serveFrac=()=>serveHold?clamp((performance.now()-serveHold.t)/(APEXMS()),0,1.15):0;
function APEXMS(){return 550}
function release(k){const el=pad.querySelector('.'+k);el&&el.classList.remove('down');
  if(serveHold&&serveHold.k===k){const held=performance.now()-serveHold.t,f=serveFrac();serveHold=null;
    if(held>160&&game.phase==='toss'&&!game.swung&&LV.on){const p=Math.min(1,f);LV.swing&&LV.swing(aimNow(),styOf(k,.8*Math.pow(p,1.3)));pw.classList.remove('on')}}}
function fireQueued(){const q=queued;queued=null;mark();pw.classList.remove('on');showAim(false);
  const prep=(performance.now()-q.t)/1000,p=clamp((prep-.15)/.55,0,1);
  LV.swing&&LV.swing(aimNow(),styOf(q.k,p))}

/* ---------- per frame: move the player, show the power bar, keep the court clear in swipe mode ---------- */
const NETLIM=NET-.9;
function frame(){requestAnimationFrame(frame);
  const show=LV.on&&LV.ctl==='pad';pad.classList.toggle('on',show);rot.classList.toggle('on',show&&innerHeight>innerWidth);
  if(!show){queued=null;return}
  readStick();
  const ph=game.phase,serving=ph==='serveReady'||ph==='toss';
  if(!serving&&ph!=='post'){const k=3;player.tx=clamp(player.x+st.x*k,-7.6,7.6);player.tz=clamp(player.z+st.y*k,-4.5,NETLIM);
    if(!st.x&&!st.y){player.tx=player.x;player.tz=player.z}}
  const left=game.T-game.time;
  // glow = "your move": the ball is coming and you are not ready yet, or it is your serve
  fb.classList.toggle('ready',ph==='serveReady'||(ph==='toss'&&!game.swung)||(ph==='incoming'&&!game.swung&&!queued));
  if(queued&&(ph==='post'||ph==='serveReady'||ph==='toss'||ph==='fault')){queued=null;mark()}// a new point or your own serve clears it
  if(serveHold&&ph==='toss'&&!game.swung){const f=serveFrac();pw.classList.add('on');pwi.style.width=Math.round(Math.min(1,f)*100)+'%';pw.classList.toggle('hot',f>.9&&f<=1.08)}
  else if(serveHold&&ph!=='toss'){serveHold=null}
  if(queued){const prep=(performance.now()-queued.t)/1000;pw.classList.add('on');pwi.style.width=Math.round(clamp((prep-.15)/.55,0,1)*100)+'%';
    if(ph==='incoming'&&!game.swung){showAim(true);window.PADCH=1;
      // ready early = clean contact right on time; a rushed tap (under .3 s before contact) swings a little late
      const lag=prep+Math.max(0,left)<.3?.07:0;if(left<=-lag+.008)fireQueued()}
    else{showAim(false);window.PADCH=0}}
  else if(!serveHold){pw.classList.remove('on');window.PADCH=0}}
requestAnimationFrame(frame);

/* ---------- controls screen for head-to-head, with the CONTROLLER / SWIPE choice ---------- */
const sc0=window.showControls;
const ctlCss=document.createElement('style');ctlCss.textContent=`
#padHelp{position:fixed;inset:0;z-index:41;display:flex;align-items:center;justify-content:center;padding:max(12px,env(safe-area-inset-top)) 14px max(12px,env(safe-area-inset-bottom));
  background:radial-gradient(120% 80% at 50% 30%,rgba(18,34,90,.98),rgba(4,8,28,.99));font-family:Nunito,system-ui,sans-serif;color:#e8f3ff}
#padHelp.hide{display:none}
#padHelp .box{width:min(640px,100%);max-height:100%;overflow:auto;text-align:center}
#padHelp h2{margin:0 0 4px;font:34px/1 'Luckiest Guy',Impact,sans-serif;color:#fff;text-shadow:0 4px 0 #1b1b2a}
#padHelp .sub{font-size:13px;font-weight:800;color:#9fc4ff;margin-bottom:10px}
#padHelp .seg{display:inline-flex;background:rgba(255,255,255,.08);border:2px solid rgba(255,255,255,.3);border-radius:12px;padding:3px;margin-bottom:10px}
#padHelp .seg button{font:16px/1 'Luckiest Guy',Impact,sans-serif;border:0;border-radius:9px;padding:10px 16px 8px;background:transparent;color:#cfe0ff;cursor:pointer;min-height:40px}
#padHelp .seg button.on{background:#ffd23a;color:#2a1400}
#padHelp .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(270px,100%),1fr));gap:10px;text-align:left}
#padHelp .card{background:rgba(255,255,255,.06);border:2px solid rgba(127,227,255,.5);border-radius:14px;padding:10px 12px}
#padHelp h4{margin:0 0 6px;font:16px/1.1 'Luckiest Guy',Impact,sans-serif;color:#ffd23a}
#padHelp .r{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;line-height:1.25;padding:3px 0}
#padHelp .r i{flex:0 0 30px;height:30px;border-radius:50%;display:flex;align-items:center;justify-content:center;font:900 17px/1 system-ui;font-style:normal;background:#141a36;border:2px solid rgba(255,255,255,.6)}
#padHelp .r b{color:#fff}
#padHelp .btns{display:flex;gap:10px;margin-top:10px}
#padHelp .btns button{font:22px/1 'Luckiest Guy',Impact,sans-serif;border:3px solid #1b1b2a;border-radius:14px;padding:13px 20px 10px;cursor:pointer;box-shadow:0 4px 0 #1b1b2a;min-height:50px}
#padHelp .go{background:#35d07f;color:#08210f;flex:1}#padHelp .no{background:#fff;color:#1b1b2a;font-size:17px}
@media (max-height:460px){#padHelp h2{font-size:24px}#padHelp .sub{font-size:11px;margin-bottom:6px}#padHelp .seg{margin-bottom:6px}#padHelp .seg button{padding:7px 12px 5px;min-height:34px;font-size:14px}
  #padHelp .card{padding:7px 10px}#padHelp h4{font-size:14px;margin-bottom:3px}#padHelp .r{font-size:12px;padding:1px 0}#padHelp .r i{flex-basis:24px;height:24px;font-size:14px}
  #padHelp .btns{margin-top:6px}#padHelp .btns button{min-height:42px;padding:9px 16px 7px;font-size:19px}#padHelp .note{display:none}}
`;document.head.appendChild(ctlCss);
const help=document.createElement('div');help.id='padHelp';help.className='hide';document.body.appendChild(help);
['pointerdown','pointerup','pointermove'].forEach(t=>help.addEventListener(t,e=>e.stopPropagation()));
let helpGo=null,helpMode='live';
function fillHelp(){const two=helpMode==='live2',info=helpMode==='liveinfo';
  help.innerHTML=`<div class="box"><h2>HOW TO PLAY</h2><div class="sub">${two?'2v2 · net player volleys, baseline covers lobs · ':''}Real tennis · first to 4 games · tiebreak at 3-3</div>
  <div class="seg"><button data-c="pad" class="${LV.ctl==='pad'?'on':''}">🎮 CONTROLLER</button><button data-c="swipe" class="${LV.ctl==='swipe'?'on':''}">👆 SWIPE</button></div>
  ${LV.ctl==='pad'?`<div class="grid">
   <div class="card"><h4>HOLD YOUR PHONE SIDEWAYS</h4>
    <div class="r"><i>✚</i><span><b>D-PAD</b> (left thumb) moves you.</span></div>
    <div class="r"><i style="color:#ffd23a">👆</i><span><b>PRESS A SHOT EARLY</b> and you run to the ball by yourself, then swing on time. The D-pad aims.</span></div>
    <div class="r"><i style="color:#ff9f1c">⏱</i><span>Tap early = cleaner, harder shot. A last-second tap is rushed.</span></div>
    <div class="r"><i>↔</i><span>Aim with the D-pad as the ball arrives: ◀ ▶ sides, ▲ deep, ▼ short.</span></div></div>
   <div class="card"><h4>FACE BUTTONS · SWING TYPES</h4>
    <div class="r"><i style="color:#4aa8ff">✕</i><span><b>FLAT / POWER</b> · fastest ball</span></div>
    <div class="r"><i style="color:#ff6fd0">□</i><span><b>TOPSPIN</b> · dips in, kicks up high</span></div>
    <div class="r"><i style="color:#ff4d5e">○</i><span><b>SLICE</b> · stays low and bends · <b>○ + ▼ = DROP SHOT</b></span></div>
    <div class="r"><i style="color:#35d07f">△</i><span><b>LOB</b> · high and deep, over the net player</span></div>
    <div class="r"><i>🎾</i><span><b>SERVE:</b> HOLD a button to toss and fill the power meter, LET GO at the top for a full-power serve.</span></div>
    <div class="r"><i>💥</i><span>Lobs at you become <b>SMASHES</b>. Ball just out of reach? Press anyway and you <b>DIVE</b> for it.</span></div></div>
  </div><div class="sub note" style="margin:8px 0 0">PS5 controller: Story Mode only. Live and practice use these on-screen controls so everyone is even.</div>`:
  `<div class="grid"><div class="card"><h4>SWIPE</h4>
    <div class="r"><i>👇</i><span><b>HOLD</b> anywhere to load, <b>SWIPE UP</b> and let go to swing.</span></div>
    <div class="r"><i>↔</i><span>Swipe left/right to aim · longer goes deeper. You run to the ball automatically.</span></div>
    <div class="r"><i>🎾</i><span><b>SERVE:</b> tap to toss, swipe up at the top.</span></div></div>
   <div class="card"><h4>SWING TYPES · HOW YOU SWIPE</h4>
    <div class="r"><i>💨</i><span><b>FAST FLICK</b> · power</span></div><div class="r"><i>✔</i><span><b>DIP, THEN UP</b> · topspin</span></div>
    <div class="r"><i>↪</i><span><b>CURVED SWIPE</b> · slice</span></div><div class="r"><i>🌙</i><span><b>SLOW, LONG SWIPE</b> · lob</span></div></div></div>`}
  ${info?`<div class="grid" style="margin-top:10px"><div class="card"><h4>MODES</h4>
    <div class="r"><i>🆚</i><span><b>LIVE 1v1</b> · a real player in real time. Entry 100 🪙, winner takes 180.</span></div>
    <div class="r"><i>👥</i><span><b>LIVE 2v2 TEAMS</b> · pick NET or BASELINE and play with a partner.</span></div>
    <div class="r"><i>🤖</i><span><b>PRACTICE VS BOT</b> · free, any time.</span></div></div>
   <div class="card"><h4>THE MATCH</h4>
    <div class="r"><i>🎾</i><span>Real tennis scoring: 15, 30, 40, deuce. First to 4 games, tiebreak at 3-3.</span></div>
    <div class="r"><i>👀</i><span>You always see your side from behind, and so does your opponent. No view advantage.</span></div>
    <div class="r"><i>🕹</i><span>Arcade modes (same 24 balls, high score) are still under ARCADE MODES.</span></div></div></div>`:''}
  <div class="btns">${info?`<button class="go" id="phGo">GOT IT</button>`:`<button class="no" id="phBack">BACK</button><button class="go" id="phGo">${two?'PICK SPOT':'PLAY'}</button>`}</div></div>`;
  help.querySelectorAll('.seg button').forEach(b=>b.onclick=()=>{LV.ctl=b.dataset.c;try{localStorage.setItem('aceCtl',LV.ctl)}catch(e){}fillHelp()});
  const bk=help.querySelector('#phBack');if(bk)bk.onclick=()=>{help.classList.add('hide')};
  help.querySelector('#phGo').onclick=()=>{help.classList.add('hide');try{audioInit()}catch(e){}const f=helpGo;helpGo=null;f&&f();
    try{if(!info&&LV.ctl==='pad'&&screen.orientation&&screen.orientation.lock)screen.orientation.lock('landscape').catch(()=>{})}catch(e){}}}
window.showControls=function(mode,go){if(mode.indexOf('live')!==0)return sc0(mode,go);helpMode=mode;helpGo=go;fillHelp();help.classList.remove('hide')};

/* no instructions written on the court during play, in any mode: the controls screen before the match covers them */
{const HIDE=new Set(['TAP TO TOSS','TAP ANYWHERE TO TOSS','SWIPE UP NOW!','SWIPE UP AT THE TOP OF THE TOSS','SWIPE UP WHEN THE RING CLOSES']);
  const f0=ctx.fillText,s0=ctx.strokeText;ctx.fillText=function(t){if(HIDE.has(t))return;return f0.apply(this,arguments)};ctx.strokeText=function(t){if(HIDE.has(t))return;return s0.apply(this,arguments)}}
/* the game is head-to-head tennis now, not an arcade game */
document.querySelectorAll('#menu *').forEach(e=>{if(e.children.length===0&&/HEAD-TO-HEAD ARCADE TENNIS/i.test(e.textContent))e.textContent='HEAD-TO-HEAD TENNIS'});
{const fr=document.querySelector('#menu .fair');if(fr)fr.innerHTML='<b>Head-to-head:</b> real tennis against a real player or the practice bot, first to 4 games.<br><span style="opacity:.75">Arcade modes: everyone gets the exact same 24 balls and the higher score wins.</span>'}
/* ---------- menu: head-to-head first, the arcade modes tucked under one button ---------- */
const menu=document.getElementById('menu'),ids=['bRival','bDaily','bPrac'],arc=ids.map(i=>document.getElementById(i)).filter(Boolean);
if(menu&&arc.length){
  const pb=document.createElement('button');pb.className='btn b1';pb.id='bBot';pb.style.cssText='font-size:24px;padding:12px 10px 9px;background:#ffd23a;color:#2a1400';
  pb.innerHTML='PRACTICE VS BOT<small>Head-to-head against the computer</small>';
  const ab=document.createElement('button');ab.className='btn';ab.id='bArcade';ab.style.cssText='font-size:17px;padding:10px;background:rgba(255,255,255,.85);color:#1b1b2a';
  ab.innerHTML='ARCADE MODES ▾';
  arc[0].parentNode.insertBefore(pb,arc[0]);arc[0].parentNode.insertBefore(ab,arc[0]);
  arc.forEach(b=>b.style.display='none');let open=false;
  ab.onclick=()=>{open=!open;arc.forEach(b=>b.style.display=open?'':'none');ab.innerHTML=open?'ARCADE MODES ▴':'ARCADE MODES ▾'};
  pb.onclick=()=>{try{audioInit()}catch(e){}LV.mode='1v1';LV.role='base';window.showControls('live',()=>{document.getElementById('lvBot').onclick()})}}

/* ---------- the menu's "How to play" opens this intro, not the old arcade one ---------- */
{const hb=document.getElementById('bHow');if(hb){hb.onclick=e=>{e.preventDefault();window.showControls('liveinfo',null)}}
  const old=document.getElementById('howS');if(old)old.classList.add('hide')}

/* ---------- sideways camera: closer, behind your player, while a controller match runs ---------- */
// the far player keeps their whole body on screen; anything that rebuilds the view (resize, a court change) gets it re-applied
let camOn=false;const camF=()=>Math.min(1.12*W*(-camZ)/(2*DHW),2.3*H);
function applyCam(){const want=LV.on&&W>H*1.15;if(want){
    f=camF();const nearY=.985*H,farY=.33*H,dzN=-camZ,dzF=L-camZ;
    camH=(nearY-farY)/(f*(1/dzN-1/dzF));hor=farY-f*camH/dzF;buildBG();camOn=true}
  else if(camOn){camOn=false;resize()}}
addEventListener('resize',()=>{if(LV.on)setTimeout(applyCam,0)});
setInterval(()=>{const want=LV.on&&W>H*1.15;if(want?Math.abs(f-camF())>.5:camOn)applyCam()},150);

/* ---------- where to stand: a ring on the court under the ball you have to hit ---------- */
const db0=drawBall;
drawBall=function(){
  if(LV.on&&game.phase==='incoming'&&LV.inc&&!game.swung){const E=LV.inc.E,q=P(E.x,E.z,0),
      pd=LV.ctl==='pad',inR=Math.min(Math.hypot(player.x-(E.x-.55),player.z-(E.z-.4)),pd?Math.hypot(player.x-(E.x+.55),player.z-(E.z-.4)):99)<=(pd?1.5:1.05),
      t=performance.now()/1000,r=q.s*(.9+Math.sin(t*9)*.08),c=inR?'53,208,127':'255,255,255';
    ctx.save();ctx.lineWidth=Math.max(2,q.s*.09);ctx.strokeStyle=`rgba(${c},.85)`;ctx.fillStyle=`rgba(${c},.18)`;
    ctx.beginPath();ctx.ellipse(q.x,q.y,r,r*.36,0,0,7);ctx.fill();ctx.stroke();
    ctx.beginPath();ctx.ellipse(q.x,q.y,r*.45,r*.16,0,0,7);ctx.stroke();ctx.restore()}
  return db0.apply(this,arguments)};

/* ---------- a small match menu: switch controls or leave (leaving a real match counts as a loss) ---------- */
const mcss=document.createElement('style');mcss.textContent=`
#hudMenu{position:fixed;top:max(8px,env(safe-area-inset-top));right:calc(max(8px,env(safe-area-inset-right)) + 54px);z-index:21;width:44px;height:44px;border-radius:50%;display:none;
  align-items:center;justify-content:center;gap:4px;flex-direction:column;background:rgba(255,255,255,.92);border:3px solid #1b1b2a;box-shadow:0 3px 0 #1b1b2a;cursor:pointer;padding:0}
#hudMenu.on{display:flex}#hudMenu i{display:block;width:18px;height:3px;border-radius:2px;background:#1b1b2a}
#hudSheet{position:fixed;inset:0;z-index:46;display:flex;align-items:center;justify-content:center;background:rgba(4,8,28,.72);font-family:Nunito,system-ui,sans-serif}
#hudSheet.hide{display:none}
#hudSheet .box{width:min(320px,92vw);background:#0b1440;border:3px solid #1b1b2a;border-radius:16px;box-shadow:0 5px 0 #1b1b2a;padding:14px;text-align:center;color:#e8f3ff}
#hudSheet h3{margin:0 0 4px;font:24px/1 'Luckiest Guy',Impact,sans-serif;color:#fff}#hudSheet p{margin:0 0 10px;font-size:13px;font-weight:800;color:#9fc4ff}
#hudSheet button{display:block;width:100%;margin:8px 0 0;font:19px/1 'Luckiest Guy',Impact,sans-serif;border:3px solid #1b1b2a;border-radius:12px;padding:12px 10px 9px;cursor:pointer;box-shadow:0 3px 0 #1b1b2a;min-height:46px}
#hudSheet .k{background:#35d07f;color:#08210f}#hudSheet .s{background:#fff;color:#1b1b2a}#hudSheet .x{background:#ff4d5e;color:#fff}
`;document.head.appendChild(mcss);
const hm=document.createElement('button');hm.id='hudMenu';hm.setAttribute('aria-label','Match menu');hm.innerHTML='<i></i><i></i><i></i>';document.body.appendChild(hm);
const sh=document.createElement('div');sh.id='hudSheet';sh.className='hide';document.body.appendChild(sh);
[hm,sh].forEach(el=>['pointerdown','pointerup','pointermove'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation())));
function openSheet(){const practice=!LV.real;
  sh.innerHTML=`<div class="box"><h3>MATCH MENU</h3><p>The match keeps playing while this is open.</p>
   <button class="k" id="hsBack">BACK TO THE MATCH</button>
   <button class="s" id="hsCtl">CONTROLS: ${LV.ctl==='pad'?'🎮 CONTROLLER':'👆 SWIPE'} · SWITCH</button>
   <button class="x" id="hsLeave">${practice?'LEAVE PRACTICE':'FORFEIT MATCH'}</button></div>`;
  sh.classList.remove('hide');
  sh.querySelector('#hsBack').onclick=()=>sh.classList.add('hide');
  sh.querySelector('#hsCtl').onclick=()=>{LV.ctl=LV.ctl==='pad'?'swipe':'pad';try{localStorage.setItem('aceCtl',LV.ctl)}catch(e){}openSheet()};
  const lv=sh.querySelector('#hsLeave');let armed=false;
  lv.onclick=()=>{if(!armed&&!practice){armed=true;lv.textContent='TAP AGAIN TO FORFEIT (COUNTS AS A LOSS)';return}leaveMatch()}}
function leaveMatch(){sh.classList.add('hide');
  try{LV.room&&LV.room.send({k:'bye',from:LV.myId,id:LV.myId,team:LV.myTeam,n:0})}catch(e){}
  LV.on=false;(LV.bots||[]).forEach(b=>b.stop());LV.bots=[];ball.vis=false;ball.segs=[];
  ['lvS','lvC'].forEach(id=>{const e=document.getElementById(id);if(e){e.classList.add('hide');if(id==='lvC')e.className=''}});
  applyCam();try{toMenu()}catch(e){}}
hm.onclick=openSheet;
setInterval(()=>{hm.classList.toggle('on',!!LV.on);if(!LV.on)sh.classList.add('hide')},200);

/* ---------- controller mode swings itself at contact, so the early/late timing bar has nothing to say: keep the court clear ---------- */
{const dm0=drawMeter;drawMeter=function(){if(LV.on&&LV.ctl==='pad')return;return dm0.apply(this,arguments)}}
// the closing timing ring is only needed for the serve toss in controller mode
{const dr0=drawRing;drawRing=function(){if(LV.on&&LV.ctl==='pad'&&game.phase!=='toss')return;return dr0.apply(this,arguments)}}

/* ---------- STORY MODE: the one place a PS5 controller plugs in ---------- */
// Pairing steps, a live "is it connected" check, a button test, an on/off switch, and a warm-up rally that takes the controller.
// LV.story is set only for story play; every live match and practice game leaves it off, so outside hardware stays out of them.
const scss=document.createElement('style');scss.textContent=`
#storyS{position:fixed;inset:0;z-index:42;display:flex;align-items:center;justify-content:center;padding:max(10px,env(safe-area-inset-top)) 12px max(10px,env(safe-area-inset-bottom));
  background:radial-gradient(120% 90% at 50% 20%,#40186e,#08061e);font-family:Nunito,system-ui,sans-serif;color:#f1e8ff}
#storyS.hide{display:none}
#storyS .box{width:min(680px,100%);max-height:100%;overflow:auto;text-align:center}
#storyS h2{margin:0;font:34px/1 'Luckiest Guy',Impact,sans-serif;color:#fff;text-shadow:0 4px 0 #1b1b2a}
#storyS .sub{font-size:13px;font-weight:800;color:#d6bfff;margin:4px 0 10px}
#storyS .grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(300px,100%),1fr));gap:10px;text-align:left}
#storyS .card{background:rgba(255,255,255,.06);border:2px solid rgba(200,160,255,.5);border-radius:14px;padding:10px 12px}
#storyS h4{margin:0 0 6px;font:16px/1.1 'Luckiest Guy',Impact,sans-serif;color:#ffd23a}
#storyS ol{margin:0;padding-left:20px;font-size:13px;font-weight:800;line-height:1.35}#storyS ol li{margin:2px 0}
#storyS .st{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:900;padding:8px 10px;border-radius:10px;background:rgba(0,0,0,.25);margin-bottom:8px}
#storyS .st i{width:12px;height:12px;border-radius:50%;background:#ff4d5e;box-shadow:0 0 8px #ff4d5e;flex:0 0 12px}#storyS .st.ok i{background:#35d07f;box-shadow:0 0 8px #35d07f}
#storyS .test{display:flex;align-items:center;justify-content:space-around;gap:6px;margin:6px 0 8px}
#storyS .dpt,#storyS .fbt{position:relative;width:96px;height:96px;flex:0 0 96px}
#storyS .dpt b,#storyS .fbt b{position:absolute;width:33%;height:33%;display:flex;align-items:center;justify-content:center;border-radius:8px;background:#141a36;border:2px solid rgba(255,255,255,.45);font:900 16px/1 system-ui;color:#cfd6ff;transition:all .08s}
#storyS .fbt b{border-radius:50%}
#storyS .u{left:33.5%;top:0}#storyS .d{left:33.5%;bottom:0}#storyS .l{left:0;top:33.5%}#storyS .r{right:0;top:33.5%}
#storyS b.hit{transform:scale(1.15);background:#ffd23a;color:#2a1400;border-color:#fff;box-shadow:0 0 12px #ffd23a}
#storyS .tl{font-size:12px;font-weight:800;color:#bfa8e8;line-height:1.3}
#storyS .tgl span{flex:1}#storyS .tgl{display:flex;align-items:center;justify-content:space-between;gap:10px;font-size:14px;font-weight:900;margin-top:6px}
#storyS .tgl button{font:15px/1 'Luckiest Guy',Impact,sans-serif;border:2px solid #1b1b2a;border-radius:20px;padding:8px 14px 6px;min-width:70px;cursor:pointer}
#storyS .tgl .on{background:#35d07f;color:#08210f}#storyS .tgl .off{background:#5a5f78;color:#fff}
#storyS .fair{font-size:12px;font-weight:800;color:#bfa8e8;margin-top:8px}
#storyS .btns{display:flex;gap:10px;margin-top:10px}
#storyS .btns button{font:21px/1 'Luckiest Guy',Impact,sans-serif;border:3px solid #1b1b2a;border-radius:14px;padding:12px 18px 9px;cursor:pointer;box-shadow:0 4px 0 #1b1b2a;min-height:48px}
#storyS .go{background:#ffd23a;color:#2a1400;flex:1}#storyS .no{background:#fff;color:#1b1b2a;font-size:17px}
#storyS .soon{display:inline-block;font:13px/1 'Luckiest Guy',Impact,sans-serif;background:#ff4d5e;color:#fff;border-radius:8px;padding:5px 8px 3px;margin-left:6px;vertical-align:middle;text-shadow:none}
@media (max-height:460px){#storyS h2{font-size:24px}#storyS .sub{margin:2px 0 6px;font-size:11px}#storyS .card{padding:7px 10px}#storyS ol{font-size:11.5px}
  #storyS .dpt,#storyS .fbt{width:76px;height:76px;flex:0 0 76px}#storyS .dpt b,#storyS .fbt b{font-size:13px}#storyS .test{margin:0}#storyS .btns button{min-height:40px;padding:8px 14px 6px;font-size:18px}#storyS .fair{display:none}}
`;document.head.appendChild(scss);
const story=document.createElement('div');story.id='storyS';story.className='hide';document.body.appendChild(story);
['pointerdown','pointerup','pointermove'].forEach(t=>story.addEventListener(t,e=>e.stopPropagation()));
story.innerHTML=`<div class="box"><h2>STORY MODE <span class="soon">CHAPTER 1 SOON</span></h2>
 <div class="sub">Level up, unlock gear, beat the bosses. The one mode where you can play with a PS5 controller.</div>
 <div class="grid">
  <div class="card"><h4>🎮 CONNECT A PS5 CONTROLLER</h4>
   <ol><li>Hold <b>PS</b> + <b>CREATE</b> (small button left of the touchpad) until the light flashes.</li>
   <li>Phone <b>Settings → Bluetooth</b> → tap <b>DualSense Wireless Controller</b>.</li>
   <li>Come back here and <b>press any button</b>.</li></ol></div>
  <div class="card"><h4>CONTROLLER CHECK</h4>
   <div class="st" id="stSt"><i></i><span>No controller yet. Pair it, then press a button.</span></div>
   <div class="test"><div class="dpt"><b class="u" data-g="u">▲</b><b class="l" data-g="l">◀</b><b class="r" data-g="r">▶</b><b class="d" data-g="d">▼</b></div>
    <div class="tl">D-pad / left stick<br>moves you<br><br>Face buttons<br>pick the shot</div>
    <div class="fbt"><b class="u" data-g="3" style="color:#35d07f">△</b><b class="l" data-g="2" style="color:#ff6fd0">□</b><b class="r" data-g="1" style="color:#ff4d5e">○</b><b class="d" data-g="0" style="color:#4aa8ff">✕</b></div></div>
   <div class="tgl"><span>Use controller in Story Mode</span><button id="stTog"></button></div></div>
 </div>
 <div class="fair">Live 1v1, 2v2 and practice always use the on-screen controls, so every player is even.</div>
 <div class="btns"><button class="no" id="stBack">BACK</button><button class="go" id="stWarm">WARM-UP RALLY</button></div></div>`;
const stSt=story.querySelector('#stSt'),stTog=story.querySelector('#stTog');
function paintTog(){const on=storyPadOn();stTog.textContent=on?'ON':'OFF';stTog.className=on?'on':'off'}
stTog.onclick=()=>{try{localStorage.setItem('aceStoryPad',storyPadOn()?'off':'on')}catch(e){}paintTog()};
let stLoop=0;
function storyTest(){if(story.classList.contains('hide')){stLoop=0;return}stLoop=requestAnimationFrame(storyTest);
  const pads=navigator.getGamepads?[...navigator.getGamepads()].filter(Boolean):[],g=pads[0];
  stSt.classList.toggle('ok',!!g);stSt.querySelector('span').textContent=g?'Connected: '+(g.id.replace(/\(.*?\)/g,'').trim().slice(0,38)||'controller'):'No controller yet. Pair it, then press a button.';
  const on={};if(g){const b=i=>g.buttons[i]&&g.buttons[i].pressed,ax=g.axes[0]||0,ay=g.axes[1]||0;[0,1,2,3].forEach(i=>on[i]=b(i));
    on.u=b(12)||ay<-.5;on.d=b(13)||ay>.5;on.l=b(14)||ax<-.5;on.r=b(15)||ax>.5}
  story.querySelectorAll('[data-g]').forEach(e=>e.classList.toggle('hit',!!on[e.dataset.g]))}
function openStory(){paintTog();story.classList.remove('hide');if(!stLoop)stLoop=requestAnimationFrame(storyTest)}
story.querySelector('#stBack').onclick=()=>story.classList.add('hide');
// warm-up: a rally against the bot with the controller switched on; it ends as soon as you leave
story.querySelector('#stWarm').onclick=()=>{story.classList.add('hide');try{audioInit()}catch(e){}LV.mode='1v1';LV.role='base';LV.ctl='pad';LV.story=true;
  try{screen.orientation&&screen.orientation.lock&&screen.orientation.lock('landscape').catch(()=>{})}catch(e){}document.getElementById('lvBot').onclick()};
setInterval(()=>{if(LV.story&&!LV.on&&story.classList.contains('hide')){const s0=LV.storyT||(LV.storyT=performance.now());if(performance.now()-s0>3000){LV.story=false;LV.storyT=0}}else LV.storyT=0},500);
{const pb=document.getElementById('bBot');if(pb){const sb=document.createElement('button');sb.className='btn b1';sb.id='bStory';
  sb.style.cssText='font-size:24px;padding:12px 10px 9px;background:linear-gradient(180deg,#9b5cff,#6a2fd6);color:#fff';
  sb.innerHTML='STORY MODE<small>🎮 PS5 controller works here</small>';pb.parentNode.insertBefore(sb,pb);sb.onclick=openStory}}

/* ---------- a buzz when your racket meets the ball ---------- */
const sw1=LV.swing;LV.swing=function(){const was=game.swung;const r=sw1.apply(this,arguments);if(!was&&game.phase==='outgoing')buzz(18);return r};
})();
