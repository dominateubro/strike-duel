// ===== arena crowd: Strike Duel's own crowd, built fresh for every reaction so no two cheers sound alike (no voices, no "woo hoo") =====
(function(){
// the shared crowd add-on is switched off for this game (one recorded clip per reaction, including a yell); it also brought the Arcade Pass, so load that here
if(!window.__ARCADEPASS){try{const ap=document.createElement('script');ap.src='https://ballpark-duel.vercel.app/rewards-kit.js?v=1';ap.setAttribute('data-game','bw');document.head.appendChild(ap);}catch(e){}}
const R=(a,b)=>a+Math.random()*(b-a);let NB=null,bed=null,bedG=null,lastAt=0,lastKind='';
function nb(a){if(NB&&NB.sampleRate===a.sampleRate)return NB;const n=a.sampleRate*4,b=a.createBuffer(2,n,a.sampleRate);for(let c=0;c<2;c++){const d=b.getChannelData(c);let p=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;p=0.97*p+0.03*w;d[i]=w*0.6+p*2.2;}}return NB=b;}
function noiseSrc(a){const s=a.createBufferSource();s.buffer=nb(a);s.loop=true;s.playbackRate.value=R(0.9,1.1);return s;}
// a crowd "voice" layer: noise through two moving vowel formants, stereo-spread
function voices(a,t,dur,f1,f2,peak,shape,pan){const s=noiseSrc(a),b1=a.createBiquadFilter(),b2=a.createBiquadFilter(),g=a.createGain(),m=a.createGain(),p=a.createStereoPanner?a.createStereoPanner():null;
b1.type=b2.type='bandpass';b1.Q.value=R(2.5,4);b2.Q.value=R(3,5);shape(b1.frequency,b2.frequency,t,dur,f1,f2);
s.connect(b1);s.connect(b2);b1.connect(m);b2.connect(m);m.gain.value=0.8;m.connect(g);m.gain.value=7;g.gain.setValueAtTime(0.0001,t);
const att=R(0.08,0.25)*dur;g.gain.exponentialRampToValueAtTime(peak,t+att);g.gain.setTargetAtTime(peak*R(0.6,0.85),t+att,dur*0.25);g.gain.setTargetAtTime(0.0001,t+dur*R(0.55,0.7),dur*0.18);
if(p){p.pan.value=pan;g.connect(p);p.connect(master);}else g.connect(master);s.start(t,R(0,3));s.stop(t+dur+0.6);}
// applause: hundreds of single claps at random times, each a tiny filtered burst
function claps(a,t,dur,rate,vol){const sr=a.sampleRate,len=Math.ceil((dur+0.5)*sr),buf=a.createBuffer(2,len,sr);
for(let c=0;c<2;c++){const d=buf.getChannelData(c),n=Math.floor(rate*dur);for(let k=0;k<n;k++){const u=Math.random(),env=Math.sin(Math.PI*Math.min(1,u*1.15)),start=Math.floor(u*dur*sr);
if(Math.random()>env*1.1)continue;const L=Math.floor(R(0.006,0.018)*sr),amp=R(0.25,1)*env,tone=R(0.3,0.9);let lp=0;
for(let i=0;i<L&&start+i<len;i++){const w=Math.random()*2-1;lp=lp*tone+w*(1-tone);d[start+i]+=(w-lp)*amp*Math.exp(-i/(L*0.28));}}}
const s=a.createBufferSource(),hp=a.createBiquadFilter(),pk=a.createBiquadFilter(),g=a.createGain();s.buffer=buf;hp.type='highpass';hp.frequency.value=R(700,1100);
pk.type='peaking';pk.frequency.value=R(1800,2800);pk.gain.value=4;g.gain.value=vol;s.connect(hp);hp.connect(pk);pk.connect(g);g.connect(master);s.start(t);}
const flat=(F1,F2,t,d,f1,f2)=>{F1.setValueAtTime(f1,t);F2.setValueAtTime(f2,t);F1.linearRampToValueAtTime(f1*R(0.9,1.15),t+d);F2.linearRampToValueAtTime(f2*R(0.9,1.1),t+d);};
const rise=(F1,F2,t,d,f1,f2)=>{F1.setValueAtTime(f1*0.8,t);F1.linearRampToValueAtTime(f1*1.25,t+d*0.45);F1.linearRampToValueAtTime(f1*0.9,t+d);F2.setValueAtTime(f2*0.85,t);F2.linearRampToValueAtTime(f2*1.15,t+d*0.45);F2.linearRampToValueAtTime(f2,t+d);};
const fall=(F1,F2,t,d,f1,f2)=>{F1.setValueAtTime(f1*1.15,t);F1.exponentialRampToValueAtTime(f1*0.7,t+d);F2.setValueAtTime(f2*1.1,t);F2.exponentialRampToValueAtTime(f2*0.75,t+d);};
// recorded crowd (several takes per reaction); the built-in crowd above stays as the backup if a clip can't load
const REC={big:4,small:4,ooh:4,groan:4,loop:2,crash:4},CB={},lastTake={};let recLoading=null;
function loadRec(){if(recLoading)return recLoading;const a=audio();if(!a)return Promise.resolve();
recLoading=Promise.all(Object.entries(REC).flatMap(([k,n])=>Array.from({length:n},(_,i)=>fetch('crowd/'+k+(i+1)+'.mp3').then(r=>r.ok?r.arrayBuffer():null)
.then(ab=>ab&&new Promise(y=>a.decodeAudioData(ab,y,()=>y(null)))).then(b=>{if(b)(CB[k]=CB[k]||[]).push(b);}).catch(()=>{}))));return recLoading;}
function take(k){const l=CB[k];if(!l||!l.length)return null;let i=Math.floor(Math.random()*l.length);if(l.length>1&&i===lastTake[k])i=(i+1)%l.length;lastTake[k]=i;return l[i];}
function playRec(k,vol,rate){const a=audio(),b=take(k);if(!a||!b)return false;const s=a.createBufferSource(),g=a.createGain();s.buffer=b;s.playbackRate.value=rate||(0.96+Math.random()*0.08);
g.gain.value=vol*(0.88+Math.random()*0.2);s.connect(g);g.connect(master);s.start();return b.duration;}
window.__recCrash=v=>playRec('crash',v||0.8,0.95+Math.random()*0.1);
function react(kind,big){const a=audio();if(!a)return;if(a.state==='suspended')a.resume();const now=performance.now();
if(now-lastAt<650&&kind===lastKind)return;lastAt=now;lastKind=kind;const t=a.currentTime+0.04;
const RK={big:'big',small:'small',cheer:'small',ooh:'ooh',groan:'groan'}[kind],RV={big:0.95,small:0.7,cheer:0.55,ooh:0.75,groan:0.7}[kind];
if(RK&&CB[RK]){const d=playRec(RK,RV*(kind==='big'?1+(big||0)*0.08:1));if(d){swellBed(kind==='big'?2:1.4,d);return;}}
if(kind==='big'){const d=R(3,4.6)+(big||0)*0.5;for(let i=0;i<3;i++)voices(a,t+R(0,0.12),d*R(0.85,1),R(550,800),R(1100,1500),R(0.09,0.13)*(1+(big||0)*0.15),flat,R(-0.7,0.7));
voices(a,t,d*0.5,R(800,1000),R(1500,1900),0.05,rise,0);claps(a,t+R(0.15,0.4),d,R(900,1300),R(0.5,0.65));swellBed(2.2,d);}
else if(kind==='small'){const d=R(2,3);voices(a,t,d,R(600,750),R(1100,1300),R(0.04,0.06),flat,R(-0.5,0.5));claps(a,t+R(0.05,0.2),d,R(500,800),R(0.4,0.55));swellBed(1.5,d);}
else if(kind==='ooh'){const d=R(1.6,2.3);for(let i=0;i<2;i++)voices(a,t+R(0,0.08),d,R(330,420),R(780,900),R(0.08,0.11),rise,R(-0.6,0.6));swellBed(1.3,d);}
else if(kind==='groan'){const d=R(1.5,2.2);for(let i=0;i<2;i++)voices(a,t+R(0,0.1),d,R(520,640),R(950,1100),R(0.07,0.1),fall,R(-0.6,0.6));swellBed(0.8,d);}
else if(kind==='cheer'){const d=R(1.8,2.6);voices(a,t,d,R(600,780),R(1150,1400),0.06,flat,0);claps(a,t+0.1,d,R(600,900),0.45);swellBed(1.6,d);}}
// the steady murmur of a full house, always slightly shifting
function startBed(){const a=audio();if(!a||bed)return;bedG=a.createGain();bedG.gain.value=0;bedG.connect(master);bed=[];
if(CB.loop&&CB.loop.length){const b=take('loop'),s=a.createBufferSource();s.buffer=b;s.loop=true;s.connect(bedG);s.start(0,Math.random()*b.duration);bed.push(s);bedG.gain.setTargetAtTime(0.32,a.currentTime,1.2);return;}
for(let i=0;i<3;i++){const s=noiseSrc(a),f=a.createBiquadFilter(),lfo=a.createOscillator(),lg=a.createGain(),p=a.createStereoPanner?a.createStereoPanner():null;
f.type='bandpass';f.frequency.value=[420,700,1100][i];f.Q.value=1.6;lfo.frequency.value=R(0.05,0.2);lg.gain.value=f.frequency.value*0.18;lfo.connect(lg);lg.connect(f.frequency);
s.connect(f);if(p){p.pan.value=[-0.6,0,0.6][i];f.connect(p);p.connect(bedG);}else f.connect(bedG);s.start(0,R(0,3));lfo.start();bed.push(s);}
bedG.gain.setTargetAtTime(0.045,a.currentTime,1.2);}
function swellBed(v,d){const a=audio();if(!a||!bedG)return;const base=bed&&bed.rec?0.32:0.045;bedG.gain.cancelScheduledValues(a.currentTime);bedG.gain.setTargetAtTime(base*Math.min(v,1.6),a.currentTime,0.12);bedG.gain.setTargetAtTime(base,a.currentTime+d*0.7,1);}
['pointerdown','touchend','keydown'].forEach(e=>window.addEventListener(e,()=>{loadRec().then(()=>{if(bed&&!bed.rec&&CB.loop){try{bed.forEach(x=>x.stop());}catch(_){}bed=null;}startBed();if(bed&&CB.loop)bed.rec=1;});},{passive:true}));
// the game's cues decide the reaction; nothing plays when the ball is released
sfx.roar=function(){react('cheer');};
sfx.aww=function(){react('groan');};
sfx.ooh=function(){react('ooh');};
const st0=sfx.strike;sfx.strike=function(r){const n=[523,659,784,1047,1319,1568];for(let i=0;i<4+Math.min(2,r||0);i++)tone(n[i],0.2,'square',0.07,i*0.07);tone(1568,0.6,'triangle',0.1,0.32);react('big',Math.min(3,r||0));};
sfx.spare=function(){[659,784,988].forEach((f,i)=>tone(f,0.22,'triangle',0.13,i*0.08));react('small');};
window.__crowd={react};
})();