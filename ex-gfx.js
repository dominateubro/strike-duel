// ===== graphics polish: glossy lane, soft ball reflection, impact flares, cleaner text placement =====
(function(){
drawReflections=function(){
// approach planks
ctx.save();ctx.strokeStyle='rgba(90,48,16,.16)';ctx.lineWidth=1;ctx.beginPath();const aw=2*CAP_O/26,zf=Math.max(-24,P.z+0.6);for(let i=1;i<26;i++)seg3(v3(-CAP_O+i*aw,0,zf),v3(-CAP_O+i*aw,0,-0.05));ctx.stroke();
for(const z of [-6.5,-14]){ctx.strokeStyle='rgba(90,48,16,.22)';ctx.beginPath();seg3(v3(-CAP_O,0,z),v3(CAP_O,0,z));ctx.stroke();}ctx.restore();
if(!path3(quad(-LH,LH,0,0,Math.max(0,P.z+1),ZEND)))return;ctx.save();ctx.clip();
const b=S.ball,bw=ballWorld(),show=S.phase==='aim'||(b&&!b.gone&&!b.gut&&S.phase!=='sweep');
if(show&&bw.z>-0.5){const c=proj(v3(bw.x,0,bw.z));if(c&&c.s>1){const R=PH.BALL_R*c.s,fade=Math.max(0,1-bw.z/60),lift=Math.max(0,bw.y-PH.BALL_R)*c.s,cy=c.y+R*0.5+lift*0.9,col=BALLS[ballSkin].c[1];
const g=ctx.createRadialGradient(c.x,cy,0,c.x,cy,R*1.05);g.addColorStop(0,col);g.addColorStop(1,'rgba(0,0,0,0)');ctx.globalAlpha=0.32*fade;ctx.fillStyle=g;ctx.save();ctx.translate(c.x,cy);ctx.scale(1,0.5);ctx.translate(-c.x,-cy);ctx.beginPath();ctx.arc(c.x,cy,R*1.05,0,Math.PI*2);ctx.fill();ctx.restore();
ctx.globalCompositeOperation='lighter';ctx.globalAlpha=0.5*fade;const sg=ctx.createRadialGradient(c.x-R*0.25,cy+R*0.12,0,c.x-R*0.25,cy+R*0.12,R*0.3);sg.addColorStop(0,'rgba(255,255,255,.6)');sg.addColorStop(1,'rgba(255,255,255,0)');ctx.fillStyle=sg;ctx.fillRect(c.x-R,cy-R,2*R,2*R);
ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';}}
// glossy oil sheen: soft travelling highlight + light pool following the ball
ctx.globalCompositeOperation='lighter';
if(b&&!b.gone&&!b.gut)glow(v3(b.x,0,b.z+1.2),1.6,S.fire?'255,140,60':'210,225,255',0.16,0.3);
const sz=8+((S.clock*6)%60);glow(v3(-0.4,0,sz),2.2,'255,240,220',0.05*Math.min(1,(60-sz+8)/12),0.18);
ctx.globalCompositeOperation='source-over';
for(const p of S.pins){if(p.gone||p.st==='pit'||p.st==='down')continue;const y=p.y+(p.drop||0)+(S.sweep&&p.st==='stand'?S.sweep.lift:0);drawPin(p.x,y,p.z,pinAxis(p),{mirror:true,alpha:0.16});}
ctx.restore();};
// impact flares
const FL=[];
const he0=handleEvents;handleEvents=function(){const W2=S.W;if(W2)for(const e of W2.ev)if(e.k==='impact')FL.push({x:S.ball?S.ball.x:e.x,t0:S.clock,dur:0.55,big:S.rackFresh?1:0.6,col:S.fire?'255,140,60':'200,225,255'});he0();};
const evx=evaluate;evaluate=function(){evx();if(S.lastStrike)FL.push({x:0,t0:S.clock,dur:1.0,big:1.6,col:'255,210,90'});};
function drawFlares(){for(let i=FL.length-1;i>=0;i--){const f=FL[i],k=(S.clock-f.t0)/f.dur;if(k>=1||k<0){FL.splice(i,1);continue;}const p=proj(v3(f.x,0.9,61));if(!p)continue;
const a=(k<0.12?k/0.12:1-(k-0.12)/0.88),R=Math.min(W,H)*0.22*f.big*(0.6+k*0.6);ctx.save();ctx.globalCompositeOperation='lighter';
const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,R);g.addColorStop(0,`rgba(255,255,255,${0.75*a})`);g.addColorStop(0.25,`rgba(${f.col},${0.4*a})`);g.addColorStop(1,`rgba(${f.col},0)`);ctx.fillStyle=g;ctx.fillRect(p.x-R,p.y-R,2*R,2*R);
const L=W*0.55*f.big,h=Math.max(2,R*0.05);const lg=ctx.createLinearGradient(p.x-L,0,p.x+L,0);lg.addColorStop(0,`rgba(${f.col},0)`);lg.addColorStop(0.5,`rgba(255,255,255,${0.7*a})`);lg.addColorStop(1,`rgba(${f.col},0)`);ctx.fillStyle=lg;ctx.fillRect(p.x-L,p.y-h/2,2*L,h);
const V=R*0.9;const vg=ctx.createLinearGradient(0,p.y-V,0,p.y+V);vg.addColorStop(0,`rgba(${f.col},0)`);vg.addColorStop(0.5,`rgba(255,255,255,${0.45*a})`);vg.addColorStop(1,`rgba(${f.col},0)`);ctx.fillStyle=vg;ctx.fillRect(p.x-h*0.35,p.y-V,h*0.7,2*V);
ctx.restore();}}
const ds0=drawSwipe;drawSwipe=function(){drawFlares();ds0();};
// keep text pops off the ball and pins
const pop0=pop;pop=function(text,col,size,y){if(/MPH/.test(text))y=H*0.8;else if(y==null&&S.phase!=="aim")y=H*0.38;pop0(text,col,size,y);};
})();