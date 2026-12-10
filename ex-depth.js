// ===== depth pass: raised cappings, lane shading and fog, extra ball lighting =====
(function(){
const dr0=drawReflections,CAPH=0.3;
function capping(sd){const zN=Math.max(-24,P.z+0.6),c0=sd*GUT_O,c1=sd*CAP_O;
if(path3([v3(c0,0,zN),v3(c0,CAPH,zN),v3(c0,CAPH,ZEND),v3(c0,0,ZEND)])){ctx.fillStyle=vgrad(zN,ZEND,0,[[0,'#3346a0'],[0.5,'#223276'],[1,'#121a4a']]);ctx.fill();}
if(path3([v3(c0,CAPH,zN),v3(c1,CAPH,zN),v3(c1,CAPH,ZEND),v3(c0,CAPH,ZEND)])){ctx.fillStyle=vgrad(zN,ZEND,0,[[0,'#1c2a6e'],[1,'#0b1240']]);ctx.fill();}
const s=clipSeg(v3(c0,CAPH,zN),v3(c0,CAPH,ZEND));if(s){ctx.save();const c=S.fire?'#ff9a5c':'#7fd0ff';ctx.strokeStyle=c;ctx.shadowColor=c;ctx.shadowBlur=12;ctx.lineWidth=Math.max(1.5,0.045*Math.min(s[0].s,40));ctx.beginPath();ctx.moveTo(s[0].x,s[0].y);ctx.lineTo(s[1].x,s[1].y);ctx.stroke();ctx.restore();}
const s2=clipSeg(v3(c0+sd*0.22,CAPH+0.002,zN),v3(c0+sd*0.22,CAPH+0.002,ZEND));if(s2){ctx.save();const c=S.fire?'#ff7a3c':'#4db8ff';ctx.strokeStyle=c;ctx.globalAlpha=0.55;ctx.lineWidth=Math.max(1,0.03*Math.min(s2[0].s,40));ctx.beginPath();ctx.moveTo(s2[0].x,s2[0].y);ctx.lineTo(s2[1].x,s2[1].y);ctx.stroke();ctx.restore();}}
drawReflections=function(){
// lane-bed shading, clipped to the lane
if(path3(quad(-LH,LH,0,0,Math.max(0,P.z+1),ZEND))){ctx.save();ctx.clip();
const n=6;for(let i=0;i<n;i++){const w=0.07*(i+1),a=0.075;for(const sd of [-1,1]){const x0=sd*LH,x1=sd*(LH-w);fill3([v3(Math.min(x0,x1),0.001,0),v3(Math.max(x0,x1),0.001,0),v3(Math.max(x0,x1),0.001,ZEND),v3(Math.min(x0,x1),0.001,ZEND)],`rgba(40,16,2,${a})`);}}
for(let i=0;i<8;i++){const z0=28+i*3.6,a=0.018*(i+1);fill3(quad(-LH,LH,0.001,0.001,z0,57.2),`rgba(30,40,90,${0.03})`);if(i===7)break;}
ctx.globalCompositeOperation='lighter';for(const [z,r,a] of [[6,2.2,0.07],[16,2.6,0.06],[30,3,0.05]])glow(v3(0,0,z),r,'255,232,200',a,0.22);ctx.globalCompositeOperation='source-over';ctx.restore();}
{const g=ctx.createLinearGradient(0,H*0.62,0,H);g.addColorStop(0,'rgba(12,5,0,0)');g.addColorStop(1,'rgba(12,5,0,.3)');ctx.fillStyle=g;ctx.fillRect(0,H*0.62,W,H*0.38);}
dr0();
for(const sd of [-1,1])capping(sd);};
// pins: a soft occlusion ring where each standing pin meets the deck
const ps0=pinShadow;pinShadow=function(x,z,a){ps0(x,z,a);const s=proj(v3(x,0,z));if(!s||a<0.2)return;ctx.save();ctx.fillStyle='rgba(20,8,0,.35)';ctx.beginPath();ctx.ellipse(s.x,s.y,0.16*s.s,0.05*s.s,0,0,Math.PI*2);ctx.fill();ctx.restore();};
// ball: warm bounce light from the lane, cool rim light and a sharp window highlight
const db0=drawBallScr;drawBallScr=function(x,y,R,roll,spinX){db0(x,y,R,roll,spinX);if(R<3)return;ctx.save();ctx.beginPath();ctx.arc(x,y,R,0,Math.PI*2);ctx.clip();ctx.globalCompositeOperation='lighter';
const b=ctx.createRadialGradient(x,y+R*1.1,R*0.2,x,y+R*1.1,R*1.05);b.addColorStop(0,'rgba(255,190,120,.24)');b.addColorStop(1,'rgba(255,190,120,0)');ctx.fillStyle=b;ctx.fillRect(x-R,y-R,2*R,2*R);
const rl=ctx.createRadialGradient(x-R*0.15,y-R*0.1,R*0.82,x-R*0.15,y-R*0.1,R*1.08);rl.addColorStop(0,'rgba(140,200,255,0)');rl.addColorStop(1,'rgba(140,200,255,.2)');ctx.fillStyle=rl;ctx.fillRect(x-R*1.2,y-R*1.2,R*2.4,R*2.4);
ctx.globalCompositeOperation='source-over';ctx.fillStyle='rgba(255,255,255,.55)';ctx.beginPath();ctx.ellipse(x-R*0.42,y-R*0.5,R*0.16,R*0.07,-0.6,0,Math.PI*2);ctx.fill();
ctx.fillStyle='rgba(255,255,255,.25)';ctx.beginPath();ctx.ellipse(x+R*0.38,y+R*0.55,R*0.12,R*0.04,-0.6,0,Math.PI*2);ctx.fill();ctx.restore();};
// atmospheric depth: a faint blue haze over everything far away, kept out of the foreground
const db1=drawBackground;drawBackground=function(){db1();const t=proj(v3(0,6.6,ZM));if(!t)return;ctx.save();const g=ctx.createLinearGradient(0,0,0,t.y);g.addColorStop(0,'rgba(3,6,22,.55)');g.addColorStop(1,'rgba(14,24,70,.28)');ctx.fillStyle=g;ctx.fillRect(0,0,W,t.y);ctx.restore();};
})();