// ===== sound unlock: iPhone plays game sound even with the ring/silent switch on, and audio comes back after calls, alarms or app switches =====
(function(){
let primed=false,el=null;
function silentUrl(){const sr=8000,n=800,b=new ArrayBuffer(44+n),v=new DataView(b);const w=(o,s)=>{for(let i=0;i<s.length;i++)v.setUint8(o+i,s.charCodeAt(i));};
w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVE');w(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,sr,true);v.setUint32(28,sr,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);for(let i=0;i<n;i++)v.setUint8(44+i,128);
return URL.createObjectURL(new Blob([b],{type:'audio/wav'}));}
function prime(){try{if(navigator.audioSession)navigator.audioSession.type='playback';}catch(e){}
// a silent looping media element moves iOS into "playback" mode, so the silent switch no longer mutes the game
if(!el){try{el=document.createElement('audio');el.src=silentUrl();el.loop=true;el.setAttribute('playsinline','');el.setAttribute('x-webkit-airplay','deny');el.volume=0.01;}catch(e){el=null;}}
if(el&&el.paused){const p=el.play();if(p&&p.catch)p.catch(()=>{});}
let a=null;try{a=audio();}catch(e){}
if(a&&a.state!=='running'){try{a.resume();}catch(e){}}
// a one-sample blip through the context finishes the unlock on older iPhones
if(a&&!primed){try{const s=a.createBufferSource();s.buffer=a.createBuffer(1,1,22050);s.connect(a.destination);s.start(0);primed=true;}catch(e){}}}
['pointerdown','touchstart','touchend','mousedown','click','keydown'].forEach(e=>window.addEventListener(e,prime,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&AC&&AC.state!=='running'){try{AC.resume();}catch(e){}}});
// if the game was muted on this device, say so on the title screen instead of staying silent
window.__soundState=()=>({ctx:AC&&AC.state,muted,el:el&&!el.paused});
})();