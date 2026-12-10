const PHYS=(()=>{
const LANE_HALF=1.75,GUT_C=2.14,PIN_Z=60,BALL_R=0.36,PIN_R=0.2,PIN_L=1.25,MB=1,MP=0.23,WALL=2.6,PIT_Z=63.6,HOOK=3.4;
const ROWS=[[1],[2,3],[4,5,6],[7,8,9,10]],SPOT=[];
ROWS.forEach((r,k)=>r.forEach((n,i)=>SPOT[n]={x:(i-(r.length-1)/2)*1.0,z:PIN_Z+k*0.866}));
const ADJ={};for(let a=1;a<=10;a++){ADJ[a]=[];for(let b=1;b<=10;b++)if(a!==b&&Math.hypot(SPOT[a].x-SPOT[b].x,SPOT[a].z-SPOT[b].z)<1.05)ADJ[a].push(b);}
let rnd=Math.random;
function newPins(prev){return Array.from({length:10},(_,i)=>{const n=i+1,o=prev&&prev[i];
if(o&&o.st!=='stand')return {...o,gone:true};
return {n,x:o?o.x:SPOT[n].x,z:o?o.z:SPOT[n].z,vx:0,vz:0,y:0,vy:0,st:'stand',th:0,om:0,dir:0,wob:0,wobPh:rnd()*6,spin:0,late:-1,lateDir:0,hit:0,gone:false};});}
function newBall(x,ang,speed,hook){return {x,z:0.4,y:0,vx:speed*Math.sin(ang),vz:speed*Math.cos(ang),h:hook,gut:false,gone:false,roll:0,hitT:-1,s0:speed};}
function seg(p){const L=PIN_L*Math.sin(p.th),c=Math.cos(p.dir),s=Math.sin(p.dir);return [p.x,p.z,p.x+c*L,p.z+s*L,p.st==='stand'?PIN_R:PIN_R-0.07*Math.min(1,p.th/1.2)];}
function closestOnSeg(px,pz,ax,az,bx,bz){const dx=bx-ax,dz=bz-az,l2=dx*dx+dz*dz;let u=l2>1e-6?((px-ax)*dx+(pz-az)*dz)/l2:0;u=Math.max(0,Math.min(1,u));return [ax+dx*u,az+dz*u,u];}
function segSeg(a,b){// closest points between segments a and b
const d1x=a[2]-a[0],d1z=a[3]-a[1],d2x=b[2]-b[0],d2z=b[3]-b[1],rx=a[0]-b[0],rz=a[1]-b[1];
const A=d1x*d1x+d1z*d1z,E=d2x*d2x+d2z*d2z,F=d2x*rx+d2z*rz;let s,t;
if(A<1e-6&&E<1e-6){s=t=0;}else if(A<1e-6){s=0;t=Math.max(0,Math.min(1,F/E));}else{const C=d1x*rx+d1z*rz;if(E<1e-6){t=0;s=Math.max(0,Math.min(1,-C/A));}else{const B=d1x*d2x+d1z*d2z,den=A*E-B*B;
s=den>1e-9?Math.max(0,Math.min(1,(B*F-C*E)/den)):0;t=(B*s+F)/E;if(t<0){t=0;s=Math.max(0,Math.min(1,-C/A));}else if(t>1){t=1;s=Math.max(0,Math.min(1,(B-C)/A));}}}
return [a[0]+d1x*s,a[1]+d1z*s,s,b[0]+d2x*t,b[1]+d2z*t,t];}
function ptVel(p,u){if(p.st!=='fall')return [p.vx,p.vz];const tv=p.om*PIN_L*Math.cos(p.th)*u;return [p.vx+Math.cos(p.dir)*tv,p.vz+Math.sin(p.dir)*tv];}
function knock(W,p,vx,vz,src){const sp=Math.hypot(vx,vz);if(p.st!=='stand')return;
if(sp>0.75){p.st='fall';p.dir=Math.atan2(vz,vx)+(rnd()-0.5)*0.5;p.om=Math.min(13,2.6+sp*0.55);p.vx=vx*0.8;p.vz=vz*0.8;p.hit=W.t;
if(sp>5.5){p.vy=Math.min(9,(sp-5.5)*0.55+rnd()*2);}W.ev.push({k:src==='ball'?'ballpin':'pinpin',p:p.n,sp});}
else if(sp>0.3){p.wob=Math.min(1,p.wob+sp*0.9);p.vx=0;p.vz=0;if(p.late<0&&rnd()<(sp-0.3)/0.65*0.55){p.late=W.t+0.5+rnd()*0.9;p.lateDir=Math.atan2(vz,vx);}W.ev.push({k:'wobble',p:p.n,sp});}
}
function collide(W,b,p,e){// ball vs pin capsule
const g=seg(p),[cx,cz,u]=closestOnSeg(b.x,b.z,g[0],g[1],g[2],g[3]);let nx=b.x-cx,nz=b.z-cz;const d=Math.hypot(nx,nz),rr=BALL_R+g[4];
if(d>=rr||d<1e-6)return;nx/=d;nz/=d;const [pvx,pvz]=ptVel(p,u),rv=(b.vx-pvx)*nx+(b.vz-pvz)*nz;
const pen=rr-d;p.x-=nx*pen*0.85;p.z-=nz*pen*0.85;b.x+=nx*pen*0.15;b.z+=nz*pen*0.15;
if(rv>=0)return;const J=-(1+e)*rv/(1/MB+1/MP);b.vx+=J*nx/MB;b.vz+=J*nz/MB;
const wasStand=p.st==='stand';const nvx=p.vx-J*nx/MP,nvz=p.vz-J*nz/MP;
if(b.hitT<0){b.hitT=W.t;W.ev.push({k:'impact',x:b.x});}
if(wasStand)knock(W,p,nvx,nvz,'ball');else{p.vx=nvx;p.vz=nvz;p.spin+=(rnd()-0.5)*8;}
}
function collidePP(W,p,q){
const a=seg(p),b=seg(q),c=segSeg(a,b);let nx=c[0]-c[3],nz=c[1]-c[4];const d=Math.hypot(nx,nz),rr=a[4]+b[4];
if(d>=rr)return;if(d<1e-6){nx=1;nz=0;}else{nx/=d;nz/=d;}
const [ax,az]=ptVel(p,c[2]),[bx,bz]=ptVel(q,c[5]),rv=(ax-bx)*nx+(az-bz)*nz,pen=rr-d;
const ps=p.st==='stand',qs=q.st==='stand';const wp=ps?0:qs?1:0.5;
p.x+=nx*pen*wp;p.z+=nz*pen*wp;q.x-=nx*pen*(1-wp);q.z-=nz*pen*(1-wp);
if(rv>=0)return;const J=-(1+0.6)*rv/(2/MP);
const pv=[p.vx+J*nx/MP,p.vz+J*nz/MP],qv=[q.vx-J*nx/MP,q.vz-J*nz/MP];
// a falling pin hitting a standing pin transfers its tip speed
if(ps)knock(W,p,pv[0],pv[1],'pin');else{p.vx=pv[0]*0.9;p.vz=pv[1]*0.9;p.spin+=(rnd()-0.5)*4;}
if(qs)knock(W,q,qv[0],qv[1],'pin');else{q.vx=qv[0]*0.9;q.vz=qv[1]*0.9;q.spin+=(rnd()-0.5)*4;}
}
function step(W,dt){
const N=6,h=dt/N;
for(let it=0;it<N;it++){W.t+=h;const b=W.ball;
if(b&&!b.gone){
if(!b.gut){const hz=b.z<32?0.06:Math.min(1,(b.z-32)/12);b.vx+=b.h*HOOK*hz*h;}
b.vz=Math.max(8,b.vz-0.4*h);b.x+=b.vx*h;b.z+=b.vz*h;b.roll+=Math.hypot(b.vx,b.vz)*h/BALL_R;
if(!b.gut&&Math.abs(b.x)>LANE_HALF){b.gut=true;b.vx=0;W.ev.push({k:'gutter',z:b.z});}
if(b.gut){const tx=Math.sign(b.x)*GUT_C;b.x+=(tx-b.x)*Math.min(1,h*14);b.y+=(-0.26-b.y)*Math.min(1,h*14);}
else for(const p of W.pins)if(!p.gone&&p.st!=='pit'&&Math.abs(p.z-b.z)<2)collide(W,b,p,0.72);
if(b.z>PIT_Z+0.6){b.gone=true;W.ev.push({k:'pit'});}
}
const P=W.pins;
for(const p of P){if(p.gone||p.st==='pit')continue;
if(p.st==='stand'){p.wob=Math.max(0,p.wob-h*0.8);if(p.late>0&&W.t>=p.late){p.late=-1;p.wob=0;p.st='fall';p.dir=p.lateDir;p.om=2.2;W.ev.push({k:'latefall',p:p.n});}continue;}
if(p.st==='fall'){p.th+=p.om*h;p.om+=h*6;if(p.th>=Math.PI/2){p.th=Math.PI/2;p.st='down';p.vx*=0.7;p.vz*=0.7;p.spin=(rnd()-0.5)*6;W.ev.push({k:'thud',p:p.n});}}
const sp=Math.hypot(p.vx,p.vz);if(sp>0){const fr=(p.st==='down'?5.5:2.5)*h,k=Math.max(0,sp-fr)/sp;p.vx*=k;p.vz*=k;}
p.x+=p.vx*h;p.z+=p.vz*h;if(p.st==='down'){p.dir+=p.spin*h;p.spin*=1-h*1.2;}
if(p.y>0||p.vy>0){p.y+=p.vy*h;p.vy-=32*h;if(p.y<0){p.y=0;p.vy=p.vy<-2?-p.vy*0.3:0;}}
if(Math.abs(p.x)>WALL-0.12&&p.z>PIN_Z-3){p.x=Math.sign(p.x)*(WALL-0.12);p.vx=-p.vx*0.5;W.ev.push({k:'wall'});}
if(p.z>PIT_Z||p.z<PIN_Z-14&&false){p.st='pit';W.ev.push({k:'pitpin'});}
}
for(let i=0;i<P.length;i++){const p=P[i];if(p.gone||p.st==='pit')continue;for(let j=i+1;j<P.length;j++){const q=P[j];if(q.gone||q.st==='pit')continue;
if(p.st==='stand'&&q.st==='stand')continue;if(Math.abs(p.x-q.x)>3||Math.abs(p.z-q.z)>3)continue;collidePP(W,p,q);}}
}
}
function settled(W){const b=W.ball;if(b&&!b.gone)return false;
for(const p of W.pins){if(p.gone||p.st==='pit')continue;if(p.st==='fall'||p.late>0)return false;if(p.st==='down'&&Math.hypot(p.vx,p.vz)>0.35)return false;if(p.y>0.01)return false;}
return true;}
const standing=W=>W.pins.filter(p=>!p.gone&&p.st==='stand').map(p=>p.n);
function isSplit(st){if(st.includes(1)||st.length<2)return false;const set=new Set(st),seen=new Set();let comp=0;
for(const s of st){if(seen.has(s))continue;comp++;const q=[s];seen.add(s);while(q.length){const c=q.pop();for(const a of ADJ[c])if(set.has(a)&&!seen.has(a)){seen.add(a);q.push(a);}}}return comp>1;}
return {LANE_HALF,GUT_C,PIN_Z,BALL_R,PIN_R,PIN_L,WALL,PIT_Z,SPOT,newPins,newBall,step,settled,standing,isSplit,seg,setRnd:f=>{rnd=f;}};
})();
