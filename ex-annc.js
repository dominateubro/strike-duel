// ===== announcer voice: the same ElevenLabs arena announcer as Ballpark Duel =====
(function(){
const SS=window.speechSynthesis;if(!SS)return;
const robotSpeak=SS.speak.bind(SS),robotCancel=SS.cancel.bind(SS);
let dead=false,c=null,cur=null,bus=null;const buf=new Map();
const ac=()=>{if(!c){const A=window.AudioContext||window.webkitAudioContext;if(!A)return null;c=new A();}return c;};
['pointerdown','touchend','keydown'].forEach(e=>window.addEventListener(e,()=>{const x=ac();if(x&&x.state==='suspended')x.resume();},{passive:true}));
const ok=t=>t&&t.length<=70&&/^[A-Za-z0-9 .,'!?\-]+$/.test(t);
function load(t){if(buf.has(t))return buf.get(t);
const p=fetch('/api/voice?t='+encodeURIComponent(t)).then(r=>{if(r.status===503||r.status===404)dead=true;if(!r.ok)throw 0;return r.arrayBuffer();})
.then(ab=>new Promise((y,n)=>{const x=ac();if(!x)return n();x.decodeAudioData(ab,y,n);})).catch(()=>{buf.delete(t);return null;});
buf.set(t,p);return p;}
function out(){const x=ac();if(bus&&bus.c===x)return bus.i;
const i=x.createGain(),d=x.createDelay(.5),fb=x.createGain(),wet=x.createGain(),hp=x.createBiquadFilter();
i.gain.value=1.25;d.delayTime.value=.13;fb.gain.value=.22;wet.gain.value=.28;hp.type='highpass';hp.frequency.value=300;
i.connect(x.destination);i.connect(hp);hp.connect(d);d.connect(fb);fb.connect(d);d.connect(wet);wet.connect(x.destination);bus={c:x,i};return i;}
SS.speak=function(u){const t=(u&&u.text||'').trim();if(dead||!ok(t))return robotSpeak(u);
const tok={};cur=tok;
load(t).then(b=>{if(cur!==tok)return;if(!b){robotSpeak(u);return;}const x=ac();if(x.state==='suspended')x.resume();
const s=x.createBufferSource();s.buffer=b;s.playbackRate.value=Math.min(1.15,Math.max(0.9,u.rate||1));s.connect(out());tok.s=s;
s.onended=()=>{try{u.onend&&u.onend({});}catch(e){}};try{u.onstart&&u.onstart({});}catch(e){}s.start();});};
SS.cancel=function(){if(cur&&cur.s)try{cur.s.stop();}catch(e){}cur=null;robotCancel();};
window.__voicePreload=a=>a.forEach(t=>ok(t)&&load(t));
})();