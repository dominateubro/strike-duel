/* ===== ACE DUEL MOTION: fluid movement for live matches =====
   Everyone speeds up and slows down instead of sliding at one fixed speed.
   Your player (controller mode): the D-pad direction (pad.js writes it as a target 3 m ahead) sets a target velocity;
   the body accelerates into it and brakes out of it. Everyone else (opponent, partners, bots, swipe mode) eases
   toward where they are heading and settles on arrival, so position updates from the network glide instead of step.
   The live module still calls moveTo/moveZ; this mover handles both axes, then parks tz on the current spot so the
   old constant-speed z step has nothing left to do. Outside live matches the original mover runs untouched. */
(function(){
const LV=window.LIVE;if(!LV||typeof moveTo!=='function')return;
const mv0=moveTo,NETLIM=NET-.9;
/* analog D-pad: how far the thumb sits from the centre sets the speed (a nudge walks, the edge sprints), and the direction
   is free, snapping onto the 8 main directions only when the thumb is close to one of them */
let ana=null;
(function hook(){const dp=document.querySelector('#pad .dp');if(!dp){setTimeout(hook,300);return}let id=null;
  const upd=e=>{const r=dp.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5,l=Math.hypot(dx,dy);
    // D-pad feel (Virtua Tennis): 8 clean directions at full running speed, and a direction sticks until the thumb
    // is clearly past the boundary, so runs don't wobble between "left" and "up-left"
    if(l<.1){ana={x:0,z:0};oct=null;return}const Q=Math.PI/4,a=Math.atan2(-dy,dx);let o=Math.round(a/Q);
    if(oct!==null){let d=a-oct*Q;d=Math.atan2(Math.sin(d),Math.cos(d));if(Math.abs(d)<Q*.5+.16)o=oct}
    oct=((o%8)+8)%8;ana={x:Math.cos(oct*Q),z:Math.sin(oct*Q)}};let oct=null;
  dp.addEventListener('pointerdown',e=>{id=e.pointerId;upd(e)});dp.addEventListener('pointermove',e=>{if(e.pointerId===id)upd(e)});
  const end=e=>{if(e.pointerId===id){id=null;ana=null;oct=null}};dp.addEventListener('pointerup',end);dp.addEventListener('pointercancel',end)})();
// ranked (coin) matches: everyone plays with the same settings, so ASSIST is locked on for both players there
const assistOn=()=>{if(LV.real)return true;try{return localStorage.getItem('aceAssist')!=='off'}catch(e){return true}};LV.assistOn=assistOn;
/* ASSIST safety nets: if you never picked a shot, your player still puts a safe topspin ball back in play; if you toss and
   never tap again, a safe kick serve goes in instead of a fault. Your own taps always come first (these wait until late). */
// players must swing themselves: the auto-rescue swing only runs for testers who switch AUTO-PLAY on (tester.js)
const autoPlay=()=>{try{return!!(window.ACE_TESTER&&window.ACE_TESTER.on()&&localStorage.getItem('aceTesterAuto')==='on')}catch(e){return false}};
(function nets(){requestAnimationFrame(nets);if(!LV.on||LV.ctl!=='pad'||!autoPlay()||game.swung)return;const ph=game.phase,left=game.T-game.time;
  // the safety net is only a rescue: it can never score a PERFECT (LV.autoSwing tells ease.js to cap it at GOOD)
  const net=(a,o)=>{if(!LV.swing)return;LV.autoSwing=true;try{LV.swing(a,o)}finally{LV.autoSwing=false}};
  if(ph==='incoming'&&LV.inc&&left<=-.1&&!document.querySelector('#pad .b.load'))net({ax:0,len:.62},{t:'topspin',pow:.25,cv:0});
  else if(ph==='toss'&&left<=-.1)net({ax:-(game.side||1)*.25,len:.45},{t:'topspin',pow:.3,cv:0})})();
/* the match menu gets an ASSIST switch (it only ever changes your own player) */
(function menuSwitch(){const sh=document.getElementById('hudSheet');if(!sh){setTimeout(menuSwitch,400);return}
  new MutationObserver(()=>{const box=sh.querySelector('.box');if(!box||box.querySelector('#hsAssist'))return;const b=document.createElement('button');b.className='s';b.id='hsAssist';
    const paint=()=>{b.textContent=LV.real?'ASSIST: ON · SAME FOR BOTH PLAYERS IN RANKED':'ASSIST: '+(assistOn()?'ON · RUNS TO THE BALL':'OFF · YOU DO IT ALL')+' · SWITCH';b.disabled=!!LV.real;b.style.opacity=LV.real?.6:''};paint();
    b.onclick=()=>{if(LV.real)return;try{localStorage.setItem('aceAssist',assistOn()?'off':'on')}catch(e){}paint()};const ref=box.querySelector('#hsLeave');box.insertBefore(b,ref)}).observe(sh,{childList:true,subtree:true})})();
moveTo=function(o,sp,dt){
  if(!LV.on||dt<=0)return mv0(o,sp,dt);
  if(!(o._zw!==undefined&&o.tz===o._zw))o._tz=o.tz;// someone gave a new z target
  const tz=o._tz===undefined?o.z:o._tz,v=o._v||(o._v={x:0,z:0}),e=k=>1-Math.exp(-dt*k);
  let tvx,tvz;
  if(o===player&&LV.ctl==='pad'){
    // the stick, read back from the 3 m look-ahead target the controller sets every frame
    let sx=(o.tx-o.x)/3,sz=(tz-o.z)/3;const l=Math.hypot(sx,sz);if(l>1){sx/=l;sz/=l}if(l<.05){sx=0;sz=0}
    if(ana){sx=ana.x;sz=ana.z}// a thumb on the on-screen pad: use its analog reading
    const ph=game.phase,go=!(ph==='post'||ph==='serveReady'||ph==='toss');tvx=go?sx*sp:0;tvz=go?sz*sp:0;
    // ASSIST (on by default): with your thumb off the pad your player runs to the ball by himself, to the forehand or
    // backhand spot, whichever is closer, and walks back to the middle of the baseline after each shot. The pad always wins.
    // VIRTUA-TENNIS STYLE: once you've pressed a shot button for the incoming ball, your player runs to the hitting
    // spot on his own and the D-pad only aims the shot. Get your button in early and you're set up in time.
    const charging=go&&window.PADCH&&ph==='incoming'&&LV.inc&&!game.swung;
    if(charging){const E=LV.inc.E,f={x:E.x-.55,z:E.z-.4},bk={x:E.x+.55,z:E.z-.4},T=Math.hypot(f.x-o.x,f.z-o.z)<=Math.hypot(bk.x-o.x,bk.z-o.z)+.8?f:bk;
      const dx=T.x-o.x,dz=clamp(T.z,-4.5,NETLIM)-o.z,d=Math.hypot(dx,dz),want=Math.min(sp,d*9);tvx=d>.03?dx/d*want:0;tvz=d>.03?dz/d*want:0}
    else if(go&&!sx&&!sz&&assistOn()){let T=null,k=1;
      if(ph==='incoming'&&LV.inc&&!game.swung){const E=LV.inc.E,f={x:E.x-.55,z:E.z-.4},b={x:E.x+.55,z:E.z-.4};
        T=Math.hypot(f.x-o.x,f.z-o.z)<=Math.hypot(b.x-o.x,b.z-o.z)+.8?f:b}
      else if(ph==='outgoing'||ph==='watch'||ph==='wait'){T={x:-.5,z:o.z>3?o.z:-.6};k=.55}
      if(T){const dx=T.x-o.x,dz=clamp(T.z,-4.5,NETLIM)-o.z,d=Math.hypot(dx,dz),want=Math.min(sp*k,d*6);if(d>.04){tvx=dx/d*want;tvz=dz/d*want}}}
    // speeding up, braking, and a sharp plant-and-push when reversing direction
    // crisp arcade footwork: near-instant start, quick stop, hard plant when you reverse (Virtua Tennis feel)
    const acc=tvx*v.x+tvz*v.z<-.5?60:Math.hypot(tvx,tvz)>Math.hypot(v.x,v.z)?34:46;v.x+=(tvx-v.x)*e(acc);v.z+=(tvz-v.z)*e(acc);
    o.x=clamp(o.x+v.x*dt,-7.6,7.6);o.z=clamp(o.z+v.z*dt,-4.5,NETLIM)}
  else{
    const dx=o.tx-o.x,dz=tz-o.z,dist=Math.hypot(dx,dz);let want=Math.min(sp,dist*7);if(dist<.03)want=0;
    tvx=dist?dx/dist*want:0;tvz=dist?dz/dist*want:0;v.x+=(tvx-v.x)*e(12);v.z+=(tvz-v.z)*e(12);
    const nx=o.x+v.x*dt,nz=o.z+v.z*dt;o.x=dx>0?Math.min(nx,o.tx):Math.max(nx,o.tx);o.z=dz>0?Math.min(nz,tz):Math.max(nz,tz)}
  // the run cycle follows real speed: slow steps when easing in, full stride at top speed, still when stopped
  const spd=Math.hypot(v.x,v.z);if(spd>.35)o.run=(o.run||0)+dt*16*Math.min(1.15,.45+spd/sp*.7);else o.run=0;
  o.tz=o._zw=o.z};
})();
