const $=id=>document.getElementById(id);
const cv=$('cv'),ctx=cv.getContext('2d'),stage=$('stage');
let W=360,H=640,DPR=1,crowdC=null;
const stageRO=new ResizeObserver(()=>{const r=stage.getBoundingClientRect();DPR=Math.min(2,window.devicePixelRatio||1);W=r.width;H=r.height;cv.width=Math.round(W*DPR);cv.height=Math.round(H*DPR);ctx.setTransform(DPR,0,0,DPR,0,0);crowdC=null;});
stageRO.observe(stage);
let AC=null,master=null,muted=false,noiseBuf=null;
try{muted=localStorage.getItem('sd-muted')==='1'}catch(e){}
function audio(){
if(!AC){const C=window.AudioContext||window.webkitAudioContext;if(!C)return null;AC=new C();master=AC.createGain();master.gain.value=muted?0:0.7;master.connect(AC.destination);}
if(AC.state!=='running'&&AC.state!=='closed')try{AC.resume();}catch(e){}return AC;
}
function ensureNoise(){const a=AC;if(!a||noiseBuf)return;noiseBuf=a.createBuffer(1,a.sampleRate*2,a.sampleRate);const ch=noiseBuf.getChannelData(0);for(let i=0;i<ch.length;i++)ch[i]=Math.random()*2-1;}
function tone(f,d,type,g,at,f2){const a=audio();if(!a)return;const t=a.currentTime+(at||0),o=a.createOscillator(),v=a.createGain();
o.type=type||'sine';o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d);
v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(Math.max(0.0002,g||0.2),t+0.01);v.gain.exponentialRampToValueAtTime(0.0001,t+d);
o.connect(v);v.connect(master);o.start(t);o.stop(t+d+0.05);}
function noise(d,freq,g,at,q,type,f2){const a=audio();if(!a)return;ensureNoise();
const t=a.currentTime+(at||0),s=a.createBufferSource(),fl=a.createBiquadFilter(),v=a.createGain();
s.buffer=noiseBuf;fl.type=type||'bandpass';fl.frequency.setValueAtTime(freq,t);if(f2)fl.frequency.exponentialRampToValueAtTime(f2,t+d);fl.Q.value=q||1;
v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(Math.max(0.0002,g||0.3),t+0.012);v.gain.exponentialRampToValueAtTime(0.0001,t+d);
s.connect(fl);fl.connect(v);v.connect(master);s.start(t);s.stop(t+d+0.05);}
let lastClick=0;
const sfx={
release(){tone(72,0.3,'sine',0.55,0,44);noise(0.12,700,0.22,0,1.2,'lowpass');},
pin(v){const a=AC;if(!a)return;if(a.currentTime-lastClick<0.022)return;lastClick=a.currentTime;const k=Math.min(1,v);
tone(900+Math.random()*700,0.06,'triangle',0.07+0.1*k);noise(0.1+0.06*k,2600+Math.random()*2200,0.16+0.3*k,0,5);},
crash(n){const k=Math.min(1,n/10);tone(85,0.35,'sine',0.6,0,42);noise(0.9,3000,0.35+0.4*k,0,0.7,'bandpass',900);
for(let i=0;i<4+n*2;i++){noise(0.08,2000+Math.random()*3500,0.15+Math.random()*0.2,Math.random()*0.45,6);tone(700+Math.random()*900,0.05,'triangle',0.06,Math.random()*0.4);}},
thud(){noise(0.14,420,0.22,0,1.4,'lowpass');},
gutter(){tone(150,0.6,'triangle',0.12,0,90);noise(0.7,320,0.22,0,3,'bandpass',200);},
pit(){tone(60,0.35,'sine',0.45,0,38);noise(0.2,250,0.2,0,1,'lowpass');},
wall(){tone(240,0.07,'square',0.05);noise(0.08,1200,0.15,0,3);},
roar(g){noise(1.5,900,g||0.12,0,0.35,'bandpass',1400);},
aww(){noise(1.1,700,0.12,0,0.6,'bandpass',300);tone(300,0.9,'sine',0.04,0,180);},
ooh(){noise(0.9,500,0.1,0,0.7,'bandpass',1100);},
strike(r){const n=[523,659,784,1047,1319,1568];for(let i=0;i<4+Math.min(2,r);i++)tone(n[i],0.2,'square',0.07,i*0.07);tone(1568,0.6,'triangle',0.1,0.32);sfx.roar(0.22+Math.min(0.15,r*0.04));},
spare(){[659,784,988].forEach((f,i)=>tone(f,0.22,'triangle',0.13,i*0.08));sfx.roar(0.14);},
open(){tone(392,0.22,'triangle',0.1,0,330);},
split(){tone(330,0.18,'square',0.07);tone(311,0.3,'square',0.07,0.18);},
sweep(){tone(55,1.1,'sawtooth',0.06,0,70);noise(1.1,300,0.08,0,2,'bandpass',500);tone(180,0.06,'square',0.06,0.15);tone(160,0.06,'square',0.06,1.0);},
drop(){tone(200,0.05,'square',0.05);noise(0.1,1800,0.12,0,4);},
fire(){noise(0.6,1800,0.3,0,0.5,'highpass');tone(220,0.5,'sawtooth',0.07,0,440);},
tick(){tone(1400,0.03,'square',0.05);},
buzzer(){tone(170,0.9,'sawtooth',0.18);tone(176,0.9,'square',0.08);sfx.roar(0.18);}
};
let rollN=null;
function rollStart(){const a=audio();if(!a)return;ensureNoise();rollStop(true);const s=a.createBufferSource();s.buffer=noiseBuf;s.loop=true;
const f=a.createBiquadFilter();f.type='lowpass';f.frequency.value=180;f.Q.value=2;const g=a.createGain();g.gain.value=0.0001;
const lfo=a.createOscillator(),lg=a.createGain();lfo.frequency.value=5;lg.gain.value=0.08;lfo.connect(lg);lg.connect(g.gain);
s.connect(f);f.connect(g);g.connect(master);s.start();lfo.start();rollN={s,f,g,lfo};}
function rollSet(v,gut,rate){if(!rollN||!AC)return;const t=AC.currentTime;rollN.g.gain.setTargetAtTime(v,t,0.06);rollN.f.frequency.setTargetAtTime(gut?380:170,t,0.08);if(rate)rollN.lfo.frequency.setTargetAtTime(rate,t,0.1);}
function rollStop(now){if(!rollN)return;const r=rollN;rollN=null;try{const t=AC.currentTime;r.g.gain.setTargetAtTime(0.0001,t,now?0.01:0.12);r.s.stop(t+(now?0.05:0.6));r.lfo.stop(t+(now?0.05:0.6));}catch(e){}}
let voice=null;
function pickVoice(){try{const vs=speechSynthesis.getVoices().filter(x=>/^en/i.test(x.lang));
const score=v=>{const n=v.name;let s=0;if(/premium|enhanced|natural|neural/i.test(n))s+=50;if(/Google US English|Google UK English Male/.test(n))s+=30;
if(/Evan|Nathan|Aaron|Daniel|Arthur|Guy|Davis|Tom|Reed|Rocko|Ralph|Alex/.test(n))s+=15;if(/Zarvox|Trinoids|Whisper|Bad News|Bells|Boing|Bubbles|Cellos|Wobble|Albert|Jester|Organ|Superstar|Good News|Junior|Fred/i.test(n))s-=100;if(v.localService===false)s+=5;return s;};
return vs.sort((a,b)=>score(b)-score(a))[0]||null;}catch(e){return null;}}
try{speechSynthesis.onvoiceschanged=()=>{voice=pickVoice();};}catch(e){}
function say(t){if(muted)return;try{if(!window.speechSynthesis)return;if(!voice)voice=pickVoice();speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);if(voice)u.voice=voice;u.rate=1.05;u.pitch=1.0;u.volume=1;speechSynthesis.speak(u);}catch(e){}}
let musicBus=null,musicTimer=null,nextNote=0,step=0;const BPM=116,STEP=60/BPM/2,ROOTS=[45,45,41,43];
const mtof=m=>440*Math.pow(2,(m-69)/12);
function nAt(t,d,f,g,hp){const a=AC,s=a.createBufferSource(),fl=a.createBiquadFilter(),v=a.createGain();s.buffer=noiseBuf;fl.type=hp?'highpass':'bandpass';fl.frequency.value=f;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(0.0001,t+d);s.connect(fl);fl.connect(v);v.connect(musicBus);s.start(t);s.stop(t+d+0.02);}
function oAt(t,d,f,type,g,lp){const a=AC,o=a.createOscillator(),v=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t);let out=o;if(lp){const fl=a.createBiquadFilter();fl.type='lowpass';fl.frequency.value=lp;o.connect(fl);out=fl;}out.connect(v);v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(0.0001,t+d);v.connect(musicBus);o.start(t);o.stop(t+d+0.02);}
// tight acoustic-style snare: a short crack of bright noise over a quick tonal body, no long breathy tail
function snareAt(t,g){const a=AC;const s=a.createBufferSource(),hp=a.createBiquadFilter(),v=a.createGain();s.buffer=noiseBuf;hp.type='highpass';hp.frequency.value=3200;
v.gain.setValueAtTime(0.0001,t);v.gain.exponentialRampToValueAtTime(g,t+0.003);v.gain.exponentialRampToValueAtTime(0.0001,t+0.075);s.connect(hp);hp.connect(v);v.connect(musicBus);s.start(t);s.stop(t+0.1);
const o=a.createOscillator(),ov=a.createGain();o.type='triangle';o.frequency.setValueAtTime(220,t);o.frequency.exponentialRampToValueAtTime(150,t+0.06);ov.gain.setValueAtTime(g*0.7,t);ov.gain.exponentialRampToValueAtTime(0.0001,t+0.07);o.connect(ov);ov.connect(musicBus);o.start(t);o.stop(t+0.09);}
function kickAt(t){const o=AC.createOscillator(),v=AC.createGain();o.frequency.setValueAtTime(130,t);o.frequency.exponentialRampToValueAtTime(42,t+0.12);v.gain.setValueAtTime(0.65,t);v.gain.exponentialRampToValueAtTime(0.0001,t+0.16);o.connect(v);v.connect(musicBus);o.start(t);o.stop(t+0.18);}
function schedule(i,t){const bar=Math.floor(i/8)%4,st=i%8,root=ROOTS[bar],hot=S.fire;
if(st===0||st===4||(st===5&&bar%2)||(hot&&st===7))kickAt(t);
if(st===2||st===6)snareAt(t,0.26);
nAt(t,0.022,9000,st%2?0.04:0.07,true);
oAt(t,STEP*0.9,mtof(root-12),'sawtooth',0.2,420);
if(st===0||st===3||st===6)for(const iv of [0,3,7])oAt(t,STEP*1.4,mtof(root+12+iv),'triangle',0.045,hot?3000:1600);
if(hot&&st%2===0)oAt(t,STEP*0.8,mtof(root+24+[0,3,7,10][st/2]),'square',0.03,4000);}
function musicStart(){const a=audio();if(!a)return;ensureNoise();if(!musicBus){musicBus=a.createGain();musicBus.gain.value=0.1;musicBus.connect(master);}
musicStop();step=0;nextNote=a.currentTime+0.05;musicTimer=setInterval(()=>{while(nextNote<AC.currentTime+0.15){schedule(step,nextNote);nextNote+=STEP;step++;}},30);}
function musicStop(){if(musicTimer){clearInterval(musicTimer);musicTimer=null;}}
function buzz(p){try{navigator.vibrate&&navigator.vibrate(p)}catch(e){}}
