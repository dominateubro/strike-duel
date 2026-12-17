/* ===== ACE DUEL PLAYER PORTRAITS (Baseball Stars 2 HUD, same as Ballpark Duel) =====
   During a match a framed portrait sits in each top corner: you on the left, your opponent on the right, with the name
   under each in the navy-and-cyan arcade frame. The scoreboard sits between them. Portraits are cut from the painted
   player art (head and shoulders) and dressed in each player's kit colours. The winner of every point lights up gold,
   the loser flashes red, so you can read the match at a glance (and story mode can put a face to every rival). */
(function(){
const LV=window.LIVE;if(!LV)return;
const css=document.createElement('style');css.textContent=`
.acePor{position:fixed;top:max(8px,env(safe-area-inset-top));z-index:20;pointer-events:none;width:74px;border-radius:7px;overflow:hidden;display:none;
  background:#0a1240;border:2px solid #7fe3ff;box-shadow:inset 0 0 0 2px #0a1240,0 0 12px rgba(80,200,255,.5),0 4px 0 rgba(0,0,0,.45);transition:border-color .2s,box-shadow .2s}
.acePor.on{display:block}
.acePor canvas{position:static!important;display:block;width:100%!important;height:auto!important;aspect-ratio:1/1;background:radial-gradient(circle at 50% 35%,#2a4fb0,#0b1650 70%)}
.acePor b{display:block;font:11px/1.6 'Luckiest Guy',Impact,sans-serif;color:#ffd23a;text-align:center;letter-spacing:.05em;text-shadow:0 1px 0 #000;
  background:linear-gradient(180deg,#14205a,#070c2c);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;padding:1px 4px 0}
.acePor.l{left:max(8px,env(safe-area-inset-left))}
.acePor.r{right:calc(max(8px,env(safe-area-inset-right)) + 108px)}
.acePor.won{border-color:#ffd23a;box-shadow:inset 0 0 0 2px #0a1240,0 0 18px rgba(255,210,58,.85),0 4px 0 rgba(0,0,0,.45)}
.acePor.lost{border-color:#ff4d5e;box-shadow:inset 0 0 0 2px #0a1240,0 0 14px rgba(255,77,94,.7),0 4px 0 rgba(0,0,0,.45)}
.acePor.srv::after{content:'';position:absolute;top:5px;right:5px;width:10px;height:10px;border-radius:50%;background:#e8ff3a;box-shadow:0 0 8px #e8ff3a}
/* the scoreboard, its call strip and the booth caption make room for the portraits */
body.porOn #lvS{left:calc(max(8px,env(safe-area-inset-left)) + 84px)!important;width:min(232px,calc(100% - 270px))!important}
body.porOn #lvC{left:calc(max(8px,env(safe-area-inset-left)) + 84px)!important}
body.porOn #booth{left:calc(max(8px,env(safe-area-inset-left)) + 326px)!important;right:calc(max(8px,env(safe-area-inset-right)) + 192px)!important}
@media (orientation:portrait){.acePor{width:58px}.acePor b{font-size:9px}body.porOn #lvS{left:calc(max(8px,env(safe-area-inset-left)) + 66px)!important;width:calc(100% - 196px)!important}
  body.porOn #lvC{left:calc(max(8px,env(safe-area-inset-left)) + 66px)!important}.acePor.r{right:max(8px,env(safe-area-inset-right));top:calc(max(8px,env(safe-area-inset-top)) + 54px)}
  body.porOn #booth{left:8px!important;right:8px!important}}
@media (max-height:460px){.acePor{width:66px}}
`;document.head.appendChild(css);
const mk=(cls,name)=>{const d=document.createElement('div');d.className='acePor '+cls;d.innerHTML='<canvas width="240" height="240"></canvas><b>'+name+'</b>';document.body.appendChild(d);return d};
const pL=mk('l','YOU'),pR=mk('r','RIVAL');

/* the painted art: head and shoulders out of the player sheets (the near player is painted from behind, so his portrait
   is the over-the-shoulder look of his first swing frame; the far player faces the camera) */
const SRC={me:{n:'ace_p1',cx:.323,cy:.30,s:.13},op:{n:'ace_p2',cx:.106,cy:.225,s:.1}};
const IMG={};let kitKey={};
Object.entries(SRC).forEach(([k,v])=>{const i=new Image();i.onload=()=>{IMG[k]=i;kitKey[k]=null};i.src='/api/art?n='+v.n});
function paint(k,el,shirt){const im=IMG[k];if(!im)return;const key=shirt||'';if(kitKey[k]===key)return;kitKey[k]=key;
  const v=SRC[k],W=im.naturalWidth,H=im.naturalHeight,s=v.s*W,cv=el.querySelector('canvas'),g=cv.getContext('2d');g.clearRect(0,0,240,240);
  g.drawImage(im,v.cx*W-s/2,v.cy*H-s/2,s,s,0,0,240,240);
  // the lime kit in the art becomes this player's colour, keeping the painted shading (same rule as on court)
  if(shirt&&/^#[0-9a-f]{6}$/i.test(shirt)){try{const d=g.getImageData(0,0,240,240),a=d.data,n=parseInt(shirt.slice(1),16),kr=n>>16,kg=(n>>8)&255,kb=n&255;
    for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const r=a[i],gg=a[i+1],b=a[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(mx<28||mx-mn<mx*.3)continue;
      let hh;if(mx===gg)hh=60*((b-r)/(mx-mn))+120;else if(mx===r)hh=60*(((gg-b)/(mx-mn))%6);else hh=60*((r-gg)/(mx-mn))+240;if(hh<0)hh+=360;if(hh<68||hh>160)continue;
      const L=(.3*r+.59*gg+.11*b)/170;a[i]=Math.min(255,kr*L+Math.max(0,L-1)*90);a[i+1]=Math.min(255,kg*L+Math.max(0,L-1)*90);a[i+2]=Math.min(255,kb*L+Math.max(0,L-1)*90)}
    g.putImageData(d,0,0)}catch(e){}}
  // a soft vignette inside the frame
  const vg=g.createRadialGradient(120,110,70,120,120,170);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,10,40,.55)');g.fillStyle=vg;g.fillRect(0,0,240,240)}

/* your own corner shows your player's face (the painted portrait from the player picker), not the back of the court sprite */
const HPC={};let hpOn=null;
function heroPor(){const H=window.ACE_HERO;if(!H||!H.isSet||!H.isSet())return false;let k;try{k=H.portrait()}catch(e){return false}
  const im=HPC[k];if(!im){const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{HPC[k]=i};i.onerror=()=>{HPC[k]=-1};HPC[k]=0;i.src=(window.ACE_ASSET!=null?window.ACE_ASSET:'')+'cast/'+k+'.webp';return false}
  if(im===-1)return false;if(im===0)return true;if(hpOn===k)return true;hpOn=k;kitKey.me=null;
  // a wider crop that keeps the hair (ponytail, curls, braids), so you can tell at a glance it's your player
  const g=pL.querySelector('canvas').getContext('2d');g.clearRect(0,0,240,240);g.drawImage(im,im.naturalWidth*.06,0,im.naturalWidth*.88,im.naturalWidth*.88,0,0,240,240);
  const vg=g.createRadialGradient(120,110,70,120,120,170);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,10,40,.55)');g.fillStyle=vg;g.fillRect(0,0,240,240);return true}

/* Story Mode: the rival's own painted portrait (the same face as her scenes and her player on court) */
const PORC={};let porOn=null;
function rivalPor(){const k=window.ACE_OPP_PORT||null;if(!k){if(porOn)kitKey.op=null;porOn=null;return false}const im=PORC[k];
  if(!im){const i=new Image();i.crossOrigin='anonymous';i.onload=()=>{PORC[k]=i};i.onerror=()=>{PORC[k]=-1};PORC[k]=0;i.src=(window.ACE_ASSET!=null?window.ACE_ASSET:'')+'cast/'+k+'.webp';return false}
  if(im===-1||im===0)return im===0;if(porOn===k)return true;porOn=k;kitKey.op=null;
  const g=pR.querySelector('canvas').getContext('2d');g.clearRect(0,0,240,240);g.drawImage(im,im.naturalWidth*.18,im.naturalHeight*.12,im.naturalWidth*.64,im.naturalWidth*.64,0,0,240,240);
  const vg=g.createRadialGradient(120,110,70,120,120,170);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(5,10,40,.55)');g.fillStyle=vg;g.fillRect(0,0,240,240);return true}

/* show during matches, keep names/kits current, light up the point winner */
let logN=0,flashT=0;
function tick(){requestAnimationFrame(tick);const on=!!LV.on;document.body.classList.toggle('porOn',on);pL.classList.toggle('on',on);pR.classList.toggle('on',on);if(!on){logN=0;return}
  try{if(!heroPor())paint('me',pL,player.shirt);if(!rivalPor())paint('op',pR,opp.shirt)}catch(e){}
  const nm=((document.getElementById('lvOn')||{}).textContent||'RIVAL').replace(/\s*"[^"]*"\s*/,' ').trim();const myN=LV.myName||'YOU';
  if(pR.lastChild.textContent!==nm.toUpperCase())pR.lastChild.textContent=nm.toUpperCase();if(pL.lastChild.textContent!==myN.toUpperCase())pL.lastChild.textContent=myN.toUpperCase();
  try{const sv=LV.server&&LV.server();pL.classList.toggle('srv',!!sv&&sv.team===LV.myTeam);pR.classList.toggle('srv',!!sv&&sv.team!==LV.myTeam)}catch(e){}
  const L=LV.log||[];if(L.length<logN)logN=0;while(logN<L.length){const us=String(L[logN]).indexOf('US ')===0;logN++;
    pL.classList.remove('won','lost');pR.classList.remove('won','lost');void pL.offsetWidth;
    (us?pL:pR).classList.add('won');(us?pR:pL).classList.add('lost');clearTimeout(flashT);flashT=setTimeout(()=>{pL.classList.remove('won','lost');pR.classList.remove('won','lost')},1300)}}
requestAnimationFrame(tick);
})();
