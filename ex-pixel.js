// ===== pixel art style: HD pixel rendering, painted arena backdrop and a sprite bowler (same look as Ballpark Duel) =====
(function(){
let PIX=Math.min(3,Math.max(1,window.devicePixelRatio||1)),ART=window.__ART||{bg:'art/arena_4k.webp',sheet:'art/bowl_4k.webp'};
// render the scene at a lower resolution and scale it up with hard pixel edges
const st=document.createElement('style');st.textContent='#cv{image-rendering:auto;filter:contrast(1.1) saturate(1.14) brightness(1.02)}';document.head.appendChild(st);
function fit(){const r=stage.getBoundingClientRect();W=r.width;H=r.height;DPR=PIX;cv.width=Math.max(1,Math.round(W*PIX));cv.height=Math.max(1,Math.round(H*PIX));ctx.setTransform(PIX,0,0,PIX,0,0);ctx.imageSmoothingEnabled=true;}
new ResizeObserver(()=>{fit();}).observe(stage);fit();
// full device sharpness; steps down only if this phone cannot keep a smooth frame rate
{let n=0,acc=0,lt=0;const mon=t=>{if(lt){const d=t-lt;if(d<200){acc+=d;n++;}}lt=t;if(n>=90){const avg=acc/n;n=0;acc=0;if(avg>24&&PIX>1.5){PIX=Math.max(1.5,PIX-0.5);fit();}}requestAnimationFrame(mon);};requestAnimationFrame(mon);}
// art
const bg=new Image(),sh=new Image();bg.crossOrigin=sh.crossOrigin='anonymous';let bgOK=false,FR=null;
bg.onload=()=>{bgOK=true;};bg.src=ART.bg;
sh.onload=()=>{try{FR=cut(sh);if(FR[0].h<600){FR.forEach(polish);FR.forEach(superRes);}}catch(e){console.warn('sheet',e);}};sh.src=ART.sheet;
const hsl=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l];};
const rgb=(h,s,l)=>{const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return [f(0)*255,f(8)*255,f(4)*255];};
function cut(img){const w=img.naturalWidth,h=img.naturalHeight,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(img,0,0);const d=g.getImageData(0,0,w,h),a=d.data;
// key out a plain light background if the sheet came without transparency
let opaque=true;for(let i=3;i<a.length;i+=4*97)if(a[i]<250){opaque=false;break;}
// green-screen sheet: key out the green backdrop and clean the green fringe on the edges
let gk=0;for(let i=0;i<a.length;i+=4*61)if(a[i+1]>200&&a[i]<60&&a[i+2]<60)gk++;
if(opaque&&gk>a.length/4/61*0.2){opaque=false;for(let i=0;i<a.length;i+=4){const r=a[i],gg=a[i+1],b=a[i+2],ex=gg-Math.max(r,b);if(ex>70){a[i+3]=0;}else if(ex>12){a[i+3]=Math.round(255*Math.min(1,(70-ex)/58));a[i+1]=Math.max(r,b);}}g.putImageData(d,0,0);}
if(opaque){const N=w*h,bgm=new Uint8Array(N),q=new Int32Array(N);let qh=0,qt=0;const lite=i=>{const r=a[i*4],gg=a[i*4+1],b=a[i*4+2];return Math.min(r,gg,b)>205&&Math.max(r,gg,b)-Math.min(r,gg,b)<28;};
const push=i=>{if(!bgm[i]&&lite(i)){bgm[i]=1;q[qt++]=i;}};for(let x=0;x<w;x++){push(x);push((h-1)*w+x);}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1);}
while(qh<qt){const i=q[qh++],x=i%w;if(x>0)push(i-1);if(x<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w);}for(let i=0;i<N;i++)if(bgm[i])a[i*4+3]=0;g.putImageData(d,0,0);}
// split into four frames by the empty columns between them
const col=new Array(w).fill(0);for(let x=0;x<w;x++){let n=0;for(let y=0;y<h;y+=2)if(a[(y*w+x)*4+3]>40)n++;col[x]=n;}
const runs=[];let s=-1;for(let x=0;x<=w;x++){const on=x<w&&col[x]>2;if(on&&s<0)s=x;if(!on&&s>=0){if(x-s>w*0.06)runs.push([s,x]);s=-1;}}
let spans=runs;if(spans.length!==8&&spans.length!==4){spans=[0,1,2,3].map(i=>[Math.round(i*w/4),Math.round((i+1)*w/4)]);}
return spans.map(([x0,x1])=>{let y0=h,y1=0,bx=0,by=0,bn=0;for(let y=0;y<h;y++)for(let x=x0;x<x1;x++){const i=(y*w+x)*4;if(a[i+3]<40)continue;if(y<y0)y0=y;if(y>y1)y1=y;const [hh,ss,ll]=hsl(a[i],a[i+1],a[i+2]);if(hh>255&&hh<320&&ss>0.25&&ll>0.12&&ll<0.75){bx+=x;by+=y;bn++;}}
const fw=x1-x0,fh=y1-y0+1,fc=document.createElement('canvas');fc.width=fw;fc.height=fh;fc.getContext('2d').drawImage(c,x0,y0,fw,fh,0,0,fw,fh);
let sxs=0,sn=0;for(let y=y0;y<=y1;y+=2)for(let x=x0;x<x1;x+=2){const i=(y*w+x)*4;if(a[i+3]<100)continue;const r=a[i],gg=a[i+1],b=a[i+2];if(b>r+60&&b>gg+40){sxs+=x;sn++;}}
return {c:fc,w:fw,h:fh,ball:bn>30?[(bx/bn-x0)/fw,(by/bn-y0)/fh]:null,sx:sn>20?(sxs/sn-x0)/fw:0.5,tint:{}};});}
// sprite finishing: crisp dark edge, cool arena rim light along the top and left edges, warm bounce light from the lane below
function polish(f){const g=f.c.getContext('2d'),d=g.getImageData(0,0,f.w,f.h),a=d.data,w=f.w,h=f.h,A=(x,y)=>x<0||y<0||x>=w||y>=h?0:a[(y*w+x)*4+3];
const o=new Uint8ClampedArray(a);const R=Math.max(2,Math.round(h/140));
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;if(a[i+3]<40)continue;
if(!A(x-1,y)||!A(x+1,y)||!A(x,y-1)||!A(x,y+1)){o[i+3]=Math.min(a[i+3],170);continue;}
if(!A(x-2,y)||!A(x+2,y)||!A(x,y-2)||!A(x,y+2)){o[i+3]=225;}
let top=0,left=0,bot=0;for(let k=1;k<=R*2;k++){if(!top&&!A(x,y-k))top=1-(k-1)/(R*2);if(!left&&!A(x-k,y))left=1-(k-1)/(R*2);if(!bot&&!A(x,y+k))bot=1-(k-1)/(R*2);}
const rim=Math.max(top*0.3,left*0.18),bn=bot*0.14*(y/h);
if(rim>0){o[i]+=(205-a[i])*rim;o[i+1]+=(228-a[i+1])*rim;o[i+2]+=(255-a[i+2])*rim;}
if(bn>0){o[i]+=(255-a[i])*bn;o[i+1]+=(200-a[i+1])*bn;o[i+2]+=(140-a[i+2])*bn*0.5;}}
{const b=new Uint8ClampedArray(o);for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=(y*w+x)*4;if(o[i+3]<200)continue;for(let c=0;c<3;c++){const m=(b[i+c]*4+b[i-4+c]+b[i+4+c]+b[i-w*4+c]+b[i+w*4+c])/8;o[i+c]=b[i+c]+(b[i+c]-m)*0.55;}}}
d.data.set(o);g.putImageData(d,0,0);}
// HD upscale: double each pose, then crisp the ink lines, sharpen detail and tighten the silhouette edge
function superRes(f){const w=f.w*2,h=f.h*2,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(f.c,0,0,w,h);
const d=g.getImageData(0,0,w,h),a=d.data,b=new Uint8ClampedArray(a),W4=w*4;
for(let y=2;y<h-2;y++)for(let x=2;x<w-2;x++){const i=y*W4+x*4;if(b[i+3]<8)continue;
// silhouette: firm up the soft alpha ramp left by the upscale
const al=b[i+3]/255;a[i+3]=255*Math.max(0,Math.min(1,(al-0.22)/0.56));
let lum=0,mean=0,dev=0;const M=[0,0,0];for(let c=0;c<3;c++){M[c]=(b[i+c]*4+b[i-8+c]+b[i+8+c]+b[i-W4*2+c]+b[i+W4*2+c]+b[i-4+c]+b[i+4+c]+b[i-W4+c]+b[i+W4+c])/12;dev+=Math.abs(b[i+c]-M[c]);lum+=b[i+c];mean+=M[c];}
// edge-aware: smooth flat areas (hides compression speckle), sharpen only real edges
const e=Math.max(0,Math.min(1,(dev-18)/40));for(let c=0;c<3;c++){const v=b[i+c],m=M[c];a[i+c]=e>0?v+(v-m)*0.75*e+(m-v)*0.6*(1-e):v*0.4+m*0.6;}
// ink: darken pixels that sit darker than their surroundings so outlines read clean and crisp
lum/=765;mean/=765;if(lum<0.3&&mean-lum>0.08){const k=0.86;a[i]*=k;a[i+1]*=k;a[i+2]*=k;}}
g.putImageData(d,0,0);f.c=c;f.w=w;f.h=h;f.tint={};f.cls=null;}
// recolour the shirt, shoes and ball to the player's outfit
function tinted(f){if(window.__paintFrame)return __paintFrame(f);const O=window.OUTFIT||{},key=[O.shirt,O.shoes,ballSkin].join('|');if(f.tint[key])return f.tint[key];const c=document.createElement('canvas');c.width=f.w;c.height=f.h;const g=c.getContext('2d');g.drawImage(f.c,0,0);
const d=g.getImageData(0,0,f.w,f.h),a=d.data,tg=x=>{if(!x)return null;const n=parseInt(x.slice(1),16);return hsl(n>>16&255,n>>8&255,n&255);},S1=tg(O.shirt),S2=tg(/^#f/i.test(O.shoes||'')?O.sole:O.shoes),B=tg(BALLS[ballSkin].c[1]);
for(let i=0;i<a.length;i+=4){if(a[i+3]<20)continue;const [h,s,l]=hsl(a[i],a[i+1],a[i+2]);let t=null;
if(h>195&&h<250&&s>0.35)t=S1;else if((h>348||h<12)&&s>0.5&&l<0.62)t=S2;else if(h>255&&h<320&&s>0.25)t=B;
if(t){const [r,gg,b]=rgb(t[0],Math.min(1,t[1]*1.05),Math.max(0.06,Math.min(0.92,l*(0.55+t[2]))));a[i]=r;a[i+1]=gg;a[i+2]=b;}}
g.putImageData(d,0,0);return f.tint[key]=c;}
window.__spriteFrames=()=>FR;
window.__drawPrev=cv=>{if(!cv)return;const go=()=>{if(!FR){setTimeout(go,200);return;}const f=FR[0],im=tinted(f),g=cv.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.clearRect(0,0,cv.width,cv.height);const sc=Math.min(cv.width/f.w,cv.height/f.h);g.drawImage(im,(cv.width-f.w*sc)/2,cv.height-f.h*sc,f.w*sc,f.h*sc);};go();};
// camera: raised, right behind the bowler, like the view from behind home plate
const ct0=camTarget;camTarget=function(){const r=ct0(),ph=S.phase;
if(ph==='aim'||ph==='pass'||ph==='ready'||ph==='intro'||ph==='over'){const bx=S.aimX;r.p=v3(bx*0.55+0.4,6.2,-13.2);r.t=v3(bx*0.25,0.4,36);r.f=1.3;}
else if(ph==='roll'&&S.ball){const z=S.ball.z;if(z<14){const k=1-z/14;r.p=v3(r.p.x*(1-k)+(S.ball.x*0.55+0.4)*k,r.p.y+3.2*k,r.p.z-1.7*k);}}return r;};
window.__glok=()=>!!FR;
// backdrop: the painted arena above the masking unit
const db0=drawBackground;drawBackground=function(){if(!bgOK)return db0();const t=proj(v3(0,6.6,ZM));const yb=t?t.y+4:H*0.35;
ctx.fillStyle='#050a1c';ctx.fillRect(0,0,W,H);const iw=bg.naturalWidth,ih=bg.naturalHeight,sc=Math.max(W/iw,yb/(ih*0.8)),dw=iw*sc,dh=ih*sc;
const jump=S.crowdJump*3*Math.abs(Math.sin(S.clock*16));ctx.drawImage(window.__bgHD&&__bgHD(bg,dw,dh,DPR)||bg,(W-dw)/2,yb-dh-jump,dw,dh);};
// the bowler sprite on the approach
let relT=null,relX=0;const tb0=throwBall;throwBall=function(sp,an,hk){const ph=S.phase;tb0(sp,an,hk);if(ph==='aim'&&S.phase==='roll'){relT=S.clock;relX=S.aimX;}};
// pose timeline: aim poses follow the pull continuously, delivery poses follow the clock, neighbours cross-blend
let sp=0,lastNow=0,seen=0;const sm=k=>k*k*(3-2*k);
function poseNow(){const ph=S.phase,n=FR.length;if(n<8){const i=ph==='aim'?((S.pull||0)>0.15?1:0):-1;return i<0?null:{a:i,b:i,k:0,live:false};}
const now=performance.now(),dt=Math.min(0.1,(now-lastNow)/1000||0.016);lastNow=now;
if(ph==='aim'||ph==='ready'||ph==='intro'||ph==='pass'||ph==='over'){sp+=((S.pull||0)-sp)*(1-Math.exp(-dt*16));const f=Math.max(0,Math.min(1,sp))*3,i=Math.min(2,Math.floor(f)),u=f-i;
// hold each pose, blend only through the middle of each step so it never looks double-exposed
const k=sm(Math.max(0,Math.min(1,(u-0.36)/0.28)));return {a:i,b:i+1,k,live:false};}
if(relT!=null&&(ph==='roll'||ph==='settle'||ph==='result')){const t=S.clock-relT;if(t>1.05)return null;const T=[0,0.08,0.2,0.4];let i=0;while(i<3&&t>T[i+1])i++;
if(i>=3)return {a:7,b:7,k:0,live:true,t};const u=(t-T[i])/(T[i+1]-T[i]);return {a:4+i,b:5+i,k:sm(Math.max(0,Math.min(1,(u-0.1)/0.9))),live:true,t};}
return null;}
function drawBowler(){if(!FR)return;const P2=poseNow();if(!P2){seen=0;return;}if(!seen)seen=performance.now();const fadeIn=Math.min(1,(performance.now()-seen)/220);
const lt=P2.live?P2.t:0,live=P2.live,bx=live?relX:S.aimX,ease=live?1-Math.pow(1-Math.min(1,lt/0.45),3):0;
const pull=sp,fz=-2.2-(live?0:0.25*sm(Math.min(1,pull)))+(live?0.3+0.55*ease:0),foot=proj(v3(bx-0.35,0,fz));if(!foot)return;
const ref=FR[0],k=Math.min(4.6*foot.s,H*0.42)/ref.h,br=!live&&pull<0.05?1+0.01*Math.sin(S.clock*2.4):1;
const fade=fadeIn*(live?Math.max(0,Math.min(1,(1.05-lt)/0.35)):1);if(fade<=0.01)return;
// anchor: keep the shirt (torso) on the same spot so the body flows instead of jumping between pictures
const anc=proj(v3(bx-0.45,0,fz));const ax=anc?anc.x:foot.x;
const one=(i,al,shadow)=>{const f=FR[i],img=tinted(f),hpx=f.h*k*br,wpx=f.w*k;const x=ax-f.sx*wpx;
ctx.save();ctx.globalAlpha=al;if(shadow){ctx.fillStyle='rgba(0,0,0,.3)';ctx.beginPath();ctx.ellipse(ax,foot.y,ref.w*k*0.42,hpx*0.035,0,0,Math.PI*2);ctx.fill();}
ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';ctx.drawImage(img,x,foot.y-hpx,wpx,hpx);if(shadow&&window.__afterBowler)__afterBowler(ctx,f,x,foot.y-hpx,wpx,hpx,al);ctx.restore();};
// slide dust and a puff of chalk off the approach as he plants and releases
if(live&&lt<0.7){ctx.save();ctx.globalAlpha=fade;for(let i=0;i<14;i++){const r1=((i*9301+49297)%233280)/233280,r2=((i*4271+1013)%233280)/233280,ph=Math.min(1,lt/0.7),sx=ax+(r1-0.35)*ref.w*k*0.9*(0.4+ph),sy=foot.y-ref.h*k*0.02-ph*ref.h*k*(0.03+0.07*r2),sr=ref.h*k*(0.012+0.02*r2)*(0.6+ph);
const gr=ctx.createRadialGradient(sx,sy,0,sx,sy,sr);gr.addColorStop(0,`rgba(240,220,190,${0.32*(1-ph)})`);gr.addColorStop(1,'rgba(240,220,190,0)');ctx.fillStyle=gr;ctx.fillRect(sx-sr,sy-sr,sr*2,sr*2);}ctx.restore();}
if(P2.k<=0.01||P2.a===P2.b)one(P2.a,fade,true);else if(P2.k>=0.99)one(P2.b,fade,true);else{one(P2.a,fade,true);one(P2.b,fade*P2.k,false);}}
// hide the game's own ball while the sprite is holding it
const bw0=ballWorld;ballWorld=function(){return bw0();};
const dpb=drawPinsAndBall;drawPinsAndBall=function(){const holding=(FR||window.__poly)&&!S.ball&&(S.phase==='aim'||S.phase==='ready'||S.phase==='intro'||S.phase==='pass');
if(holding){const ph=S.phase;S.phase='ready';try{dpb();}finally{S.phase=ph;}}else dpb();drawBowler();};
// pixel outline pass on the important text
const pop0=pop;pop=function(t,c,s,y){pop0(t,c,s?Math.round(s*1.1):s,y);};
})();