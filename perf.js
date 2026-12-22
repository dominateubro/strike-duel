/* Even-Groundz phone smooth mode. Runs before every game. Android only; iPhone and desktop are left exactly as they are.
   Looks only: never changes timing, physics, odds or controls. Test on any device with ?perf=1, 2 or 3 (?perf=0 turns it off). */
(function(){"use strict";
if(window.__EGPERF)return;
var ua=navigator.userAgent||"",K="egz-perf",q=/[?&]perf=([0-3])/.exec(location.search),android=/Android/i.test(ua);
var saved=0;try{saved=+localStorage.getItem(K)||0}catch(e){}
var tier=q?+q[1]:android?Math.max(1,saved,((navigator.deviceMemory||8)<=4||(navigator.hardwareConcurrency||8)<=4)?2:1):0;
var S=window.__EGPERF={tier:tier,lite:tier>0,fps:0};
if(!tier)return;
var hub=/^even-ground/.test(location.hostname);

function onReady(f){if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",f);else f()}

/* 1. draw fewer pixels: the games size themselves from this number */
var real=window.devicePixelRatio||1,CAP=[9,1.5,1.2,1];
try{Object.defineProperty(window,"devicePixelRatio",{configurable:true,get:function(){return Math.min(real,CAP[S.tier])}})}catch(e){}

/* 2. 90/120/144Hz screens: draw at a steady 60-90 instead of doubling the work */
var raf=window.requestAnimationFrame.bind(window),Q=[],id=0,armed=false,last=-1e9;
function tick(t){armed=false;var gap=S.tier>1?12.5:9.5;
  if(t-last<gap){arm();return}
  last=t;var run=Q;Q=[];
  for(var i=0;i<run.length;i++){var c=run[i];if(c.f){try{c.f(t)}catch(e){setTimeout(function(x){return function(){throw x}}(e),0)}}}
  meter(t)}
function arm(){if(!armed){armed=true;raf(tick)}}

window.requestAnimationFrame=function(f){var c={id:++id,f:f};Q.push(c);arm();return c.id};
window.cancelAnimationFrame=function(n){for(var i=0;i<Q.length;i++)if(Q[i].id===n)Q[i].f=null};

/* 3. skip blurred glows on the live game picture (art prepared ahead of time keeps its glow) */
try{var C=CanvasRenderingContext2D.prototype,d=Object.getOwnPropertyDescriptor(C,"shadowBlur");
  Object.defineProperty(C,"shadowBlur",{configurable:true,enumerable:true,get:d.get,set:function(v){d.set.call(this,v&&this.canvas&&this.canvas.isConnected?0:v)}});
}catch(e){}

/* weaker phones: skip 3D edge smoothing, the costliest part of the golf course */
if(tier>1)try{var gc=HTMLCanvasElement.prototype.getContext;HTMLCanvasElement.prototype.getContext=function(k,o){if(/^webgl/.test(k)){o=Object.assign({},o);o.antialias=false}return gc.call(this,k,o)}}catch(e){}
/* golf's little hole map was repainted 60 times a second; 8 is plenty */
onReady(function(){var m=window.drawMini,n=0;if(typeof m==="function"&&document.getElementById("mini"))window.drawMini=function(){if(n++%8===0)return m.apply(this,arguments)}});

/* 4. drop full-screen blend, blur and filter layers that sit over the game */
var seen=new WeakSet(),count=-1;
function css(){if(document.getElementById("egz-perf-css")||!document.head||(hub&&S.tier<2))return;
  var s=document.createElement("style");s.id="egz-perf-css";s.textContent="*,*::before,*::after{-webkit-backdrop-filter:none!important;backdrop-filter:none!important}";document.head.appendChild(s)}
function sweep(){if(!document.body)return;css();if(hub)return;
  var all=document.body.getElementsByTagName("*");if(all.length===count)return;count=all.length;
  for(var i=0;i<all.length;i++){var e=all[i];if(seen.has(e))continue;
    if(e.closest("#egi")){continue}
    var c=getComputedStyle(e);if(c.display==="none"&&e.tagName!=="CANVAS")continue;seen.add(e);
    if(e.tagName==="CANVAS"){if(c.filter!=="none")e.style.setProperty("filter","none","important");continue}
    if(c.pointerEvents==="none"&&!e.textContent.trim()&&(c.mixBlendMode!=="normal"||/blur\(/.test(c.filter)))e.style.setProperty("display","none","important")}}
onReady(sweep);
/* loaded after the game already sized itself: ask it to size again */
if(document.readyState!=="loading")setTimeout(function(){window.dispatchEvent(new Event("resize"))},0);
setInterval(sweep,1500);

/* 5. still struggling? step the detail down and remember it for next time */
var t0=0,n=0,slow=0,quiet=performance.now()+9000,steps=0;
function meter(t){if(!t0||t-t0>4000){t0=t;n=0;return}
  n++;if(t-t0<2000)return;
  S.fps=Math.round(n*1000/(t-t0));t0=t;n=0;
  if(q||document.hidden||t<quiet||document.getElementById("egi"))return;
  slow=S.fps<38?slow+1:0;
  if(slow>=2&&S.tier<3&&steps<2){steps++;slow=0;quiet=t+6000;S.tier++;try{localStorage.setItem(K,S.tier)}catch(e){}css();window.dispatchEvent(new Event("resize"))}}
document.addEventListener("visibilitychange",function(){t0=0;slow=0;quiet=performance.now()+3000});
})();
