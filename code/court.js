// Ace Duel: real court surfaces. Photo textures (hard / clay / grass) mapped onto the floor in true perspective,
// painted lines at real widths, surface wear, and stadium lighting. Replaces only the floor part of the background.
'use strict';
(function(){
const TEXN={hard:'ace_tex_hard',clay:'ace_tex_clay',grass:'ace_tex_grass'},TEX={};
const REAL={hard:{in:'#3a64b2',inF:'#335aa3',out:'#2f6c58',outF:'#2a6150',det:1,ts:3},
  clay:{in:'#c55a2c',inF:'#b44f25',out:'#bd552a',outF:'#ab4a23',det:1,ts:3.4},
  grass:{in:'#4f8f3b',inF:'#467f34',out:'#4b8838',outF:'#437a31',det:1,ts:3},
  night:{in:'#2f5aa8',inF:'#284e94',out:'#24604e',outF:'#1f5444',det:.9,ts:3}};
const surf=()=>TH===THEMES.clay?'clay':TH===THEMES.grass?'grass':TH.night?'night':'hard';
/* a texture becomes a grey detail map (mean 128, contrast lifted), mirror-tiled so it is seamless, in 3 mip levels */
function prep(img){const S=256,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),m=Math.min(img.naturalWidth,img.naturalHeight)*.8;
  g.drawImage(img,(img.naturalWidth-m)/2,(img.naturalHeight-m)/2,m,m,0,0,S,S);const d=g.getImageData(0,0,S,S),a=d.data;let sum=0,sq=0;const n=S*S,L=new Float32Array(n);
  for(let i=0;i<n;i++){const l=a[i*4]*.3+a[i*4+1]*.59+a[i*4+2]*.11;L[i]=l;sum+=l;sq+=l*l}const mean=sum/n,sd=Math.sqrt(Math.max(1,sq/n-mean*mean)),k=34/sd;
  for(let i=0;i<n;i++){const v=Math.max(0,Math.min(255,128+(L[i]-mean)*k));a[i*4]=a[i*4+1]=a[i*4+2]=v;a[i*4+3]=255}g.putImageData(d,0,0);
  const T=document.createElement('canvas');T.width=T.height=S*2;const t=T.getContext('2d');
  [[0,0,1,1],[1,0,-1,1],[0,1,1,-1],[1,1,-1,-1]].forEach(([x,y,sx,sy])=>{t.save();t.translate(x*S+(sx<0?S:0),y*S+(sy<0?S:0));t.scale(sx,sy);t.drawImage(c,0,0);t.restore()});
  const mips=[];let src=T;for(let lv=0;lv<3;lv++){const P2=T.width>>lv,R=7,st=document.createElement('canvas');st.width=P2*R;st.height=P2;const sg=st.getContext('2d');sg.imageSmoothingQuality='high';
    for(let r=0;r<R;r++)sg.drawImage(T,r*P2,0,P2,P2);mips.push({c:st,P:P2})}
  return mips}
let tries=0;function load(){Object.entries(TEXN).forEach(([k,n])=>{const i=new Image();i.onload=()=>{try{TEX[k]=prep(i);if(W)buildBG()}catch(e){console.warn('tex',e)}};i.src='/api/art?n='+n+'&w=512'})}
/* perspective-map the detail texture over the floor, one screen row at a time */
function detailLayer(wb,ts,key){const mips=TEX[key];if(!mips)return null;const cw=Math.round(W*DPR),chh=Math.round(H*DPR),c=document.createElement('canvas');c.width=cw;c.height=chh;const g=c.getContext('2d');
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='low';
  for(let yd=Math.floor(wb*DPR);yd<chh;yd++){const y=(yd+.5)/DPR;if(y<=hor+1)continue;const dz=f*camH/(y-hor),z=dz+camZ,xl=-W/2*dz/f,span=W*dz/f;
    const tiles=span/ts,tpp=tiles*mips[0].P/cw;let lv=tpp>4?2:tpp>2?1:0;const M=mips[lv],P2=M.P;
    const u=((xl/ts)%1+1)%1,v=((z/ts)%1+1)%1,sw=tiles*P2;if(sw>M.c.width-u*P2-1)continue;
    g.drawImage(M.c,u*P2,Math.min(P2-1,Math.floor(v*P2)),sw,1,0,yd,cw,1)}
  return c}
/* ===== 4K court photos: one straight-down photo per surface, warped so every painted line sits on the real
   regulation line, extended out to the walls, then laid onto the floor in true perspective with mip blending ===== */
const PHN={hard:'ace_court_hard',clay:'ace_court_clay',grass:'ace_court_grass'},PH={},XR=9.4,Z0=-8,PPM=100;
function runsOf(p,thr){const o=[];let s=-1,ws=0,wx=0;for(let i=0;i<=p.length;i++){const v=i<p.length?p[i]:0;
  if(v>thr){if(s<0){s=i;ws=0;wx=0}ws+=v;wx+=v*i}else if(s>=0){o.push({c:wx/ws,w:i-s,m:ws/(i-s)});s=-1}}return o}
/* find the painted lines: 5 lengthwise (doubles, singles, centre, singles, doubles) and 4 across (baselines, service lines) */
/* tries a strict whiteness test first, then a looser one for tinted line tape (dusty clay) */
function findLines(img){return findLinesT(img,175,55)||findLinesT(img,160,70)}
function findLinesT(img,TM,TC){const iw=img.naturalWidth,ih=img.naturalHeight,k=Math.min(1,960/iw),w=Math.round(iw*k),h=Math.round(ih*k);
  const c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(img,0,0,w,h);
  const a=g.getImageData(0,0,w,h).data,wh=new Uint8Array(w*h);
  for(let i=0;i<w*h;i++){const r=a[i*4],gg=a[i*4+1],b=a[i*4+2],mn=Math.min(r,gg,b),mx=Math.max(r,gg,b);wh[i]=mn>TM&&mx-mn<TC?1:0}
  const col=new Float32Array(w),y0=Math.round(h*.3),y1=Math.round(h*.7);
  for(let y=y0;y<y1;y++)for(let x=0;x<w;x++)col[x]+=wh[y*w+x];for(let x=0;x<w;x++)col[x]/=(y1-y0);
  let xs=runsOf(col,.45).filter(r=>r.w<w*.03).map(r=>r.c);
  if(xs.length!==5)return null;
  if(Math.abs(xs[0]+xs[4]-2*xs[2])>w*.03||Math.abs(xs[1]+xs[3]-2*xs[2])>w*.03)return null;
  const row=new Float32Array(h),c0=Math.round(xs[1]+(xs[2]-xs[1])*.2),c1=Math.round(xs[2]-(xs[2]-xs[1])*.2);
  for(let y=0;y<h;y++){let n=0;for(let x=c0;x<c1;x++)n+=wh[y*w+x];row[y]=n/(c1-c0)}
  const zs=runsOf(row,.6).filter(r=>r.w<h*.02).map(r=>r.c);
  if(zs.length!==4)return null;
  if(Math.abs(zs[0]+zs[3]-zs[1]-zs[2])>h*.02)return null;
  return {xs:xs.map(v=>(v+.5)/k-.5),zs:zs.map(v=>(v+.5)/k-.5),iw,ih}}
function mirrorFill(g,cv,axis,from,len,to){// copies the strip [from,from+len) (or ending at from when len<0) outward until 'to', flipping each time
  const W2=cv.width,H2=cv.height,L1=Math.abs(len);if(L1<2)return;const st=document.createElement('canvas');
  if(axis==='x'){st.width=Math.round(L1);st.height=H2}else{st.width=W2;st.height=Math.round(L1)}
  const sg=st.getContext('2d'),s0=len>0?from:from+len;axis==='x'?sg.drawImage(cv,s0,0,L1,H2,0,0,st.width,H2):sg.drawImage(cv,0,s0,W2,L1,0,0,W2,st.height);
  const dir=len>0?-1:1;let edge=from,k=1;// copies go away from the photo: before 'from' when the strip lies after it, and vice versa
  while(dir<0?edge>to:edge<to){const d0=dir<0?edge-L1:edge;g.save();
    if(axis==='x'){if(k%2){g.translate(d0+L1,0);g.scale(-1,1);g.drawImage(st,0,0,L1,H2)}else g.drawImage(st,d0,0,L1,H2)}
    else{if(k%2){g.translate(0,d0+L1);g.scale(1,-1);g.drawImage(st,0,0,W2,L1)}else g.drawImage(st,0,d0,W2,L1)}
    g.restore();edge+=dir*L1;k++}}
function buildAtlas(img,ln){const aw=Math.round(2*XR*PPM),ah=Math.round((WALLZ-Z0)*PPM),c=document.createElement('canvas');c.width=aw;c.height=ah;
  const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  const ax=x=>(x+XR)*PPM,ay=z=>(WALLZ-z)*PPM,{xs,zs,iw,ih}=ln;
  const sX=(xs[4]-xs[0])/(2*DHW),sZ=(zs[3]-zs[0])/L;
  const kx=[0,...xs,iw],wx=[-DHW-xs[0]/sX,-DHW,-HW,0,HW,DHW,DHW+(iw-xs[4])/sX];
  const ky=[0,...zs,ih],wz=[L+zs[0]/sZ,L,SVC_F,SVC_N,0,-(ih-zs[3])/sZ];
  for(let i=0;i<kx.length-1;i++)for(let j=0;j<ky.length-1;j++){const dx=ax(wx[i]),dy=ay(wz[j]),dw=ax(wx[i+1])-dx,dh=ay(wz[j+1])-dy;
    g.drawImage(img,kx[i],ky[j],kx[i+1]-kx[i],ky[j+1]-ky[j],dx,dy,dw+.75,dh+.75)}
  // run-off beyond the photo: mirror the clean outer strip out to the walls (ends first, then sides)
  const px0=Math.max(0,ax(wx[0])),px1=Math.min(aw,ax(wx[6])),py0=Math.max(0,ay(wz[0])),py1=Math.min(ah,ay(wz[5]));
  const sub=(x0,y0,x1,y1)=>{const t=document.createElement('canvas');t.width=Math.round(x1-x0);t.height=Math.round(y1-y0);t.getContext('2d').drawImage(c,x0,y0,x1-x0,y1-y0,0,0,t.width,t.height);return t};
  const band=sub(px0,0,px1,ah),bg=band.getContext('2d');
  const stripZ=Math.min(1.4*PPM,(ay(L+.3)-py0)),stripZn=Math.min(1.4*PPM,(py1-ay(-.3)));
  if(py0>0)mirrorFill(bg,band,'y',py0,stripZ,0);
  if(py1<ah)mirrorFill(bg,band,'y',py1,-stripZn,ah);
  g.drawImage(band,px0,0);
  const stripX=Math.min(1.4*PPM,ax(-DHW-.3)-px0),stripXr=Math.min(1.4*PPM,px1-ax(DHW+.3));
  if(px0>0)mirrorFill(g,c,'x',px0,stripX,0);
  if(px1<aw)mirrorFill(g,c,'x',px1,-stripXr,aw);
  // mip chain, each level half the last
  const mips=[{c,s:1}];let prev=c;for(let lv=1;lv<4;lv++){const m=document.createElement('canvas');m.width=Math.max(1,prev.width>>1);m.height=Math.max(1,prev.height>>1);
    const mg=m.getContext('2d');mg.imageSmoothingEnabled=true;mg.imageSmoothingQuality='high';mg.drawImage(prev,0,0,m.width,m.height);mips.push({c:m,s:1/(1<<lv)});prev=m}
  return mips}
function photoLayer(wb,mips){const cw=Math.round(W*DPR),chh=Math.round(H*DPR),c=document.createElement('canvas');c.width=cw;c.height=chh;const g=c.getContext('2d');
  g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';
  for(let yd=Math.max(0,Math.floor(wb*DPR)-1);yd<chh;yd++){const y=(yd+.5)/DPR;if(y<=hor+1)continue;const dz=f*camH/(y-hor),z=dz+camZ;if(z>WALLZ+.05||z<Z0)continue;
    const x0=-W/2*dz/f,x1=W/2*dz/f,a=Math.max(x0,-XR),b=Math.min(x1,XR);if(b<=a)continue;const pd=f*DPR/dz,dx=(a-x0)*pd,dw=(b-a)*pd;
    const lvf=Math.log2(Math.max(1,PPM/pd)),l0=Math.min(3,Math.floor(lvf)),fr=l0>=3?0:lvf-l0;
    const draw=(lv,al)=>{const M=mips[lv],s=M.s,sy=Math.min(M.c.height-1,Math.max(0,(WALLZ-z)*PPM*s-.5));g.globalAlpha=al;g.drawImage(M.c,(a+XR)*PPM*s,sy,(b-a)*PPM*s,1,dx,yd,dw,1)};
    draw(l0,1);if(fr>.02)draw(l0+1,fr)}
  g.globalAlpha=1;return c}
/* only the surface on screen keeps a built floor, so memory stays at one texture set */
let atK=null,atM=null;function atlasFor(k){if(atK!==k){atM=null;atK=null;try{atM=buildAtlas(PH[k].img,PH[k].ln);atK=k}catch(e){console.warn('court photo',e);return null}}return atM}
function loadPhotos(){Object.entries(PHN).forEach(([k,n])=>{const i=new Image();
  i.onload=()=>{try{const ln=findLines(i);if(!ln){console.warn('court photo lines not found',k);return}PH[k]={img:i,ln};if(W)buildBG()}catch(e){console.warn('court photo',e)}};
  i.src='/api/art?n='+n+'&w=2048'})}
function clipPoly(g,pts){g.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],p[2]||0);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});g.closePath()}
function blob(g,x,z,rx,rz,col,a){const q=P(x,z),r=Math.max(1,q.s*rx),rz2=Math.max(.5,q.s*rz*.42);const gr=g.createRadialGradient(q.x,q.y,0,q.x,q.y,r);gr.addColorStop(0,col.replace('A',a));gr.addColorStop(1,col.replace('A',0));g.fillStyle=gr;g.beginPath();g.ellipse(q.x,q.y,r,rz2,0,0,7);g.fill()}
window.realFloor=function(g,wb){
  const k=surf(),R=REAL[k],tk=k==='night'?'hard':k,r=mulberry(17);
  if(PH[tk]){const M=atlasFor(tk);if(M)return photoFloor(g,wb,k,M,r)}
  // base colours: outer surround and the court, a touch darker toward the far end (air + distance)
  const fo=g.createLinearGradient(0,wb,0,H);fo.addColorStop(0,R.outF);fo.addColorStop(1,R.out);quad(g,-9.4,9.4,-8,WALLZ,fo);
  const fi=g.createLinearGradient(0,P(0,L).y,0,P(0,0).y);fi.addColorStop(0,R.inF);fi.addColorStop(1,R.in);quad(g,-DHW,DHW,0,L,fi);
  // grass: mowing stripes run across the court
  if(k==='grass'){for(let z=-8,i=0;z<WALLZ;z+=1.6,i++)quad(g,-9.4,9.4,z,z+1.6,i%2?'rgba(255,255,235,.07)':'rgba(0,30,0,.06)')}
  // clay: the line-tape area is swept smooth, the rest carries brush arcs
  if(k==='clay'){g.save();clipPoly(g,[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]]);g.clip();g.strokeStyle='rgba(255,220,190,.06)';
    for(let i=0;i<26;i++){const z=-6+i*1.4,a=P(-9,z),b=P(9,z+.4),m=P(0,z+.9);g.lineWidth=Math.max(1,a.s*.5);g.beginPath();g.moveTo(a.x,a.y);g.quadraticCurveTo(m.x,m.y,b.x,b.y);g.stroke()}g.restore()}
  // the painted logo behind the far baseline
  {const z1=L+1.4,z2=L+4.6,a=P(0,z1),b=P(0,z2),sc=P(0,(z1+z2)/2).s;g.save();g.translate(W/2,(a.y+b.y)/2);g.scale(1,Math.max(.05,(a.y-b.y)/(3.2*sc)));g.font=FONT(2.3*sc);g.textAlign='center';g.textBaseline='middle';g.fillStyle=k==='grass'?'rgba(255,255,255,.1)':'rgba(255,255,255,.16)';g.fillText('ACE DUEL',0,0);g.restore()}
  // wear where players live: behind both baselines and on the service T
  g.save();clipPoly(g,[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]]);g.clip();
  if(k==='grass'){[[0,-.6,3.6,2.4],[0,L+.6,3.4,2.2]].forEach(([x,z,rx,rz])=>{blob(g,x,z,rx,rz,'rgba(150,128,72,A)',.55);blob(g,x,z,rx*.55,rz*.6,'rgba(170,145,85,A)',.5)});
    [[-2.2,-1.2],[2.4,-.9],[-1.8,L+1],[2.1,L+.8]].forEach(([x,z])=>blob(g,x,z,1.3,1,'rgba(140,120,70,A)',.35));blob(g,0,SVC_N,1,.8,'rgba(160,140,90,A)',.25);blob(g,0,SVC_F,1,.8,'rgba(160,140,90,A)',.2)}
  else if(k==='clay'){[[0,-.5,4,2.2],[0,L+.5,3.8,2]].forEach(([x,z,rx,rz])=>blob(g,x,z,rx,rz,'rgba(255,190,140,A)',.16));
    for(let i=0;i<14;i++){const zb=r()<.5?-.4-r()*1.6:L+.4+r()*1.6,x=(r()-.5)*7,q=P(x,zb),w=q.s*(.8+r()*1.4);g.fillStyle=`rgba(110,40,15,${.12+r()*.1})`;g.beginPath();g.ellipse(q.x,q.y,w,Math.max(.6,q.s*.06),0,0,7);g.fill()}}
  else{[[0,-.4,3.2,1.8],[0,L+.4,3,1.6]].forEach(([x,z,rx,rz])=>blob(g,x,z,rx,rz,'rgba(10,15,40,A)',.18));blob(g,0,SVC_N,1,.6,'rgba(10,15,40,A)',.1);blob(g,0,SVC_F,1,.6,'rgba(10,15,40,A)',.08);
    for(let i=0;i<60;i++){const zb=r()<.5?-.6-r()*2.4:L+.4+r()*2.4,x=(r()-.5)*6,q=P(x,zb),w=q.s*(.15+r()*.5),an=(r()-.5)*.8;g.strokeStyle=`rgba(15,15,25,${.1+r()*.14})`;g.lineWidth=Math.max(.5,q.s*.025);g.beginPath();g.moveTo(q.x-w*Math.cos(an),q.y-w*Math.sin(an)*.3);g.lineTo(q.x+w*Math.cos(an),q.y+w*Math.sin(an)*.3);g.stroke()}}
  g.restore();
  // photo texture in perspective over the whole floor
  const D=detailLayer(wb,R.ts,tk);
  if(D){g.save();clipPoly(g,[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]]);g.clip();g.globalCompositeOperation='overlay';g.globalAlpha=R.det;g.drawImage(D,0,0,W,H);g.restore()}
  // lines: 5 cm, baselines 10 cm, painted (hard) / taped (clay) / chalked (grass)
  const LC=k==='clay'?'rgba(250,244,234,.95)':k==='grass'?'rgba(255,255,255,.9)':'rgba(255,255,255,.96)';
  const band=(x1,z1,x2,z2,wd)=>{const nx=z2-z1,nz=x2-x1,l=Math.hypot(nx,nz)||1,ox=-nx/l*wd/2*-1,oz=nz/l*wd/2*-1;
    const px=(z2-z1)/l*wd/2,pz=-(x2-x1)/l*wd/2;g.fillStyle=LC;clipPoly(g,[[x1+px,z1+pz],[x2+px,z2+pz],[x2-px,z2-pz],[x1-px,z1-pz]]);g.fill()};
  [[-DHW,0,DHW,0,.1],[-DHW,L,DHW,L,.1],[-DHW,0,-DHW,L,.05],[DHW,0,DHW,L,.05],[-HW,0,-HW,L,.05],[HW,0,HW,L,.05],[-HW,SVC_N,HW,SVC_N,.05],[-HW,SVC_F,HW,SVC_F,.05],[0,SVC_N,0,SVC_F,.05],[0,0,0,.1,.05],[0,L,0,L-.1,.05]]
    .forEach(a=>{band(a[0],a[1],a[2],a[3],a[4]*1.35);const p0=P(a[0],a[1]),p1=P(a[2],a[3]);g.strokeStyle=LC;g.lineWidth=Math.max(1,a[4]*.9*(p0.s+p1.s)/2);g.beginPath();g.moveTo(p0.x,p0.y);g.lineTo(p1.x,p1.y);g.stroke()});
  // a little surface over the lines too (clay dust, grass blades)
  if(D&&k!=='hard'&&k!=='night'){g.save();clipPoly(g,[[-DHW-.3,-.3],[DHW+.3,-.3],[DHW+.3,L+.3],[-DHW-.3,L+.3]]);g.clip();g.globalCompositeOperation='overlay';g.globalAlpha=.35;g.drawImage(D,0,0,W,H);g.restore()}
  if(k==='clay'){g.save();g.globalAlpha=.18;for(let i=0;i<220;i++){const x=(r()-.5)*11,z=r()*L,q=P(x,z);g.fillStyle='#c0602f';g.fillRect(q.x,q.y,Math.max(.6,q.s*.06),Math.max(.4,q.s*.03))}g.restore()}
  finishFloor(g,wb,k,r);
};
function finishFloor(g,wb,k,r){
  // light: soft key light, the stadium's shadow across the far end in day games, floodlight pools at night
  g.save();clipPoly(g,[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]]);g.clip();
  if(k!=='night'){
    for(let i=0;i<4;i++){const o=i*.35;g.fillStyle='rgba(20,30,70,.075)';clipPoly(g,[[-9.4,L*.52+o],[-9.4,WALLZ],[9.4,WALLZ],[9.4,L*.86+o]]);g.fill()}
    const sh=g.createRadialGradient(W*.3,P(0,L*.25).y,10,W*.3,P(0,L*.25).y,Math.max(W,H)*.75);sh.addColorStop(0,'rgba(255,248,225,.14)');sh.addColorStop(1,'rgba(255,248,225,0)');g.globalCompositeOperation='soft-light';g.fillStyle=sh;g.fillRect(0,wb,W,H-wb);g.globalCompositeOperation='source-over'}
  else{[[-6,L*.25],[6,L*.25],[-6,L*.75],[6,L*.75]].forEach(([x,z])=>blob(g,x,z,9,9,'rgba(255,250,225,A)',.09));}
  // ambient occlusion along the walls
  const wo=g.createLinearGradient(0,wb,0,wb+Math.max(8,(P(0,WALLZ-3).y-wb)));wo.addColorStop(0,'rgba(0,5,25,.35)');wo.addColorStop(1,'rgba(0,5,25,0)');g.fillStyle=wo;g.fillRect(0,wb,W,P(0,WALLZ-3).y-wb);
  g.restore();
  // net shadow, side-wall shadows
  poly(g,[[-6.4,NET],[6.4,NET],[7.6,NET+1],[-5.2,NET+1]],'rgba(0,0,30,.2)');
  [-1,1].forEach(s=>{poly(g,[[s*9.4,-8],[s*9.4,WALLZ],[s*8.4,WALLZ],[s*8.4,-8]],'rgba(0,0,30,.14)');poly(g,[[s*8.4,-8],[s*8.4,WALLZ],[s*7.9,WALLZ],[s*7.9,-8]],'rgba(0,0,30,.06)')});
  sideStands(g,k);
  // officials and the umpire chair sit on top of the real floor
  // ball kids: navy polos in the signature arena (they match the painted crew on the back wall), green elsewhere
  const kid=STAD&&STAD.aceWT?'#22305e':'#2fbf71';
  // in the signature arena the crew are the painted people from the stadium art, facing the court and the camera
  const crew=(x,z,col,mode)=>{const A=window.ACE_ARENA,C=A&&STAD&&STAD.aceWT&&A.crew&&A.crew[STAD.aceNight?'n':'d'],im=C&&C[mode==='sit'?'judge':(x<0?'kidL':'kidR')];
    if(!im||!im.complete||!im.naturalWidth){drawMini(g,x,z,col,mode);return}
    const b=P(x,z,0),h=(mode==='sit'?1.5:1.45)*b.s,w=h*im.naturalWidth/im.naturalHeight;
    g.fillStyle='rgba(10,20,50,.28)';g.beginPath();g.ellipse(b.x,b.y,w*.42,h*.07,0,0,7);g.fill();
    g.drawImage(im,b.x-w/2,b.y-h*.985,w,h)};
  crew(-7.6,L+2.6,'#1d2a55','sit');crew(7.6,L+2.6,'#1d2a55','sit');
  crew(-7.0,NET+.9,kid,'crouch');crew(7.0,NET+.9,kid,'crouch');
  crew(-5.2,L+5.2,kid,'stand');crew(5.2,L+5.2,kid,'stand');
  drawUmpire(g);
  if(TH.night){const pl=g.createRadialGradient(W/2,P(0,L*.5).y,10,W/2,P(0,L*.5).y,Math.max(W,H)*.65);pl.addColorStop(0,'rgba(255,250,220,.1)');pl.addColorStop(1,'rgba(0,0,30,.3)');g.fillStyle=pl;g.fillRect(0,wb,W,H-wb)}
  const lg=g.createLinearGradient(0,0,W,H);lg.addColorStop(0,TH.night?'rgba(120,150,255,.05)':'rgba(255,236,190,.12)');lg.addColorStop(.5,'rgba(255,240,210,0)');lg.addColorStop(1,'rgba(0,0,40,.1)');g.fillStyle=lg;g.fillRect(0,0,W,H);
}
/* side stands: a padded sponsor wall along each sideline, then raked rows of fans rising away from the court.
   Day: the sun sits behind the left stand, so that crowd is in shade and its shadow lies across the left alley.
   Night: both stands drop into the floodlight falloff. Built once per background, so it costs nothing per frame. */
function sideStands(g,k){
  const N=!!TH.night,XS=8.9,ZA=-9,ZB=WALLZ,RW=.85,RH=.55,ROWS=17,r=mulberry(33);
  const shirts=['#d9534f','#e8c547','#4caf7a','#6c5ce7','#eef1f6','#e67fb0','#4a90d9','#f0a04b','#2d3a5c','#8a95a8','#ffffff','#1f2a44','#c0392b','#16a085'],
        skins=['#f6c9a0','#d9a06f','#8d5a3b','#f1d2b6','#b97a50'],hairs=['#2b1d14','#5a3a22','#1b1b2a','#c99a5b','#7a4b2a','#3a2a20'];
  const seat=TH.seat||'#2a3350',CP=crowdPool();
  // day: the left stand's shadow across the left alley (soft edge built from stacked layers)
  if(!N){for(let i=0;i<5;i++){const w=.7+i*.55;poly(g,[[-XS,ZA],[-XS,ZB],[-XS+w,ZB],[-XS+w*1.25,ZA]],'rgba(12,22,60,.07)')}}
  [-1,1].forEach(s=>{
    const lit=N?.5:(s<0?.68:1.04);
    // anything past the wall is covered first so no stretched photo edge can show
    poly(g,[[s*XS,ZA],[s*XS,ZB],[s*60,ZB],[s*60,ZA]],shade('#232b4a',lit));
    // the signature arena: its painted stands (all three tiers, rails and banners) are mapped onto the side stand in true perspective
    if(STAD&&STAD.aceWT){arenaStand(g,s,XS,ZA,ZB,ROWS,RW,RH);standLight(g,s,STAD.aceNight?.9:lit,XS,ZA,ZB,ROWS,RW,RH)}else
    for(let i=ROWS-1;i>=0;i--){
      const x0=s*(XS+.25+i*RW),x1=s*(XS+.25+(i+1)*RW),h0=1.15+i*RH,depth=1-i/ROWS*.35;
      // tread and riser of the step, the riser a little darker, every 4th row a walkway
      poly(g,[[x0,ZA,h0],[x0,ZB,h0],[x1,ZB,h0],[x1,ZA,h0]],shade(i%4===3?'#4a5068':seat,lit*depth*(i%2?.92:1)));
      poly(g,[[x0,ZA,h0-RH],[x0,ZB,h0-RH],[x0,ZB,h0],[x0,ZA,h0]],shade(seat,lit*depth*.7));
      if(i%4===3)continue;
      // fans, far end first so nearer ones overlap correctly
      for(let z=ZB-.35;z>ZA;z-=.6+r()*.12){if(r()<.1){r();r();continue}
        const q=P(x0+s*RW*.45,z,h0),sz=q.s;if(sz<.6)continue;
        if(CP)photoFan(g,CP,q.x,q.y,sz,s,lit,r);else seatFan(g,q.x,q.y,sz,s,lit,r,shirts,skins,hairs,seat)}}
    if(CP&&!(STAD&&STAD.aceWT))standLight(g,s,lit,XS,ZA,ZB,ROWS,RW,RH);
    // padded sponsor wall along the sideline: panels, a light cap rail, a dark kick strip
    const wall=TH.wall||['#0a1238','#18296e'];
    for(let z=ZA,i=0;z<ZB;z+=4,i++){const z2=Math.min(ZB,z+4);
      poly(g,[[s*XS,z,0],[s*XS,z2,0],[s*XS,z2,1.05],[s*XS,z,1.05]],shade(i%2?wall[1]:wall[0],N?.8:(s<0?.85:1.1)));
      poly(g,[[s*XS,z+.15,.42],[s*XS,z2-.15,.42],[s*XS,z2-.15,.58],[s*XS,z+.15,.58]],i%2?'rgba(255,255,255,.55)':(TH.trim||'#7fe0ff'))}
    poly(g,[[s*XS,ZA,0],[s*XS,ZB,0],[s*XS,ZB,.12],[s*XS,ZA,.12]],'rgba(0,0,20,.45)');
    poly(g,[[s*XS,ZA,1.02],[s*XS,ZB,1.02],[s*(XS+.25),ZB,1.15],[s*(XS+.25),ZA,1.15]],N?'#8fa3d8':'#e9eef7');
    // contact shadow where the wall meets the floor
    for(let i=0;i<3;i++){const w=.18+i*.22;poly(g,[[s*XS,ZA],[s*XS,ZB],[s*(XS-w),ZB],[s*(XS-w),ZA]],'rgba(0,5,25,.09)')}
  });
  // the stands' top rows meet the back stadium: blend them with a soft band of air
  const wb=P(0,WALLZ,0).y,ah=g.createLinearGradient(0,Math.max(0,wb-60),0,wb+30);ah.addColorStop(0,N?'rgba(10,16,50,.35)':'rgba(200,220,250,.22)');ah.addColorStop(1,'rgba(200,220,250,0)');
  g.fillStyle=ah;g.fillRect(0,Math.max(0,wb-60),W,90);
  // soft vignette pulls the eye to the court
  const vg=g.createRadialGradient(W/2,H*.6,Math.max(W,H)*.36,W/2,H*.6,Math.max(W,H)*.8);vg.addColorStop(0,'rgba(0,0,20,0)');vg.addColorStop(1,N?'rgba(0,0,20,.3)':'rgba(0,0,30,.16)');
  g.fillStyle=vg;g.fillRect(0,0,W,H)}
/* the real crowd: the painted fans of the stadium picture (the same still image as the far stands) cut into seat-sized pieces,
   one piece per seat, so the side stands are filled with the same detailed painted people instead of drawn ones */
let CPOOL=null,CPsrc=null;
function crowdPool(){if(typeof STAD==='undefined'||!STAD)return null;if(CPOOL&&CPsrc===STAD)return CPOOL;
  const W0=STAD.naturalWidth,H0=STAD.naturalHeight,k=W0/1280,c=document.createElement('canvas');c.width=W0;c.height=H0;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(STAD,0,0);
  let d;try{d=g.getImageData(0,0,W0,H0).data}catch(e){return null}
  const lum=(x,y)=>{const i=((y|0)*W0+(x|0))*4;return d[i]*.3+d[i+1]*.59+d[i+2]*.11},pool=[],sw=16*k,sh=27*k;
  // the lower tier of fans (rows of heads and shirts), skipping stairways, railings and empty concrete
  for(let sy=404*k;sy<=512*k;sy+=10*k)for(let sx=0;sx<W0-sw;sx+=7*k){let s=0,s2=0,n=0;
    for(let y=sy;y<sy+sh;y+=2*k)for(let x=sx;x<sx+sw;x+=2*k){const v=lum(x,y);s+=v;s2+=v*v;n++}
    const m=s/n,sd=Math.sqrt(Math.max(0,s2/n-m*m));if(sd>36&&m>55&&m<200)pool.push([sx,sy])}
  if(pool.length<20)return null;
  // each piece gets soft edges (faded sides and bottom) so neighbouring pieces melt into one crowd instead of showing tiles
  const fw=Math.round(sw*1.5),fh=Math.round(sh),mask=document.createElement('canvas');mask.width=fw;mask.height=fh;const mg=mask.getContext('2d');
  const gx=mg.createLinearGradient(0,0,fw,0);gx.addColorStop(0,'rgba(0,0,0,0)');gx.addColorStop(.28,'#000');gx.addColorStop(.72,'#000');gx.addColorStop(1,'rgba(0,0,0,0)');mg.fillStyle=gx;mg.fillRect(0,0,fw,fh);
  mg.globalCompositeOperation='destination-in';const gy=mg.createLinearGradient(0,0,0,fh);gy.addColorStop(0,'rgba(0,0,0,.85)');gy.addColorStop(.12,'#000');gy.addColorStop(.8,'#000');gy.addColorStop(1,'rgba(0,0,0,0)');mg.fillStyle=gy;mg.fillRect(0,0,fw,fh);
  const spr=[];for(let i=0;i<Math.min(90,pool.length);i++){const p=pool[(i*7919)%pool.length],o=document.createElement('canvas');o.width=fw;o.height=fh;const og=o.getContext('2d');
    og.drawImage(c,Math.max(0,p[0]-(fw-sw)/2),p[1],fw,fh,0,0,fw,fh);og.globalCompositeOperation='destination-in';og.drawImage(mask,0,0);spr.push(o)}
  CPsrc=STAD;CPOOL={c,pool,sw:fw,sh:fh,spr};return CPOOL}
function photoFan(g,CP,x,y,sz,s,lit,r){const im=CP.spr[r()*CP.spr.length|0],h=sz*1.05,w=h*CP.sw/CP.sh,flip=r()<.5;
  g.save();g.translate(x,y-h*.92);if(flip)g.scale(-1,1);g.drawImage(im,-w/2,0,w,h);g.restore()}
/* the stand's light over the painted fans: the shaded side darker, the sunlit side a touch warmer (one pass per stand) */
// the stands are seen edge-on, so a full-size painting shimmers into stripes; a softened, smaller copy reads as a crowd
let SOFT=null,SOFTsrc=null;function softStad(){if(SOFTsrc===STAD&&SOFT)return SOFT;const w=720,h=Math.round(w*STAD.naturalHeight/STAD.naturalWidth),c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  try{x.filter='blur(1.2px) saturate(1.15)'}catch(e){}x.drawImage(STAD,0,0,w,h);try{x.filter='none'}catch(e){}
  // seat-row banding: a faint darker line every few pixels gives the tiers structure at a glance
  x.fillStyle='rgba(0,0,20,.10)';for(let y=0;y<h;y+=6)x.fillRect(0,y,w,2);
  c.naturalWidth=w;c.naturalHeight=h;SOFT=c;SOFTsrc=STAD;return c}
function arenaStand(g,s,XS,ZA,ZB,ROWS,RW,RH){const im=softStad(),IW=im.naturalWidth,IH=im.naturalHeight,y0=IH*.165,y1=IH*.735,xi=s*(XS+.25),xo=s*(XS+.25+ROWS*RW),hi=1.15-.6,ho=1.15+ROWS*RH+1,
    SL=200,dz=(ZB-ZA)/SL;g.save();
  const REP=2.6;// the stands repeat along the length (mirrored every other time, so there is no seam) instead of stretching one picture
  for(let j=0;j<SL;j++){const z=ZA+j*dz;let t=(j/SL)*REP,k=Math.floor(t),f=t-k;if(k%2)f=1-f-REP/SL;if(s>0)f=1-f-REP/SL;f=Math.max(0,Math.min(1-REP/SL,f));const sx=f*IW,sw=IW*REP/SL;
    const o=P(xo,z,ho),i0=P(xi,z,hi),o2=P(xo,z+dz*1.06,ho);if(!o||!i0||!o2||o.s<=0)continue;
    // affine: image x across the slice (outer edge, z to z+dz), image y from the top tier (outer) down to the front row (inner)
    g.save();g.transform((o2.x-o.x)/sw,(o2.y-o.y)/sw,(i0.x-o.x)/(y1-y0),(i0.y-o.y)/(y1-y0),o.x,o.y);
    g.drawImage(im,sx,y0,sw,y1-y0,0,0,sw,y1-y0);g.restore()}
  g.restore()}
function standLight(g,s,lit,XS,ZA,ZB,ROWS,RW,RH){const xi=s*(XS+.25),xo=s*(XS+.25+ROWS*RW),hi=1.15,ho=1.15+ROWS*RH;
  g.save();g.beginPath();[[xi,ZA,hi-.6],[xi,ZB,hi-.6],[xo,ZB,ho+1],[xo,ZA,ho+1]].forEach((p,i)=>{const q=P(p[0],p[1],p[2]);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});g.closePath();
  if(lit<.98){g.fillStyle=`rgba(10,16,44,${Math.min(.55,(1-lit)*1.1)})`;g.fill()}else if(!TH.night){g.fillStyle='rgba(255,236,200,.05)';g.fill()}g.restore()}
function seatFan(g,x,y,sz,s,lit,r,shirts,skins,hairs,seat){
  const empty=r()<.07,sh=shirts[r()*shirts.length|0],sk=skins[r()*skins.length|0],hr=hairs[r()*hairs.length|0],cap=r()<.18,capC=shirts[r()*shirts.length|0],lean=(r()-.5)*sz*.05;
  const ink='rgba(16,16,32,.55)',lw=Math.max(.5,sz*.018),lx=-s;// light comes from the court side
  // seat back
  const sw=sz*.3,shh=sz*.36;g.fillStyle=shade(seat,lit*1.25);g.strokeStyle=ink;g.lineWidth=lw;
  g.beginPath();g.roundRect?g.roundRect(x-sw,y-shh*1.55,sw*2,shh,sw*.35):g.rect(x-sw,y-shh*1.55,sw*2,shh);g.fill();g.stroke();
  if(empty)return;
  const bx=x+lean,bw=sz*.26,bt=y-sz*.66,bb=y-sz*.08;
  // torso: rounded shoulders, lit on the court side, ink outline
  const tg=g.createLinearGradient(bx+lx*bw,0,bx-lx*bw,0);tg.addColorStop(0,shade(tint(sh,.25),lit));tg.addColorStop(.55,shade(sh,lit));tg.addColorStop(1,shade(sh,lit*.62));
  g.fillStyle=tg;g.beginPath();g.moveTo(bx-bw*.82,bb);g.lineTo(bx-bw,bt+bw*.55);g.quadraticCurveTo(bx-bw,bt,bx-bw*.35,bt-bw*.06);g.lineTo(bx+bw*.35,bt-bw*.06);g.quadraticCurveTo(bx+bw,bt,bx+bw,bt+bw*.55);g.lineTo(bx+bw*.82,bb);g.closePath();g.fill();g.stroke();
  // neck shadow and head
  const hr0=sz*.115,hx=bx+lean*.5,hy=bt-hr0*.85;
  const hg=g.createRadialGradient(hx+lx*hr0*.4,hy-hr0*.4,hr0*.1,hx,hy,hr0*1.1);hg.addColorStop(0,shade(tint(sk,.2),lit));hg.addColorStop(1,shade(sk,lit*.7));
  g.fillStyle=hg;g.beginPath();g.arc(hx,hy,hr0,0,7);g.fill();g.stroke();
  if(cap){g.fillStyle=shade(capC,lit);g.beginPath();g.arc(hx,hy-hr0*.1,hr0*1.04,Math.PI,0);g.fill();g.stroke();g.beginPath();g.ellipse(hx+lx*hr0*.7,hy-hr0*.12,hr0*.65,hr0*.18,0,0,7);g.fill()}
  else{g.fillStyle=hr;g.beginPath();g.arc(hx,hy-hr0*.12,hr0*1.03,Math.PI*1.02,Math.PI*1.98);g.fill();
    g.fillStyle='rgba(255,255,255,.18)';g.beginPath();g.arc(hx+lx*hr0*.35,hy-hr0*.55,hr0*.3,0,7);g.fill()}
}
function photoFloor(g,wb,k,M,r){
  const D=photoLayer(wb,M);
  g.save();clipPoly(g,[[-XR,Z0],[XR,Z0],[XR,WALLZ],[-XR,WALLZ]]);g.clip();g.drawImage(D,0,0,W,H);
  if(k==='night'){g.globalCompositeOperation='multiply';g.fillStyle=STAD&&STAD.aceNight?'#b3bff0':'#6f80c4';g.fillRect(0,wb,W,H-wb);g.globalCompositeOperation='source-over'}
  // the painted logo behind the far baseline
  {const z1=L+1.4,z2=L+4.6,a=P(0,z1),b=P(0,z2),sc=P(0,(z1+z2)/2).s;g.save();g.translate(W/2,(a.y+b.y)/2);g.scale(1,Math.max(.05,(a.y-b.y)/(3.2*sc)));g.font=FONT(2.3*sc);g.textAlign='center';g.textBaseline='middle';g.fillStyle=k==='grass'?'rgba(255,255,255,.1)':'rgba(255,255,255,.14)';g.fillText('ACE DUEL',0,0);g.restore()}
  g.restore();
  finishFloor(g,wb,k,r)}
/* ---------- the net, built like the real thing: sagging cord mesh with depth, a white tape with a lit top and a shadowed
   underside, the centre strap, a cord along the bottom and round metal posts with a highlight and a cap ---------- */
function drawNet3D(n,PX,top){const ps=P(0,NET).s,night=!!TH.night,seg=48,xs=[];for(let i=0;i<=seg;i++)xs.push(-PX+i*2*PX/seg);
  const outline=()=>{n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x));i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y)});for(let i=seg;i>=0;i--){const q=P(xs[i],NET,0);n.lineTo(q.x,q.y)}n.closePath()};
  // body: see-through, a touch darker up under the tape where the mesh bunches
  outline();const y1=P(0,NET,1).y,y0=P(0,NET,0).y,ng=n.createLinearGradient(0,y1,0,y0);
  ng.addColorStop(0,'rgba(8,10,22,.6)');ng.addColorStop(.18,'rgba(10,12,26,.42)');ng.addColorStop(1,'rgba(10,12,26,.3)');n.fillStyle=ng;n.fill();
  n.save();outline();n.clip();
  // mesh: verticals and sagging horizontals (they follow the tape's curve), dark cord with a faint lit edge
  const cord=Math.max(.7,ps*.012),dark='rgba(6,8,18,.75)',lit=night?'rgba(190,220,255,.16)':'rgba(255,255,255,.18)';
  for(let x=-PX;x<=PX+1e-6;x+=.1){const a=P(x,NET,0),b=P(x,NET,top(x));n.lineWidth=cord;n.strokeStyle=dark;n.beginPath();n.moveTo(a.x,a.y);n.lineTo(b.x,b.y);n.stroke();n.strokeStyle=lit;n.lineWidth=cord*.6;n.beginPath();n.moveTo(a.x+cord*.6,a.y);n.lineTo(b.x+cord*.6,b.y);n.stroke()}
  for(let r=1;r<11;r++){const f=r/11;n.lineWidth=cord;n.strokeStyle=dark;n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x)*f);i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y)});n.stroke();
    n.strokeStyle=lit;n.lineWidth=cord*.6;n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x)*f);i?n.lineTo(q.x,q.y-cord*.6):n.moveTo(q.x,q.y-cord*.6)});n.stroke()}
  // the shadow the tape throws down onto the mesh
  n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x)-.07);i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y)});n.strokeStyle='rgba(0,0,12,.45)';n.lineWidth=Math.max(2,ps*.06);n.stroke();
  n.restore();
  // bottom cord
  {const a=P(-PX,NET,.015),b=P(PX,NET,.015);n.strokeStyle=night?'#9fb0d8':'#d8deea';n.lineWidth=Math.max(1,ps*.02);n.beginPath();n.moveTo(a.x,a.y);n.lineTo(b.x,b.y);n.stroke()}
  // centre strap: white band with a soft shade on its right edge
  {const w=.05,pts=[[-w,0],[w,0],[w,.914],[-w,.914]].map(([x,h])=>P(x,NET,h));n.beginPath();pts.forEach((q,i)=>i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y));n.closePath();
   const sg=n.createLinearGradient(pts[0].x,0,pts[1].x,0);sg.addColorStop(0,'#ffffff');sg.addColorStop(.6,'#eef1f8');sg.addColorStop(1,'#b9c1d4');n.fillStyle=sg;n.fill()}
  // the tape: 6.5 cm band, bright top edge, cooler underside
  const tH=.065,band=(h0,h1)=>{n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x)-h0);i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y)});for(let i=seg;i>=0;i--){const q=P(xs[i],NET,top(xs[i])-h1);n.lineTo(q.x,q.y)}n.closePath()};
  const tg=n.createLinearGradient(0,P(0,NET,top(0)+.02).y,0,P(0,NET,top(0)-tH).y);tg.addColorStop(0,'#ffffff');tg.addColorStop(.45,'#f4f6fb');tg.addColorStop(1,night?'#aab6d6':'#c6cde0');
  band(-.012,tH);n.fillStyle=tg;n.fill();
  n.beginPath();xs.forEach((x,i)=>{const q=P(x,NET,top(x)+.012);i?n.lineTo(q.x,q.y):n.moveTo(q.x,q.y)});n.strokeStyle='rgba(255,255,255,.95)';n.lineWidth=Math.max(1,ps*.018);n.stroke();
  // posts: round metal with a highlight, a dark core edge, a cap and a foot
  [-PX-.12,PX+.12].forEach(x=>{const a=P(x,NET,0),b=P(x,NET,1.1),w=Math.max(5,ps*.11);
    const pg=n.createLinearGradient(a.x-w/2,0,a.x+w/2,0);const base=TH.trim||'#7fe3ff';
    pg.addColorStop(0,'#141826');pg.addColorStop(.25,'#3a4258');pg.addColorStop(.45,'#dfe6f5');pg.addColorStop(.62,'#6c7590');pg.addColorStop(1,'#11141f');
    n.fillStyle='rgba(0,0,20,.35)';n.beginPath();n.ellipse(a.x+w*.5,a.y,w*1.1,w*.3,0,0,7);n.fill();
    n.fillStyle=pg;n.beginPath();n.moveTo(a.x-w/2,a.y);n.lineTo(b.x-w/2,b.y);n.lineTo(b.x+w/2,b.y);n.lineTo(a.x+w/2,a.y);n.closePath();n.fill();
    n.fillStyle=base;n.globalAlpha=.85;n.fillRect(b.x-w/2,b.y+w*.4,w,Math.max(2,w*.35));n.globalAlpha=1;
    const cg=n.createRadialGradient(b.x-w*.15,b.y-w*.05,1,b.x,b.y,w*.6);cg.addColorStop(0,'#ffffff');cg.addColorStop(1,'#5a6480');n.fillStyle=cg;n.beginPath();n.ellipse(b.x,b.y,w*.55,w*.22,0,0,7);n.fill();
    n.fillStyle='#2a3044';n.beginPath();n.ellipse(a.x,a.y,w*.62,w*.2,0,0,7);n.fill()});
}
/* extra court light: a soft sheen in the middle of the court and darker edges (day), cooler edges and brighter floodlit
   centre (night), plus a softer, wider net shadow on the floor */
function courtLight(g,wb){const night=!!TH.night,c=P(0,L*.5),r=Math.max(W,H-wb)*.75;
  g.save();clipPoly(g,[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]]);g.clip();
  const vg=g.createRadialGradient(c.x,c.y,r*.15,c.x,c.y,r);vg.addColorStop(0,night?'rgba(255,250,230,.10)':'rgba(255,255,240,.07)');vg.addColorStop(.6,'rgba(0,0,0,0)');vg.addColorStop(1,night?'rgba(0,6,30,.38)':'rgba(0,10,40,.22)');
  g.fillStyle=vg;g.fillRect(0,wb,W,H-wb);
  // the net's shadow: dark at the foot of the net, fading out over a metre
  for(let i=0;i<6;i++){const d=.15+i*.17;poly(g,[[-6.5,NET],[6.5,NET],[6.5+d*.5,NET+d],[-6.5+d*.5,NET+d]],'rgba(0,0,25,.055)')}
  g.restore()}
buildBG=function(){
  const [c,g]=mkCanvas(W,H);bgC=c;
  const wb=P(0,WALLZ,0).y,wt=P(0,WALLZ,WALLH).y;
  standTop=Math.max(-10,wt-Math.max(44,H*.07));standH=Math.max(10,wt-standTop);
  drawScenery(g,standTop+2);
  if(standTop>8){g.fillStyle='rgba(20,26,46,.9)';g.fillRect(0,standTop-3,W,3);g.fillStyle='rgba(255,255,255,.35)';g.fillRect(0,standTop-3,W,1)}
  crowdA=buildCrowd(false);crowdB=buildCrowd(true);
  g.drawImage(crowdA,0,standTop,W,standH);
  drawWall(g,wt,wb);
  if(STAD){const SW=STAD.naturalWidth,SH=STAD.naturalHeight,WT=SH*(STAD.aceWT||.757),sc=Math.max(W/SW,wt/WT),dw=SW*sc,x0=(W-dw)/2,y0=wt-WT*sc;g.save();g.beginPath();g.rect(0,0,W,wb);g.clip();g.drawImage(STAD,x0,y0,dw,SH*sc);
    if(TH.night&&!STAD.aceNight){g.globalCompositeOperation='multiply';g.fillStyle='#3a4580';g.fillRect(0,0,W,wb);g.globalCompositeOperation='source-over';g.fillStyle='rgba(255,240,200,.08)';g.fillRect(0,0,W,wb)}
    else if(TH===THEMES.clay&&!STAD.aceNight){g.fillStyle='rgba(255,150,80,.08)';g.fillRect(0,0,W,wb)}
    g.restore();g.fillStyle=TH.trim;g.fillRect(0,wt-1,W,2)}
  realFloor(g,wb);courtLight(g,wb);
  // net layer
  const [nc,n]=mkCanvas(W,H);netC=nc;
  const PX=6.4,top=x=>1.07-(1.07-.914)*(1-Math.abs(x)/PX)-.035*Math.sin(Math.PI*(x+PX)/(2*PX))*0;
  drawNet3D(n,PX,top);
};
load();loadPhotos();if(W)buildBG();
})();
/* the chair umpire in the signature arena: the painted official (the same man as on the back wall) sits up in the chair */
(function(){if(typeof drawUmpire!=='function')return;const du0=drawUmpire;
  drawUmpire=function(g){du0(g);try{const A=window.ACE_ARENA,im=A&&STAD&&STAD.aceWT&&A.crew&&A.crew[STAD.aceNight?'n':'d'].judge;if(!im||!im.naturalWidth)return;
    const x0=-7.9,z0=NET,b=P(x0,z0,1.3),t=P(x0,z0,2.85),h=b.y-t.y,w=h*im.naturalWidth/im.naturalHeight;
    // cover the drawn stand-in, then the painted official
    g.drawImage(im,b.x-w/2,t.y,w,h)}catch(e){}}})();
