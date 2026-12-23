// ===== quirky commentator: real recorded announcer lines, several takes per moment, music dips while he talks =====
(function(){
const CLIPS=window.__VO||{"start":["vo/start1.mp3","vo/start2.mp3"],"strike":["vo/strike1.mp3","vo/strike2.mp3","vo/strike3.mp3"],"double":["vo/double1.mp3","vo/double2.mp3"],"turkey":["vo/turkey1.mp3","vo/turkey2.mp3"],"hambone":["vo/hambone1.mp3"],"streak":["vo/streak1.mp3","vo/streak2.mp3"],"perfect":["vo/perfect1.mp3"],"spare":["vo/spare1.mp3","vo/spare2.mp3"],"convert":["vo/convert1.mp3"],"split":["vo/split1.mp3","vo/split2.mp3"],"seventen":["vo/seventen1.mp3"],"gutter":["vo/gutter1.mp3","vo/gutter2.mp3"],"fire":["vo/fire1.mp3"],"over":["vo/over1.mp3"],"win":["vo/win1.mp3"],"lose":["vo/lose1.mp3"],"tie":["vo/tie1.mp3"],"levelup":["vo/levelup1.mp3"],"up":["vo/up1.mp3","vo/up2.mp3"],"challenge":["vo/challenge1.mp3"]};let ctxA=null,cur=null,lastKey='',lastAt=0;const buf={},last={};
const ac=()=>{try{return typeof audio==='function'?audio():null;}catch(e){return null;}};
// which moment a game line belongs to
function keyOf(t){t=String(t||'').toLowerCase();
if(/perfect|three hundred/.test(t))return 'perfect';if(/turkey/.test(t))return 'turkey';if(/hambone/.test(t))return 'hambone';if(/double/.test(t))return 'double';
if(/in a row/.test(t))return 'streak';if(/strike/.test(t))return 'strike';if(/seven ten/.test(t))return 'seventen';if(/split/.test(t))return 'split';
if(/conversion/.test(t))return 'convert';if(/spare/.test(t))return 'spare';if(/gutter/.test(t))return 'gutter';if(/on fire/.test(t))return 'fire';
if(/that's the game/.test(t))return 'over';if(/tie/.test(t))return 'tie';if(/you win/.test(t))return 'win';if(/ wins!?$/.test(t))return 'lose';
if(/level up/.test(t))return 'levelup';if(/you're up/.test(t))return 'up';if(/challenge/.test(t))return 'challenge';if(/let's bowl/.test(t))return 'start';return null;}
function load(src){if(buf[src])return buf[src];const a=ac();if(!a)return Promise.resolve(null);
return buf[src]=fetch(src).then(r=>r.ok?r.arrayBuffer():null).then(ab=>ab?new Promise((y)=>a.decodeAudioData(ab,y,()=>y(null))):null).catch(()=>null);}
function preload(){Object.values(CLIPS).flat().forEach(load);}
['pointerdown','touchend','keydown'].forEach(e=>window.addEventListener(e,function once(){preload();window.removeEventListener(e,once);},{passive:true}));
function duck(on){try{if(typeof musicBus!=='undefined'&&musicBus&&AC)musicBus.gain.setTargetAtTime(on?0.035:0.1,AC.currentTime,0.08);}catch(e){}}
function play(k){const list=CLIPS[k];if(!list||!list.length)return false;
// never the same take twice in a row
let i=Math.floor(Math.random()*list.length);if(list.length>1&&i===last[k])i=(i+1)%list.length;last[k]=i;const src=list[i];
load(src).then(b=>{const a=ac();if(!b||!a)return;if(a.state==='suspended')a.resume();if(cur)try{cur.stop();}catch(e){}
const s=a.createBufferSource(),g=a.createGain();s.buffer=b;g.gain.value=1.15;s.connect(g);g.connect(a.destination);
// a touch of arena echo
try{const d=a.createDelay(0.5),fb=a.createGain(),w=a.createGain(),hp=a.createBiquadFilter();d.delayTime.value=0.12;fb.gain.value=0.18;w.gain.value=0.16;hp.type='highpass';hp.frequency.value=350;g.connect(hp);hp.connect(d);d.connect(fb);fb.connect(d);d.connect(w);w.connect(a.destination);}catch(e){}
duck(true);s.onended=()=>{if(cur===s){cur=null;duck(false);}};cur=s;s.start();});return true;}
const say0=say;say=function(t){try{if(typeof muted!=='undefined'&&muted)return;}catch(e){}const k=keyOf(t);
if(k&&CLIPS[k]){const now=performance.now();if(k===lastKey&&now-lastAt<1200)return;lastKey=k;lastAt=now;play(k);return;}
// lines with no recording stay quiet rather than falling back to a robot voice
};
window.__announce=play;
})();
// no pinch or double-tap zoom: iPhone ignores the page setting, so block the gestures themselves
['gesturestart','gesturechange'].forEach(e=>document.addEventListener(e,ev=>ev.preventDefault(),{passive:false}));