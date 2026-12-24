/* ===== ACE DUEL HERO: who you play as =====
   Male or female, four skin tones. Your pick is saved on the device (aceHero) and used everywhere your player shows:
   - on court: the painted near-side player sheets (ace_p1 / p1b / p1s) are swapped for the female sheets when you pick
     female, and the skin on them is re-toned to your pick (the painted shading is kept, only the tone changes);
   - in Story Mode: your portrait (with its talking mouth) and your voice (story.js reads ACE_HERO);
   - the HUD corner portrait and the story VS card crop the same sheets, so they follow along.
   Loads before paint2.js so the sheets are already yours when the painted players are cut out. */
(function(){
const KEY='aceHero';
/* names Big Dave has recorded: type one of these and the announcer calls you by it */
const NAMES={"Aaliyah":"dname_000","Aaron":"dname_001","Abby":"dname_002","Adam":"dname_003","Aiden":"dname_004","Alex":"dname_005","Alexis":"dname_006","Ali":"dname_007","Alicia":"dname_008","Allison":"dname_009","Alyssa":"dname_010","Amanda":"dname_011","Amber":"dname_012","Amir":"dname_013","Amy":"dname_014","Andre":"dname_015","Andrew":"dname_016","Angel":"dname_017","Angela":"dname_018","Anna":"dname_019","Anthony":"dname_020","Ashley":"dname_021","Austin":"dname_022","Ava":"dname_023","Bella":"dname_024","Ben":"dname_025","Blake":"dname_026","Brandon":"dname_027","Brayden":"dname_028","Brian":"dname_029","Brittany":"dname_030","Brooke":"dname_031","Caleb":"dname_032","Cameron":"dname_033","Carlos":"dname_034","Carter":"dname_035","Charlie":"dname_036","Chloe":"dname_037","Chris":"dname_038","Christian":"dname_039","Cody":"dname_040","Connor":"dname_041","Daniel":"dname_042","Darius":"dname_043","David":"dname_044","Destiny":"dname_045","Devin":"dname_046","Diego":"dname_047","Dominic":"dname_048","Dylan":"dname_049","Elijah":"dname_050","Ella":"dname_051","Emily":"dname_052","Emma":"dname_053","Eric":"dname_054","Ethan":"dname_055","Eva":"dname_056","Evan":"dname_057","Gabriel":"dname_058","Gavin":"dname_059","Grace":"dname_060","Hailey":"dname_061","Hannah":"dname_062","Hunter":"dname_063","Isaac":"dname_064","Isabella":"dname_065","Jack":"dname_066","Jacob":"dname_067","Jada":"dname_068","Jake":"dname_069","James":"dname_070","Jasmine":"dname_071","Jason":"dname_072","Jayden":"dname_073","Jenna":"dname_074","Jessica":"dname_075","Joe":"dname_076","Jordan":"dname_077","Jose":"dname_078","Joseph":"dname_079","Josh":"dname_080","Joshua":"dname_081","Juan":"dname_082","Julia":"dname_083","Justin":"dname_084","Kayla":"dname_085","Kevin":"dname_086","Kyle":"dname_087","Laila":"dname_088","Lauren":"dname_089","Leah":"dname_090","Liam":"dname_091","Lily":"dname_092","Logan":"dname_093","Lucas":"dname_094","Luis":"dname_095","Luke":"dname_096","Madison":"dname_097","Malik":"dname_098","Marcus":"dname_099","Maria":"dname_100","Mason":"dname_101","Matt":"dname_102","Maya":"dname_103","Megan":"dname_104","Mia":"dname_105","Michael":"dname_106","Miguel":"dname_107","Mike":"dname_108","Morgan":"dname_109","Natalie":"dname_110","Nathan":"dname_111","Nevaeh":"dname_112","Nick":"dname_113","Noah":"dname_114","Olivia":"dname_115","Omar":"dname_116","Paige":"dname_117","Parker":"dname_118","Peyton":"dname_119","Riley":"dname_120","Rachel":"dname_121","Ryan":"dname_122","Sam":"dname_123","Samantha":"dname_124","Sara":"dname_125","Sophia":"dname_126","Steve":"dname_127","Taylor":"dname_128","Trinity":"dname_129","Tyler":"dname_130","Victoria":"dname_131","Will":"dname_132","Wyatt":"dname_133","Xavier":"dname_134","Zoe":"dname_135","Zoey":"dname_136"};
// no vulgar names: letters only after undoing leetspeak, then checked against a blocklist
const BAD=/(fuck|fuk|fck|shit|sh1t|bitch|btch|cunt|dick|cock|pussy|puss|asshole|bastard|slut|whore|hoe|fag|nigg|nigr|niga|retard|rape|penis|vagin|boob|tits|titty|cum|jizz|porn|sex|nazi|hitler|kkk|anus|dildo|wank|twat|prick|spic|chink|kike|gook|wetback|tranny|molest|pedo|incest|piss|crap|damn|douche|skank|thot|milf|horny|nude|naked|kill|murder|suicide|cocaine)/;
const norm=s=>String(s||'').toLowerCase().replace(/0/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[4@]/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t').replace(/8/g,'b').replace(/[^a-z]/g,'');
function cleanName(raw){const t=String(raw||'').replace(/[^A-Za-z' -]/g,'').replace(/\s+/g,' ').trim().slice(0,14);
  if(t.length<2)return{ok:false,why:'Type at least 2 letters.'};
  const n=norm(raw);if(BAD.test(n)||/^(ass|butt|poop|fart|pee)$/.test(n))return{ok:false,why:'Let’s pick a different name.'};
  const nice=t.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1).toLowerCase()).join(' ');
  const key=Object.keys(NAMES).find(k=>k.toLowerCase()===nice.toLowerCase().split(' ')[0]);
  return{ok:true,name:nice,clip:key?NAMES[key]:null}}
const get=()=>{try{const h=JSON.parse(localStorage.getItem(KEY));if(h&&(h.g==='m'||h.g==='f'||h.g==='c')&&h.t>=0&&h.t<4)return h}catch(e){}return null};
/* COACH: the last player you unlock. Beat all six Story chapters and you can take the old man onto the court yourself
   (quick matches, practice and online; in Story Mode you are still you). */
const coachOpen=()=>{try{const s=JSON.parse(localStorage.getItem('aceStory1'))||{},d=s.done||{};let n=0;for(let i=0;i<6;i++)if(d[i])n++;return n>=6||localStorage.getItem('aceCoachKey')==='1'}catch(e){return false}};
const nameOf=()=>{const h=get();if(h&&h.g==='c')return{ok:true,name:'Coach',clip:null};if(!h||!h.name)return null;const c=cleanName(h.name);return c.ok?c:null};
window.ACE_HERO={get:()=>get()||{g:'m',t:1},isSet:()=>!!get(),set(h,back){const was=get();try{localStorage.setItem(KEY,JSON.stringify(h))}catch(e){}SHEETS={};window.dispatchEvent(new Event('acehero'));
    // the painted court players were already cut out from the old sheets: reload once and come straight back
    if(USED&&(!was||was.g!==h.g||was.t!==h.t)){try{sessionStorage.setItem('aceHeroBack',back||'')}catch(e){}location.reload();return true}return false},
  name:()=>nameOf(),cleanName,NAMES,coachOpen,isCoach:()=>{const h=get();return!!h&&h.g==='c'},portrait:h=>{h=h||window.ACE_HERO.get();return h.g==='c'?'hoss':'hero_'+h.g+h.t},
  TONES:[['LIGHT','#f1cdb0'],['MEDIUM','#c98e62'],['BROWN','#8d5a3b'],['DARK','#5b3825']]};
// skin targets: [lit, shadow] per tone (medium keeps the painted original)
const TT=[[[246,214,190],[176,122,96]],null,[[164,108,72],[74,42,26]],[[112,72,50],[36,22,15]]];
let SHEETS={},USED=false;
function sheetFor(n,orig){const h=window.ACE_HERO.get(),k=n+h.g+h.t;if(SHEETS[k])return SHEETS[k];
  let src=h.g==='c'?orig.replace(/ace_(p1|p1b|p1s)\b/,'ace_p1c'):h.g==='f'?orig.replace(/ace_(p1|p1b|p1s)\b/,(m,a)=>({p1:'ace_p1fk',p1b:'ace_p1bfk',p1s:'ace_p1sf'})[a]):orig;
  src=src.replace(/(n=ace_p1(?:bfk|fk|sf|c|b|s)?)(?=$|&)/,'$1&v='+(window.ACE_ARTV||3));// new art versions skip old cached copies
  SHEETS[k]=new Promise(ok=>{const im=new Image();im.crossOrigin='anonymous';im.__hero=1;
    im.onload=()=>{if(h.t===1||h.g==='c'){ok(src);return}
      try{const c=document.createElement('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;const g=c.getContext('2d');g.drawImage(im,0,0);
        const d=g.getImageData(0,0,c.width,c.height),a=d.data,[lit,sh]=TT[h.t],W=c.width,Hh=c.height,N=W*Hh;
        // how much each pixel is skin: soft edges in hue and saturation so the tone change has no hard borders (no blotches)
        const sm=(v,a0,a1,b1,b0)=>v<=a0||v>=b0?0:v<a1?(v-a0)/(a1-a0):v>b1?(b0-v)/(b0-b1):1;
        const km=new Float32Array(N);
        for(let p=0,i=0;p<N;p++,i+=4){if(a[i+3]<8)continue;const r=a[i],gg=a[i+1],b=a[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);
          if(mx<40||mn>232||mx!==r)continue;const s=(mx-mn)/mx;let hue=60*(((gg-b)/(mx-mn||1))%6);if(hue<0)hue+=360;
          let k=sm(hue,1,9,40,54)*sm(s,.08,.17,.66,.8)*sm(mx,40,62,300,301);
          if(hue<15&&s>.5)k*=Math.max(0,1-(s-.5)/.08);// keep the red racket red
          km[p]=k}
        // soften the mask a little so neighbouring pixels move together
        const kb=new Float32Array(N);for(let y=1;y<Hh-1;y++)for(let x=1;x<W-1;x++){const p=y*W+x;if(!km[p]&&!km[p-1]&&!km[p+1]&&!km[p-W]&&!km[p+W])continue;
          kb[p]=(km[p]*4+km[p-1]+km[p+1]+km[p-W]+km[p+W])/8}
        for(let p=0,i=0;p<N;p++,i+=4){const k=Math.min(km[p]?1:0,kb[p])*1||0;if(!k)continue;
          const r=a[i],gg=a[i+1],b=a[i+2],lum=(.3*r+.59*gg+.11*b)/255,L=Math.min(1,Math.max(0,(lum-.14)/.7)),Lp=Math.pow(L,.85);
          for(let j=0;j<3;j++){const t=sh[j]+(lit[j]-sh[j])*Lp;a[i+j]=a[i+j]*(1-k)+t*k}}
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
function applyFig(){try{if(typeof player==='undefined')return;const h=window.ACE_HERO.get();player.long=h.g==='f';player.skin=h.g==='c'?SK[1]:SK[h.t];if(h.g==='f')player.band='#ffffff'}catch(e){}}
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
#heroPick .nm{width:100%;box-sizing:border-box;margin-top:12px;font:20px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;padding:11px 12px 8px;border:3px solid #000;border-radius:12px;background:#fff;color:#1b1b2a;box-shadow:4px 5px 0 #000;outline:none}
#heroPick .nmh{min-height:18px;margin-top:6px;font-weight:800;font-size:13px;color:#9fe3ff}#heroPick .nmh.bad{color:#ff8a96}
#heroPick .go{margin-top:16px;width:100%;font:24px/1 'Luckiest Guy',Impact,sans-serif;padding:14px 8px 11px;border:3px solid #000;border-radius:12px;background:linear-gradient(180deg,#ffd23a,#ff9f1c);color:#2a1400;box-shadow:5px 6px 0 #000;cursor:pointer}
#heroPick .tones{margin-bottom:18px}
#heroPick .g.gc.lk{opacity:.55;background:#1a1428}#heroPick .chint{min-height:16px;margin-top:6px;font-weight:800;font-size:12px;color:#ffd23a}#heroPick.coach .tones,#heroPick.coach .nm,#heroPick.coach .nmh{opacity:.35;pointer-events:none}
#heroPick{overflow-y:auto}
@media (max-height:500px){#heroPick{align-items:flex-start}#heroPick h2{font-size:26px}#heroPick p{display:none}#heroPick .lbl{margin:6px 0 4px}#heroPick .g{padding:9px 8px 7px;font-size:17px}#heroPick .t{width:40px;height:40px}#heroPick .nm{margin-top:0;padding:8px 10px 6px;font-size:17px}#heroPick .go{margin-top:8px;padding:10px 8px 8px;font-size:20px}#heroPick .por{width:min(34vw,260px)}#heroPick .box{grid-template-columns:auto 1fr}}
@media (orientation:portrait){#heroPick .box{grid-template-columns:1fr}#heroPick .por{width:min(60vw,300px);margin:0 auto}}`;
document.head.appendChild(css);
const P=document.createElement('div');P.id='heroPick';P.className='hide';
P.innerHTML=`<div class="box"><div class="por"></div><div><h2>CREATE YOUR PLAYER</h2><p>This is who walks onto the Eastside courts.</p>
  <div class="lbl">PLAYER</div><div class="row"><button class="g" data-g="m">♂ MALE</button><button class="g" data-g="f">♀ FEMALE</button><button class="g gc" data-g="c">🧢 COACH</button></div><div class="chint"></div>
  <div class="lbl">SKIN TONE</div><div class="row tones"></div>
  <div class="lbl">YOUR NAME</div><input class="nm" maxlength="14" autocomplete="off" autocapitalize="words" spellcheck="false" placeholder="Type your name"><div class="nmh"></div><button class="go">LET'S GO ▸</button></div></div>`;
document.body.appendChild(P);['pointerdown','pointerup','click'].forEach(t=>P.addEventListener(t,e=>e.stopPropagation()));
const ASSET=window.ACE_ASSET!=null?window.ACE_ASSET:'https://cdn.jsdelivr.net/gh/dominateubro/strike-duel@ace-art/';
let cur=null,done=null;const tones=P.querySelector('.tones');
window.ACE_HERO.TONES.forEach(([n,c],i)=>{const b=document.createElement('button');b.className='t';b.style.background=c;b.dataset.t=i;b.innerHTML=`<b>${n}</b>`;tones.appendChild(b)});
const nm=P.querySelector('.nm'),nmh=P.querySelector('.nmh');
function nameHint(){const v=nm.value.trim();if(!v){nmh.className='nmh';nmh.textContent='Optional. Big Dave knows 130+ names and will call yours out.';return true}
  const c=cleanName(v);nmh.className='nmh'+(c.ok?'':' bad');nmh.textContent=!c.ok?c.why:c.clip?'🎙 Big Dave will call you “'+c.name+'” out loud!':'Big Dave doesn’t have “'+c.name+'” recorded yet, so it shows on screen only.';return c.ok}
nm.addEventListener('input',nameHint);nm.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')nm.blur()});
function paint(){const cb=P.querySelector('.gc'),ok=coachOpen()&&backTo!=='story';cb.classList.toggle('lk',!ok);cb.textContent=ok?'🧢 COACH':'🔒 COACH';
  P.querySelector('.chint').textContent=backTo==='story'?'Story Mode is your story: play it as yourself.':coachOpen()?(cur.g==='c'?'The old man laces them up one more time.':''):'Beat all 6 Story chapters to unlock Coach.';
  P.classList.toggle('coach',cur.g==='c');P.querySelectorAll('.g').forEach(b=>b.classList.toggle('on',b.dataset.g===cur.g));P.querySelectorAll('.t').forEach(b=>b.classList.toggle('on',+b.dataset.t===cur.t));
  const por=P.querySelector('.por');por.style.backgroundImage=`url(${ASSET}cast/${window.ACE_HERO.portrait(cur)}.webp)`;por.style.animation='none';void por.offsetWidth;por.style.animation=''}
P.querySelectorAll('.g').forEach(b=>b.onclick=()=>{if(b.dataset.g==='c'&&(!coachOpen()||backTo==='story')){paint();return}cur.g=b.dataset.g;paint()});
tones.onclick=e=>{const b=e.target.closest('.t');if(!b)return;cur.t=+b.dataset.t;paint()};
P.querySelector('.go').onclick=()=>{if(cur.g!=='c'){if(!nameHint())return;cur.pg=cur.g}const v=nm.value.trim();cur.name=v?cleanName(v).name:'';if(v&&window.ACE_HERO.onName)try{window.ACE_HERO.onName()}catch(e){}const f=done;done=null;if(window.ACE_HERO.set(Object.assign({},cur),backTo))return;P.classList.add('hide');f&&f()};
let backTo='';
window.ACE_HERO.pick=(after,back)=>{cur=Object.assign({},window.ACE_HERO.get());if(back==='story'&&cur.g==='c')cur.g=cur.pg||'m';nm.value=cur.name||'';nameHint();done=after;backTo=back||'';paint();P.classList.remove('hide');
  // warm all eight portraits so switching is instant
  ['m','f'].forEach(g=>[0,1,2,3].forEach(t=>{const i=new Image();i.src=`${ASSET}cast/hero_${g}${t}.webp`}))};
})();
