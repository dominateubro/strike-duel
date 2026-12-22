// ===== lighting pass: overhead light pools, oil-sheen reflection of the pin deck, shaded lane edges, pin-deck glow and a cinematic colour grade =====
(function(){
const grade=document.createElement('div');grade.id='grade';
grade.style.cssText='position:absolute;inset:0;pointer-events:none;mix-blend-mode:soft-light;opacity:.85;'+
'background:radial-gradient(70% 42% at 50% 52%,rgba(255,206,150,.32),rgba(255,206,150,0) 70%),linear-gradient(180deg,rgba(40,80,220,.55) 0%,rgba(0,0,0,0) 34%,rgba(0,0,0,0) 72%,rgba(10,20,90,.55) 100%)';
const cvEl=document.getElementById('cv');if(cvEl&&cvEl.parentNode)cvEl.parentNode.insertBefore(grade,cvEl.nextSibling);
const st=document.createElement('style');st.textContent='#cv{filter:contrast(1.15) saturate(1.12) brightness(.97)!important}body[data-ph=ready] #grade,body[data-ph=over] #grade{opacity:.55}';document.head.appendChild(st);
const dl=drawLane;drawLane=function(ox,main){dl.apply(this,arguments);if(!main)return;try{light(ox);}catch(e){}};
function light(ox){const zN=Math.max(0,P.z+0.7),K=P.z>40?0.3:P.z>20?0.65:1;ctx.save();
// shaded edges by the gutters: the lane falls off into shadow, centre stays bright
for(const sd of [-1,1])for(let k=0;k<7;k++){const z0=zN+(ZEND-zN)*k/7,z1=zN+(ZEND-zN)*(k+1)/7;
if(!path3([v3(ox+sd*LH,0,z0),v3(ox+sd*LH*0.72,0,z0),v3(ox+sd*LH*0.72,0,z1),v3(ox+sd*LH,0,z1)]))continue;
const a=proj(v3(ox+sd*LH,0,(z0+z1)/2)),b=proj(v3(ox+sd*LH*0.72,0,(z0+z1)/2));if(!a||!b)continue;
const g=ctx.createLinearGradient(a.x,a.y,b.x,b.y);g.addColorStop(0,'rgba(20,8,0,.34)');g.addColorStop(1,'rgba(20,8,0,0)');ctx.fillStyle=g;ctx.fill();}
ctx.globalCompositeOperation='lighter';ctx.globalAlpha=K;
// oil sheen: the pin-deck lights stretched down the lane, strongest near the pins
if(path3([v3(ox-LH*0.26,0,zN),v3(ox+LH*0.26,0,zN),v3(ox+LH*0.26,0,ZEND),v3(ox-LH*0.26,0,ZEND)])){const n=proj(v3(ox,0,zN+1)),f=proj(v3(ox,0,ZEND));
if(n&&f){const g=ctx.createLinearGradient(0,f.y,0,n.y);g.addColorStop(0,'rgba(255,240,215,.24)');g.addColorStop(0.35,'rgba(255,232,200,.12)');g.addColorStop(1,'rgba(255,232,200,0)');ctx.fillStyle=g;ctx.fill();}}
// pools of light under each overhead fixture
for(const z of [4,15,26,37,48,58]){if(z<zN+1)continue;const c=proj(v3(ox,0,z)),e=proj(v3(ox+LH*1.05,0,z)),a=proj(v3(ox,0,z-3)),b=proj(v3(ox,0,z+3));if(!c||!e||!a||!b)continue;
const rx=Math.abs(e.x-c.x),ry=Math.max(2,Math.abs(a.y-b.y)/2);ctx.save();ctx.translate(c.x,c.y);ctx.scale(1,ry/rx);const g=ctx.createRadialGradient(0,0,0,0,0,rx);
g.addColorStop(0,'rgba(255,238,205,.16)');g.addColorStop(0.55,'rgba(255,230,190,.06)');g.addColorStop(1,'rgba(255,230,190,0)');ctx.fillStyle=g;ctx.fillRect(-rx,-rx,rx*2,rx*2);ctx.restore();}
ctx.restore();}
// a warm glow hanging over the pin deck, drawn after the pins so they sit inside the light
const dp=drawPinsAndBall;drawPinsAndBall=function(){dp.apply(this,arguments);if(P.z>40)return;try{const c=proj(v3(0,1.4,60.6)),e=proj(v3(LH*1.6,1.4,60.6));if(!c||!e)return;const r=Math.abs(e.x-c.x);
ctx.save();ctx.globalCompositeOperation='lighter';const g=ctx.createRadialGradient(c.x,c.y,0,c.x,c.y,r);g.addColorStop(0,'rgba(255,236,200,.20)');g.addColorStop(0.5,'rgba(255,220,170,.07)');g.addColorStop(1,'rgba(255,220,170,0)');
ctx.fillStyle=g;ctx.fillRect(c.x-r,c.y-r,r*2,r*2);ctx.restore();}catch(e){}};
})();