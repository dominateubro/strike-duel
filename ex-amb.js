// ===== ambient 4k: depth-of-field arena, crisp light rigs, LED panels, chrome kickbacks, glossy gutters =====
(function(){
// ---- arena backdrop: the painted crowd sits softly out of focus behind crisp, device-resolution light rigs ----
let cache=null,key='';
window.__bgHD=(img,dw,dh,dpr)=>{const w=Math.round(dw*dpr),h=Math.round(dh*dpr),k=w+'x'+h;if(cache&&key===k)return cache;if(w<2||h<2||w>8192||h>8192)return null;
const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
// soft focus: two passes, a blurred base and a faint sharp layer, so the low-res painting reads as lens blur instead of pixels
const hd=img.naturalWidth>=1000;if(hd){g.drawImage(img,0,0,w,h);}else{try{g.filter=`blur(${Math.max(1,1.6*dpr)}px) saturate(1.15)`;}catch(e){}g.drawImage(img,0,0,w,h);g.filter='none';g.globalAlpha=0.35;g.drawImage(img,0,0,w,h);g.globalAlpha=1;}
// depth haze toward the top
let hz=g.createLinearGradient(0,0,0,h);hz.addColorStop(0,'rgba(6,10,32,.55)');hz.addColorStop(0.5,'rgba(6,10,32,.08)');hz.addColorStop(1,'rgba(6,10,32,0)');g.fillStyle=hz;g.fillRect(0,0,w,h);
let sd=7;const rnd=()=>(sd=sd*16807%2147483647)/2147483647;
// bokeh: out-of-focus light discs scattered through the stands
g.globalCompositeOperation='lighter';for(let i=0;i<(hd?18:70);i++){const x=rnd()*w,y=h*(0.15+rnd()*0.75),r=(3+rnd()*9)*dpr,warm=rnd()<0.6;const gr=g.createRadialGradient(x,y,0,x,y,r);
const col=warm?'255,210,150':'150,190,255';gr.addColorStop(0,`rgba(${col},${0.10+rnd()*0.12})`);gr.addColorStop(0.75,`rgba(${col},${0.06})`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();}
if(!hd){
// light rig truss across the top, perfectly sharp at device resolution
const ty=h*0.075,th=Math.max(3,h*0.022);g.globalCompositeOperation='source-over';const tg=g.createLinearGradient(0,ty-th,0,ty+th);tg.addColorStop(0,'#3a4566');tg.addColorStop(0.5,'#121830');tg.addColorStop(1,'#05070f');g.fillStyle=tg;g.fillRect(0,ty-th,w,th*2);
g.strokeStyle='rgba(150,170,220,.35)';g.lineWidth=Math.max(1,dpr*0.6);g.beginPath();for(let x=0;x<w;x+=th*2){g.moveTo(x,ty-th);g.lineTo(x+th*2,ty+th);g.moveTo(x+th*2,ty-th);g.lineTo(x,ty+th);}g.stroke();
g.fillStyle='rgba(255,255,255,.18)';g.fillRect(0,ty-th,w,Math.max(1,dpr*0.7));
// stadium lamps with star flares
g.globalCompositeOperation='lighter';const n=9;for(let i=0;i<n;i++){const x=w*(0.06+0.88*i/(n-1)),y=ty+th*1.6,r=Math.max(6,h*0.06);
let gr=g.createRadialGradient(x,y,0,x,y,r*2.2);gr.addColorStop(0,'rgba(255,250,235,.95)');gr.addColorStop(0.08,'rgba(255,240,210,.75)');gr.addColorStop(0.3,'rgba(255,220,170,.18)');gr.addColorStop(1,'rgba(255,210,160,0)');g.fillStyle=gr;g.beginPath();g.arc(x,y,r*2.2,0,Math.PI*2);g.fill();
for(const [ax,ay,len] of [[1,0,r*3.2],[0,1,r*1.6],[0.7,0.7,r*1.1],[0.7,-0.7,r*1.1]]){const lg=g.createLinearGradient(x-ax*len,y-ay*len,x+ax*len,y+ay*len);lg.addColorStop(0,'rgba(255,240,220,0)');lg.addColorStop(0.5,'rgba(255,245,230,.55)');lg.addColorStop(1,'rgba(255,240,220,0)');
g.strokeStyle=lg;g.lineWidth=Math.max(1,dpr*0.9);g.beginPath();g.moveTo(x-ax*len,y-ay*len);g.lineTo(x+ax*len,y+ay*len);g.stroke();}
g.fillStyle='#fff';g.beginPath();g.arc(x,y,Math.max(1.5,r*0.14),0,Math.PI*2);g.fill();}
}
// balcony rail with an LED strip just above the masking unit
g.globalCompositeOperation='source-over';const ry=h*0.93,rh=Math.max(3,h*0.018);const rg=g.createLinearGradient(0,ry-rh,0,ry+rh);rg.addColorStop(0,'#566290');rg.addColorStop(0.45,'#1a2246');rg.addColorStop(1,'#070a18');g.fillStyle=rg;g.fillRect(0,ry-rh,w,h-ry+rh);
g.globalCompositeOperation='lighter';g.fillStyle='rgba(77,184,255,.85)';g.fillRect(0,ry-rh,w,Math.max(1,dpr*0.8));const lg2=g.createLinearGradient(0,ry-rh*4,0,ry);lg2.addColorStop(0,'rgba(77,184,255,0)');lg2.addColorStop(1,'rgba(77,184,255,.22)');g.fillStyle=lg2;g.fillRect(0,ry-rh*4,w,rh*3);
cache=c;key=k;return c;};
// ---- LED dot-matrix over the masking-unit ticker, and brushed metal on the hood ----
let dots=null;const dotPat=()=>{if(dots)return dots;const c=document.createElement('canvas');c.width=c.height=4;const g=c.getContext('2d');g.fillStyle='rgba(0,0,0,.55)';g.fillRect(0,0,4,4);g.clearRect(1,1,2,2);dots=ctx.createPattern(c,'repeat');return dots;};
const dm0=drawMasking;drawMasking=function(){dm0();
if(path3([v3(-16,4.5,ZM-0.03),v3(16,4.5,ZM-0.03),v3(16,5.9,ZM-0.03),v3(-16,5.9,ZM-0.03)])){ctx.save();ctx.clip();ctx.setTransform(1,0,0,1,0,0);ctx.fillStyle=dotPat();ctx.fillRect(0,0,cv.width,cv.height);ctx.restore();}
// glass sheen across the hood
if(path3([v3(-16,5.95,ZM-0.03),v3(16,5.95,ZM-0.03),v3(16,6.55,ZM-0.03),v3(-16,6.55,ZM-0.03)])){const a=proj(v3(0,6.55,ZM)),b=proj(v3(0,5.95,ZM));if(a&&b){const g=ctx.createLinearGradient(0,a.y,0,b.y);g.addColorStop(0,'rgba(255,255,255,.16)');g.addColorStop(0.35,'rgba(255,255,255,.03)');g.addColorStop(1,'rgba(0,0,0,.2)');ctx.fillStyle=g;ctx.fill();}}
// pin-deck light pool under the masking unit
const p=proj(v3(0,0,60.5));if(p){ctx.save();ctx.globalCompositeOperation='lighter';const r=LH*p.s*1.6;const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,r);g.addColorStop(0,'rgba(255,240,215,.20)');g.addColorStop(1,'rgba(255,240,215,0)');ctx.fillStyle=g;ctx.fillRect(p.x-r,p.y-r*0.5,r*2,r);ctx.restore();}};
// ---- kickbacks: brushed chrome panels with a sharp specular edge ----
const dk0=drawKickbacks;drawKickbacks=function(ox){dk0(ox);if(Math.abs(ox)>6)return;
for(const sd of [-1,1]){const x=ox+sd*KICK;if(!path3([v3(x,0,56.5),v3(x,0,ZM),v3(x,2.35,ZM),v3(x,2.35,56.5)]))continue;const a=proj(v3(x,2.35,57)),b=proj(v3(x,0,57));if(!a||!b)continue;
ctx.save();ctx.clip();const g=ctx.createLinearGradient(0,a.y,0,b.y);g.addColorStop(0,'rgba(200,220,255,.28)');g.addColorStop(0.18,'rgba(120,150,220,.06)');g.addColorStop(0.55,'rgba(255,255,255,.10)');g.addColorStop(0.6,'rgba(0,0,0,.05)');g.addColorStop(1,'rgba(0,0,20,.35)');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
ctx.strokeStyle='rgba(255,255,255,.05)';ctx.lineWidth=1;ctx.beginPath();for(let k=0;k<14;k++){const y=0.15+k*0.16;seg3(v3(x,y,56.5),v3(x,y,ZM));}ctx.stroke();ctx.restore();
const s=clipSeg(v3(x,2.33,56.5),v3(x,2.33,ZM));if(s){ctx.save();ctx.strokeStyle='rgba(255,255,255,.85)';ctx.lineWidth=Math.max(0.6,1/ (window.devicePixelRatio||1));ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();ctx.restore();}}};
// ---- glossy gutters: polished channel with a long reflection ----
const dl1=drawLane;drawLane=function(ox,main){dl1(ox,main);if(!main)return;const zN=Math.max(0,P.z+0.7);
for(const sd of [-1,1]){const i0=ox+sd*LH,i1=ox+sd*(LH+0.38),i2=ox+sd*GUT_O;
for(const [A,B,al] of [[i0,i1,0.22],[i1,i2,0.16]]){if(!path3([v3(A,A===i0?0:-0.3,zN),v3(B,B===i2?0:-0.3,zN),v3(B,B===i2?0:-0.3,ZEND),v3(A,A===i0?0:-0.3,ZEND)]))continue;
const n=proj(v3(ox,0,zN+2)),f=proj(v3(ox,0,ZEND));if(!n||!f)continue;const g=ctx.createLinearGradient(0,n.y,0,f.y);g.addColorStop(0,`rgba(170,200,255,${al})`);g.addColorStop(0.5,`rgba(120,150,230,${al*0.35})`);g.addColorStop(1,`rgba(220,230,255,${al*0.8})`);
ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=g;ctx.fill();ctx.restore();}}};
})();