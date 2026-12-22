/* ===== ACE DUEL WEAR: the locker gear, worn properly on your painted player =====
   Every near-side pose (ready, swings, serve) has its head marked by hand: where the painted headband sits, how wide the head
   is, where the neck is and how far the head leans. The gear is fitted to those marks, so it stays on the head and moves
   with every pose. Seen from behind, the way the near player is:
   - band hats (Navy Prep Visor, LED Visor, Bat Lace Band, Rainbow Sweatband) repaint the painted headband itself;
   - the other hats are painted hats seen from the back, set on the head and tilted with it;
   - wristbands, watches and armbands repaint the painted wristbands; shoes and rackets are repainted in their colors;
   - chains sit across the back of the neck, earrings hang under the ears, shades show their arms over the ears.
   Loaded after paint2.js: it replaces the old outline-guessing dresser. */
(function(){
const A=(cx,hb,w,nape,t)=>({cx,hb,w,nape,t:t||0});
// per gender, per sheet, per pose: cx = head middle, hb = painted headband line, w = head width (all as a share of the frame), nape, tilt in degrees
const ANC={
 f:{near:[A(.46,.10,.17,.18,-20),A(.445,.185,.21,.26,4),A(.37,.105,.14,.18,-12),A(.41,.21,.20,.27,-30)],
    near2:[A(.47,.115,.16,.19,-20),A(.29,.10,.16,.17,-20),A(.57,.10,.16,.17,-15),A(.46,.14,.19,.21,-15)],
    serve:[A(.43,.09,.18,.16,18),Object.assign(A(.43,.31,.21,.37,25),{hat:[.39,.355,.30,15]}),Object.assign(A(.50,.37,.25,.42,0),{hat:[.44,.40,.32,20]}),A(.39,.10,.19,.17,12)]},
 m:{near:[A(.45,.095,.19,.15,0),A(.38,.175,.17,.22,3),A(.34,.095,.14,.14,0),A(.35,.215,.28,.27,0)],
    near2:[A(.42,.10,.16,.15,0),A(.26,.095,.18,.14,5),A(.54,.095,.17,.14,0),A(.42,.135,.18,.19,0)],
    serve:[A(.44,.085,.21,.14,8),Object.assign(A(.29,.31,.22,.37,40),{hat:[.30,.35,.36,-6]}),Object.assign(A(.40,.385,.26,.42,0),{hat:[.42,.385,.34,-8]}),A(.41,.075,.22,.12,5)]}};
const ASSET=window.ACE_ASSET!=null?window.ACE_ASSET:'';
const HATIMG={};['h_crown','h_snap','h_chef','h_bucket','h_witch','h_cowboy','h_prop','h_horns'].forEach(id=>{const i=new Image();i.crossOrigin='anonymous';i.src=ASSET+'gear/worn_'+id+'.webp';HATIMG[id]=i});
// how each painted back-view hat sits: width vs the head, and where its bottom edge is (in head widths below the headband line)
const HATFIT={h_crown:[.82,-.28],h_snap:[1.08,.06],h_chef:[1.02,.0],h_bucket:[1.32,.1],h_witch:[1.55,.05],h_cowboy:[1.7,.07],h_prop:[1.08,.06],h_horns:[1.08,.2]};
const BAND={h_visor:[['#1c2d66'],['#ffffff',.45,.12]],h_led:[['#121216'],['#3dff9a',.5,.16]],h_lace:[['#17121c'],['#4a3a55',.25,.1]],h_rainbow:['rainbow']};
const SHOE={s_white:null,s_goth:'#1a1a22',s_clown:'#ff3434',s_gold:'#f2c230',s_neon:'#3dffa0',s_zombie:'#7f9e5b',s_red:'#de2430',s_banana:'#ffe04a'};
const RACK={r_prep:'#eef2fa',r_spike:'#26262c',r_chick:'#ffd23a',r_gold:'#f2c230',r_neon:'#ff3fb0',r_skull:'#e9dfc4',r_graf:'graf',r_pan:'#3b3b40'};
const WRIST={b_spike:'#1c1c22',b_terry:null,w_gold:'#f2c230',w_neon:'#15151a',a_tribal:'#1c1c22',a_snake:'#e0b02a',a_glow:'#38c8ff'};
const NECK={n_rope:['#f4c430','#9a6a08','rope'],n_spike:['#1a1a1f','#cfd6de','spike'],n_pearl:['#fbf7ee','#cfc6b4','pearl'],n_ace:['#e8eef4','#8a95a2','chain']};
const EAR={e_hoops:['#f4c430','hoop'],e_skull:['#f2efe6','stud'],e_ice:['#c8f6ff','stud']};
const SHADE={g_aviator:'#d6a52a',g_heart:'#ff3fb0',g_goth:'#111',g_googly:'#f2f2f2'};
const hue=(r,g,b)=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx===mn)return 0;let h;if(mx===r)h=60*(((g-b)/(mx-mn))%6);else if(mx===g)h=60*((b-r)/(mx-mn))+120;else h=60*((r-g)/(mx-mn))+240;return h<0?h+360:h};
const rgb=c=>{const n=parseInt(c.slice(1),16);return[n>>16,(n>>8)&255,n&255]};
function gender(){try{const g=window.ACE_HERO&&ACE_HERO.get().g;return g==='f'||g==='m'?g:null}catch(e){return null}}

/* repaint the painted kit pieces (headband, wristbands, shoes, racket) by masks taken from the original sheet colors */
function repaint(F,a,acc,src){const W=F.w,H=F.h,g=F.g,id=g.getImageData(0,0,W,H),d=id.data,s=src.getContext('2d').getImageData(0,0,W,H).data,N=W*H;
  const hx=a.cx*W,hb=a.hb*H,hw=a.w*W,nape=a.nape*H;
  const band=BAND[acc.hat],sh=SHOE[acc.shoes],rk=RACK[acc.racket],wr=acc.wristband?WRIST[acc.wristband]:acc.watch?WRIST[acc.watch]:acc.armband?WRIST[acc.armband]:null;
  // white parts of the kit, split into separate pieces: headband, wristbands, skirt/shorts, socks+shoes
  const wh=new Uint8Array(N);for(let i=0;i<N;i++){const k=i*4;if(d[k+3]<120)continue;const r=s[k],gg=s[k+1],b=s[k+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);const lowY=((i/W)|0)>H*.7;if((mn>140&&(mx-mn)<mx*.2)||(lowY&&mn>95&&(mx-mn)<mx*.25))wh[i]=1}
  const lab=new Int32Array(N),q=new Int32Array(N),comps=[];let n=0;
  for(let st=0;st<N;st++){if(!wh[st]||lab[st])continue;n++;let qh=0,qt=0;q[qt++]=st;lab[st]=n;let x0=W,x1=0,y0=H,y1=0,c=0,sx=0,sy=0;
    while(qh<qt){const i=q[qh++],x=i%W,y=(i/W)|0;c++;sx+=x;sy+=y;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
      if(x>0&&wh[i-1]&&!lab[i-1]){lab[i-1]=n;q[qt++]=i-1}if(x<W-1&&wh[i+1]&&!lab[i+1]){lab[i+1]=n;q[qt++]=i+1}
      if(i>=W&&wh[i-W]&&!lab[i-W]){lab[i-W]=n;q[qt++]=i-W}if(i<N-W&&wh[i+W]&&!lab[i+W]){lab[i+W]=n;q[qt++]=i+W}}
    comps[n]={x0,x1,y0,y1,c,cx:sx/c,cy:sy/c}}
  const kind=[];const big=hw*hw*.9;
  for(let k=1;k<=n;k++){const C=comps[k];if(C.c<6){kind[k]=0;continue}
    const HO=a.hat,nearHat=HO&&Math.hypot(C.cx-HO[0]*W,C.cy-(HO[1]*H-HO[2]*W*.25))<HO[2]*W*.55&&C.c<hw*hw*1.2;
    if((Math.abs(C.cx-hx)<hw*.9&&C.cy>hb-hw*.5&&C.cy<hb+hw*.45)||nearHat)kind[k]=1;// headband
    else if(C.cy>H*.7)kind[k]=3;// sock + shoe
    else if(C.c<big&&C.cy>nape-hw*.3&&(C.y1-C.y0)<hw*1.2&&(C.x1-C.x0)<hw*1.4)kind[k]=2;// wristband
    else kind[k]=0;
    if(kind[k]===2){// racket strings sit inside the red frame (red on most sides of them): not a wristband
      const isRed=(x,y)=>{const k2=(y*W+x)*4;if(s[k2+3]<120)return false;const r=s[k2],gg=s[k2+1],b=s[k2+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(!(mx>80&&(mx-mn)>mx*.5&&r===mx))return false;const h=hue(r,gg,b);return h<12||h>340};
      let sides=0;const cx=C.cx|0,cy=C.cy|0,R=Math.round(hw*.9);
      [[1,0],[-1,0],[0,1],[0,-1],[1,1],[-1,-1],[1,-1],[-1,1]].forEach(([dx,dy])=>{for(let t=1;t<R;t++){const x=cx+dx*t,y=cy+dy*t;if(x<0||y<0||x>=W||y>=H)break;if(isRed(x,y)){sides++;break}}});
      let red=0,tot=0;for(let y=Math.max(0,C.y0);y<=Math.min(H-1,C.y1);y++)for(let x=Math.max(0,C.x0);x<=Math.min(W-1,C.x1);x++){const k2=(y*W+x)*4;if(s[k2+3]<120)continue;tot++;if(isRed(x,y))red++}
      if(sides>=6||(tot&&red/tot>.1)||((C.x1-C.x0)>hw*.6&&(C.y1-C.y0)>hw*.6))kind[k]=0}}
  // the shoe is the bottom of each foot: a sock above it keeps its color
  const footBot=[];for(let k=1;k<=n;k++){if(kind[k]!==3)continue;const C=comps[k];let fb=C.y1;for(let j=1;j<=n;j++){if(kind[j]!==3)continue;const D=comps[j];if(D.x0<C.x1+2&&D.x1>C.x0-2&&D.y1>fb&&D.y0-C.y1<H*.05)fb=D.y1}footBot[k]=fb}
  // the painted headband tells exactly where and how wide this head is, and how it leans
  let bk=0;for(let k=1;k<=n;k++)if(kind[k]===1&&(!bk||comps[k].c>comps[bk].c))bk=k;
  if(bk){const C=comps[bk];let lx=0,ly=0,lc=0,rx=0,ry=0,rc=0;const third=(C.x1-C.x0)/3;
    for(let y=C.y0;y<=C.y1;y++)for(let x=C.x0;x<=C.x1;x++){if(lab[y*W+x]!==bk)continue;if(x<C.x0+third){lx+=x;ly+=y;lc++}else if(x>C.x1-third){rx+=x;ry+=y;rc++}}
    let crown=C.y0;const mx=Math.round(C.cx);for(let y=C.y0;y>=0;y--){if(d[(y*W+mx)*4+3]<60){let gap=0;for(let yy=y;yy>=Math.max(0,y-4);yy--)if(d[(yy*W+mx)*4+3]<60)gap++;if(gap>=4){crown=y+1;break}}crown=y}
    let hl=C.x1,hr=C.x0;for(let y=crown;y<=C.y1;y++){let l=mx,r=mx;while(l>0&&d[(y*W+l-1)*4+3]>60)l--;while(r<W-1&&d[(y*W+r+1)*4+3]>60)r++;if(r-l<(C.x1-C.x0)*2.2){if(l<hl)hl=l;if(r>hr)hr=r}}
    // tipped-back head (serve toss): the headband shows as a ring or U around the crown; find which way the crown points
    let ux=0,uy=0;const U=(C.y1-C.y0)>(C.x1-C.x0)*.42;
    if(U){let hx=0,hy=0,hc=0;for(let y=C.y0;y<=C.y1;y++)for(let x=C.x0;x<=C.x1;x++){const k2=(y*W+x)*4;if(d[k2+3]<150||wh[y*W+x])continue;const l=(.3*d[k2]+.59*d[k2+1]+.11*d[k2+2])/255;if(l<.38){hx+=x;hy+=y;hc++}}
      if(hc){ux=hx/hc-C.cx;uy=hy/hc-C.cy}}
    // ears: the edges of the head a little under the headband (hair can hide the real ear, so stay close to the head)
    const bH=Math.max(3,C.y1-C.y0),eY=Math.min(H-1,Math.round(C.y1+Math.max(bH*.6,(a.nape*H-C.y1)*.38))),bc=Math.round((C.x0+C.x1)/2),lim=(C.x1-C.x0)*.62;
    let el=bc,er=bc;while(el>0&&bc-el<lim&&d[(eY*W+el-1)*4+3]>60)el--;while(er<W-1&&er-bc<lim&&d[(eY*W+er+1)*4+3]>60)er++;
    F.ears={l:[el+2,eY],r:[er-2,eY],s:(C.x1-C.x0)};
    F.band={U,ux,uy,x0:hl,x1:hr,bw:C.x1-C.x0,bcx:(C.x0+C.x1)/2,y0:C.y0,y1:C.y1,cx:(hl+hr)/2,crown,tilt:lc&&rc?Math.atan2(ry/rc-ly/lc,rx/rc-lx/lc):0}}
  const realHat=!!HATFIT[acc.hat];let hair=null;
  if(realHat&&bk){const C=comps[bk],cs=[];for(let y=Math.max(0,C.y0-8);y<C.y0-1;y++)for(let x=C.x0+((C.x1-C.x0)*.3|0);x<C.x1-((C.x1-C.x0)*.3|0);x++){const k2=(y*W+x)*4;if(d[k2+3]>200&&!wh[y*W+x])cs.push([d[k2],d[k2+1],d[k2+2]])}
    if(cs.length){cs.sort((u,v)=>(u[0]+u[1]+u[2])-(v[0]+v[1]+v[2]));hair=cs[(cs.length*.3)|0]}else hair=[60,40,28]}
  const tint=(i,cc,f)=>{d[i]=Math.min(255,cc[0]*f);d[i+1]=Math.min(255,cc[1]*f);d[i+2]=Math.min(255,cc[2]*f)};
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){const p=y*W+x,i=p*4;if(d[i+3]<40)continue;const r=s[i],gg=s[i+1],b=s[i+2],L=(.3*r+.59*gg+.11*b)/255,K=lab[p]?kind[lab[p]]:0;
    if(K===1&&realHat&&hair){const f=.55+L*.6;d[i]=hair[0]*f;d[i+1]=hair[1]*f;d[i+2]=hair[2]*f;continue}
    if(K===1&&band){if(band[0]==='rainbow'){const C=comps[lab[p]],k=Math.max(0,Math.min(.999,(y-C.y0)/Math.max(1,C.y1-C.y0)));tint(i,rgb(['#ff4040','#ff9a20','#ffe040','#4cd060','#4080ff','#9a50ff'][k*6|0]),L*1.1)}
      else{const C=comps[lab[p]];tint(i,rgb(band[0][0]),.35+L*.75);if(band[1]){const mid=(C.y0+C.y1)/2;if(Math.abs(y-mid)<(C.y1-C.y0)*band[1][2]*1.6)tint(i,rgb(band[1][0]),1)}}continue}
    if(K===2&&wr){tint(i,rgb(wr),.3+L*.8);continue}
    if(K===3&&sh){if(y>footBot[lab[p]]-H*.058)tint(i,rgb(sh),.25+L*.85);continue}
    if(rk){const mx=Math.max(r,gg,b),mn=Math.min(r,gg,b),sat=mx?(mx-mn)/mx:0,h=hue(r,gg,b);
      if(sat>.55&&mx>80&&(h<12||h>340)){let cc;if(rk==='graf')cc=rgb(['#ff3fb0','#3dd6ff','#ffe14a','#7dff5a'][((x+y)/9|0)%4]);else cc=rgb(rk);tint(i,cc,.3+L*1.5)}}}
  g.putImageData(id,0,0)}

function drawNeck(g,a,W,H,acc){const nk=NECK[acc.necklace];if(!nk)return;const x0=a.cx*W,hw=a.w*W,y=a.nape*H-hw*.06,half=hw*.34,sag=hw*.1,lw=Math.max(1.2,hw*.055);
  g.save();g.lineCap='round';const pt=t=>[x0-half+t*half*2,y+Math.sin(t*Math.PI)*sag];
  if(nk[2]==='pearl'||nk[2]==='spike'){for(let k=0;k<=8;k++){const [x,yy]=pt(k/8);g.fillStyle=nk[0];g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=.8;g.beginPath();
      if(nk[2]==='pearl')g.arc(x,yy,lw*.95,0,7);else{g.moveTo(x-lw*.8,yy);g.lineTo(x,yy+lw*2.2);g.lineTo(x+lw*.8,yy)}g.fill();g.stroke();
      if(nk[2]==='spike'){g.fillStyle=nk[1];g.beginPath();g.arc(x,yy+lw*.3,lw*.35,0,7);g.fill()}}
    if(nk[2]==='spike'){g.strokeStyle='#121216';g.lineWidth=lw*1.3;g.beginPath();for(let k=0;k<=12;k++){const [x,yy]=pt(k/12);k?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke()}}
  else{g.strokeStyle='rgba(0,0,0,.55)';g.lineWidth=lw*(nk[2]==='rope'?1.9:1.3);g.beginPath();for(let k=0;k<=16;k++){const [x,yy]=pt(k/16);k?g.lineTo(x,yy):g.moveTo(x,yy)}g.stroke();
    g.strokeStyle=nk[0];g.lineWidth=lw*(nk[2]==='rope'?1.4:.9);g.stroke();
    if(nk[2]==='rope'){g.strokeStyle=nk[1];g.lineWidth=lw*.5;for(let k=0;k<14;k++){const [x,yy]=pt(k/14);g.beginPath();g.moveTo(x,yy-lw*.5);g.lineTo(x+lw*.6,yy+lw*.5);g.stroke()}}
    g.strokeStyle='rgba(255,255,255,.7)';g.lineWidth=lw*.35;g.beginPath();for(let k=2;k<=6;k++){const [x,yy]=pt(k/16);k>2?g.lineTo(x,yy-lw*.3):g.moveTo(x,yy-lw*.3)}g.stroke()}
  g.restore()}
function drawEars(g,a,W,H,acc,E,hatOn){const er=EAR[acc.earrings],gl=SHADE[acc.shades];if(!er&&!gl)return;
  let pts,sz;if(E){pts=[E.l,E.r];sz=E.s}else{const x0=a.cx*W,hw=a.w*W,yE=a.hb*H+(a.nape*H-a.hb*H)*.45;pts=[[x0-hw*.48,yE],[x0+hw*.48,yE]];sz=hw}
  const gold=(g,x0,y0,x1,y1,c)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);gr.addColorStop(0,'#fff6c8');gr.addColorStop(.35,c);gr.addColorStop(1,'#7a5206');return gr};
  pts.forEach(([x,y],i)=>{const sd=i?1:-1,r=Math.max(2.4,sz*.1),lw=Math.max(.9,sz*.028);
    if(gl&&!hatOn){// the arm of the shades running back over the ear
      g.lineCap='round';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=lw*1.9;g.beginPath();g.moveTo(x-sd*sz*.02,y-sz*.32);g.lineTo(x+sd*sz*.03,y-sz*.18);g.stroke();
      g.strokeStyle=gl;g.lineWidth=lw*1.1;g.stroke()}
    if(!er)return;
    if(er[1]==='hoop'){const cx=x+sd*r*.15,cy=y+r*1.05;
      g.lineWidth=lw*1.9;g.strokeStyle='rgba(40,25,0,.7)';g.beginPath();g.arc(cx,cy,r,0,7);g.stroke();
      g.lineWidth=lw*1.35;g.strokeStyle=gold(g,cx-r,cy-r,cx+r,cy+r,er[0]);g.stroke();
      g.lineWidth=lw*.45;g.strokeStyle='rgba(255,255,240,.95)';g.beginPath();g.arc(cx,cy,r,Math.PI*1.1,Math.PI*1.55);g.stroke()}
    else{const rr=Math.max(1.4,r*.42),cx=x+sd*rr*.2,cy=y+rr*.6;
      g.fillStyle='rgba(0,0,0,.6)';g.beginPath();g.arc(cx,cy,rr*1.25,0,7);g.fill();
      const gr=g.createRadialGradient(cx-rr*.35,cy-rr*.35,rr*.1,cx,cy,rr);gr.addColorStop(0,'#ffffff');gr.addColorStop(.45,er[0]);gr.addColorStop(1,'rgba(90,110,130,1)');g.fillStyle=gr;g.beginPath();g.arc(cx,cy,rr,0,7);g.fill();
      if(acc.earrings==='e_ice'){g.strokeStyle='rgba(255,255,255,.9)';g.lineWidth=Math.max(.6,lw*.35);g.beginPath();g.moveTo(cx-rr*1.6,cy);g.lineTo(cx+rr*1.6,cy);g.moveTo(cx,cy-rr*1.6);g.lineTo(cx,cy+rr*1.6);g.stroke()}}});
}
function drawHat(g,a,W,H,acc,B){const im=HATIMG[acc.hat],fit=HATFIT[acc.hat];if(!im||!fit||!im.complete||!im.naturalWidth)return false;
  // the head: measured from the painted headband when there is one, otherwise from the hand marks
  const big=gender()==='f'?1.45:1.22,bw=B?Math.max(a.w*W*.9,Math.min(Math.max(B.x1-B.x0,B.bw*(big>1.3?1.15:.95)),B.bw*big,a.w*W*big)):a.w*W,x0=B?(B.cx*.4+B.bcx*.6):a.cx*W,yb=B?B.y1:a.hb*H,rot=B?B.tilt:a.t*Math.PI/180;
  const O=a.hat;if(O){// hand-placed hat for poses where the head tips back (serve toss and strike)
    const w0=O[2]*W,bwid=w0/1.1;let w=w0*fit[0]/1.1,h=w*im.naturalHeight/im.naturalWidth;
    g.save();g.translate(O[0]*W,O[1]*H);g.rotate(O[3]*Math.PI/180);shade(g,w,fit[1]*bwid,bwid);g.drawImage(im,-w/2,-h+fit[1]*bwid,w,h);g.restore();return true}
  let w=bw*fit[0],h=w*im.naturalHeight/im.naturalWidth;
  // caps and hats must reach over the top of the head, not perch on it
  if(B&&fit[1]>0){const need=(yb-B.crown)+bw*fit[1]+bw*.06;if(h<need&&acc.hat!=='h_horns'){const k=Math.min(1.3,need/h);w*=k;h*=k}}
  g.save();g.translate(x0,yb);g.rotate(rot);shade(g,w,fit[1]*bw,bw);g.drawImage(im,-w/2,-h+fit[1]*bw,w,h);g.restore();return true}
function shade(g,w,y,bw){g.save();g.globalCompositeOperation='source-atop';const rx=Math.min(w*.46,bw*.7),ry=bw*.22;g.translate(0,y+ry*.25);g.scale(1,ry/rx);
  const gr=g.createRadialGradient(0,0,rx*.2,0,0,rx);gr.addColorStop(0,'rgba(10,6,4,.42)');gr.addColorStop(1,'rgba(10,6,4,0)');g.fillStyle=gr;g.beginPath();g.arc(0,0,rx,0,7);g.fill();g.restore()}

function dressF(F,acc,src,a){const t=document.createElement('canvas');t.width=F.w;t.height=F.h;const tg=t.getContext('2d');tg.drawImage(F.c,0,0);
  const R={w:F.w,h:F.h,g:tg};repaint(R,a,acc,src||F.c);
  // tall hats can rise above the painted frame: give the frame head room (it is drawn from the feet up, so this costs nothing)
  const pad=HATFIT[acc.hat]?Math.round(F.h*.14):0,c=document.createElement('canvas');c.width=F.w;c.height=F.h+pad;const g=c.getContext('2d');g.drawImage(t,0,pad);g.translate(0,pad);
  drawNeck(g,a,F.w,F.h,acc);drawEars(g,a,F.w,F.h,acc,a.hat?null:R.ears,!!HATFIT[acc.hat]||!!BAND[acc.hat]);const hatOk=drawHat(g,a,F.w,F.h,acc,R.band);
  return{c,w:F.w,h:F.h+pad,ax:F.ax,drop:F.drop,u:F.u,_hatPending:!!(HATFIT[acc.hat]&&!hatOk)}}
window.ACE_WEAR={ANC,dressF,gender};
})();
