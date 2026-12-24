(function(){
const LV=window.LIVE;if(!LV)return;const TS=LV.TS||{};
if(window.ACE_UP)return;window.ACE_UP=1;
const cl=(v,a,b)=>v<a?a:v>b?b:v;
let REPLAYS=true;try{REPLAYS=localStorage.getItem('aceReplay')!=='off'}catch(e){}

/* ---------- styles ---------- */
const st=document.createElement('style');st.textContent=`
body.aceReplay #pad,body.aceReplay #padRot,body.aceReplay .acePor,body.aceReplay #tsBtn,body.aceReplay #lvC,body.aceReplay #lvS{opacity:0!important;pointer-events:none!important;transition:opacity .25s}
#aceRep{position:fixed;inset:0;z-index:30;display:none;cursor:pointer;-webkit-tap-highlight-color:transparent}
body.aceReplay #aceRep{display:block}
#aceRep .tag{position:absolute;top:auto;bottom:calc(max(8px,env(safe-area-inset-bottom)) + 9vh + 8px);left:max(14px,env(safe-area-inset-left));display:flex;align-items:center;gap:8px;
  font:20px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#fff;background:linear-gradient(90deg,#d61f3a,#ff4d5e);padding:8px 14px 6px;border-radius:6px;
  box-shadow:0 3px 0 #1b1b2a,0 0 0 2px #1b1b2a;transform:skewX(-8deg)}
#aceRep .tag i{width:10px;height:10px;border-radius:50%;background:#fff;animation:aceBl 1s steps(2) infinite}
#aceRep .what{position:absolute;bottom:calc(max(8px,env(safe-area-inset-bottom)) + 9vh + 52px);left:max(16px,env(safe-area-inset-left));font-size:18px!important;font:15px/1 'Luckiest Guy',Impact,sans-serif;color:#ffe14a;letter-spacing:.5px;text-shadow:0 2px 0 #1b1b2a}
#aceRep .skip{position:absolute;bottom:calc(max(8px,env(safe-area-inset-bottom)) + 9vh + 10px);right:max(16px,env(safe-area-inset-right));font:800 13px/1 Nunito,sans-serif;color:rgba(255,255,255,.85);
  background:rgba(0,0,0,.45);padding:8px 12px;border-radius:20px;border:1px solid rgba(255,255,255,.25)}
@keyframes aceBl{50%{opacity:0}}
.aceStats{display:grid;grid-template-columns:1fr auto 1fr;gap:4px 10px;margin:4px 0 12px;padding:10px 12px;border-radius:14px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.12);
  font:800 14px/1.25 Nunito,sans-serif;color:#e8f3ff}
.aceStats .h{font:15px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;color:#9fc4ff;padding-bottom:4px}
.aceStats .l{color:#9fc4ff;font-size:12px;text-transform:uppercase;letter-spacing:.5px;align-self:center}
.aceStats .a{text-align:right}.aceStats .b{text-align:left}
.aceStats .w{color:#ffe14a}
#lvE{overflow-y:auto;-webkit-overflow-scrolling:touch}
@media (max-height:560px){#lvE{align-items:flex-start}#lvE h2{font-size:30px}#lvE p{margin:2px 0 6px}
  .aceStats{grid-template-columns:repeat(2,auto 1fr auto);font-size:12px;gap:2px 8px;padding:6px 10px;margin:2px 0 6px}
  .aceStats .h{display:none}#lvE button{margin-top:6px;min-height:44px;padding:10px 14px 8px}}
`;document.head.appendChild(st);
const ov=document.createElement('div');ov.id='aceRep';ov.innerHTML='<div class="tag"><i></i>REPLAY</div><div class="what"></div><div class="skip">TAP TO SKIP ▸▸</div>';
document.body.appendChild(ov);
['pointerdown','pointerup','pointermove','touchstart'].forEach(t=>ov.addEventListener(t,e=>{e.stopPropagation();if(t==='pointerdown')REP.stop()},{passive:true}));

/* ---------- recorder ---------- */
const BUF=[],KEEP=4.5;
function snapFig(o){const s={};for(const k in o){const v=o[k];const t=typeof v;if(t==='number'||t==='boolean'||t==='string')s[k]=v}return s}
function allFigs(){try{return LV.on&&LV.figs?LV.figs().filter(Boolean):[player,opp]}catch(e){return[player,opp]}}
function record(){const fs=allFigs();BUF.push({t:performance.now()/1000,ph:game.phase,kind:game.kind,
  b:{x:ball.x,z:ball.z,h:ball.h,vis:ball.vis,fire:ball.fire,spin:ball.spin},f:fs.map(snapFig),o:fs});
  const cut=performance.now()/1000-KEEP;while(BUF.length&&BUF[0].t<cut)BUF.shift()}
function apply(fr){Object.assign(ball,fr.b);ball.segs=ball.segs||[];fr.o.forEach((o,i)=>Object.assign(o,fr.f[i]));game.phase=fr.ph;game.kind=fr.kind}

/* ---------- stats ---------- */
let S=null,logRef=null,logLen=0,hits=0,prevPh='',lastRep=-9,ptN=0,bigShot='';
function newStats(){return{pts:[0,0],aces:[0,0],win:[0,0],err:[0,0],perf:0,shots:0,serve:0,rally:0}}
const h0=SFX.hit,p0=SFX.perfect;
SFX.perfect=function(){if(S&&LV.on&&!REP.on)S.perf++;return p0.apply(this,arguments)};
function onPoint(entry){ptN++;const mine=entry.startsWith('US '),why=entry.replace(/^(US|THEM) /,''),me=mine?0:1,them=1-me;
  if(S){S.pts[me]++;S.rally=Math.max(S.rally,hits);
    const ace=hits<=1&&/WINNER|MISSED/.test(why);
    if(ace)S.aces[me]++;else if(/WINNER|MISSED/.test(why))S.win[me]++;
    if(/OUT|NET|FAULT/.test(why))S.err[them]++}
  const ace=hits<=1&&/WINNER|MISSED/.test(why);
  if(ace&&mine){try{banner('ACE!','#ffe14a',66,(game.kmh?game.kmh+' KM/H':'UNTOUCHABLE'))}catch(e){}}
  try{if(mine&&navigator.vibrate)navigator.vibrate(ace?[20,40,30]:14)}catch(e){}
  // replay only the moments worth seeing, never two points in a row
  let what='';
  if(TS&&TS.done)what=mine?'MATCH POINT · '+why:'MATCH POINT';
  else if(ace)what=mine?'YOUR ACE':'ACE';
  else if(bigShot==='SMASH'&&/WINNER|MISSED/.test(why))what='SMASH WINNER';
  else if(hits>=8)what=hits+'-SHOT RALLY';
  else if(mine&&/WINNER/.test(why)&&hits>=3)what='WINNER';
  hits=0;bigShot='';
  if(what&&REPLAYS&&!LV.real&&ptN-lastRep>1&&!document.hidden){lastRep=ptN;REP.queue(what)}}

/* ---------- replay player ---------- */
const REP={on:false,frames:null,i:0,clock:0,end:0,saved:null,what:'',pend:null,t0:0,zoom:1,
  queue(what){const at=performance.now();this.pend={what,at}},
  start(){const p=this.pend;this.pend=null;if(!p||!BUF.length)return;
    const tEnd=p.at/1000+.28,tStart=tEnd-2.1;const fr=BUF.filter(f=>f.t>=tStart&&f.t<=tEnd);if(fr.length<8)return;
    this.saved={f:BUF[BUF.length-1],banner:game.banner,pops,parts,rings,trail:ball.trail.slice(),segs:ball.segs,bt:ball.t,meter:game.meter,timers:game.timers};
    pops=[];parts=[];rings=[];game.banner=null;game.meter=null;ball.trail=[];ball.segs=[];
    this.frames=fr;this.i=0;this.clock=fr[0].t;this.end=fr[fr.length-1].t;this.on=true;this.t0=performance.now();this.zoom=1;
    ov.querySelector('.what').textContent=p.what;document.body.classList.add('aceReplay');
    try{SFX.whoosh&&SFX.whoosh()}catch(e){}},
  step(rdt){const fr=this.frames;this.clock+=rdt*.42;const i0=this.i;while(this.i<fr.length-1&&fr[this.i+1].t<=this.clock)this.i++;
    if(this.i!==i0){const a=fr[i0].f,b=fr[this.i].f;for(let j=0;j<b.length;j++)if(a[j]&&!(a[j].swingT>0)&&b[j].swingT>0){try{h0.call(SFX)}catch(e){}}}
    apply(fr[this.i]);
    if(this.clock>=this.end+.05)this.stop()},
  stop(){if(!this.on)return;this.on=false;const s=this.saved;apply(s.f);game.banner=s.banner;pops=s.pops;parts=s.parts;rings=s.rings;ball.trail=s.trail;ball.segs=s.segs;ball.t=s.bt;game.meter=s.meter;
    const paused=performance.now()-this.t0;
    // the match clock skips the replay, so the next point starts as if no time passed
    try{if(LV.on&&LV.shiftClock)LV.shiftClock(paused)}catch(e){}
    document.body.classList.remove('aceReplay')}};
window.ACE_REPLAY=REP;

/* ---------- update hook ---------- */
const u0=update;
update=function(dt){
  if(REP.on)return;
  if(REP.pend&&performance.now()-REP.pend.at>480&&LV.on&&game.phase==='post'){REP.start();if(REP.on)return}
  if(REP.pend&&(!LV.on||game.phase!=='post'))REP.pend=null;
  const r=u0.apply(this,arguments);
  if(LV.on){
    if(LV.log!==logRef){logRef=LV.log;logLen=0;S=newStats();hits=0;ptN=0;lastRep=-9}
    while(LV.log.length>logLen){onPoint(LV.log[logLen++])}
    const ph=game.phase;
    if(ph!==prevPh&&(ph==='outgoing'||ph==='incoming'||ph==='watch'))hits++;
    if(ph==='outgoing'&&prevPh!=='outgoing'){if(S){S.shots++;if((prevPh==='toss'||prevPh==='serveReady')&&game.kmh)S.serve=Math.max(S.serve,game.kmh)}}
    prevPh=ph;
    try{const lp=pops[pops.length-1];if(lp&&/SMASH/.test(lp.txt))bigShot='SMASH'}catch(e){}
    record()}
  else BUF.length=0;
  return r};

/* ---------- court life: ball marks, dust, contact rings ---------- */
const marks=[],dust=[];let pH=null,pV=0,bT=0;
function watchBall(rdt){
  for(let i=marks.length-1;i>=0;i--){marks[i].t+=rdt;if(marks[i].t>3.2)marks.splice(i,1)}
  for(let i=dust.length-1;i>=0;i--){dust[i].t+=rdt;if(dust[i].t>.55)dust.splice(i,1)}
  if(!ball.vis||game.phase==='menu'){pH=null;return}
  const h=ball.h;if(pH!=null){const v=h-pH;if(pV<-.002&&v>=-.0005&&h<.25&&performance.now()-bT>150){bT=performance.now();
      marks.push({x:ball.x,z:ball.z,t:0});if(marks.length>6)marks.shift();
      for(let k=0;k<6;k++)dust.push({x:ball.x,z:ball.z,a:Math.random()*6.28,s:.3+Math.random()*.5,t:0})}pV=v}pH=h}
const dz0=drawZones;
drawZones=function(){
  if(!REP.on)dz0.apply(this,arguments);
  if(game.phase==='menu')return;
  marks.forEach(m=>{const p=P(m.x,m.z,0),a=cl(1-m.t/3.2,0,1)*.38,r=Math.max(2.5,p.s*.11);
    ctx.fillStyle=`rgba(30,24,20,${a})`;ctx.beginPath();ctx.ellipse(p.x,p.y,r*1.6,r*.55,0,0,7);ctx.fill();
    ctx.fillStyle=`rgba(255,255,255,${a*.35})`;ctx.beginPath();ctx.ellipse(p.x,p.y,r*.9,r*.28,0,0,7);ctx.fill()});
  dust.forEach(d=>{const k=d.t/.55,x=d.x+Math.cos(d.a)*d.s*k,z=d.z+Math.sin(d.a)*d.s*k*.6,p=P(x,z,k*.25);
    ctx.fillStyle=`rgba(235,225,205,${(1-k)*.35})`;ctx.beginPath();ctx.arc(p.x,p.y,Math.max(1.5,p.s*.05*(1+k*2)),0,7);ctx.fill()})};
// the function declarations above are globals of the game script, so re-point them by name
try{const a=drawRing;drawRing=function(){if(REP.on)return;return a.apply(this,arguments)}}catch(e){}
try{const a=drawAim;drawAim=function(){if(REP.on)return;return a.apply(this,arguments)}}catch(e){}
try{const a=drawTutorial;drawTutorial=function(){if(REP.on)return;return a.apply(this,arguments)}}catch(e){}
try{const a=drawMeter;drawMeter=function(){if(REP.on)return;return a.apply(this,arguments)}}catch(e){}

/* ---------- broadcast camera ---------- */
let pan=0,zm=1,fx=0,fy=0;
const d0=draw;
draw=function(rdt){
  rdt=rdt||.016;watchBall(rdt);
  if(REP.on)REP.step(rdt);
  const close=typeof CAMMODE==='undefined'||CAMMODE!=='tv',live=LV.on&&game.phase!=='menu';
  let tp=0,tz=1,tx=W/2,ty=H/2;
  if(live&&close){tp=-cl(player.x,-6,6)*W*.0028;tz=1.04}
  if(REP.on&&ball.vis){const b=P(ball.x,ball.z,ball.h*BH);tz=1.12;tx=W/2+(cl(b.x,0,W)-W/2)*.5;ty=H/2+(cl(b.y,0,H)-H/2)*.5;tp=0}
  const k=Math.min(1,rdt*(REP.on?3:4));pan+=(tp-pan)*k;zm+=(tz-zm)*k;fx+=(tx-fx||0)*k;fy+=(ty-fy||0)*k;if(!fx)fx=W/2;if(!fy)fy=H/2;
  const ox=(zm>1.06?fx:W/2),oy=(zm>1.06?fy:H/2);
  ctx.save();ctx.translate(ox+pan,oy);ctx.scale(zm,zm);ctx.translate(-ox,-oy);
  try{d0.apply(this,arguments)}finally{ctx.restore()}
  if(REP.on){// TV letterbox, grade and edge vignette
    const bh=H*.09;ctx.fillStyle='#000';ctx.fillRect(0,0,W,bh);ctx.fillRect(0,H-bh,W,bh);
    const g=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*.35,W/2,H/2,Math.max(W,H)*.75);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,20,.45)');ctx.fillStyle=g;ctx.fillRect(0,bh,W,H-bh*2);
    ctx.fillStyle='rgba(255,240,200,.05)';ctx.fillRect(0,bh,W,H-bh*2);
    const k2=cl((REP.clock-REP.frames[0].t)/(REP.end-REP.frames[0].t),0,1);ctx.fillStyle='rgba(255,255,255,.18)';ctx.fillRect(W*.1,H-bh*.5-2,W*.8,4);ctx.fillStyle='#ff4d5e';ctx.fillRect(W*.1,H-bh*.5-2,W*.8*k2,4)}};

/* ---------- end-of-match stats ---------- */
function renderStats(){const e=document.getElementById('lvE');if(!e||!S)return;let box=e.querySelector('.aceStats');
  if(!box){box=document.createElement('div');box.className='aceStats';const c=e.querySelector('.c');(c&&c.parentNode?c.parentNode.insertBefore(box,c.nextSibling):e.querySelector('.box').appendChild(box))}
  const row=(l,a,b)=>{const wa=a>b?' w':'',wb=b>a?' w':'';return`<div class="a${wa}">${a}</div><div class="l">${l}</div><div class="b${wb}">${b}</div>`};
  box.innerHTML='<div class="a h">YOU</div><div class="l h"></div><div class="b h">THEM</div>'+row('Points won',S.pts[0],S.pts[1])+row('Aces',S.aces[0],S.aces[1])+row('Winners',S.win[0],S.win[1])+row('Errors',S.err[0],S.err[1])+
    `<div class="a">${S.serve?S.serve+' km/h':'—'}</div><div class="l">Top serve</div><div class="b"></div>`+
    `<div class="a">${S.perf}</div><div class="l">Perfect hits</div><div class="b"></div>`+
    `<div class="a">${S.rally}</div><div class="l">Longest rally</div><div class="b"></div>`;
  try{const all=JSON.parse(localStorage.getItem('aceCareer')||'{}');all.m=(all.m||0)+1;all.aces=(all.aces||0)+S.aces[0];all.win=(all.win||0)+S.win[0];all.serve=Math.max(all.serve||0,S.serve);all.rally=Math.max(all.rally||0,S.rally);localStorage.setItem('aceCareer',JSON.stringify(all))}catch(e){}
  window.ACE_STATS=S}
const lvE=document.getElementById('lvE');
if(lvE)new MutationObserver(()=>{if(!lvE.classList.contains('hide')){REP.stop();renderStats()}}).observe(lvE,{attributes:true,attributeFilter:['class']});
// story matches skip that screen: keep the numbers for the story card
window.ACE_STATS_NOW=()=>S;

/* ---------- menu toggle for replays ---------- */
function addToggle(){const sheet=document.getElementById('hudSheet');if(!sheet||document.getElementById('repBtn')){return}
  const ref=[...sheet.querySelectorAll('button')].pop();if(!ref)return;const b=ref.cloneNode(false);b.id='repBtn';b.className=ref.className;
  const lab=()=>b.textContent='🎬 REPLAYS: '+(REPLAYS?'ON':'OFF');lab();
  b.onclick=e=>{e.stopPropagation();REPLAYS=!REPLAYS;try{localStorage.setItem('aceReplay',REPLAYS?'on':'off')}catch(_){}lab()};
  ref.parentNode.insertBefore(b,ref.nextSibling)}
addToggle();setTimeout(addToggle,1500);setTimeout(addToggle,4000);
document.addEventListener('visibilitychange',()=>{if(document.hidden)REP.stop()});
})();
