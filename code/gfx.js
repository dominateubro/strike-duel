/* ===== ACE DUEL GFX: finish on the court =====
   Baked into the background once (costs nothing per frame):
   - fine surface grain at the phone's real pixel size, so the court reads as acrylic hard court up close, not flat paint;
   - the light on the surface: a soft sheen toward the far end in day games, floodlight reflections at night;
   - a gentle lens falloff in the corners that pulls the eye to the middle of the court.
   Also keeps the game smooth: if a phone can't hold the frame rate at 3x pixels, it drops to 2x once and remembers. */
(function(){
if(window.ACE_GFX)return;window.ACE_GFX=1;
const LV=window.LIVE;
try{const c=localStorage.getItem('aceDprCap');if(c){window.ACE_DPR_CAP=+c;resize()}}catch(e){}

let grainTile=null;
function grain(){if(grainTile)return grainTile;const S=160,c=document.createElement('canvas');c.width=c.height=S;const g=c.getContext('2d'),d=g.createImageData(S,S),a=d.data;
  let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
  for(let i=0;i<S*S;i++){const n=rnd(),v=n<.5?Math.round(128-Math.pow((.5-n)*2,1.6)*70):Math.round(128+Math.pow((n-.5)*2,1.6)*70);a[i*4]=a[i*4+1]=a[i*4+2]=v;a[i*4+3]=255}
  g.putImageData(d,0,0);grainTile=c;return c}
function floorPath(g){const pts=[[-9.4,-8],[9.4,-8],[9.4,WALLZ],[-9.4,WALLZ]];g.beginPath();pts.forEach((p,i)=>{const q=P(p[0],p[1],0);i?g.lineTo(q.x,q.y):g.moveTo(q.x,q.y)});g.closePath()}
function finish(){try{if(!bgC)return;const g=bgC.getContext('2d'),night=!!(TH&&TH.night);
  g.save();g.setTransform(DPR,0,0,DPR,0,0);floorPath(g);g.clip();
  // surface grain, drawn at real device pixels
  g.save();g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='overlay';g.globalAlpha=night?.28:.3;g.fillStyle=g.createPattern(grain(),'repeat');g.fillRect(0,0,bgC.width,bgC.height);g.restore();
  // a second, larger grain in court space: the faint mottling of a rolled acrylic surface
  const far=P(0,L),near=P(0,0);
  if(!night){// day: soft sheen on the far half (sky light glancing off the surface)
    const cx=W*.58,cy=far.y+(near.y-far.y)*.18,r=Math.max(W,H)*.55;g.save();g.translate(cx,cy);g.scale(1.6,.42);
    const sh=g.createRadialGradient(0,0,0,0,0,r);sh.addColorStop(0,'rgba(255,252,240,.2)');sh.addColorStop(.5,'rgba(255,252,240,.06)');sh.addColorStop(1,'rgba(255,252,240,0)');
    g.globalCompositeOperation='soft-light';g.fillStyle=sh;g.beginPath();g.arc(0,0,r,0,7);g.fill();g.restore()}
  else{// night: the floodlights reflected in the court, long soft streaks toward the camera
    [[-6.5,L+3],[6.5,L+3],[-6.5,L*.55],[6.5,L*.55]].forEach(([x,z],i)=>{const q=P(x*.55,z,0),rr=Math.max(20,q.s*3.2);g.save();g.translate(q.x,q.y+rr*.6);g.scale(.32,1);
      const gr=g.createRadialGradient(0,0,0,0,0,rr*2.2);gr.addColorStop(0,`rgba(255,250,228,${i<2?.13:.1})`);gr.addColorStop(1,'rgba(255,250,228,0)');g.globalCompositeOperation='screen';g.fillStyle=gr;g.beginPath();g.arc(0,0,rr*2.2,0,7);g.fill();g.restore()})}
  g.restore();
  // lens falloff in the corners (whole picture, very light)
  g.save();g.setTransform(DPR,0,0,DPR,0,0);const vg=g.createRadialGradient(W/2,H*.52,Math.min(W,H)*.42,W/2,H*.52,Math.hypot(W,H)*.62);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,night?'rgba(0,2,14,.32)':'rgba(4,8,26,.22)');
  g.fillStyle=vg;g.fillRect(0,0,W,H);g.restore()}catch(e){console.warn('gfx',e)}}
const b0=buildBG;buildBG=function(){const r=b0.apply(this,arguments);finish();return r};
try{buildBG()}catch(e){}

/* frame-rate guard */
let n=0,sum=0,done=false;
const d0=draw;
draw=function(rdt){const r=d0.apply(this,arguments);
  if(!done&&LV&&LV.on&&game.phase!=='menu'&&DPR>2){if(rdt>0&&rdt<.25){n++;sum+=rdt}
    if(n>=150){done=true;if(sum/n>1/40&&!localStorage.getItem('aceGfxKeep')){window.ACE_DPR_CAP=2;try{localStorage.setItem('aceDprCap','2')}catch(e){}resize()}}}
  return r};
})();
