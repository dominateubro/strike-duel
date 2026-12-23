// ===== hd polish: hand-made pixel wood lane, bolder outlines, arena lights and flashes =====
(function(){
const TW=1248,TH=4096,ZT=ZEND,U=x=>(x+LH)/(2*LH)*TW,V=z=>(ZT-z)/ZT*TH;
let rs=91;const rnd=()=>(rs=rs*16807%2147483647)/2147483647;
// ---- build the lane texture once ----
const tex=document.createElement('canvas');tex.width=TW;tex.height=TH;const g=tex.getContext('2d');
const bw=TW/39,HEAD=V(14.3),DECK=V(57.2);
for(let b=0;b<39;b++){const x0=Math.round(b*bw),x1=Math.round((b+1)*bw),tone=(rnd()-0.5)*30;
const seg=(y0,y1,base)=>{const [r,gg,bl]=base;g.fillStyle=`rgb(${r+tone|0},${gg+tone*0.8|0},${bl+tone*0.6|0})`;g.fillRect(x0,y0,x1-x0,y1-y0);};
seg(HEAD,TH,[232,160,84]);seg(DECK,HEAD,[218,132,56]);seg(0,DECK,[236,176,104]);
// grain streaks
for(let k=0;k<30;k++){const x=x0+1+Math.floor(rnd()*(x1-x0-1)),y=Math.floor(rnd()*TH),l=60+rnd()*380,dk=rnd()<0.65;g.fillStyle=dk?`rgba(130,72,30,${0.05+rnd()*0.08})`:`rgba(255,242,214,${0.06+rnd()*0.08})`;g.fillRect(x,y,2,l);}
// knots in the pine
if(rnd()<0.5){const y=DECK+rnd()*(HEAD-DECK-30);g.fillStyle='rgba(120,60,20,.35)';g.fillRect(x0+1,y,x1-x0-2,3);g.fillStyle='rgba(90,40,12,.45)';g.fillRect(x0+2,y+1,x1-x0-4,1);}
// butt joints in the pine section
let y=DECK+rnd()*400;while(y<HEAD-10){g.fillStyle='rgba(80,38,10,.22)';g.fillRect(x0,Math.round(y),x1-x0,1);y+=520+rnd()*700;}
// seam
g.fillStyle='rgba(70,32,8,.42)';g.fillRect(x0,0,2,TH);g.fillStyle='rgba(255,236,200,.2)';g.fillRect(x0+2,0,2,TH);}
// maple/pine joins and deck line
for(const [yy,a] of [[HEAD,.45],[DECK,.6]]){g.fillStyle=`rgba(70,28,6,${a})`;g.fillRect(0,Math.round(yy),TW,2);g.fillStyle='rgba(255,240,215,.35)';g.fillRect(0,Math.round(yy)+2,TW,1);}
// foul line
g.fillStyle='#b5161d';g.fillRect(0,TH-3,TW,3);g.fillStyle='#ff5a5f';g.fillRect(0,TH-3,TW,1);
// oil sheen down the middle and darker edges
{const og=g.createLinearGradient(0,0,TW,0);og.addColorStop(0,'rgba(60,25,5,.22)');og.addColorStop(0.12,'rgba(60,25,5,0)');og.addColorStop(0.3,'rgba(255,250,235,.10)');og.addColorStop(0.5,'rgba(255,250,235,.16)');og.addColorStop(0.7,'rgba(255,250,235,.10)');og.addColorStop(0.88,'rgba(60,25,5,0)');og.addColorStop(1,'rgba(60,25,5,.22)');g.fillStyle=og;g.fillRect(0,DECK,TW,TH-DECK);}
// targeting arrows (bold pixel arrows with outline and highlight)
const ARR=[5,10,15,20,25,30,35].map(b=>{const x=LH-b*(2*LH/39),zb=12.4+Math.abs(b-20)*0.06;return {b,x,zb};});
for(const a of ARR){const cx=U(a.x),y0=V(a.zb),y1=V(a.zb+2.1),hw=U(a.x+0.08)-cx;
const tri=(o,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(cx-hw-o,y0-o);g.lineTo(cx+hw+o,y0-o);g.lineTo(cx,y1+o*2);g.closePath();g.fill();};
tri(1.5,'#3a0a06');tri(0,'#b3261b');g.fillStyle='rgba(255,140,110,.7)';g.fillRect(Math.round(cx-hw*0.5),Math.round(y0+2),2,Math.round((y1-y0)*0.5));
// dots
const dy=V(7);g.fillStyle='#3a0a06';g.fillRect(Math.round(cx-4),Math.round(dy-2),10,5);g.fillStyle='#b3261b';g.fillRect(Math.round(cx-2),Math.round(dy-1),6,3);}
// range finders
for(const b of [10,30]){const cx=U(LH-b*(2*LH/39));g.fillStyle='rgba(120,30,20,.55)';g.fillRect(Math.round(cx),V(34),4,V(42)-V(34));}
// pin spots
for(let n=1;n<=10;n++){const sp=PH.SPOT[n];const x=U(sp.x),y=V(sp.z);g.fillStyle='rgba(15,8,4,.92)';g.beginPath();g.ellipse(x,y,22,5.5,0,0,Math.PI*2);g.fill();g.strokeStyle='rgba(255,220,170,.35)';g.lineWidth=1.5;g.beginPath();g.ellipse(x,y+0.6,22,5.5,0,0.15*Math.PI,0.85*Math.PI);g.stroke();}
// ---- real maple grain: fine fibres that drift along each board, plus a clear-coat gloss ----
{const d=g.getImageData(0,0,TW,TH),a=d.data;const hsh=n=>{n=(n<<13)^n;return 1-((n*(n*n*15731+789221)+1376312589)&0x7fffffff)/1073741824;};
const vn=(t,s)=>{const i=Math.floor(t),f=t-i,u=f*f*(3-2*f);return hsh(i*57+s*131)*(1-u)+hsh((i+1)*57+s*131)*u;};
const fib=new Float32Array(TW*8);for(let i=0;i<fib.length;i++)fib[i]=Math.random();
for(let b=0;b<39;b++){const x0=Math.round(b*bw),x1=Math.round((b+1)*bw),fr=0.55+0.35*Math.abs(hsh(b*7+3)),ph=hsh(b*11)*10;
for(let y=0;y<TH;y++){const drift=vn(y*0.006+b*3.1,b)*2.2+vn(y*0.0011,b+40)*4,ring=vn(y*0.02,b+9)*0.4;
for(let x=x0;x<x1;x++){const lx=x-x0,i=(y*TW+x)*4;
let gr=Math.sin((lx*fr+drift+ring)*1.9+ph);gr=gr>0?gr*gr*gr:gr*0.25;const fibre=(fib[(x*8+(y>>7))%fib.length]-0.5)*0.035;
const k=1-0.09*gr+fibre+(lx===0?-0.18:lx===x1-x0-1?0.06:0);a[i]=Math.min(255,a[i]*k);a[i+1]=Math.min(255,a[i+1]*k);a[i+2]=Math.min(255,a[i+2]*(k*0.98));}}}
g.putImageData(d,0,0);}
window.__laneTex=tex;
const MIPS=[tex];for(let i=1;i<5;i++){const p=MIPS[i-1],c=document.createElement('canvas');c.width=Math.max(1,p.width>>1);c.height=Math.max(1,p.height>>1);const cg=c.getContext('2d');cg.imageSmoothingEnabled=true;cg.imageSmoothingQuality='high';cg.drawImage(p,0,0,c.width,c.height);MIPS.push(c);}
// ---- draw the lane bed from the texture, slice by slice in perspective ----
function texLane(ox,NN){const cz=P.z,d1=ZEND-cz;let d0=Math.max(0.7,0-cz);if(d0>=d1)return;
// start the slices at the bottom edge of the screen, so every slice is spent on lane you can actually see
{let lo=d0,hi=d1;const vis=d=>{const p=proj(v3(ox,0,cz+d));return p&&p.y<=H*1.04;};if(!vis(lo)){for(let k=0;k<22;k++){const m=(lo+hi)/2;if(vis(m))hi=m;else lo=m;}d0=Math.max(d0,lo*0.995);}}
const N=NN||Math.min(900,Math.round(H*Math.min(2,DPR||1)*0.75));
const i0=1/d0,i1=1/d1;let prev=null;ctx.save();ctx.imageSmoothingEnabled=false;
for(let k=0;k<=N;k++){const d=1/(i0+(i1-i0)*k/N),z=cz+d;if(z<0)continue;const L=proj(v3(ox-LH,0,z)),R=proj(v3(ox+LH,0,z));if(!L||!R){prev=null;continue;}
if(prev){const yTop=L.y,yBot=prev.L.y,h=yBot-yTop;if(h>0.01){const sy=Math.max(0,V(z)),sh=Math.max(1,Math.min(TH,V(prev.z))-sy),dw=Math.max(1,((R.x+prev.R.x)-(L.x+prev.L.x))/2);
const r=Math.max(sh/h,TW/dw),lv=Math.max(0,Math.min(4,Math.floor(Math.log2(Math.max(1,r))))),m=MIPS[lv],f=1/(1<<lv);ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality=lv>0?'high':'low';
ctx.drawImage(m,0,Math.min(m.height-1,sy*f),m.width,Math.max(0.5,Math.min(sh,TH-sy)*f),(L.x+prev.L.x)/2,yTop,((R.x+prev.R.x)/2)-((L.x+prev.L.x)/2),h+0.75);}}
prev={L,R,z};}
ctx.restore();}
function texApproach(ox){const zs=Math.max(-24,P.z+0.7);if(zs>=0)return;const nb=Math.round(39*GUT_O/LH),abw=2*GUT_O/nb;ctx.save();
if(path3([v3(ox-GUT_O,0.001,zs),v3(ox+GUT_O,0.001,zs),v3(ox+GUT_O,0.001,0),v3(ox-GUT_O,0.001,0)])){ctx.fillStyle=vgrad(zs,0,ox,[[0,'#c98f55'],[1,'#e2b27a']]);ctx.fill();ctx.clip();}
ctx.lineWidth=1;ctx.strokeStyle='rgba(70,32,8,.28)';ctx.beginPath();for(let i=0;i<=nb;i++)seg3(v3(ox-GUT_O+i*abw,0.002,zs),v3(ox-GUT_O+i*abw,0.002,0));ctx.stroke();
ctx.strokeStyle='rgba(255,236,200,.12)';ctx.beginPath();for(let i=0;i<nb;i+=2)seg3(v3(ox-GUT_O+i*abw+abw*0.5,0.002,zs),v3(ox-GUT_O+i*abw+abw*0.5,0.002,0));ctx.stroke();
for(const z of [-3,-5,-12])for(const b of [-1.2,-0.6,0,0.6,1.2]){const p=proj(v3(ox+b,0,z));if(p&&p.s>2){const r=Math.max(1,Math.round(0.05*p.s));ctx.fillStyle='#3a1606';ctx.fillRect(Math.round(p.x-r),Math.round(p.y-r*0.5),r*2,Math.max(1,r));}}
ctx.restore();}
const dl0=drawLane;drawLane=function(ox,main){dl0(ox,main);if(!main){texLane(ox,320);ctx.save();ctx.fillStyle='rgba(8,12,40,.28)';if(path3(quad(ox-LH,ox+LH,0,0,Math.max(0,P.z+0.7),ZEND)))ctx.fill();ctx.restore();return;}texApproach(ox);
// keep the gutters, capping and pit drawn by the base, then lay the hand-made wood over the bed
texLane(ox);
const bw2=2*LH/39;
{const z0=Math.max(0,P.z+0.7),z1=Math.min(ZEND,P.z+26);if(z1>z0){ctx.save();ctx.lineWidth=1/Math.max(1,DPR||1);ctx.strokeStyle='rgba(60,26,6,.32)';ctx.beginPath();for(let b=1;b<39;b++){const x=ox-LH+b*bw2;seg3(v3(x,0.002,z0),v3(x,0.002,z1));}ctx.stroke();
ctx.strokeStyle='rgba(255,238,205,.16)';ctx.beginPath();for(let b=1;b<39;b++){const x=ox-LH+b*bw2+0.012;seg3(v3(x,0.002,z0),v3(x,0.002,z1));}ctx.stroke();ctx.restore();}}
// glowing arrow after a hit
if(S.arrowHit){const ah=Math.max(0,1-(S.clock-S.arrowHit.t)/0.9);if(ah>0){const x=ox+LH-S.arrowHit.b*bw2,zb=12.4+Math.abs(S.arrowHit.b-20)*0.06;if(path3([v3(x-0.1,0.005,zb),v3(x+0.1,0.005,zb),v3(x,0.005,zb+2.2)])){ctx.save();ctx.globalCompositeOperation='lighter';ctx.fillStyle=`rgba(255,200,90,${0.8*ah})`;ctx.shadowColor='#ffc83d';ctx.shadowBlur=18*ah;ctx.fill();ctx.restore();}}}
// overhead light reflections sliding on the oil
ctx.save();ctx.globalCompositeOperation='lighter';
for(const sx of [-0.95,0,0.95]){if(path3(quad(ox+sx-0.1,ox+sx+0.1,0,0,20,ZEND))){ctx.fillStyle=vgrad(20,ZEND,ox,[[0,'rgba(255,240,220,0)'],[1,S.fire?'rgba(255,150,80,.18)':'rgba(220,230,255,.15)']]);ctx.fill();}}
for(const zc of [10,24,38,52]){const a=proj(v3(ox,0,zc));if(!a)continue;const rr=LH*a.s*1.1;const gg=ctx.createRadialGradient(a.x,a.y,0,a.x,a.y,rr);gg.addColorStop(0,'rgba(255,245,225,.16)');gg.addColorStop(1,'rgba(255,245,225,0)');ctx.fillStyle=gg;ctx.fillRect(a.x-rr,a.y-rr*0.4,rr*2,rr*0.8);}
glow(v3(ox,0,61),5,'255,236,210',0.32,0.3);
if(S.deckGlow>0){const dg=Math.min(1,S.deckGlow)*(0.6+0.4*Math.sin(S.clock*14));glow(v3(ox,0,60.5),4.5,S.fire?'255,120,50':'255,200,80',0.55*dg,0.35);}
ctx.restore();
// polished gutter channels: a bright streak along the bottom of each
ctx.save();ctx.globalCompositeOperation='lighter';for(const sd of [-1,1]){const gx=ox+sd*(LH+0.38);const s2=clipSeg(v3(gx,-0.29,Math.max(0,P.z+0.7)),v3(gx,-0.29,ZEND));if(s2){const gg=ctx.createLinearGradient(s2[0].x,s2[0].y,s2[1].x,s2[1].y);gg.addColorStop(0,'rgba(140,200,255,.55)');gg.addColorStop(1,'rgba(140,200,255,.05)');ctx.strokeStyle=gg;ctx.lineWidth=Math.max(2,Math.min(6,s2[0].s*0.05));ctx.beginPath();ctx.moveTo(s2[0].x,s2[0].y);ctx.lineTo(s2[1].x,s2[1].y);ctx.stroke();}}ctx.restore();
// crisp dark edge where the lane meets the gutters
ctx.save();ctx.strokeStyle='rgba(40,16,4,.75)';ctx.lineWidth=1.5;ctx.beginPath();seg3(v3(ox-LH,0.003,Math.max(0,P.z+0.7)),v3(ox-LH,0.003,ZEND));seg3(v3(ox+LH,0.003,Math.max(0,P.z+0.7)),v3(ox+LH,0.003,ZEND));ctx.stroke();ctx.restore();};
// ---- realistic pins: one high-detail lacquered pin, rendered once, then drawn along each pin's axis ----
const PIN=(()=>{const IW=352,IH=1024,PX=IH/PH.PIN_L,cx=IW/2,c=document.createElement('canvas');c.width=IW;c.height=IH;const g2=c.getContext('2d'),d=g2.createImageData(IW,IH),a=d.data;
const rTab=new Float32Array(1025);{const n=PROF.length;for(let q=0;q<=1024;q++){const h=q/1024;let i=0;while(i<n-2&&h>PROF[i+1][0])i++;const P0=PROF[Math.max(0,i-1)],P1=PROF[i],P2=PROF[i+1],P3=PROF[Math.min(n-1,i+2)];const t=Math.max(0,Math.min(1,(h-P1[0])/(P2[0]-P1[0]||1))),t2=t*t,t3=t2*t;
const m1=(P2[1]-P0[1])/(P2[0]-P0[0]||1)*(P2[0]-P1[0]),m2=(P3[1]-P1[1])/(P3[0]-P1[0]||1)*(P2[0]-P1[0]);rTab[q]=Math.max(0,(2*t3-3*t2+1)*P1[1]+(t3-2*t2+t)*m1+(-2*t3+3*t2)*P2[1]+(t3-t2)*m2);}
for(let pass=0;pass<6;pass++)for(let q=1;q<1024;q++)rTab[q]=(rTab[q-1]+rTab[q]*2+rTab[q+1])/4;}
const rAt=h=>{const f=Math.max(0,Math.min(1,h))*1024,i=Math.min(1023,Math.floor(f)),u=f-i;return rTab[i]*(1-u)+rTab[i+1]*u;};
const S1=[PROF[8][0],PROF[9][0]],S2=[PROF[10][0],PROF[11][0]];const nz=v=>{const l=Math.hypot(v[0],v[1],v[2]);return [v[0]/l,v[1]/l,v[2]/l];};
const K=nz([-0.55,0.55,0.62]),F=nz([0.7,0.2,0.5]),Hk=nz([K[0],K[1],K[2]+1]);
for(let y=0;y<IH;y++){const h=1-(y+0.5)/IH,r=rAt(h)*PX;if(r<=0.3)continue;const dr=(rAt(Math.min(1,h+0.01))-rAt(Math.max(0,h-0.01)))/0.02*PX/IH;
const red=(h>=S1[0]&&h<=S1[1])||(h>=S2[0]&&h<=S2[1]);
for(let x=0;x<IW;x++){const dx=(x+0.5-cx)/r;const ad=Math.abs(dx);if(ad>=1+1/r)continue;const cl=Math.min(1,ad),sz=Math.sqrt(Math.max(0,1-cl*cl)),n=nz([dx<0?-cl:cl,-dr,sz]);
const al=Math.max(0,Math.min(1,(1-ad)*r+0.5));const i=(y*IW+x)*4;
const alb=red?[0.82,0.05,0.07]:[0.95,0.95,0.965];const dk=Math.max(0,n[0]*K[0]+n[1]*K[1]+n[2]*K[2]),df=Math.max(0,n[0]*F[0]+n[1]*F[1]+n[2]*F[2]);
const spec=Math.pow(Math.max(0,n[0]*Hk[0]+n[1]*Hk[1]+n[2]*Hk[2]),70)*0.9;const strip=Math.exp(-Math.pow((n[0]+0.42)/0.07,2))*0.45*sz;
const rim=Math.pow(1-sz,3)*0.35,fres=Math.pow(1-n[2],4)*0.25,ao=h<0.06?0.55+0.45*h/0.06:1;
let L=0.34+0.6*dk+0.22*df;const col=[0,1,2].map(k=>{let v=alb[k]*L*ao+spec+strip*(red?0.6:1)+fres*(k===2?1:0.85)+rim*[0.55,0.7,1][k];return Math.max(0,Math.min(1,v));});
a[i]=col[0]*255;a[i+1]=col[1]*255;a[i+2]=col[2]*255;a[i+3]=al*255;}}
g2.putImageData(d,0,0);
// a faint crown logo ring and a crisp edge line on the stripes
g2.globalCompositeOperation='source-atop';g2.strokeStyle='rgba(120,0,0,.55)';g2.lineWidth=1.2;for(const hh of [S1[0],S1[1],S2[0],S2[1]]){const yy=(1-hh)*IH;g2.beginPath();g2.moveTo(0,yy);g2.lineTo(IW,yy);g2.stroke();}
g2.fillStyle='rgba(150,20,25,.35)';const ly=(1-0.86)*IH;g2.beginPath();g2.ellipse(cx-16,ly,28,18,0,0,Math.PI*2);g2.fill();
const mips=[{c,w:IW,h:IH}];for(let k=1;k<6;k++){const p=mips[k-1].c,m=document.createElement('canvas');m.width=p.width>>1;m.height=p.height>>1;const mg=m.getContext('2d');mg.imageSmoothingQuality='high';mg.drawImage(p,0,0,m.width,m.height);mips.push({c:m,w:m.width,h:m.height});}
return {mips,IW,IH,PX};})();
const dp0=drawPin;drawPin=function(bx,by,bz,ax,o){o=o||{};if(o.dim)return dp0(bx,by,bz,ax,o);const mir=o.mirror?-1:1,L=PH.PIN_L;
const cb=cam(v3(bx,by*mir,bz)),ct=cam(v3(bx+ax.x*L,(by+ax.y*L)*mir,bz+ax.z*L));if(cb.z<NEAR||ct.z<NEAR)return;const B=scr(cb),T=scr(ct);
const sc=(B.s+T.s)/2,mr=0.199*sc;if(mr<0.9)return dp0(bx,by,bz,ax,o);const Ax=T.x-B.x,Ay=T.y-B.y,len=Math.hypot(Ax,Ay);if(len<mr*0.6)return dp0(bx,by,bz,ax,o);
const k=sc/PIN.PX,wpx=PIN.IW*k;let mi=0;while(mi<5&&PIN.mips[mi].w>wpx*1.6)mi++;const M=PIN.mips[mi],f=PIN.IW/M.w;
const px=-Ay/len,py=Ax/len,kk=k*f;ctx.save();if(o.alpha!=null)ctx.globalAlpha=o.alpha;ctx.imageSmoothingEnabled=true;ctx.imageSmoothingQuality='high';
ctx.transform(px*kk,py*kk,(B.x-T.x)/M.h,(B.y-T.y)/M.h,T.x-px*kk*M.w/2,T.y-py*kk*M.w/2);ctx.drawImage(M.c,0,0);ctx.restore();};
const db1=drawBallScr;drawBallScr=function(x,y,R,roll,spinX){db1(x,y,R,roll,spinX);if(R>2.5){ctx.save();ctx.lineWidth=Math.max(1,R*0.08);ctx.strokeStyle='rgba(10,6,24,.85)';ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.stroke();
ctx.fillStyle='rgba(255,255,255,.9)';const p=Math.max(1,Math.round(R*0.14));ctx.fillRect(Math.round(x-R*0.42),Math.round(y-R*0.5),p,p);ctx.restore();}};
// ---- arena: sweeping spotlights and camera flashes in the stands ----
const flashes=[];let lastF=0;
const bgd=drawBackground;drawBackground=function(){bgd();const t=proj(v3(0,6.6,ZM));const yb=t?t.y:H*0.35;const now=S.clock;
ctx.save();ctx.globalCompositeOperation='lighter';
const hype=Math.min(1,(S.crowdJump||0)*1.5+(S.fire?0.4:0));
for(let i=0;i<4;i++){const ph=now*(0.35+i*0.07)+i*1.7,sx=W*(0.15+0.7*(i/3)),ex=sx+Math.sin(ph)*W*0.35;const a=0.05+0.08*hype;
const gg=ctx.createLinearGradient(sx,0,ex,yb);gg.addColorStop(0,`rgba(200,225,255,${a*1.6})`);gg.addColorStop(1,'rgba(200,225,255,0)');ctx.fillStyle=gg;ctx.beginPath();ctx.moveTo(sx-6,0);ctx.lineTo(sx+6,0);ctx.lineTo(ex+W*0.09,yb);ctx.lineTo(ex-W*0.09,yb);ctx.closePath();ctx.fill();}
const rate=0.06+hype*0.5;if(now-lastF>0.016){lastF=now;const n=Math.random()<rate?1+Math.floor(hype*4*Math.random()):0;for(let i=0;i<n;i++)flashes.push({x:Math.random()*W,y:yb*(0.25+Math.random()*0.7),t:now});}
for(let i=flashes.length-1;i>=0;i--){const f=flashes[i],a=1-(now-f.t)/0.18;if(a<=0||now<f.t){flashes.splice(i,1);continue;}const r=2+3*a;ctx.fillStyle=`rgba(255,255,255,${a})`;ctx.fillRect(Math.round(f.x-r),Math.round(f.y),Math.round(r*2),1);ctx.fillRect(Math.round(f.x),Math.round(f.y-r),1,Math.round(r*2));ctx.fillRect(Math.round(f.x-1),Math.round(f.y-1),2,2);}
ctx.restore();};
})();