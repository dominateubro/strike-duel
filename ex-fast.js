// Lane cache: the lanes are drawn strip by strip (over 2,000 pieces a frame). While the camera is still they never change,
// so they are painted once to a layer and reused. While the camera moves they are drawn live, with fewer strips on Android.
(function(){
try{const c=ctx;ctx=c;}catch(e){return;}
const lite=!!(window.__EGPERF&&window.__EGPERF.lite),mainCtx=ctx,L={};
window.__laneQ=lite?0.3:0;
// where a few spots on the lane land on screen; under a third of a pixel of drift counts as still (the camera eases to a stop very slowly)
const spots=()=>{const o=[];for(const [x,z] of [[-11.7,60],[11.7,60],[0,30],[-LH,6],[LH,6],[-LH,-8],[LH,P.z+3]]){const p=proj(v3(x,0,z));o.push(p?p.x:-1,p?p.y:-1);}return o;};
const near=(a,b)=>{for(let i=0;i<a.length;i++)if(Math.abs(a[i]-b[i])>0.34)return false;return true;};
const key=()=>[W,H,cv.width,cv.height,S.fire?1:0,!!window.__laneTex].join();
function layer(name,k,paint){const l=L[name]||(L[name]={}),p=spots(),still=l.k===k&&l.p&&near(p,l.p);l.p=p;l.k=k;
if(!still)l.n=0;
if(l.ok&&(l.ck!==k||!near(p,l.cp)))l.ok=false;
if(!l.ok){if(++l.n<3){paint();return;}
if(!l.c){l.c=document.createElement('canvas');l.x=l.c.getContext('2d');}
if(l.c.width!==cv.width||l.c.height!==cv.height){l.c.width=cv.width;l.c.height=cv.height;}
else{l.x.setTransform(1,0,0,1,0,0);l.x.clearRect(0,0,l.c.width,l.c.height);}
const q=window.__laneQ;l.x.setTransform(mainCtx.getTransform());ctx=l.x;window.__laneQ=0;try{paint();}finally{ctx=mainCtx;window.__laneQ=q;}l.ok=true;l.ck=k;l.cp=p;}
mainCtx.save();mainCtx.setTransform(1,0,0,1,0,0);mainCtx.drawImage(l.c,0,0);mainCtx.restore();}
const dl=drawLane,dn=drawNeighborPins,dk=drawKickbacks,first=LANES[0];
drawLane=function(ox,main){
if(main){const busy=S.deckGlow>0||(S.arrowHit&&S.clock-S.arrowHit.t<1);if(busy)return dl(ox,main);return layer('main',key(),()=>dl(ox,main));}
if(ox!==first)return;
layer('side',key(),()=>{for(const o of LANES)dl(o,false);for(const o of LANES){dn(o);dk(o);}});};
drawNeighborPins=function(){};
drawKickbacks=function(ox){if(LANES.includes(ox))return;return dk(ox);};
window.__lanes=L;
})();
