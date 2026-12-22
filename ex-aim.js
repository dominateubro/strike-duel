// ===== pull-back aiming: hold the ball back, release when the needle is in the green =====
(function(){
const NT=2.0,PZ=0.14;let G=null,lastE=0;
function needle(now){if(!G||G.t0==null)return -1;return Math.sin(2*Math.PI*((now-G.t0)/1000)/NT-Math.PI/2);}
ballWorld=function(){if(S.ball)return v3(S.ball.x,PH.BALL_R+S.ball.y,S.ball.z);const pl=S.pull||0;let dy=0;
if(S.phase==='aim'&&S.ballIn!=null){const t=S.clock-S.ballIn;if(t<0)dy=6;else if(t<0.75){const k=t/0.75;dy=k<0.45?2.4*(1-(k/0.45)**2):0.35*Math.abs(Math.sin((k-0.45)/0.55*Math.PI*2))*(1-k);}}
return v3(S.aimX,PH.BALL_R+dy,-0.9-pl*1.1);};
const ct0=camTarget;camTarget=function(){const r=ct0();if(S.phase==='aim'||S.phase==='pass'||S.phase==='ready'||S.phase==='intro'||S.phase==='over'){r.p=v3(r.p.x*0.9,r.p.y-0.85,-7.6);r.t=v3(r.t.x,0.15,38);}return r;};
function inStage(e){const t=e.target;return t&&t.closest&&t.closest('#stage')&&!t.closest('.ov')&&!t.closest('button');}
window.addEventListener('pointerdown',e=>{if(!inStage(e))return;e.stopPropagation();e.preventDefault();audio();
if(S.phase==='replay'){endReplay();return;}if(S.phase!=='aim'||G)return;
if(S.ballIn!=null&&S.clock-S.ballIn<0.75){S.ballIn=S.clock-0.75;S.ballThud=1;}
const p=local(e),bs=ballScreen();G={id:e.pointerId,x:p.x,y:p.y,mode:'?',ax:S.aimX,s:bs?bs.s:40,t0:null,spin:0,pull:0};S.drag={id:e.pointerId,mode:'move',pts:[]};},true);
window.addEventListener('pointermove',e=>{if(!G||e.pointerId!==G.id)return;e.stopPropagation();const p=local(e),dx=p.x-G.x,dy=p.y-G.y;
if(G.mode==='?'){if(Math.abs(dx)>12&&Math.abs(dx)>Math.abs(dy)*1.2)G.mode='move';else if(dy>10){G.mode='pull';G.px=p.x;$('app').classList.add('pulling');}else if(dy<-30&&!G.warn){G.warn=1;pop('PULL THE BALL BACK','#c9d6ff',18,H*0.62);}}
if(G.mode==='move'){const nx=Math.max(-1.42,Math.min(1.42,G.ax+dx/G.s));if(Math.round(nx*10)!==Math.round(S.aimX*10))sfx.tick();S.aimX=nx;}
if(G.mode==='pull'){G.pull=Math.max(0,Math.min(1,(p.y-G.y)/170));{const dx=p.x-G.px,dz=Math.sign(dx)*Math.max(0,Math.abs(dx)-22);G.spin=Math.max(-1,Math.min(1,dz/100));}S.pull=G.pull;
if(G.t0==null&&G.pull>0.2){G.t0=performance.now();tone(440,0.06,'triangle',0.05);}
const step=Math.round(G.pull*10);if(step!==G.step){G.step=step;if(G.t0!=null)tone(300+step*40,0.03,'square',0.025);}}},true);
function finish(e,cancel){if(!G||e.pointerId!==G.id)return;e.stopPropagation();const g=G;G=null;S.drag=null;$('app').classList.remove('pulling');
if(cancel||g.mode!=='pull'||g.t0==null||g.pull<0.2||S.phase!=='aim'){if(!cancel&&g.mode==='pull'&&g.t0!=null&&S.phase==='aim'){S.pull=0;pop('CANCELLED','#a9b8e6',16,H*0.62);}return;}
if(performance.now()-g.t0<380){S.pull=0;pop('HOLD IT! LET GO WHEN THE ARROW IS GREEN','#ffc83d',15,H*0.62);return;}
const ev=Math.sin(2*Math.PI*((performance.now()-g.t0)/1000)/NT-Math.PI/2),a=Math.abs(ev);lastE=ev;
const speed=13.5+g.pull*16,ang=ev*0.05,hook=g.spin*0.9;
S.pstreak=a<PZ?(S.pstreak||0)+1:0;const tag=a<PZ?[S.pstreak>=2?'PERFECT x'+S.pstreak:'PERFECT!','#3ee07a']:a<0.38?['GOOD','#ffc83d']:['WIDE','#ff6b78'];S.shake=Math.max(S.shake||0,0.06+g.pull*0.1);
if(a<PZ){tone(988,0.12,'triangle',0.09);tone(1319,0.16,'triangle',0.09,0.07);buzz([10,30,10]);}
S.pull=0;throwBall(speed,ang,hook);setTimeout(()=>pop(tag[0],tag[1],a<PZ?30:24,H*0.7),60);}
window.addEventListener('pointerup',e=>finish(e,false),true);window.addEventListener('pointercancel',e=>finish(e,true),true);
// keep the pull held (the old code springs it back when no drag is active)
const up0=update;update=function(dt){const hp=G&&G.mode==='pull'?G.pull:null;up0(dt);if(hp!=null)S.pull=hp;};
// aim path: glowing capsules straight down the lane
drawAimGuide=function(){if(S.phase!=='aim')return;const x=S.aimX;ctx.save();ctx.globalCompositeOperation='lighter';
const tt=(S.clock*1.2)%1;for(let i=0;i<9;i++){const z0=2.2+(i+tt)*4.2,z1=z0+2.2;if(z1>40)break;const a=0.55*(1-z0/42),hw=0.09;
const q=[v3(x-hw,0.02,z0),v3(x+hw,0.02,z0),v3(x+hw,0.02,z1),v3(x-hw,0.02,z1)];if(!path3(q))continue;ctx.fillStyle=`rgba(77,184,255,${a})`;ctx.shadowColor='#4db8ff';ctx.shadowBlur=12;ctx.fill();}
ctx.restore();};
// meter, power arrow and spin arrows
function arrow(x0,y0,x1,y1,w,col){const a=Math.atan2(y1-y0,x1-x0),L=Math.hypot(x1-x0,y1-y0);ctx.save();ctx.translate(x0,y0);ctx.rotate(a);const g=ctx.createLinearGradient(0,0,L,0);g.addColorStop(0,'rgba(255,90,40,0)');g.addColorStop(0.35,col);g.addColorStop(1,col);
ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,-w*0.25);ctx.lineTo(L-w*1.6,-w*0.5);ctx.lineTo(L-w*1.6,-w*1.1);ctx.lineTo(L,0);ctx.lineTo(L-w*1.6,w*1.1);ctx.lineTo(L-w*1.6,w*0.5);ctx.lineTo(0,w*0.25);ctx.closePath();ctx.shadowColor='rgba(0,0,0,.5)';ctx.shadowBlur=6;ctx.fill();ctx.lineWidth=2;ctx.strokeStyle='rgba(255,255,255,.85)';ctx.stroke();ctx.restore();}
function spinArrows(active,amt,by){const cx=W/2,R=W*0.34,cy=by-R;ctx.save();ctx.lineCap='round';
for(const sd of [-1,1]){const on=active&&Math.sign(amt)===sd&&Math.abs(amt)>0.08,al=on?0.95:(active?0.25:0.45);ctx.strokeStyle=on?'#ffc83d':`rgba(255,255,255,${al})`;ctx.lineWidth=on?7:5;ctx.beginPath();
const a0=Math.PI/2-sd*0.12,a1=Math.PI/2-sd*(0.12+0.75*(on?0.35+0.65*Math.abs(amt):1));ctx.arc(cx,cy,R,a0,a1,sd>0);ctx.stroke();
const ex=cx+Math.cos(a1)*R,ey=cy+Math.sin(a1)*R,ta=a1-sd*Math.PI/2;ctx.fillStyle=ctx.strokeStyle;ctx.beginPath();ctx.moveTo(ex+Math.cos(ta)*14,ey+Math.sin(ta)*14);ctx.lineTo(ex+Math.cos(ta+2.4)*12,ey+Math.sin(ta+2.4)*12);ctx.lineTo(ex+Math.cos(ta-2.4)*12,ey+Math.sin(ta-2.4)*12);ctx.closePath();ctx.fill();}
ctx.font="13px 'Russo One',sans-serif";ctx.textAlign='center';ctx.fillStyle=`rgba(255,255,255,${active?0.9:0.55})`;ctx.fillText(active&&Math.abs(amt)>0.08?`SPIN ${amt<0?'←':'→'} ${Math.round(Math.abs(amt)*100)}%`:'SPIN',cx,by+18);ctx.restore();}
function drawPullUI(){if(S.phase!=='aim')return;const bs=ballScreen();if(!bs)return;
if(!G||G.mode!=='pull'){if((S.throws||0)<3&&!G&&S.timer>0.6&&bs.y>H*0.55){const k=(S.clock%1.6)/1.6,fy=bs.y+bs.r*0.2+k*90;ctx.save();ctx.globalAlpha=Math.sin(Math.PI*Math.min(1,k*1.2))*0.9;ctx.fillStyle='#fff';ctx.shadowColor='#4db8ff';ctx.shadowBlur=14;ctx.beginPath();ctx.arc(bs.x,fy,10,0,Math.PI*2);ctx.fill();ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.6)';ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(bs.x,bs.y+bs.r*0.2);ctx.lineTo(bs.x,fy);ctx.stroke();
ctx.globalAlpha=1;ctx.font="16px 'Russo One',sans-serif";ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=5;ctx.strokeStyle='rgba(4,8,26,.85)';const t='PULL BACK · HOLD · RELEASE IN THE GREEN';const ty=bs.y-bs.r-26;ctx.strokeText(t,W/2,ty);ctx.fillStyle='#fff';ctx.fillText(t,W/2,ty);ctx.restore();}
spinArrows(false,0,Math.min(bs.y+bs.r*1.9,H-100));return;}
const g3=window.__glok&&__glok(),now=performance.now(),ev=needle(now),cx=g3?W/2:bs.x,cy=g3?H*0.56:bs.y-bs.r*0.6,R=Math.min(W*0.42,H*0.3),A0=-Math.PI/2-1.05,A1=-Math.PI/2+1.05;
if(G.pull>0.92){const pu=0.5+0.5*Math.sin(now/70);ctx.save();ctx.globalCompositeOperation='lighter';const gg=ctx.createRadialGradient(bs.x,bs.y,bs.r*0.8,bs.x,bs.y,bs.r*1.9);gg.addColorStop(0,`rgba(255,140,50,${0.45+0.25*pu})`);gg.addColorStop(1,'rgba(255,80,20,0)');ctx.fillStyle=gg;ctx.fillRect(bs.x-bs.r*2,bs.y-bs.r*2,bs.r*4,bs.r*4);ctx.restore();}
const ap=Math.min(1,(now-G.t0)/160),sc=0.7+0.3*(1-Math.pow(1-ap,3));ctx.save();ctx.globalAlpha=ap;ctx.translate(cx,cy);ctx.scale(sc,sc);ctx.translate(-cx,-cy);ctx.lineCap='round';ctx.lineWidth=12;ctx.strokeStyle='rgba(4,8,26,.55)';ctx.beginPath();ctx.arc(cx,cy,R,A0,A1);ctx.stroke();
const segs=[[0,'#ff4d5e'],[0.3,'#ffc83d'],[0.5,'#3ee07a'],[0.7,'#ffc83d'],[1,'#ff4d5e']],lg=ctx.createLinearGradient(cx-R,0,cx+R,0);segs.forEach(s=>lg.addColorStop(s[0],s[1]));
ctx.lineWidth=8;ctx.strokeStyle=lg;ctx.beginPath();ctx.arc(cx,cy,R,A0,A1);ctx.stroke();
const zw=1.05*PZ;ctx.lineWidth=14;ctx.strokeStyle='rgba(62,224,122,.9)';ctx.shadowColor='#3ee07a';ctx.shadowBlur=16;ctx.beginPath();ctx.arc(cx,cy,R,-Math.PI/2-zw,-Math.PI/2+zw);ctx.stroke();ctx.shadowBlur=0;
ctx.fillStyle='#fff';ctx.fillRect(cx-2,cy-R-12,4,24);
const na=-Math.PI/2+ev*1.05,len=R*(0.55+0.45*(G.pull));arrow(cx,cy+(g3?14:bs.r*0.2),cx+Math.cos(na)*len,cy+Math.sin(na)*len,12,Math.abs(ev)<PZ?'#3ee07a':'#ff5a2e');
ctx.font="13px 'Russo One',sans-serif";ctx.textAlign='center';ctx.lineJoin='round';ctx.lineWidth=4;ctx.strokeStyle='rgba(4,8,26,.85)';const pw=G.pull>0.92?`MAX POWER  ·  ${(Math.round((13.5+G.pull*16)*0.6818*10)/10).toFixed(1)} MPH`:`POWER ${Math.round(G.pull*100)}%  ·  ${(Math.round((13.5+G.pull*16)*0.6818*10)/10).toFixed(1)} MPH`;ctx.strokeText(pw,cx,cy-R-22);ctx.fillStyle=G.pull>0.85?'#ff9a3c':'#fff';ctx.fillText(pw,cx,cy-R-22);
ctx.restore();spinArrows(true,G.spin,g3?H-104:Math.min(bs.y+bs.r*1.9,H-100));}
const ds1=drawSwipe;drawSwipe=function(){ds1();drawPullUI();};
drawHint=function(){};
const si0=setInfo;setInfo=function(a,b){if(a==='SWIPE TO BOWL')a='PULL BACK TO BOWL';if(/hook|drag the ball/i.test(b||'')&&!/left/.test(b))b='Slide sideways to spin · drag ball to move';si0(a,b);};
const how=document.querySelector('.how');if(how)how.innerHTML='<div><b>&#8595;</b><span>Pull back<small>further = faster</small></span></div><div><b>&#9678;</b><span>Release<small>in the green zone</small></span></div><div><b>&#8630;</b><span>Slide sideways<small>to add spin</small></span></div>';
const tip=document.querySelector('.tip');if(tip)tip.textContent='Drag the ball sideways to line up. Pull it back, hold, and let go when the arrow hits the green.';
window.__needleZone=PZ;window.__needle=()=>G&&G.t0!=null?needle(performance.now()):null;window.__aimG=()=>G&&G.mode==='pull'&&G.t0!=null?{pull:G.pull,spin:G.spin,ev:needle(performance.now()),held:performance.now()-G.t0}:null;
})();