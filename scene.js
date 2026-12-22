const v3=(x,y,z)=>({x,y,z}),sub=(a,b)=>v3(a.x-b.x,a.y-b.y,a.z-b.z),add=(a,b)=>v3(a.x+b.x,a.y+b.y,a.z+b.z),mul=(a,k)=>v3(a.x*k,a.y*k,a.z*k),
dot=(a,b)=>a.x*b.x+a.y*b.y+a.z*b.z,cross=(a,b)=>v3(a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x),norm=a=>mul(a,1/Math.hypot(a.x,a.y,a.z)),lerp=(a,b,t)=>a+(b-a)*t;
const UP=v3(0,1,0),NEAR=0.3;
let P,Fv,Rv,Uv,F,CX,CY;
const camS={p:v3(0,6,47),t:v3(0,0.5,62),f:1};
function setCam(){
P=camS.p;Fv=norm(sub(camS.t,P));Rv=norm(cross(UP,Fv));Uv=cross(Fv,Rv);
F=Math.min(W*1.55,H*0.9)*camS.f*(1+0.22*S.zoom);
const sh=S.shake;CX=W/2+(sh?(Math.random()-0.5)*sh*16:0);CY=H*0.47+(sh?(Math.random()-0.5)*sh*16:0);
}
const cam=p=>{const d=sub(p,P);return v3(dot(d,Rv),dot(d,Uv),dot(d,Fv));};
const scr=c=>({x:CX+c.x/c.z*F,y:CY-c.y/c.z*F,s:F/c.z});
const proj=p=>{const c=cam(p);return c.z<NEAR?null:scr(c);};
function clipPoly(cs){const o=[];for(let i=0;i<cs.length;i++){const a=cs[i],b=cs[(i+1)%cs.length],ai=a.z>=NEAR,bi=b.z>=NEAR;if(ai)o.push(a);
if(ai!==bi){const t=(NEAR-a.z)/(b.z-a.z);o.push(v3(a.x+(b.x-a.x)*t,a.y+(b.y-a.y)*t,NEAR));}}return o;}
function path3(pts){const c=clipPoly(pts.map(cam));if(c.length<3)return false;ctx.beginPath();c.forEach((q,i)=>{const s=scr(q);i?ctx.lineTo(s.x,s.y):ctx.moveTo(s.x,s.y);});ctx.closePath();return true;}
function clipSeg(a,b){let A=cam(a),B=cam(b);if(A.z<NEAR&&B.z<NEAR)return null;
if(A.z<NEAR||B.z<NEAR){const t=(NEAR-A.z)/(B.z-A.z),M=v3(A.x+(B.x-A.x)*t,A.y+(B.y-A.y)*t,NEAR);if(A.z<NEAR)A=M;else B=M;}return[scr(A),scr(B)];}
function seg3(a,b){const s=clipSeg(a,b);if(!s)return;ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);}
function thick(a,b,w,col){const s=clipSeg(a,b);if(!s)return;ctx.strokeStyle=col;ctx.lineWidth=Math.max(1.5,w*(s[0].s+s[1].s)/2);ctx.lineCap='round';ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();}
const quad=(x0,x1,y0,y1,z0,z1)=>[v3(x0,y0,z0),v3(x1,y0,z0),v3(x1,y1,z1),v3(x0,y1,z1)];
function fill3(pts,col){if(path3(pts)){ctx.fillStyle=col;ctx.fill();return true;}return false;}
function vgrad(zNear,zFar,x,stops){const a=proj(v3(x,0,Math.max(zNear,P.z+1))),b=proj(v3(x,0,zFar));const y0=a?a.y:H,y1=b?b.y:0;const g=ctx.createLinearGradient(0,y0,0,y1);stops.forEach(s=>g.addColorStop(s[0],s[1]));return g;}
function glow(p,rad,col,a,flat){const s=proj(p);if(!s)return;const R=rad*s.s;if(R<1)return;ctx.save();ctx.translate(s.x,s.y);ctx.scale(1,flat);const g=ctx.createRadialGradient(0,0,0,0,0,R);
g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(1,`rgba(${col},0)`);ctx.fillStyle=g;ctx.fillRect(-R,-R,2*R,2*R);ctx.restore();}
const PH=PHYS,LH=PH.LANE_HALF,ZEND=63.5,ZM=64.9,GUT_O=2.5,CAP_O=2.92,KICK=2.66,LANES=[-11.7,11.7,-5.85,5.85];
const BALLS={galaxy:{name:'Galaxy',c:['#c6a8ff','#6a34e8','#140634'],sw:['rgba(255,110,215,.75)','rgba(94,231,255,.7)','rgba(255,255,255,.5)']},
lava:{name:'Lava',c:['#ffbd8f','#e0401c','#360602'],sw:['rgba(255,214,61,.8)','rgba(120,10,0,.7)','rgba(255,140,40,.6)']},
ice:{name:'Ice',c:['#ecfbff','#3fb4f0','#05304d'],sw:['rgba(255,255,255,.85)','rgba(20,90,200,.6)','rgba(160,240,255,.7)']},
gold:{name:'Gold',c:['#fff4b8','#f0b52a','#4f3300'],sw:['rgba(255,252,220,.85)','rgba(150,95,5,.6)','rgba(255,215,90,.6)']}};
let ballSkin='galaxy';try{const b=localStorage.getItem('sd-ball');if(BALLS[b])ballSkin=b;}catch(e){}
let sdR=11;const R0=()=>(sdR=sdR*16807%2147483647)/2147483647;
const BOARDS=Array.from({length:39},()=>({t:R0(),a:0.04+R0()*0.09}));
const swirlC={};
function buildSwirl(k){const c=document.createElement('canvas');c.width=c.height=160;const g=c.getContext('2d');let sd=k.length*977;const r=()=>(sd=sd*16807%2147483647)/2147483647;
const sk=BALLS[k];for(let i=0;i<26;i++){g.strokeStyle=sk.sw[i%sk.sw.length];g.lineWidth=2+r()*9;g.lineCap='round';g.globalAlpha=0.35+r()*0.5;g.beginPath();
let x=r()*160,y=r()*160;g.moveTo(x,y);for(let j=0;j<3;j++){const cx=x+(r()-0.5)*120,cy=y+(r()-0.5)*120;x+=(r()-0.5)*110;y+=(r()-0.5)*110;g.quadraticCurveTo(cx,cy,x,y);}g.stroke();}
g.globalAlpha=1;for(let i=0;i<70;i++){g.fillStyle=`rgba(255,255,255,${0.2+r()*0.6})`;g.beginPath();g.arc(r()*160,r()*160,0.4+r()*1.3,0,Math.PI*2);g.fill();}
swirlC[k]=c;return c;}
let S;
function fresh(){S={phase:'ready',clock:0,aimX:0.55,frame:0,ballN:0,rolls:[],pins:PH.newPins(),W:null,ball:null,strikeRun:0,fire:false,bestRun:0,
strikes:0,spares:0,opens:0,gutters:0,splits:0,splitsMade:0,first:[],zoom:0,slow:0,shake:0,flash:0,flashCol:'255,255,255',crowdJump:0,banner:null,timer:0,pinsBefore:10,
wasSplit:false,rackFresh:true,drag:null,swipe:[],swipeFade:0,last:null,sweep:null,next:null,disp:0,impactX:null,pocket:false,trail:[],flames:[],pinsHitSound:0};}
fresh();
function frameScores(rolls){const fr=[];let i=0;
for(let f=0;f<10;f++){
if(f<9){if(i>=rolls.length){fr.push({r:[],s:null});continue;}
if(rolls[i]===10){fr.push({r:[10],s:rolls[i+1]!=null&&rolls[i+2]!=null?10+rolls[i+1]+rolls[i+2]:null});i++;}
else{const a=rolls[i],b=rolls[i+1];let s=null;if(b!=null)s=a+b===10?(rolls[i+2]!=null?10+rolls[i+2]:null):a+b;fr.push({r:b==null?[a]:[a,b],s});i+=2;}}
else{const r=rolls.slice(i,i+3),[a,b,c]=r;let s=null;if(b!=null){if(a===10||a+b===10){if(c!=null)s=a+b+c;}else s=a+b;}fr.push({r,s});}}
let cum=0,ok=true;for(const f of fr){if(f.s!=null&&ok){cum+=f.s;f.c=cum;}else{ok=false;f.c=null;}}return fr;}
const pinsDown=rolls=>rolls.reduce((a,b)=>a+b,0);
function liveScore(){const fr=frameScores(S.rolls);let tot=0;for(const f of fr){if(f.s!=null)tot+=f.s;else tot+=f.r.reduce((a,b)=>a+b,0);}return tot;}
function marks(f,i){const r=f.r,m=['','',''],dn=v=>v===0?'-':String(v);
if(i<9){if(r[0]===10)return ['','X'];if(r[0]!=null)m[0]=dn(r[0]);if(r[1]!=null)m[1]=r[0]+r[1]===10?'/':dn(r[1]);return [m[0],m[1]];}
const [a,b,c]=r;if(a!=null)m[0]=a===10?'X':dn(a);
if(b!=null)m[1]=a===10?(b===10?'X':dn(b)):(a+b===10?'/':dn(b));
if(c!=null)m[2]=(a===10&&b===10)||(a!==10&&a+b===10)?(c===10?'X':dn(c)):(b+c===10?'/':dn(c));return m;}
let prevMk=[];
function cardCells(rolls,cur,track){const fr=frameScores(rolls);let h='';
fr.forEach((f,i)=>{const ms=marks(f,i).join('')+'|'+(f.c==null?'':f.c);let isNew=false;if(track){isNew=S.phase!=='ready'&&prevMk[i]!==undefined&&ms!==prevMk[i]&&ms!=='|';prevMk[i]=ms;}
const mk=marks(f,i).map(x=>`<span class="${x==='X'?'x':x==='/'?'sp':x==='-'?'g':''}">${x}</span>`).join('');
h+=`<div class="fr${cur&&i===S.frame&&S.phase!=='over'&&S.phase!=='ready'?' cur':''}${isNew?' new':''}"><div class="n">${i+1}</div><div class="mk">${mk}</div><div class="t">${f.c!=null?f.c:''}</div></div>`;});return h;}
function pRolls(i){return S.cur===i?S.rolls:S.players[i].rolls;}
function renderCard(){const fr=frameScores(S.rolls),sc=$('sc'),duel=S.mode==='duel'&&S.players;sc.classList.toggle('duel',!!duel);
if(duel)sc.innerHTML=[0,1].map(i=>`<div class="row p${i+1}${i===S.cur?' on':''}">${cardCells(pRolls(i),i===S.cur,i===S.cur)}</div>`).join('');
else sc.innerHTML=cardCells(S.rolls,true,true);
if(S.phase!=='ready'){const st=$('stage').getBoundingClientRect(),host=duel?sc.children[S.cur]:sc;fr.forEach((f,i)=>{if(f.c!=null&&prevC[i]==null&&f.s!=null){const el=host.children[i];if(el){const r=el.getBoundingClientRect();scorePops.push({x:r.left+r.width/2-st.left,y:r.bottom-st.top+6,t:'+'+f.s,col:f.s>=20?'#ffc83d':f.s>=10?'#4db8ff':'#ffffff',life:1.3});}}});}
prevC=fr.map(f=>f.c);}
let prevC=[];const scorePops=[];
function drawScorePops(dt){ctx.save();ctx.textAlign='center';ctx.textBaseline='middle';for(let i=scorePops.length-1;i>=0;i--){const p=scorePops[i];const age=1.3-p.life,sc=age<0.15?0.5+age/0.15*0.7:Math.max(1,1.2-(age-0.15)*2);
ctx.globalAlpha=Math.min(1,p.life*2);ctx.font=`${Math.round(18*sc)}px 'Russo One',sans-serif`;ctx.lineWidth=5;ctx.strokeStyle='rgba(4,8,26,.9)';const y=p.y+age*18;ctx.strokeText(p.t,p.x,y);ctx.fillStyle=p.col;ctx.shadowColor=p.col;ctx.shadowBlur=10;ctx.fillText(p.t,p.x,y);ctx.shadowBlur=0;}ctx.restore();}
function buildCrowd(){
const w=Math.ceil(W*3.2),h=Math.ceil(H*0.42),cd=Math.min(DPR,1.5);crowdC=document.createElement('canvas');crowdC.width=Math.round(w*cd);crowdC.height=Math.round(h*cd);
const c=crowdC.getContext('2d');c.scale(cd,cd);let sd=7;const R=()=>(sd=sd*16807%2147483647)/2147483647;
const g=c.createLinearGradient(0,0,0,h);g.addColorStop(0,'#03061a');g.addColorStop(1,'#101a44');c.fillStyle=g;c.fillRect(0,0,w,h);
const shirts=['#6a34e8','#ff7a1a','#e8ecf5','#1a2350','#30343f','#d23a3a','#6a34e8','#ffc83d','#2457d6','#e8ecf5'],skins=['#f1c7a3','#d9a27a','#a86b45','#6e4429','#4a2c1b'];
const rows=[];let y=h,rh=h*0.1;for(let i=0;i<14&&y>0;i++){rows.push([y,rh]);y-=rh*0.92;rh*=0.93;}
for(let i=rows.length-1;i>=0;i--){const [ry,rh2]=rows[i],ph=rh2*1.05,sp=ph*0.6;
c.fillStyle='#0a1030';c.fillRect(0,ry-rh2*0.3,w,rh2*0.3);
for(let x=R()*sp;x<w;x+=sp*(0.85+R()*0.35)){if(R()<0.05)continue;const hh=ph*(0.85+R()*0.22),by=ry-rh2*0.12-R()*rh2*0.08;
const shirt=shirts[Math.floor(R()*shirts.length)];c.fillStyle=shirt;c.beginPath();c.roundRect(x-hh*0.27,by-hh*0.52,hh*0.54,hh*0.52,hh*0.16);c.fill();
if(R()<0.08){c.strokeStyle=shirt;c.lineWidth=hh*0.12;c.lineCap='round';c.beginPath();c.moveTo(x-hh*0.2,by-hh*0.45);c.lineTo(x-hh*0.32,by-hh*1.05);c.moveTo(x+hh*0.2,by-hh*0.45);c.lineTo(x+hh*0.32,by-hh*1.05);c.stroke();}
c.fillStyle=skins[Math.floor(R()*skins.length)];c.beginPath();c.arc(x,by-hh*0.68,hh*0.19,0,Math.PI*2);c.fill();
const hr=R();if(hr<0.35){c.fillStyle=hr<0.12?'#6a34e8':'#151515';c.beginPath();c.arc(x,by-hh*0.73,hh*0.195,Math.PI*1.05,Math.PI*1.95);c.fill();}}
c.fillStyle=`rgba(3,6,22,${Math.min(0.8,i*0.065)})`;c.fillRect(0,ry-rh2*1.25,w,rh2*1.25);}
const fog=c.createLinearGradient(0,0,0,h*0.5);fog.addColorStop(0,'rgba(3,6,22,.85)');fog.addColorStop(1,'rgba(3,6,22,0)');c.fillStyle=fog;c.fillRect(0,0,w,h*0.5);
crowdC._w=w;crowdC._h=h;}
const flashes=[];
function drawBackground(){
const g=ctx.createLinearGradient(0,0,0,H*0.6);g.addColorStop(0,'#02040f');g.addColorStop(1,'#0c1538');ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
if(!crowdC)buildCrowd();
const tl=proj(v3(-15,6.6,ZM)),tr=proj(v3(15,6.6,ZM));
if(tl&&tr){const cw=(tr.x-tl.x)*1.25,ch=cw*crowdC._h/crowdC._w,cx=(tl.x+tr.x)/2,by=(tl.y+tr.y)/2;
const jump=S.crowdJump*ch*0.03*Math.abs(Math.sin(S.clock*16));
ctx.drawImage(crowdC,cx-cw/2,by-ch-jump,cw,ch);
if((S.phase==='roll'||S.phase==='settle'||S.phase==='result')&&Math.random()<0.2+S.crowdJump*0.6)flashes.push({x:cx+(Math.random()-0.5)*cw*0.9,y:by-Math.random()*ch*0.85,l:0.12});
for(const f of flashes){ctx.globalAlpha=f.l/0.12;const r=3+cw*0.002;const fg=ctx.createRadialGradient(f.x,f.y,0,f.x,f.y,r*3);fg.addColorStop(0,'#fff');fg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=fg;ctx.fillRect(f.x-r*3,f.y-r*3,r*6,r*6);}
ctx.globalAlpha=1;}
// light cones
ctx.save();ctx.globalCompositeOperation='lighter';const hot=S.fire;
for(const [i,lx] of [-7,0,7].entries()){const top=proj(v3(lx,14,ZM-4)),bot=proj(v3(lx*0.6,0,58));if(!top||!bot)continue;const x=top.x+(hot?Math.sin(S.clock*2.2+i*2)*W*0.12:0),w0=W*0.02,w1=(bot.s*3.2);
const cg=ctx.createLinearGradient(0,top.y,0,bot.y);cg.addColorStop(0,hot?'rgba(255,140,60,.24)':'rgba(170,200,255,.15)');cg.addColorStop(1,'rgba(170,200,255,0)');
ctx.fillStyle=cg;ctx.beginPath();ctx.moveTo(x-w0,top.y);ctx.lineTo(x+w0,top.y);ctx.lineTo(bot.x+w1,bot.y);ctx.lineTo(bot.x-w1,bot.y);ctx.closePath();ctx.fill();}
ctx.restore();
}
function drawMasking(){
// lower curtain + hood
if(path3([v3(-16,-0.6,ZM),v3(16,-0.6,ZM),v3(16,6.6,ZM),v3(-16,6.6,ZM)])){const a=proj(v3(0,6.6,ZM))||{y:0},b=proj(v3(0,-0.6,ZM))||{y:H};const g=ctx.createLinearGradient(0,a.y,0,b.y);
g.addColorStop(0,'#16245e');g.addColorStop(0.575,'#0b1540');g.addColorStop(0.6,'#04071a');g.addColorStop(1,'#010208');ctx.fillStyle=g;ctx.fill();}
// neon trims
for(const [y,c] of [[6.6,S.fire?'#ff7a3c':'#4db8ff'],[2.35,S.fire?'#ffc83d':'#a77bff']]){const s=clipSeg(v3(-16,y,ZM-0.01),v3(16,y,ZM-0.01));if(!s)continue;ctx.save();ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.lineWidth=Math.max(2,0.09*s[0].s);ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();ctx.restore();}
// LED ticker
if(path3([v3(-16,4.5,ZM-0.02),v3(16,4.5,ZM-0.02),v3(16,5.9,ZM-0.02),v3(-16,5.9,ZM-0.02)])){ctx.save();ctx.fillStyle='#05081a';ctx.fill();ctx.clip();
const a=proj(v3(0,5.9,ZM)),b=proj(v3(0,4.5,ZM)),hh=b.y-a.y,ym=(a.y+b.y)/2;const lg=ctx.createLinearGradient(0,a.y,0,b.y);lg.addColorStop(0,'rgba(255,200,61,.14)');lg.addColorStop(1,'rgba(255,122,26,.05)');ctx.fillStyle=lg;ctx.fillRect(0,a.y,W,hh);
ctx.font=`${Math.max(8,Math.round(hh*0.6))}px 'Russo One',sans-serif`;ctx.textBaseline='middle';ctx.textAlign='left';ctx.fillStyle=S.fire?'#ff8a3d':'#ffc83d';
const txt=S.banner&&S.banner.led?S.banner.led+'  •  ':'STRIKE DUEL  •  NO BOTS  •  WATCH EVERY MATCH  •  ',tw=ctx.measureText(txt).width,off=-((S.clock*hh*2.4)%tw);
const l=proj(v3(-16,5,ZM)),r=proj(v3(16,5,ZM));for(let x=l.x+off;x<r.x;x+=tw)ctx.fillText(txt,x,ym);ctx.restore();}
// lane numbers
ctx.textAlign='center';ctx.textBaseline='middle';
for(const [ox,n] of [[-11.7,10],[-5.85,11],[0,12],[5.85,13],[11.7,14]]){const s=proj(v3(ox,3.4,ZM-0.02));if(!s)continue;const fs=Math.round(1.1*s.s);if(fs<6)continue;
ctx.font=`${fs}px 'Russo One',sans-serif`;ctx.fillStyle=ox===0?'#ffffff':'rgba(200,215,255,.55)';if(ox===0){ctx.shadowColor=S.fire?'#ff7a3c':'#4db8ff';ctx.shadowBlur=14;}ctx.fillText(n,s.x,s.y);ctx.shadowBlur=0;}
}
function drawLane(ox,main){
const zN=Math.max(-24,P.z+0.6);
// approach
if(path3(quad(ox-CAP_O,ox+CAP_O,0,0,-24,0))){ctx.fillStyle=vgrad(zN,0,ox,[[0,'#d9a368'],[1,'#c48a50']]);ctx.fill();}
// lane bed
if(path3(quad(ox-LH,ox+LH,0,0,0,ZEND))){ctx.save();
ctx.fillStyle=vgrad(Math.max(0,zN),ZEND,ox,main?[[0,'#e3b277'],[0.55,'#d49c5c'],[1,'#f2d2a4']]:[[0,'#c99a62'],[0.6,'#b9874f'],[1,'#d8b98e']]);ctx.fill();ctx.clip();
const bw=2*LH/39,step=main?1:3;
{const grp=[[],[],[]];for(let i=0;i<39;i+=step){const bd=BOARDS[i];grp[bd.t<0.4?0:bd.t<0.75?1:2].push(i);}const cols=main?['rgba(120,62,22,.09)','rgba(255,226,180,.09)','rgba(90,45,14,.07)']:['rgba(120,62,22,.08)','rgba(255,226,180,.08)','rgba(90,45,14,.06)'];
for(let gi=0;gi<3;gi++){ctx.beginPath();for(const i of grp[gi]){const x0=ox-LH+i*bw;const c=clipPoly(quad(x0,x0+bw*step,0,0,0,ZEND).map(cam));if(c.length<3)continue;c.forEach((q,j)=>{const t=scr(q);j?ctx.lineTo(t.x,t.y):ctx.moveTo(t.x,t.y);});ctx.closePath();}ctx.fillStyle=cols[gi];ctx.fill();}}
ctx.lineWidth=1;ctx.strokeStyle='rgba(70,32,8,.18)';ctx.beginPath();for(let i=0;i<=39;i+=step)seg3(v3(ox-LH+i*bw,0,Math.max(0,zN)),v3(ox-LH+i*bw,0,ZEND));ctx.stroke();
// pin deck
fill3(quad(ox-LH,ox+LH,0,0,57.2,ZEND),'rgba(255,244,228,.22)');
ctx.strokeStyle='rgba(60,25,5,.35)';ctx.lineWidth=1.2;ctx.beginPath();seg3(v3(ox-LH,0,57.2),v3(ox+LH,0,57.2));ctx.stroke();
for(let n=1;n<=10;n++){const sp=PH.SPOT[n],s=proj(v3(ox+sp.x,0,sp.z));if(s){ctx.fillStyle='rgba(70,30,8,.35)';ctx.beginPath();ctx.ellipse(s.x,s.y,0.09*s.s,0.03*s.s,0,0,Math.PI*2);ctx.fill();}}
// arrows + dots
ctx.fillStyle=main?'rgba(120,28,14,.85)':'rgba(120,28,14,.6)';
for(const b of [5,10,15,20,25,30,35]){const x=ox+LH-b*bw,zb=12.4+Math.abs(b-20)*0.06;if(path3([v3(x-0.08,0,zb),v3(x+0.08,0,zb),v3(x,0,zb+2.1)])){const ah=main&&S.arrowHit&&S.arrowHit.b===b?Math.max(0,1-(S.clock-S.arrowHit.t)/0.9):0;if(ah>0){ctx.save();ctx.fillStyle=`rgba(255,${Math.round(200+55*ah)},90,${0.6+0.4*ah})`;ctx.shadowColor='#ffc83d';ctx.shadowBlur=18*ah;ctx.fill();ctx.restore();}else ctx.fill();}
if(path3([v3(x-0.04,0,7),v3(x,0,7.12),v3(x+0.04,0,7),v3(x,0,6.88)]))ctx.fill();}
// foul line
fill3(quad(ox-LH,ox+LH,0,0,-0.04,0.06),'rgba(130,20,20,.85)');
// lights on the oil
if(main){ctx.globalCompositeOperation='lighter';for(const sx of [-0.95,0,0.95]){if(path3(quad(ox+sx-0.12,ox+sx+0.12,0,0,22,ZEND))){ctx.fillStyle=vgrad(22,ZEND,ox,[[0,'rgba(255,240,220,0)'],[1,S.fire?'rgba(255,150,80,.16)':'rgba(220,230,255,.13)']]);ctx.fill();}}glow(v3(ox,0,61),5,'255,236,210',0.32,0.3);if(S.deckGlow>0){const dg=Math.min(1,S.deckGlow)*(0.6+0.4*Math.sin(S.clock*14));glow(v3(ox,0,60.5),4.5,S.fire?'255,120,50':'255,200,80',0.55*dg,0.35);}glow(v3(ox,0,44),6,'190,210,255',0.10,0.25);glow(v3(ox,0,25),7,'190,210,255',0.08,0.25);ctx.globalCompositeOperation='source-over';}
ctx.restore();}
// approach dots and foul line extension
ctx.fillStyle='rgba(90,40,10,.5)';for(const z of [-3,-5,-12])for(const b of [-1.2,-0.6,0,0.6,1.2]){const s=proj(v3(ox+b,0,z));if(s&&s.s>2){ctx.beginPath();ctx.ellipse(s.x,s.y,0.05*s.s,0.02*s.s,0,0,Math.PI*2);ctx.fill();}}
// gutters
for(const sd of [-1,1]){const i0=ox+sd*LH,i1=ox+sd*(LH+0.38),i2=ox+sd*GUT_O;
fill3([v3(i0,0,0),v3(i1,-0.3,0),v3(i1,-0.3,ZEND),v3(i0,0,ZEND)],main?'#1d2758':'#172048');
fill3([v3(i1,-0.3,0),v3(i2,0,0),v3(i2,0,ZEND),v3(i1,-0.3,ZEND)],main?'#2b3878':'#222c62');
ctx.strokeStyle='rgba(160,185,255,.28)';ctx.lineWidth=1;ctx.beginPath();seg3(v3(i1,-0.3,Math.max(0,zN)),v3(i1,-0.3,ZEND));ctx.stroke();
// capping
const c0=ox+sd*GUT_O,c1=ox+sd*CAP_O;
if(path3([v3(c0,0.03,-24),v3(c1,0.03,-24),v3(c1,0.03,ZEND),v3(c0,0.03,ZEND)])){ctx.fillStyle=vgrad(zN,ZEND,ox,[[0,'#16205a'],[1,'#0a1035']]);ctx.fill();}
if(main){const s=clipSeg(v3(ox+sd*(GUT_O+0.2),0.05,Math.max(-24,zN)),v3(ox+sd*(GUT_O+0.2),0.05,ZEND));if(s){ctx.save();const c=S.fire?'#ff7a3c':'#4db8ff';ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=10;ctx.lineWidth=Math.max(1.5,0.05*Math.min(s[0].s,40));ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();ctx.restore();}}
}
// pit
fill3(quad(ox-KICK,ox+KICK,-0.5,-0.5,ZEND,ZM),'#020309');
}
function drawKickbacks(ox){
for(const sd of [-1,1]){const x=ox+sd*KICK;
if(path3([v3(x,0,56.5),v3(x,0,ZM),v3(x,2.35,ZM),v3(x,2.35,56.5)])){const a=proj(v3(x,0,56.5)),b=proj(v3(x,0,ZM));const g=ctx.createLinearGradient(a?a.x:0,0,b?b.x:W,0);g.addColorStop(0,'#1a2766');g.addColorStop(1,'#0a1035');ctx.fillStyle=g;ctx.fill();
ctx.strokeStyle='rgba(140,175,255,.3)';ctx.lineWidth=1;ctx.stroke();}
if(path3([v3(x,0.9,58),v3(x,0.9,63.5),v3(x,1.35,63.5),v3(x,1.35,58)])){ctx.fillStyle=S.fire?'rgba(255,120,50,.55)':'rgba(167,123,255,.45)';ctx.fill();}
const s=clipSeg(v3(x,2.35,56.5),v3(x,2.35,ZM));if(s){ctx.strokeStyle='#4db8ff';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();}}
}
const PROF=[[0,.085],[.03,.12],[.1,.165],[.2,.193],[.3,.199],[.4,.188],[.5,.155],[.58,.118],[.615,.1],[.645,.09],[.675,.082],[.705,.078],[.75,.084],[.82,.1],[.88,.106],[.93,.1],[.965,.082],[.99,.05],[1,.0]];
const STRIPE=[[8,9],[10,11]];
function pinAxis(p){let th=p.th||0,dir=p.dir||0;if(p.st==='stand'&&p.wob>0.01){th=p.wob*0.2*Math.abs(Math.sin(S.clock*15+p.wobPh));dir=p.wobPh;}
return v3(Math.cos(dir)*Math.sin(th),Math.cos(th),Math.sin(dir)*Math.sin(th));}
function drawPin(bx,by,bz,ax,o){
o=o||{};const mir=o.mirror?-1:1,L=PH.PIN_L,pts=[];
for(const [h,r] of PROF){const c=cam(v3(bx+ax.x*h*L,(by+ax.y*h*L)*mir,bz+ax.z*h*L));if(c.z<NEAR)return;const s=scr(c);pts.push({x:s.x,y:s.y,r:r*s.s});}
const span=Math.hypot(pts[pts.length-1].x-pts[0].x,pts[pts.length-1].y-pts[0].y),mr=pts[4].r;if(mr<0.6)return;
ctx.save();if(o.alpha!=null)ctx.globalAlpha=o.alpha;
if(span<mr*0.45){// end-on: draw as a disc
const c=pts[4];const g=ctx.createRadialGradient(c.x-mr*0.3,c.y-mr*0.3,0,c.x,c.y,mr);g.addColorStop(0,'#fff');g.addColorStop(0.7,'#e9edf5');g.addColorStop(1,'#a7afc2');ctx.fillStyle=g;ctx.beginPath();ctx.arc(c.x,c.y,mr,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#e0262b';ctx.lineWidth=Math.max(1,mr*0.18);ctx.beginPath();ctx.arc(c.x,c.y,mr*0.55,0,Math.PI*2);ctx.stroke();ctx.restore();return;}
const Lp=[],Rp=[];
for(let i=0;i<pts.length;i++){const a=pts[Math.max(0,i-1)],b=pts[Math.min(pts.length-1,i+1)];let dx=b.x-a.x,dy=b.y-a.y;const d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;
Lp.push([pts[i].x-dy*pts[i].r,pts[i].y+dx*pts[i].r]);Rp.push([pts[i].x+dy*pts[i].r,pts[i].y-dx*pts[i].r]);}
const shape=(i0,i1)=>{ctx.beginPath();for(let i=i0;i<=i1;i++)i===i0?ctx.moveTo(Lp[i][0],Lp[i][1]):ctx.lineTo(Lp[i][0],Lp[i][1]);for(let i=i1;i>=i0;i--)ctx.lineTo(Rp[i][0],Rp[i][1]);ctx.closePath();};
const gL=Lp[4],gR=Rp[4];const lit=o.dim?0.8:1;
if(o.dim||mr<2.2){shape(0,pts.length-1);ctx.fillStyle=o.dim?'#c4c8d4':'#e9edf5';ctx.fill();ctx.fillStyle=o.dim?'#b8262a':'#e0262b';for(const [a,b] of STRIPE){shape(a,b);ctx.fill();}ctx.restore();return;}
const g=ctx.createLinearGradient(gL[0],gL[1],gR[0],gR[1]);
g.addColorStop(0,'#8790a6');g.addColorStop(0.3,'#ffffff');g.addColorStop(0.55,'#eef1f7');g.addColorStop(1,'#7a8399');
shape(0,pts.length-1);ctx.fillStyle=g;ctx.fill();
if(!o.mirror){ctx.lineWidth=Math.max(0.6,mr*0.06);ctx.strokeStyle='rgba(20,24,40,.35)';ctx.stroke();}
const rg=ctx.createLinearGradient(gL[0],gL[1],gR[0],gR[1]);rg.addColorStop(0,'#7a0d10');rg.addColorStop(0.32,'#ff3b3f');rg.addColorStop(1,'#6a0a0d');
ctx.fillStyle=rg;for(const [a,b] of STRIPE){shape(a,b);ctx.fill();}
// specular
if(!o.mirror&&mr>3){ctx.globalAlpha*=0.6*lit;ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=mr*0.12;ctx.lineCap='round';ctx.beginPath();
for(let i=2;i<7;i++){const x=lerp(Lp[i][0],Rp[i][0],0.3),y=lerp(Lp[i][1],Rp[i][1],0.3);i===2?ctx.moveTo(x,y):ctx.lineTo(x,y);}ctx.stroke();}
ctx.restore();
}
function pinShadow(x,z,a){const s=proj(v3(x,0,z));if(!s)return;ctx.fillStyle=`rgba(30,12,0,${a})`;ctx.beginPath();ctx.ellipse(s.x,s.y,0.28*s.s,0.09*s.s,0,0,Math.PI*2);ctx.fill();}
function drawBallScr(x,y,R,roll,spinX){
const sk=BALLS[ballSkin],p=sk.c;ctx.save();
if(S.fire){ctx.shadowColor='#ff5a3c';ctx.shadowBlur=Math.min(46,R*1.1);}else{ctx.shadowColor='rgba(0,0,0,.35)';ctx.shadowBlur=Math.min(18,R*0.4);}
const g=ctx.createRadialGradient(x-R*0.38,y-R*0.42,R*0.05,x,y,R);g.addColorStop(0,p[0]);g.addColorStop(0.5,p[1]);g.addColorStop(1,p[2]);
ctx.fillStyle=g;ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.clip();
if(R>3){const sw=swirlC[ballSkin]||buildSwirl(ballSkin);const off=((roll*R*0.55)%(2*R)+2*R)%(2*R);ctx.globalAlpha=0.85;ctx.globalCompositeOperation='overlay';
for(const k of [-1,0,1])ctx.drawImage(sw,x-R+spinX*R*0.3,y-R+off+k*2*R,2*R,2*R);ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;}
// finger holes rotating with the roll
if(R>4){const holes=[[-0.22,0.62],[0.22,0.62],[0,0.18]];for(const [hx,hy] of holes){const ang=Math.asin(Math.max(-1,Math.min(1,hy)))-roll;const yy=Math.sin(ang),zz=Math.cos(ang);if(zz<=0.05)continue;
const r=R*(hy>0.5?0.12:0.14);ctx.fillStyle='rgba(5,2,15,.85)';ctx.beginPath();ctx.ellipse(x+hx*R+spinX*R*0.25,y-yy*R*Math.sqrt(1-hx*hx),r,r*zz,0,0,Math.PI*2);ctx.fill();
ctx.strokeStyle='rgba(255,255,255,.2)';ctx.lineWidth=Math.max(0.5,r*0.25);ctx.stroke();}}
const rim=ctx.createRadialGradient(x,y,R*0.65,x,y,R);rim.addColorStop(0,'rgba(0,0,0,0)');rim.addColorStop(1,'rgba(0,0,0,.42)');ctx.fillStyle=rim;ctx.fillRect(x-R,y-R,2*R,2*R);
const sp=ctx.createRadialGradient(x-R*0.36,y-R*0.44,0,x-R*0.36,y-R*0.44,R*0.45);sp.addColorStop(0,'rgba(255,255,255,.85)');sp.addColorStop(0.35,'rgba(255,255,255,.22)');sp.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sp;ctx.fillRect(x-R,y-R,2*R,2*R);
ctx.restore();
if(S.fire&&R>3){ctx.save();ctx.globalCompositeOperation='lighter';const fg=ctx.createRadialGradient(x,y,R*0.8,x,y,R*1.6);fg.addColorStop(0,'rgba(255,120,40,.35)');fg.addColorStop(1,'rgba(255,60,20,0)');ctx.fillStyle=fg;ctx.fillRect(x-R*1.6,y-R*1.6,R*3.2,R*3.2);ctx.restore();}
}
function ballWorld(){if(S.ball)return v3(S.ball.x,PH.BALL_R+S.ball.y,S.ball.z);const pl=S.pull||0;let dy=0;if(S.phase==='aim'&&S.ballIn!=null){const t=S.clock-S.ballIn;if(t<0)dy=6;else if(t<0.75){const k=t/0.75;dy=k<0.45?2.4*(1-(k/0.45)**2):0.35*Math.abs(Math.sin((k-0.45)/0.55*Math.PI*2))*(1-k);}}return v3(S.aimX,PH.BALL_R+pl*0.18+dy,-0.9+pl*0.35);}
function ballScreen(){setCam();const s=proj(ballWorld());return s?{x:s.x,y:s.y,r:PH.BALL_R*s.s,s:s.s}:null;}
