// ===== comic cut-ins: Baseball Stars 2-style splash panels for strikes, spares and big moments, with the painted bowler in his own gear =====
(function(){
const K={STRIKE:{c1:'#ffd23a',c2:'#ff8a00',ink:'#3a1600',line:'rgba(255,240,180,.55)',pose:7},
DOUBLE:{c1:'#ff9a3c',c2:'#ff2a3d',ink:'#3a0505',line:'rgba(255,220,160,.6)',pose:7},
TURKEY:{c1:'#ff5a1e',c2:'#b3005e',ink:'#2a0010',line:'rgba(255,210,120,.65)',pose:6},
HAMBONE:{c1:'#ff3dd8',c2:'#5a1aff',ink:'#16002e',line:'rgba(255,190,255,.6)',pose:6},
BAGGER:{c1:'#7fe3ff',c2:'#5a1aff',ink:'#06103a',line:'rgba(200,240,255,.7)',pose:6},
PERFECT:{c1:'#fff4c2',c2:'#ffb800',ink:'#3a2400',line:'rgba(255,255,230,.8)',pose:7},
SPARE:{c1:'#5ad0ff',c2:'#1f5bff',ink:'#03123a',line:'rgba(200,235,255,.55)',pose:5},
CONVERT:{c1:'#5aff9a',c2:'#0a9a5a',ink:'#022a14',line:'rgba(210,255,225,.6)',pose:6}};
const style=t=>/PERFECT/.test(t)?'PERFECT':/BAGGER/.test(t)?'BAGGER':/HAMBONE/.test(t)?'HAMBONE':/TURKEY/.test(t)?'TURKEY':/DOUBLE/.test(t)?'DOUBLE':/SPLIT CONV/.test(t)?'CONVERT':/SPARE/.test(t)?'SPARE':/STRIKE/.test(t)?'STRIKE':null;
let C=null;const DUR=1.95;
// its own layer above the game, so the game's pixel pipeline never touches it
const cv=document.createElement('canvas');cv.id='cutcv';cv.style.cssText='position:fixed;left:0;top:0;width:100vw;height:100vh;pointer-events:none;z-index:4;display:none';document.body.appendChild(cv);
let ctx=cv.getContext('2d'),W=0,H=0,raf=0,lastT=0;
function size(){const r=(document.getElementById('cv')||document.body).getBoundingClientRect(),d=Math.min(2.5,window.devicePixelRatio||1);W=r.width||innerWidth;H=r.height||innerHeight;
cv.style.left=r.left+'px';cv.style.top=r.top+'px';cv.style.width=W+'px';cv.style.height=H+'px';cv.width=Math.round(W*d);cv.height=Math.round(H*d);ctx.setTransform(d,0,0,d,0,0);}
function run(now){const dt=lastT?Math.min(0.05,(now-lastT)/1000):0;lastT=now;if(!C){ctx.clearRect(0,0,W,H);cv.style.display='none';raf=0;return;}
if(!paused)C.t+=dt;ctx.clearRect(0,0,W,H);try{drawCut();}catch(e){window.__cutErr=String(e.stack||e);C=null;}if(C&&C.t>=DUR)C=null;raf=requestAnimationFrame(run);}
function go(){size();cv.style.display='block';lastT=0;if(!raf)raf=requestAnimationFrame(run);}
const b0=banner;banner=function(text,sub,col,led,rays){const k=style(String(text));if(!k)return b0.apply(this,arguments);
window.__lastCut=String(text);C={k,text:String(text).replace('SPLIT CONVERTED','CONVERTED!'),sub:sub||'',t:0,seed:Math.random()*1000,lines:null};S.banner=null;go();
try{whoosh();}catch(e){}};
function whoosh(){const a=audio();if(!a)return;noise(0.32,2600,0.09,0,0.8,'bandpass',900);tone(180,0.18,'sawtooth',0.04,0,620);}
const ez=x=>1-Math.pow(1-Math.max(0,Math.min(1,x)),3),ezIn=x=>Math.pow(Math.max(0,Math.min(1,x)),3);
// speed lines + halftone, drawn once per cut-in into a cached layer
function layer(st,w,h){const c=document.createElement('canvas'),d=Math.min(2,window.devicePixelRatio||1);c.width=Math.ceil(w*d);c.height=Math.ceil(h*d);const g=c.getContext('2d');g.scale(d,d);
const gr=g.createLinearGradient(0,0,w,h);gr.addColorStop(0,st.c1);gr.addColorStop(1,st.c2);g.fillStyle=gr;g.fillRect(0,0,w,h);
const cx=w*0.3,cy=h*0.5;g.save();g.translate(cx,cy);for(let i=0;i<70;i++){const a=i/70*Math.PI*2+Math.sin(i*7.3)*0.04,wd=0.012+0.022*((i*37)%5)/5;g.fillStyle=i%3?st.line:'rgba(255,255,255,.35)';g.beginPath();g.moveTo(Math.cos(a)*h*0.15,Math.sin(a)*h*0.15);g.lineTo(Math.cos(a-wd)*w*1.3,Math.sin(a-wd)*w*1.3);g.lineTo(Math.cos(a+wd)*w*1.3,Math.sin(a+wd)*w*1.3);g.closePath();g.fill();}g.restore();
g.fillStyle='rgba(0,0,0,.16)';const s=7;for(let y=0;y<h+s;y+=s)for(let x=((y/s)&1)*s/2;x<w+s;x+=s){const r=s*0.42*Math.min(1,Math.max(0,(x/w-0.35)*1.6+(y/h)*0.4));if(r>0.4){g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}}
const vg=g.createRadialGradient(cx,cy,h*0.2,cx,cy,w*0.9);vg.addColorStop(0,'rgba(255,255,255,.25)');vg.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=vg;g.fillRect(0,0,w,h);return c;}
function bowler(st){const FR=window.__spriteFrames&&__spriteFrames();if(!FR)return null;const f=FR[Math.min(FR.length-1,st.pose)]||FR[0];try{return {img:window.__paintFrame?__paintFrame(f):f.c,f};}catch(e){return {img:f.c,f};}}
function chrome(g,text,x,y,size,st,shake){g.save();g.translate(x+shake*(Math.random()-0.5)*6,y+shake*(Math.random()-0.5)*6);g.rotate(-0.07);g.textAlign='center';g.textBaseline='middle';
g.font=`italic 900 ${size}px 'Russo One','Arial Black',Impact,sans-serif`;let w=g.measureText(text).width;const max=Math.min(W*0.92,2*(W-x-10));if(w>max){size*=max/w;g.font=`italic 900 ${size}px 'Russo One','Arial Black',Impact,sans-serif`;}
g.lineJoin='round';g.strokeStyle='#000';g.lineWidth=size*0.26;g.strokeText(text,size*0.06,size*0.08);g.strokeStyle=st.ink;g.lineWidth=size*0.2;g.strokeText(text,0,0);
const gr=g.createLinearGradient(0,-size*0.5,0,size*0.5);gr.addColorStop(0,'#ffffff');gr.addColorStop(0.42,'#fff6d0');gr.addColorStop(0.5,st.c1);gr.addColorStop(0.78,st.c2);gr.addColorStop(1,'#fff');g.fillStyle=gr;g.fillText(text,0,0);
g.globalCompositeOperation='lighter';g.globalAlpha=0.55;const sh=g.createLinearGradient(-w/2,0,w/2,0),p=(S.clock*1.6)%2-0.5;const cl=v=>Math.max(0,Math.min(1,v));sh.addColorStop(cl(p-0.08),'rgba(255,255,255,0)');sh.addColorStop(cl(p),'rgba(255,255,255,.9)');sh.addColorStop(cl(p+0.08),'rgba(255,255,255,0)');g.fillStyle=sh;g.fillText(text,0,0);g.restore();}
function drawCut(){if(!C)return;const st=K[C.k],t=C.t,g=ctx;
const inK=ez(t/0.2),outK=ezIn((t-(DUR-0.28))/0.28),ph=Math.min(H*0.3,W*0.62),cy=H*0.46,sk=W*0.12;
const x0=-W*1.3*(1-inK)+W*1.3*outK;g.save();
// impact flash on entry
if(t<0.14){g.fillStyle=`rgba(255,255,255,${0.55*(1-t/0.14)})`;g.fillRect(0,0,W,H);}
g.fillStyle='rgba(0,0,0,'+(0.35*(1-outK)*Math.min(1,t/0.15))+')';g.fillRect(0,0,W,H);
g.translate(x0,0);
// panel: skewed band with ink borders
const pts=[[-sk,cy-ph/2+sk*0.35],[W+sk,cy-ph/2-sk*0.35],[W+sk,cy+ph/2-sk*0.35],[-sk,cy+ph/2+sk*0.35]];
const path=()=>{g.beginPath();pts.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.closePath();};
g.save();g.translate(0,7);path();g.fillStyle='rgba(0,0,0,.55)';g.fill();g.restore();
path();g.save();g.clip();if(!C.lines)C.lines=layer(st,W+sk*2,ph+sk*1.2);g.drawImage(C.lines,-sk,cy-ph/2-sk*0.6,W+sk*2,ph+sk*1.2);
// the bowler, big, sliding slower than the panel (parallax), with a comic white edge
const B=bowler(st);if(B){const im=B.img,iw=B.f.w,ih=B.f.h,hh=ph*2.35,ww=iw*hh/ih,bx=-W*0.06+(1-inK)*W*0.4+t*14,by=cy-ph*0.6;
g.save();g.shadowColor='rgba(255,255,255,.95)';g.shadowBlur=0;for(const [dx,dy] of [[-3,0],[3,0],[0,-3],[0,3]]){g.shadowOffsetX=dx;g.shadowOffsetY=dy;g.drawImage(im,bx,by,ww,hh);}g.shadowColor='rgba(0,0,0,0)';g.shadowOffsetX=g.shadowOffsetY=0;g.drawImage(im,bx,by,ww,hh);g.restore();}
g.restore();
path();g.lineWidth=5;g.strokeStyle=st.ink;g.stroke();g.lineWidth=2;g.strokeStyle='rgba(255,255,255,.8)';g.stroke();
// words
const pk=t<0.2?0:t<0.32?1+(1-(t-0.2)/0.12)*0.35:1,size=Math.min(W*0.2,ph*0.42)*(t<0.2?0.6+t*2:pk);
const tx=W*0.6,ty=cy+ph*0.06;chrome(g,C.text.endsWith('!')?C.text:C.text+'!',tx,ty,size,st,t<0.45?1:0);
if(C.sub){g.save();g.translate(tx-W*0.02,ty-size*0.78);g.rotate(-0.07);g.font="800 13px Barlow,'Arial Black',sans-serif";const sw=g.measureText(C.sub).width+22;
g.fillStyle=st.ink;g.fillRect(-sw/2,-11,sw,22);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.fillText(C.sub.split('').join(String.fromCharCode(8202)),0,1);g.restore();}
g.restore();}
// replay or a new frame clears it
const r0=startReplay;startReplay=function(){C=null;return r0.apply(this,arguments);};
window.__cut=(t,s)=>banner(t,s||'ALL TEN','#ffc83d');
})();