/* ===== ACE DUEL EASY HIT: one tap is a good shot =====
   With ASSIST on (the default, switch it in the pause menu) live and story matches play like this:
   - works with swipes and with the on-screen controller; your player runs to the ball by themself (motion.js), and when you swing a ball that is close the player lunges the
     last steps to it, so "TOO FAR" only happens on balls that are really out of reach;
   - the timing window is about twice as wide, and a timing ring on the left of the screen closes in as the ball comes:
     tap when it turns green (a plain tap hits a safe deep shot; swipe only if you want to aim);
   - a mistimed or wild swipe no longer sprays the ball out or into the net: shots are kept inside the lines with a
     margin, so points are won and lost in rallies instead of on unforced errors.
   With ASSIST off everything plays exactly as before (the full skill game). */
(function(){
const LV=window.LIVE;if(!LV||typeof shotTarget!=='function')return;
const easy=()=>LV.on&&(LV.assistOn?LV.assistOn():true);
// wider timing windows for YOUR swing only (bots keep their own odds): swapped in for the moment you swing
const W0=JSON.parse(JSON.stringify(WIN));
/* the timing windows [PERFECT, GOOD, OK] in seconds. Ranked matches keep one fixed set for every player (unchanged);
   story and practice keep the wide GOOD/OK windows (the ring still turns green for GOOD) but PERFECT needs real timing (the full-skill game is .055) */
const WRANK={rally:[.11,.24,.36],volley:[.09,.2,.3],serve:[.09,.2,.32]},
  WSTORY={rally:[.075,.24,.36],volley:[.062,.2,.3],serve:[.062,.2,.32]},
  WPRAC={rally:[.068,.24,.36],volley:[.056,.2,.3],serve:[.056,.2,.32]};
const winNow=()=>LV.real?WRANK:LV.story?WSTORY:WPRAC;let WE=winNow();
function setWin(src){const auto=!!LV.autoSwing;for(const k in src)for(let i=0;i<3;i++)WIN[k][i]=(auto&&i===0&&src!==W0)?-1:src[k][i]}
let mine=false;
// shots land inside the lines (with a margin for spin and power added later)
const st0=shotTarget;
shotTarget=function(kind,aim,dt,side){if(!mine||!easy())return st0(kind,aim,dt,side);
  const t=st0(kind,aim,dt*.35,side);
  if(kind==='serve'){const s=-side;let bx=t.x*s;bx=Math.max(.45,Math.min(HW-.5,bx));return{x:bx*s,z:Math.max(NET+2.2,Math.min(SVC_F-.9,t.z))}}
  return{x:Math.max(-(HW-.55),Math.min(HW-.55,t.x)),z:Math.max(NET+3.4,Math.min(L-2.3,t.z))}};
// the last lunge: a ball within 2.4 m counts as in reach (swipe mode calls swing(), controller buttons call LIVE.swing())
function wrap(f){return function(){if(!easy())return f.apply(this,arguments);
  if(LV.inc&&game.phase==='incoming'&&!game.swung){const E=LV.inc.E,fx=E.x-.55,fz=E.z-.4,d=Math.hypot(player.x-fx,player.z-fz);
    if(d>.9&&d<2.4){const k=(d-.85)/d;player.x+=(fx-player.x)*k;player.z+=(fz-player.z)*k;player.tx=player.x;player.tz=player.z}}
  mine=true;WE=winNow();setWin(WE);try{return f.apply(this,arguments)}finally{mine=false;setWin(W0)}}}
swing=wrap(swing);LV.swing=wrap(LV.swing);
// timing ring
const css=document.createElement('style');css.textContent=`
#ezRing{position:fixed;left:calc(max(14px,env(safe-area-inset-left)) + 8px);top:29%;width:86px;height:86px;z-index:15;pointer-events:none;opacity:0;transition:opacity .15s}
#ezRing.on{opacity:1}
#ezRing i{position:absolute;inset:0;border-radius:50%;border:5px solid rgba(255,255,255,.9);box-shadow:0 0 0 3px rgba(0,0,0,.45)}
#ezRing u{position:absolute;left:50%;top:50%;width:86px;height:86px;margin:-43px 0 0 -43px;border-radius:50%;border:4px solid #ffe14a;box-sizing:border-box}
#ezRing b{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font:20px/1 'Luckiest Guy',Impact,sans-serif;color:#fff;text-shadow:0 2px 0 #000;letter-spacing:1px}
#ezRing.go i{border-color:#35d07f;background:rgba(53,208,127,.28);box-shadow:0 0 0 3px #000,0 0 22px #35d07f}
#ezRing.go b{color:#35ffa0;transform:scale(1.15)}
#ezRing.srv b{font-size:15px}`;document.head.appendChild(css);
const R=document.createElement('div');R.id='ezRing';R.innerHTML='<i></i><u></u><b>TAP</b>';document.body.appendChild(R);
const U=R.querySelector('u'),B=R.querySelector('b');let on=false;
function frame(){requestAnimationFrame(frame);
  const ez=easy(),ph=game.phase;let show=false;WE=winNow();
  // with the controller your swing is timed for you once a shot is pressed, so the ring only helps on the serve
  if(ez&&!game.swung&&(ph==='toss'||(ph==='incoming'&&LV.ctl!=='pad'))&&game.T){const left=game.T-game.time,w=WE[game.kind==='volley'?'volley':game.kind==='serve'?'serve':'rally'];
    if(left<1.3&&left>-w[2]){show=true;const s=Math.max(1,1+left*1.6);U.style.transform=`scale(${s.toFixed(3)})`;
      const g=Math.abs(left)<=w[1];R.classList.toggle('go',g);B.textContent=g?'NOW!':'TAP'}}
  else if(ez&&ph==='serveReady'){show=true;R.classList.remove('go');U.style.transform='scale(1)';B.textContent='SERVE'}
  R.classList.toggle('srv',ph==='serveReady');
  if(show!==on){on=show;R.classList.toggle('on',show)}}
frame();
})();
