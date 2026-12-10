// ===== aim preview: live predicted path while pulling =====
(function(){
const _d=drawPinsAndBall;
drawPinsAndBall=function(){
const a=window.__aimG&&__aimG();
if(a&&S.phase==='aim'&&a.pull>0.2){
const sp=13.5+a.pull*16,W={t:0,ev:[],pins:[],ball:PH.newBall(S.aimX,a.ev*0.05,sp,a.spin*0.9)},pts=[];
for(let i=0;i<400&&!W.ball.gone&&W.ball.z<PH.PIN_Z+1;i++){PH.step(W,1/60);if(i%3===0)pts.push([W.ball.x,W.ball.z,W.ball.gut]);}
const ok=Math.abs(a.ev)<(window.__needleZone||0.14),gut=pts.some(p=>p[2]);
const col=gut?'255,90,110':ok?'62,224,122':Math.abs(a.ev)<0.38?'255,200,61':'255,107,120';
ctx.save();ctx.lineCap='round';
for(let i=1;i<pts.length;i++){const p0=proj(v3(pts[i-1][0],0.02,pts[i-1][1])),p1=proj(v3(pts[i][0],0.02,pts[i][1]));if(!p0||!p1)continue;
if(i%2)continue;const k=1-i/pts.length;ctx.strokeStyle=`rgba(${col},${0.25+0.6*k})`;ctx.lineWidth=Math.max(2,Math.min(9,p0.s*0.12));
ctx.beginPath();ctx.moveTo(p0.x,p0.y);ctx.lineTo(p1.x,p1.y);ctx.stroke();}
const e=pts[pts.length-1];if(e){const pe=proj(v3(e[0],0.02,e[1]));if(pe){ctx.strokeStyle=`rgba(${col},.95)`;ctx.lineWidth=3;ctx.beginPath();ctx.ellipse(pe.x,pe.y,9,4,0,0,Math.PI*2);ctx.stroke();}}
ctx.restore();
}
return _d.apply(this,arguments);
};
})();