// ===== broadcast polish: TV-style replay package, cinematic replay camera, a HUD that gets out of the way, call-outs that never pile up, real pin sound =====
(function(){
// --- the screen reacts to the phase: hints and side cards step aside while the ball is live
const css=document.createElement('style');css.textContent=`
#info small,#fire{transition:opacity .35s ease}
body[data-ph=roll] #info small,body[data-ph=settle] #info small,body[data-ph=result] #info small,body[data-ph=sweep] #info small{opacity:0}
body[data-ph=replay] #info,body[data-ph=replay] #fire{opacity:0;pointer-events:none}
.sb,#sc{transition:opacity .3s}body[data-ph=replay] .sb,body[data-ph=replay] #sc{opacity:0}
#info{transition:opacity .35s ease}
body:not([data-ph=ready]):not([data-ph=over]) #apTab{opacity:0!important;pointer-events:none!important;transition:opacity .3s}
#rpk{position:absolute;inset:0;pointer-events:none;z-index:6;opacity:0;transition:opacity .25s}
html,body,body *{touch-action:manipulation}#cv{touch-action:none}
body:has(#lvup) #apToast,body:has(#lvup) #apTab,body:has(#lk) #apTab,body:has(#lk) #apToast{opacity:0!important;pointer-events:none!important}
body[data-ph=ready] #apTab,body[data-ph=over] #apTab{top:13%!important}
#info{transition:opacity .35s ease,min-height .3s ease,padding .3s ease}
body[data-ph=roll] #info,body[data-ph=settle] #info,body[data-ph=result] #info,body[data-ph=sweep] #info{min-height:0;padding-top:8px;padding-bottom:8px}
body[data-ph=roll] #info small,body[data-ph=settle] #info small,body[data-ph=result] #info small,body[data-ph=sweep] #info small{display:none}
#ov>.card{background:linear-gradient(180deg,rgba(16,28,84,.80) 0%,rgba(8,14,48,.90) 38%,rgba(5,9,32,.96) 100%),url(art/arena_4k.webp) center 18%/cover!important;
border:1px solid rgba(127,180,255,.28)!important;box-shadow:0 0 0 1px rgba(5,10,28,.9),0 18px 50px rgba(0,0,0,.55),inset 0 1px 0 rgba(255,255,255,.12)!important;backdrop-filter:blur(2px)}
#rpk.on{opacity:1}
#rpk .bar{position:absolute;left:0;right:0;height:9vh;background:#000;transition:transform .45s cubic-bezier(.2,1,.3,1)}
#rpk .bar.t{top:0;transform:translateY(-100%)}#rpk .bar.b{bottom:0;transform:translateY(100%)}
#rpk.on .bar{transform:none}
#rpk .bug{position:absolute;left:12px;bottom:calc(9vh + 14px);display:flex;align-items:stretch;transform:translateX(-120%);transition:transform .5s .15s cubic-bezier(.2,1.3,.3,1);filter:drop-shadow(0 4px 10px rgba(0,0,0,.6))}
#rpk.on .bug{transform:none}
#rpk .bug .r{background:linear-gradient(180deg,#ff3b4a,#b3001e);color:#fff;font:15px/1 'Russo One',sans-serif;letter-spacing:.06em;padding:9px 12px 8px 26px;position:relative;clip-path:polygon(0 0,100% 0,92% 100%,0 100%)}
#rpk .bug .r:before{content:'';position:absolute;left:10px;top:50%;width:9px;height:9px;margin-top:-4.5px;border-radius:50%;background:#fff;animation:rpb 1s steps(2) infinite}
@keyframes rpb{50%{opacity:0}}
#rpk .bug .n{background:linear-gradient(180deg,#14205a,#070c2c);color:#ffd23a;font:15px/1 'Russo One',sans-serif;letter-spacing:.05em;padding:9px 14px 8px 16px;margin-left:-8px;clip-path:polygon(8% 0,100% 0,100% 100%,0 100%);border-top:2px solid #ffd23a}
#rpk .sm{position:absolute;right:12px;top:calc(9vh + 12px);font:800 11px/1 Barlow,sans-serif;letter-spacing:.2em;color:#fff;background:rgba(255,255,255,.14);border:1px solid rgba(255,255,255,.35);border-radius:4px;padding:5px 8px;backdrop-filter:blur(4px)}
#rpk .sk{position:absolute;left:0;right:0;bottom:3vh;text-align:center;font:700 12px/1 Barlow,sans-serif;letter-spacing:.18em;color:rgba(255,255,255,.75)}
#rpk .sk b{color:#ffd23a}`;document.head.appendChild(css);
const rp=document.createElement('div');rp.id='rpk';rp.innerHTML='<div class="bar t"></div><div class="bar b"></div><div class="bug"><span class="r">REPLAY</span><span class="n" id="rpn">STRIKE</span></div><div class="sm">SLOW-MO</div><div class="sk"><b>TAP</b> TO SKIP</div>';
(document.getElementById('stage')||document.body).appendChild(rp);
let lastPh='',lastName='STRIKE';
const b0=banner;banner=function(t){if(/STRIKE|DOUBLE|TURKEY|HAMBONE|BAGGER|PERFECT/.test(String(t)))lastName=String(t);return b0.apply(this,arguments);};
drawReplayOverlay=function(){};
const u0=update;update=function(dt){u0.apply(this,arguments);const ph=S.phase;if(ph!==lastPh){lastPh=ph;document.body.dataset.ph=ph;
if(ph==='replay'){try{const c=camTarget();camS.p=c.p;camS.t=c.t;camS.f=c.f;}catch(e){}document.getElementById('rpn').textContent=/STRIKE|DOUBLE|TURKEY|HAMBONE|BAGGER|PERFECT/.test(window.__lastCut||'')?window.__lastCut:lastName;rp.classList.add('on');}else rp.classList.remove('on');}};
// --- replay camera: ride low behind the ball, then swing round the pin deck at impact
const ct0=camTarget;camTarget=function(){if(S.phase==='replay'&&S.rp&&S.rec&&S.rec.length){const k=S.rp.t/S.rec.length,b=S.ball;
const hitAt=S.rec.findIndex(f=>f.hit),kh=hitAt>0?hitAt/S.rec.length:0.45;
if(k<kh&&b&&!b.gone){return {p:v3(b.x*0.6+0.5,0.62,Math.max(44,b.z-3.4)),t:v3(b.x*0.4,0.45,b.z+9),r:9,f:1.15};}
const u=Math.min(1,(k-kh)/(1-kh)),a=-0.45+u*0.8;return {p:v3(Math.sin(a)*5,1.1+u*0.45,61-Math.cos(a)*5),t:v3(0,0.6,61.2),r:2.6,f:1.0};}
return ct0.apply(this,arguments);};
// a scenery piece that can't be placed from an unusual camera angle is skipped, never allowed to stop the game
const dm0=drawMasking;drawMasking=function(){ctx.save();try{dm0.apply(this,arguments);}catch(e){}ctx.restore();};
// --- call-outs: never stacked on top of each other, never over the lane number in the pin camera
const pop1=pop;pop=function(text,col,size,y){const sz=size||24;if(y==null)y=H*0.5;
if((S.phase==='settle'||S.phase==='result'||S.phase==='replay'||S.phase==='roll')&&y<H*0.43&&!/MPH/.test(text))y=H*0.44;
for(let g=0;g<6;g++){const hit=pops.find(p=>p.life>0.25&&Math.abs(p.y-y)<(sz+(p.size||24))*0.62);if(!hit)break;y=hit.y+(sz+(hit.size||24))*0.68;}
return pop1(text,col,size,y);};
// --- pin sound: real wooden "clock" hits built once (several takes), layered into a proper crash
let PB=null;function pinBufs(a){if(PB&&PB.sr===a.sampleRate)return PB.b;const sr=a.sampleRate,out=[];
for(let v=0;v<8;v++){const L=Math.floor(sr*0.32),buf=a.createBuffer(1,L,sr),d=buf.getChannelData(0);
const modes=[[260+Math.random()*60,0.045,1],[720+Math.random()*120,0.025,0.55],[1500+Math.random()*200,0.012,0.2]];
for(const [f,tau,amp] of modes){const ph=Math.random()*6.28;for(let i=0;i<L;i++){const t=i/sr;d[i]+=Math.sin(6.2832*f*t*(1+0.01*Math.exp(-t*30))+ph)*amp*Math.exp(-t/tau);}}
let lp=0;for(let i=0;i<Math.floor(sr*0.006);i++){const w=Math.random()*2-1;lp=lp*0.3+w*0.7;d[i]+=lp*0.9*(1-i/(sr*0.006));}
let pk=0;for(let i=0;i<L;i++)pk=Math.max(pk,Math.abs(d[i]));for(let i=0;i<L;i++)d[i]/=pk;out.push(buf);}
PB={sr:a.sampleRate,b:out};return out;}
function hit(g,at,rate){const a=AC;if(!a)return;const bs=pinBufs(a),s=a.createBufferSource(),v=a.createGain(),p=a.createStereoPanner?a.createStereoPanner():null;
s.buffer=bs[Math.floor(Math.random()*bs.length)];s.playbackRate.value=rate||(0.88+Math.random()*0.26);v.gain.value=g;s.connect(v);
if(p){p.pan.value=(Math.random()-0.5)*0.9;v.connect(p);p.connect(master);}else v.connect(master);s.start(a.currentTime+(at||0));}
let lastPin=0,lastWall=0;
sfx.pin=function(v){const a=AC;if(!a)return;if(a.currentTime-lastPin<0.022)return;lastPin=a.currentTime;const k=Math.min(1,v||0.5);if(window.__recPin&&window.__recPin(0.14+0.5*k))return;hit(0.08+0.22*k);};
sfx.crash=function(n){const a=AC;if(!a)return;n=n||10;const k=Math.min(1,n/10);if(n>=6&&window.__recCrash&&window.__recCrash(0.6+0.35*k))return;
if(window.__recPin&&window.__recPin(0.5+0.3*k)){for(let i=1;i<Math.min(n,5);i++)setTimeout(()=>window.__recPin(0.2+Math.random()*0.25),40+Math.random()*260);tone(70,0.3,'sine',0.35,0,40);return;}tone(78,0.4,'sine',0.55,0,40);noise(0.18,500,0.25,0,1,'lowpass');
hit(0.45,0,0.8);for(let i=0;i<5+n*3;i++){const at=Math.pow(Math.random(),1.7)*0.7;hit((0.1+Math.random()*0.22)*(1-at*0.6),at);}
noise(0.8,2600,0.12+0.18*k,0.02,0.6,'bandpass',800);};
sfx.wall=function(){const a=AC;if(!a)return;if(a.currentTime-lastWall<0.09)return;lastWall=a.currentTime;if(window.__recPin&&window.__recPin(0.08,0.55+Math.random()*0.1))return;hit(0.07,0,0.55+Math.random()*0.1);};
})();