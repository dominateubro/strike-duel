/* ===== ACE DUEL HERO: who you play as =====
   Male or female, four skin tones. Your pick is saved on the device (aceHero) and used everywhere your player shows:
   - on court: the painted near-side player sheets (ace_p1 / p1b / p1s) are swapped for the female sheets when you pick
     female, and the skin on them is re-toned to your pick (the painted shading is kept, only the tone changes);
   - in Story Mode: your portrait (with its talking mouth) and your voice (story.js reads ACE_HERO);
   - the HUD corner portrait and the story VS card crop the same sheets, so they follow along.
   Loads before paint2.js so the sheets are already yours when the painted players are cut out. */
(function(){
const KEY='aceHero';
const get=()=>{try{const h=JSON.parse(localStorage.getItem(KEY));if(h&&(h.g==='m'||h.g==='f')&&h.t>=0&&h.t<4)return h}catch(e){}return null};
window.ACE_HERO={get:()=>get()||{g:'m',t:1},isSet:()=>!!get(),set(h,back){const was=get();try{localStorage.setItem(KEY,JSON.stringify(h))}catch(e){}SHEETS={};window.dispatchEvent(new Event('acehero'));
    // the painted court players were already cut out from the old sheets: reload once and come straight back
    if(USED&&(!was||was.g!==h.g||was.t!==h.t)){try{sessionStorage.setItem('aceHeroBack',back||'')}catch(e){}location.reload();return true}return false},
  portrait:h=>'hero_'+(h||window.ACE_HERO.get()).g+(h||window.ACE_HERO.get()).t,
  TONES:[['LIGHT','#f1cdb0'],['MEDIUM','#c98e62'],['BROWN','#8d5a3b'],['DARK','#5b3825']]};
// skin targets: [lit, shadow] per tone (medium keeps the painted original)
const TT=[[[246,214,190],[176,122,96]],null,[[164,108,72],[74,42,26]],[[112,72,50],[36,22,15]]];
let SHEETS={},USED=false;
function sheetFor(n,orig){const h=window.ACE_HERO.get(),k=n+h.g+h.t;if(SHEETS[k])return SHEETS[k];
  const src=h.g==='f'?orig.replace(/ace_(p1|p1b|p1s)\b/,(m,a)=>'ace_'+a+'f'):orig;
  SHEETS[k]=new Promise(ok=>{const im=new Image();im.crossOrigin='anonymous';im.__hero=1;
    im.onload=()=>{if(h.t===1){ok(src);return}
      try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);
        const d=g.getImageData(0,0,c.width,c.height),a=d.data,[lit,sh]=TT[h.t];
        for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const r=a[i],gg=a[i+1],b=a[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);
          if(mx<55||mn>226)continue;const s=(mx-mn)/mx;if(s<.14||s>.72)continue;if(mx!==r)continue;
          let hue=60*(((gg-b)/(mx-mn))%6);if(hue<0)hue+=360;if(hue<8||hue>42)continue;if(hue<14&&s>.55)continue;// not the red racket
          const L=Math.min(1,Math.max(0,(mx/255-.28)/.7)),k=Math.min(1,(s-.14)/.1)*Math.min(1,(.72-s)/.1);
          for(let j=0;j<3;j++){const t=sh[j]+(lit[j]-sh[j])*Math.pow(L,.85);a[i+j]=a[i+j]*(1-k)+t*k}}
        g.putImageData(d,0,0);ok(c.toDataURL('image/webp',.92))}catch(e){ok(src)}};
    im.onerror=()=>ok(orig);set.call(im,src)});
  return SHEETS[k]}
const D=Object.getOwnPropertyDescriptor(HTMLImageElement.prototype,'src'),set=D.set;
Object.defineProperty(HTMLImageElement.prototype,'src',{configurable:true,get:D.get,set(v){
  const s=String(v),m=/[?&]n=ace_(p1|p1b|p1s)$/.exec(s)||/[?&]n=ace_(p1|p1b|p1s)&/.exec(s);
  if(m&&!this.__hero){USED=true;const img=this;img.__hero=1;sheetFor(m[1],s).then(u=>set.call(img,u));return}
  set.call(this,v)}});

/* ---------- the 3D player on court: body (long hair + skirt build) and skin follow your pick ---------- */
const SK=['#f8d5ba','#d8a074','#9a6440','#5e3a26'];
function applyFig(){try{if(typeof player==='undefined')return;const h=window.ACE_HERO.get();player.long=h.g==='f';player.skin=SK[h.t];if(h.g==='f')player.band='#ffffff'}catch(e){}}
applyFig();setInterval(applyFig,1500);window.addEventListener('acehero',applyFig);

/* ---------- the picker ---------- */
const css=document.createElement('style');css.textContent=`
#heroPick{position:fixed;inset:0;z-index:60;display:flex;align-items:center;justify-content:center;background:radial-gradient(circle at 50% 30%,#2a1638,#07050c 75%);font-family:Nunito,system-ui,sans-serif;color:#fff;padding:12px;box-sizing:border-box}
#heroPick.hide{display:none}
#heroPick .box{width:min(860px,100%);display:grid;grid-template-columns:minmax(150px,38%) 1fr;gap:18px;align-items:center}
#heroPick .por{position:relative;aspect-ratio:1;border:4px solid #fff;box-shadow:8px 8px 0 #000,0 0 40px rgba(155,92,255,.45);background:#000 center/cover;transform:rotate(-1.5deg);transition:background-image .2s;animation:hpIn .5s cubic-bezier(.2,1.4,.4,1)}
@keyframes hpIn{from{transform:scale(.7) rotate(-8deg);opacity:0}}
#heroPick h2{margin:0 0 4px;font:clamp(26px,4.4vw,40px)/1 'Luckiest Guy',Impact,sans-serif;text-shadow:0 4px 0 #000;letter-spacing:1px}
#heroPick p{margin:0 0 12px;color:#cdb8ff;font-weight:800;font-size:14px}
#heroPick .lbl{font:13px 'Luckiest Guy',Impact,sans-serif;letter-spacing:2px;color:#ffd23a;margin:10px 0 6px}
#heroPick .row{display:flex;gap:10px;flex-wrap:wrap}
#heroPick .g{flex:1;min-width:110px;font:20px/1 'Luckiest Guy',Impact,sans-serif;padding:13px 8px 10px;border:3px solid #000;border-radius:12px;background:#2a2040;color:#fff;box-shadow:4px 5px 0 #000;cursor:pointer}
#heroPick .g.on{background:#ffd23a;color:#1b1b2a;transform:translateY(-2px)}
#heroPick .t{width:56px;height:56px;border-radius:50%;border:4px solid #000;box-shadow:3px 4px 0 #000;cursor:pointer;position:relative}
#heroPick .t.on{outline:4px solid #ffd23a;outline-offset:2px}
#heroPick .t b{position:absolute;left:50%;top:100%;transform:translateX(-50%);margin-top:6px;font:10px 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#ddd;white-space:nowrap}
#heroPick .go{margin-top:30px;width:100%;font:24px/1 'Luckiest Guy',Impact,sans-serif;padding:14px 8px 11px;border:3px solid #000;border-radius:12px;background:linear-gradient(180deg,#ffd23a,#ff9f1c);color:#2a1400;box-shadow:5px 6px 0 #000;cursor:pointer}
@media (orientation:portrait){#heroPick .box{grid-template-columns:1fr}#heroPick .por{width:min(60vw,300px);margin:0 auto}}`;
document.head.appendChild(css);
const P=document.createElement('div');P.id='heroPick';P.className='hide';
P.innerHTML=`<div class="box"><div class="por"></div><div><h2>CREATE YOUR PLAYER</h2><p>This is who walks onto the Eastside courts.</p>
  <div class="lbl">PLAYER</div><div class="row"><button class="g" data-g="m">♂ MALE</button><button class="g" data-g="f">♀ FEMALE</button></div>
  <div class="lbl">SKIN TONE</div><div class="row tones"></div><button class="go">LET'S GO ▸</button></div></div>`;
document.body.appendChild(P);['pointerdown','pointerup','click'].forEach(t=>P.addEventListener(t,e=>e.stopPropagation()));
const ASSET=window.ACE_ASSET!=null?window.ACE_ASSET:'https://cdn.jsdelivr.net/gh/dominateubro/strike-duel@ace-art/';
let cur=null,done=null;const tones=P.querySelector('.tones');
window.ACE_HERO.TONES.forEach(([n,c],i)=>{const b=document.createElement('button');b.className='t';b.style.background=c;b.dataset.t=i;b.innerHTML=`<b>${n}</b>`;tones.appendChild(b)});
function paint(){P.querySelectorAll('.g').forEach(b=>b.classList.toggle('on',b.dataset.g===cur.g));P.querySelectorAll('.t').forEach(b=>b.classList.toggle('on',+b.dataset.t===cur.t));
  const por=P.querySelector('.por');por.style.backgroundImage=`url(${ASSET}cast/${window.ACE_HERO.portrait(cur)}.webp)`;por.style.animation='none';void por.offsetWidth;por.style.animation=''}
P.querySelectorAll('.g').forEach(b=>b.onclick=()=>{cur.g=b.dataset.g;paint()});
tones.onclick=e=>{const b=e.target.closest('.t');if(!b)return;cur.t=+b.dataset.t;paint()};
P.querySelector('.go').onclick=()=>{const f=done;done=null;if(window.ACE_HERO.set(Object.assign({},cur),backTo))return;P.classList.add('hide');f&&f()};
let backTo='';
window.ACE_HERO.pick=(after,back)=>{cur=Object.assign({},window.ACE_HERO.get());done=after;backTo=back||'';paint();P.classList.remove('hide');
  // warm all eight portraits so switching is instant
  ['m','f'].forEach(g=>[0,1,2,3].forEach(t=>{const i=new Image();i.src=`${ASSET}cast/hero_${g}${t}.webp`}))};
})();
