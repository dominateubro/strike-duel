/* ===== ACE DUEL LOCKER: levels, DRIP and gear =====
   - XP and DRIP come from playing matches (story and practice vs bots, live 1v1 and 2v2). A win pays more, and so does every
     point you take. Levels go to 30; each level pays a DRIP bonus and most unlock a piece of gear.
   - DRIP is a game-only currency for looks. It is earned by playing, never bought with real money, never cashed out, and it
     never buys anything that changes a match: gear is cosmetic only, so competitive matches stay fair.
   - 64 pieces of gear in 12 slots and 7 styles (prep, goth, creepy, funny, street, luxe, neon). Most unlock with levels;
     the STORE carries its own exclusive pieces (epic and legendary) for DRIP.
   - The LOCKER shows your player card with everything you wear; your top sets your shirt color on court, and the card
     travels with you into Story Mode. The HERO tab changes male / female and skin tone.
   Saved on the device (aceProfile). */
(function(){
const LV=window.LIVE||{};
const ASSET=window.ACE_ASSET!=null?window.ACE_ASSET:'https://cdn.jsdelivr.net/gh/dominateubro/strike-duel@ace-art/';
const G={"items": [{"id": "r_prep", "n": "Country Club Classic", "slot": "racket", "style": "prep", "r": "common", "how": ["start"]}, {"id": "r_spike", "n": "Iron Maiden", "slot": "racket", "style": "goth", "r": "rare", "how": ["lvl", 6]}, {"id": "r_chick", "n": "Rubber Chicken", "slot": "racket", "style": "funny", "r": "rare", "how": ["lvl", 9]}, {"id": "r_gold", "n": "Midas Touch", "slot": "racket", "style": "luxe", "r": "legendary", "how": ["shop", 4500]}, {"id": "r_neon", "n": "Pink Laser", "slot": "racket", "style": "neon", "r": "epic", "how": ["shop", 2600]}, {"id": "r_skull", "n": "Grave Robber", "slot": "racket", "style": "creepy", "r": "epic", "how": ["lvl", 18]}, {"id": "r_graf", "n": "Back Alley", "slot": "racket", "style": "street", "r": "common", "how": ["lvl", 3]}, {"id": "r_pan", "n": "Frying Pan", "slot": "racket", "style": "funny", "r": "epic", "how": ["shop", 1800]}, {"id": "s_white", "n": "Clean Whites", "slot": "shoes", "style": "prep", "r": "common", "how": ["start"]}, {"id": "s_goth", "n": "Chain Gang Platforms", "slot": "shoes", "style": "goth", "r": "rare", "how": ["lvl", 8]}, {"id": "s_clown", "n": "Big Top Clowns", "slot": "shoes", "style": "funny", "r": "rare", "how": ["lvl", 12]}, {"id": "s_gold", "n": "Gold Rush High-Tops", "slot": "shoes", "style": "luxe", "r": "legendary", "how": ["shop", 4000]}, {"id": "s_neon", "n": "Afterglow Runners", "slot": "shoes", "style": "neon", "r": "epic", "how": ["shop", 2200]}, {"id": "s_zombie", "n": "Zombie Grip", "slot": "shoes", "style": "creepy", "r": "epic", "how": ["lvl", 20]}, {"id": "s_red", "n": "Eastside Reds", "slot": "shoes", "style": "street", "r": "common", "how": ["lvl", 2]}, {"id": "s_banana", "n": "Banana Slips", "slot": "shoes", "style": "funny", "r": "rare", "how": ["shop", 900]}, {"id": "h_visor", "n": "Navy Prep Visor", "slot": "hat", "style": "prep", "r": "common", "how": ["lvl", 2]}, {"id": "h_lace", "n": "Bat Lace Band", "slot": "hat", "style": "goth", "r": "rare", "how": ["lvl", 7]}, {"id": "h_prop", "n": "Propeller Beanie", "slot": "hat", "style": "funny", "r": "rare", "how": ["lvl", 10]}, {"id": "h_crown", "n": "Crown Visor", "slot": "hat", "style": "luxe", "r": "legendary", "how": ["shop", 5000]}, {"id": "h_led", "n": "LED Visor", "slot": "hat", "style": "neon", "r": "epic", "how": ["shop", 2400]}, {"id": "h_horns", "n": "Devil Horns", "slot": "hat", "style": "creepy", "r": "epic", "how": ["lvl", 16]}, {"id": "h_snap", "n": "Gold Brim Snapback", "slot": "hat", "style": "street", "r": "rare", "how": ["lvl", 5]}, {"id": "h_chef", "n": "Chef’s Kiss", "slot": "hat", "style": "funny", "r": "common", "how": ["shop", 700]}, {"id": "h_bucket", "n": "Corner Store Bucket", "slot": "hat", "style": "street", "r": "common", "how": ["lvl", 4]}, {"id": "h_witch", "n": "Hex Hat", "slot": "hat", "style": "goth", "r": "epic", "how": ["lvl", 22]}, {"id": "h_cowboy", "n": "Rodeo", "slot": "hat", "style": "funny", "r": "rare", "how": ["shop", 1100]}, {"id": "h_rainbow", "n": "Rainbow Sweatband", "slot": "hat", "style": "prep", "r": "common", "how": ["start"]}, {"id": "g_aviator", "n": "Gold Aviators", "slot": "shades", "style": "luxe", "r": "epic", "how": ["shop", 2000]}, {"id": "g_heart", "n": "Heartbreakers", "slot": "shades", "style": "neon", "r": "rare", "how": ["lvl", 11]}, {"id": "g_goth", "n": "Midnight Rounds", "slot": "shades", "style": "goth", "r": "rare", "how": ["lvl", 14]}, {"id": "g_googly", "n": "Googly Eyes", "slot": "shades", "style": "funny", "r": "common", "how": ["lvl", 3]}, {"id": "n_rope", "n": "Gold Rope Chain", "slot": "necklace", "style": "luxe", "r": "epic", "how": ["lvl", 19]}, {"id": "n_spike", "n": "Spiked Choker", "slot": "necklace", "style": "goth", "r": "rare", "how": ["lvl", 9]}, {"id": "n_pearl", "n": "Pearls", "slot": "necklace", "style": "prep", "r": "rare", "how": ["lvl", 6]}, {"id": "n_ace", "n": "Diamond Ace Chain", "slot": "necklace", "style": "luxe", "r": "legendary", "how": ["shop", 6000]}, {"id": "e_hoops", "n": "Big Hoops", "slot": "earrings", "style": "street", "r": "common", "how": ["lvl", 4]}, {"id": "e_skull", "n": "Tiny Skulls", "slot": "earrings", "style": "creepy", "r": "rare", "how": ["lvl", 13]}, {"id": "e_ice", "n": "Ice Studs", "slot": "earrings", "style": "luxe", "r": "epic", "how": ["shop", 2800]}, {"id": "p_nose", "n": "Nose Hoop", "slot": "nose ring", "style": "street", "r": "common", "how": ["lvl", 5]}, {"id": "p_brow", "n": "Brow Bar", "slot": "brow ring", "style": "goth", "r": "common", "how": ["lvl", 7]}, {"id": "w_gold", "n": "Iced Gold Watch", "slot": "watch", "style": "luxe", "r": "legendary", "how": ["shop", 5500]}, {"id": "w_neon", "n": "Glow Digital", "slot": "watch", "style": "neon", "r": "rare", "how": ["lvl", 12]}, {"id": "b_spike", "n": "Spiked Cuff", "slot": "wristband", "style": "goth", "r": "rare", "how": ["lvl", 15]}, {"id": "b_terry", "n": "Terry Wristband", "slot": "wristband", "style": "prep", "r": "common", "how": ["start"]}, {"id": "a_tribal", "n": "Tattoo Band", "slot": "armband", "style": "street", "r": "rare", "how": ["lvl", 10]}, {"id": "a_snake", "n": "Gold Viper", "slot": "armband", "style": "luxe", "r": "epic", "how": ["shop", 3200]}, {"id": "a_glow", "n": "Glow Band", "slot": "armband", "style": "neon", "r": "rare", "how": ["shop", 1300]}, {"id": "t_prep", "n": "Country Club Polo", "slot": "top", "style": "prep", "r": "common", "how": ["lvl", 3]}, {"id": "t_mesh", "n": "Midnight Mesh", "slot": "top", "style": "goth", "r": "rare", "how": ["lvl", 8]}, {"id": "t_hotdog", "n": "Hot Dog", "slot": "top", "style": "funny", "r": "epic", "how": ["shop", 2100]}, {"id": "t_sequin", "n": "Sequin Showstopper", "slot": "top", "style": "luxe", "r": "legendary", "how": ["shop", 5200]}, {"id": "t_wind", "n": "Neon Windbreaker", "slot": "top", "style": "neon", "r": "epic", "how": ["shop", 2500]}, {"id": "t_bones", "n": "Rib Cage Tee", "slot": "top", "style": "creepy", "r": "rare", "how": ["lvl", 13]}, {"id": "t_hoodie", "n": "Block Hoodie", "slot": "top", "style": "street", "r": "common", "how": ["lvl", 2]}, {"id": "t_tux", "n": "Tux Tee", "slot": "top", "style": "funny", "r": "common", "how": ["lvl", 6]}, {"id": "t_varsity", "n": "Varsity Jacket", "slot": "top", "style": "prep", "r": "rare", "how": ["lvl", 11]}, {"id": "t_punk", "n": "Riot Tee", "slot": "top", "style": "goth", "r": "rare", "how": ["lvl", 17]}, {"id": "t_camo", "n": "Camo Jersey", "slot": "top", "style": "street", "r": "rare", "how": ["lvl", 14]}, {"id": "t_velvet", "n": "Velvet Don Tracksuit", "slot": "top", "style": "luxe", "r": "legendary", "how": ["shop", 4800]}, {"id": "t_glow", "n": "Glow Bones Tracksuit", "slot": "top", "style": "creepy", "r": "legendary", "how": ["lvl", 25]}, {"id": "t_hawaii", "n": "Flamingo Shirt", "slot": "top", "style": "funny", "r": "rare", "how": ["shop", 1200]}, {"id": "t_tiedye", "n": "Tie-Dye Tank", "slot": "top", "style": "neon", "r": "common", "how": ["lvl", 4]}, {"id": "t_pinstripe", "n": "Moretti Pinstripe", "slot": "top", "style": "luxe", "r": "epic", "how": ["lvl", 24]}], "court": {"t_prep": "#f4f4f4", "t_mesh": "#1a1a1f", "t_hotdog": "#e0a040", "t_sequin": "#e8b830", "t_wind": "#ff3fb0", "t_bones": "#202020", "t_hoodie": "#8a8a8a", "t_tux": "#151515", "t_varsity": "#1d2a5a", "t_punk": "#1b1b1b", "t_camo": "#4e6b35", "t_velvet": "#5a1f7a", "t_glow": "#101010", "t_hawaii": "#2bb6c8", "t_tiedye": "#ff6ad5", "t_pinstripe": "#222"}, "racket": {"r_prep": "#f2f2f2", "r_spike": "#222", "r_chick": "#ffd23a", "r_gold": "#e8b830", "r_neon": "#ff3fb0", "r_skull": "#e8dcc0", "r_graf": "#3ad0ff", "r_pan": "#333"}};const ITEMS=G.items,BY={};ITEMS.forEach(i=>BY[i.id]=i);
const SLOTS=[['top','TOPS'],['racket','RACKETS'],['shoes','SHOES'],['hat','HATS'],['shades','SHADES'],['necklace','CHAINS'],['earrings','EARRINGS'],
  ['nose ring','NOSE'],['brow ring','BROW'],['watch','WATCHES'],['wristband','WRIST'],['armband','ARM']];
const RAR={common:['#9aa3b5','COMMON'],rare:['#3aa0ff','RARE'],epic:['#b45cff','EPIC'],legendary:['#ffc93a','LEGENDARY']};
const MAXL=30,need=l=>120+l*70;// xp from level l to l+1
const KEY='aceProfile';
let P;try{P=JSON.parse(localStorage.getItem(KEY))}catch(e){}
if(!P||typeof P!=='object')P={};P.xp=P.xp||0;P.lvl=P.lvl||1;P.drip=P.drip==null?300:P.drip;P.owned=P.owned||[];P.eq=P.eq||{};P.seen=P.seen||[];
// Story rewards: these six only come from clearing a Story chapter (one each), so they're never 'already yours'
['s_red','h_snap','e_hoops','p_brow','n_rope','t_pinstripe'].forEach((id,ch)=>{const it=ITEMS.find(x=>x.id===id);if(it)it.how=['story',ch+1]});
ITEMS.forEach(i=>{if(i.how[0]==='start'&&!P.owned.includes(i.id))P.owned.push(i.id)});
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}};save();
const unlockLvl=l=>ITEMS.filter(i=>i.how[0]==='lvl'&&i.how[1]===l);
window.ACE_GEAR={profile:()=>P,items:ITEMS,eq:()=>P.eq,icon:id=>ASSET+'gear/'+id+'.webp'};

const css=document.createElement('style');css.textContent=`
#gearL{position:fixed;inset:0;z-index:55;background:radial-gradient(circle at 30% 0%,#2b1747,#0a0712 70%);font-family:Nunito,system-ui,sans-serif;color:#fff;display:flex;flex-direction:column;padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(10px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left));box-sizing:border-box}
#gearL.hide{display:none}
#gearL .top{display:flex;align-items:center;gap:10px;margin-bottom:8px}
#gearL h2{margin:0;font:clamp(22px,3.6vw,32px)/1 'Luckiest Guy',Impact,sans-serif;text-shadow:0 3px 0 #000;letter-spacing:1px}
#gearL .x{margin-left:auto;font:16px 'Luckiest Guy',Impact,sans-serif;background:rgba(255,255,255,.12);border:2px solid #fff;color:#fff;border-radius:10px;padding:8px 12px 5px;cursor:pointer}
#gearL .drip{font:16px 'Luckiest Guy',Impact,sans-serif;background:#1d1230;border:2px solid #ffc93a;color:#ffc93a;border-radius:20px;padding:6px 12px 3px}
#gearL .body{flex:1;min-height:0;display:grid;grid-template-columns:minmax(220px,32%) 1fr;gap:14px}
#gearL .card{position:relative;border:4px solid #fff;border-radius:10px;box-shadow:6px 7px 0 #000;background:#120b1d;overflow:hidden;display:flex;flex-direction:column}
#gearL .card .por{position:relative;flex:1;min-height:120px;background:#000 center 40%/cover}
#gearL .card .por::after{content:'';position:absolute;inset:0;background:linear-gradient(180deg,transparent 55%,rgba(10,7,18,.95))}
#gearL .card .wear{position:absolute;inset:6px;z-index:1;pointer-events:none;display:flex;justify-content:space-between}
#gearL .card .wear div{display:flex;flex-direction:column;gap:5px;flex-wrap:wrap;max-height:100%}
#gearL .card .wear img{width:clamp(30px,13vmin,54px);aspect-ratio:1;object-fit:contain;padding:3%;box-sizing:border-box;border-radius:50%;background:radial-gradient(circle,rgba(30,18,48,.92) 60%,rgba(30,18,48,.6));border:2px solid rgba(255,201,58,.85);filter:drop-shadow(0 3px 3px rgba(0,0,0,.7));animation:wIn .35s cubic-bezier(.2,1.6,.4,1) both}
@keyframes wIn{from{transform:scale(.3);opacity:0}}
#gearL .lv{padding:8px 10px 10px;z-index:2}
#gearL .lv b{font:20px 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px}
#gearL .bar{height:10px;border-radius:6px;background:#2b2140;border:2px solid #000;margin-top:5px;overflow:hidden}
#gearL .bar i{display:block;height:100%;background:linear-gradient(90deg,#7b5cff,#ff5ad8);width:0;transition:width .6s}
#gearL .lv small{display:block;color:#b9a8dd;font-weight:800;font-size:11px;margin-top:4px}
#gearL .side{min-height:0;display:flex;flex-direction:column}
#gearL .tabs{display:flex;gap:8px;margin-bottom:8px}
#gearL .tabs button{font:16px 'Luckiest Guy',Impact,sans-serif;padding:9px 14px 6px;border:3px solid #000;border-radius:10px;background:#2a2040;color:#fff;box-shadow:3px 4px 0 #000;cursor:pointer}
#gearL .tabs button.on{background:#ffd23a;color:#1b1b2a}
#gearL .chips{display:flex;gap:6px;overflow-x:auto;padding-bottom:6px;scrollbar-width:none}
#gearL .chips button{flex:0 0 auto;font:12px 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;padding:6px 10px 4px;border:2px solid rgba(255,255,255,.35);border-radius:14px;background:transparent;color:#ddd;cursor:pointer}
#gearL .chips button.on{background:#fff;color:#1b1b2a;border-color:#fff}
#gearL .grid{flex:1;min-height:0;overflow-y:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(112px,1fr));gap:10px;align-content:start;padding:4px 2px 10px}
#gearL .it{position:relative;border:3px solid var(--r);border-radius:12px;background:radial-gradient(circle at 50% 40%,rgba(255,255,255,.12),rgba(0,0,0,.35));padding:8px 6px 7px;text-align:center;cursor:pointer;box-shadow:0 0 0 2px #000,3px 4px 0 #000;transition:transform .12s}
#gearL .it:active{transform:scale(.96)}
#gearL .it.legendary{animation:leg 2.4s linear infinite}
@keyframes leg{0%,100%{box-shadow:0 0 0 2px #000,0 0 14px rgba(255,201,58,.55)}50%{box-shadow:0 0 0 2px #000,0 0 26px rgba(255,201,58,.95)}}
#gearL .it img{width:78%;aspect-ratio:1;object-fit:contain;filter:drop-shadow(0 4px 3px rgba(0,0,0,.6))}
#gearL .it b{display:block;font:12px/1.1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;margin-top:3px}
#gearL .it em{display:block;font:800 9px Nunito,sans-serif;letter-spacing:1.5px;color:var(--r);font-style:normal;margin-top:2px}
#gearL .it .tag{position:absolute;top:6px;right:6px;font:10px 'Luckiest Guy',Impact,sans-serif;padding:3px 6px 1px;border-radius:8px;background:#000;color:#fff}
#gearL .it.eq .tag{background:#35d07f;color:#000}
#gearL .it.lock img{filter:grayscale(1) brightness(.35)}
#gearL .it.lock .tag{background:#ff4d5e}
#gearL .it .buy{display:block;margin:5px auto 0;font:13px 'Luckiest Guy',Impact,sans-serif;padding:5px 10px 3px;border:2px solid #000;border-radius:8px;background:#ffc93a;color:#2a1400}
#gearL .it .buy.no{background:#555;color:#bbb}
#gearL .note{font-weight:800;font-size:11px;color:#a99bc8;margin:2px 0 8px;line-height:1.35}
#gearL .heroT{display:flex;gap:12px;flex-wrap:wrap;align-items:center}
#gearL .heroT button{font:18px 'Luckiest Guy',Impact,sans-serif;padding:12px 16px 9px;border:3px solid #000;border-radius:12px;background:#ffd23a;color:#1b1b2a;box-shadow:4px 5px 0 #000;cursor:pointer}
#gearToast{position:fixed;left:50%;top:18%;z-index:70;transform:translate(-50%,-30px) scale(.8);opacity:0;pointer-events:none;transition:all .35s cubic-bezier(.2,1.5,.4,1);text-align:center;font-family:Nunito,system-ui,sans-serif}
#gearToast.on{transform:translate(-50%,0) scale(1);opacity:1}
#gearToast .in{background:linear-gradient(180deg,#2b1747,#150b24);border:4px solid #ffc93a;border-radius:16px;padding:14px 22px 12px;box-shadow:0 10px 40px rgba(0,0,0,.6),0 0 30px rgba(255,201,58,.4);color:#fff}
#gearToast h3{margin:0;font:34px/1 'Luckiest Guy',Impact,sans-serif;color:#ffc93a;text-shadow:0 3px 0 #000}
#gearToast p{margin:6px 0 0;font-weight:900}
#gearToast img{width:84px;margin-top:6px;filter:drop-shadow(0 4px 4px rgba(0,0,0,.6))}
#gearPill{display:inline-block;margin-left:6px;font:12px 'Luckiest Guy',Impact,sans-serif;background:#1d1230;color:#ffc93a;border:2px solid #ffc93a;border-radius:12px;padding:3px 8px 1px;vertical-align:middle}
@media (orientation:portrait){#gearL .body{grid-template-columns:1fr;grid-template-rows:38% 1fr}}
@media (max-height:460px){#gearL .it{padding:5px 4px}#gearL .grid{grid-template-columns:repeat(auto-fill,minmax(96px,1fr))}}`;
document.head.appendChild(css);

/* where each piece sits on the player card (fractions of the portrait) */
const SPOT={};['hat','shades','earrings','nose ring','brow ring','necklace'].forEach((k,i)=>SPOT[k]=[.025,.03+i*.155]);
['top','racket','shoes','watch','wristband','armband'].forEach((k,i)=>SPOT[k]=[.805,.03+i*.155]);
const L=document.createElement('div');L.id='gearL';L.className='hide';
L.innerHTML=`<div class="top"><h2>LOCKER</h2><span class="drip"></span><button class="x">✕ CLOSE</button></div>
<div class="body"><div class="card"><div class="por"><div class="wear"></div></div><div class="lv"><b></b><div class="bar"><i></i></div><small></small></div></div>
<div class="side"><div class="tabs"><button data-t="lock" class="on">GEAR</button><button data-t="store">STORE</button><button data-t="hero">HERO</button></div>
<div class="chips"></div><div class="note"></div><div class="grid"></div></div></div>`;
document.body.appendChild(L);['pointerdown','pointerup','click'].forEach(t=>L.addEventListener(t,e=>e.stopPropagation()));
let tab='lock',slot='all';
const chips=L.querySelector('.chips');
[['all','ALL']].concat(SLOTS).forEach(([k,n])=>{const b=document.createElement('button');b.textContent=n;b.dataset.s=k;chips.appendChild(b)});
chips.onclick=e=>{const b=e.target.closest('button');if(!b)return;slot=b.dataset.s;render()};
L.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render()});
L.querySelector('.x').onclick=()=>L.classList.add('hide');
const heroP=()=>window.ACE_HERO?window.ACE_HERO.portrait():'hero_m1';
function card(){const c=L.querySelector('.card');c.querySelector('.por').style.backgroundImage=`url(${ASSET}cast/${heroP()}.webp)`;
  const w=c.querySelector('.wear');w.innerHTML='<div></div><div></div>';const col=w.children;
  Object.entries(P.eq).forEach(([s,id])=>{if(!BY[id]||!SPOT[s])return;const im=document.createElement('img');im.src=window.ACE_GEAR.icon(id);im.title=BY[id].n;
    (SPOT[s][0]<.5?col[0]:col[1]).appendChild(im)});
  let into=P.xp;const nx=need(P.lvl);c.querySelector('.lv b').textContent='LEVEL '+P.lvl+(P.lvl>=MAXL?' · MAX':'');
  c.querySelector('.bar i').style.width=(P.lvl>=MAXL?100:Math.min(100,into/nx*100))+'%';
  const nxt=ITEMS.filter(i=>i.how[0]==='lvl'&&i.how[1]>P.lvl).sort((a,b)=>a.how[1]-b.how[1])[0];
  c.querySelector('.lv small').textContent=P.lvl>=MAXL?'Every level-up item unlocked.':`${nx-into} XP to level ${P.lvl+1}`+(nxt?` · next unlock: ${nxt.n} (lvl ${nxt.how[1]})`:'');
  L.querySelector('.drip').textContent='💧 '+P.drip.toLocaleString()+' DRIP'}
function render(){L.querySelectorAll('.tabs button').forEach(b=>b.classList.toggle('on',b.dataset.t===tab));
  chips.querySelectorAll('button').forEach(b=>b.classList.toggle('on',b.dataset.s===slot));card();
  const grid=L.querySelector('.grid'),note=L.querySelector('.note');grid.innerHTML='';chips.style.display=tab==='hero'?'none':'flex';
  if(tab==='hero'){note.textContent='';grid.innerHTML=`<div class="heroT" style="grid-column:1/-1"><button>CHANGE PLAYER & SKIN TONE ▸</button><span class="note" style="margin:0">Male or female, four skin tones. Your story portrait, voice and on-court player all follow.</span></div>`;
    grid.querySelector('button').onclick=()=>window.ACE_HERO&&window.ACE_HERO.pick(()=>render(),'locker');return}
  note.textContent=tab==='store'?'Store exclusives, paid with DRIP you earn by playing. DRIP is for looks only: it is never bought with real money, never cashed out, and never used in competitive or entry-fee matches.'
    :'Unlock gear by leveling up, or grab exclusives in the STORE. Tap to wear it. Gear is looks only: no stat boosts.';
  let list=ITEMS.filter(i=>slot==='all'||i.slot===slot);
  if(tab==='store')list=list.filter(i=>i.how[0]==='shop');
  const rk={legendary:0,epic:1,rare:2,common:3};
  list.sort((a,b)=>tab==='store'?rk[a.r]-rk[b.r]||b.how[1]-a.how[1]:(P.owned.includes(b.id)-P.owned.includes(a.id))||((a.how[1]||0)-(b.how[1]||0)));
  list.forEach(i=>{const own=P.owned.includes(i.id),eq=P.eq[i.slot]===i.id,d=document.createElement('div');
    d.className='it '+i.r+(eq?' eq':'')+(!own&&tab!=='store'?' lock':'');d.style.setProperty('--r',RAR[i.r][0]);
    let tag=eq?'WEARING':own?'':i.how[0]==='lvl'?'🔒 LVL '+i.how[1]:i.how[0]==='shop'?'STORE':i.how[0]==='story'?'📖 STORY CH '+i.how[1]:'';
    d.innerHTML=`${tag?`<span class="tag">${tag}</span>`:''}<img loading="lazy" src="${window.ACE_GEAR.icon(i.id)}" alt=""><b>${i.n}</b><em>${RAR[i.r][1]} · ${i.style.toUpperCase()}</em>`+
      (tab==='store'&&!own?`<button class="buy${P.drip<i.how[1]?' no':''}">💧 ${i.how[1].toLocaleString()}</button>`:'');
    d.onclick=e=>{if(e.target.closest('.buy')){buy(i);return}if(!own){if(i.how[0]==='shop'&&tab!=='store'){tab='store';render()}return}
      if(eq)delete P.eq[i.slot];else P.eq[i.slot]=i.id;save();render();try{tick()}catch(x){}};
    grid.appendChild(d)})}
function buy(i){if(P.owned.includes(i.id))return;if(P.drip<i.how[1]){toast('NOT ENOUGH DRIP',`Need ${(i.how[1]-P.drip).toLocaleString()} more. Play matches to earn it.`);return}
  P.drip-=i.how[1];P.owned.push(i.id);P.eq[i.slot]=i.id;save();render();toast('YOURS!',i.n+' · equipped',i.id);try{cash()}catch(x){}}
const T=document.createElement('div');T.id='gearToast';T.innerHTML='<div class="in"><h3></h3><p></p><img alt="" style="display:none"></div>';document.body.appendChild(T);
let tq=[],tb=false;
function toast(h,p,id){tq.push([h,p,id]);if(!tb)nextToast()}
// rewards never pop over a story scene: they wait until it's done
function busyScreen(){const sc=document.getElementById('stScene');return!!(sc&&!sc.classList.contains('hide'))}
function nextToast(){if(tq.length&&busyScreen()){tb=true;setTimeout(nextToast,600);return}const t=tq.shift();if(!t){tb=false;return}tb=true;T.querySelector('h3').textContent=t[0];T.querySelector('p').textContent=t[1];
  const im=T.querySelector('img');if(t[2]){im.src=window.ACE_GEAR.icon(t[2]);im.style.display=''}else im.style.display='none';
  T.classList.add('on');try{tick()}catch(e){}setTimeout(()=>{T.classList.remove('on');setTimeout(nextToast,400)},2400)}
// little celebration sounds through the game's mixer
function tone(f,d,v,dl){try{if(typeof AC==='undefined'||!AC||typeof MG==='undefined'||!MG)return;const t=AC.currentTime+(dl||0),o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(g);g.connect(MG);o.start(t);o.stop(t+d+.05)}catch(e){}}
function tick(){tone(880,.08,.05)}
function cash(){[660,880,1320].forEach((f,i)=>tone(f,.16,.06,i*.07))}
function fanfare(){[523,659,784,1047].forEach((f,i)=>tone(f,.3,.07,i*.11))}

/* ---------- earning: XP and DRIP after every match against bots or people ---------- */
function award(won,pts,mode){const xp=Math.round(45+pts*7+(won?70:0)+(mode==='story'?25:0)),drip=Math.round(20+pts*3+(won?60:10));
  P.drip+=drip;P.xp+=xp;const ups=[];
  while(P.lvl<MAXL&&P.xp>=need(P.lvl)){P.xp-=need(P.lvl);P.lvl++;const bonus=100+P.lvl*20;P.drip+=bonus;const un=unlockLvl(P.lvl);un.forEach(i=>{if(!P.owned.includes(i.id))P.owned.push(i.id)});ups.push([P.lvl,bonus,un])}
  if(P.lvl>=MAXL)P.xp=Math.min(P.xp,need(MAXL));save();pill();
  setTimeout(()=>{toast(won?'+'+xp+' XP':'+'+xp+' XP',`+${drip} DRIP${won?' · WIN BONUS':''}`);cash();
    ups.forEach(([l,b,un])=>{toast('LEVEL '+l+'!',`+${b} DRIP`+(un.length?` · unlocked ${un.map(i=>i.n).join(', ')}`:''),un[0]&&un[0].id);setTimeout(fanfare,600)})},1200)}
/* ---------- Story chapter rewards: finishing a chapter the first time pays out, plus a piece of gear from that chapter ---------- */
const CHR=['s_red','h_snap','e_hoops','p_brow','n_rope','t_pinstripe'];
function chapter(i){P.chap=P.chap||[];if(P.chap.includes(i))return null;P.chap.push(i);const xp=250+i*50,drip=300+i*100,it=BY[CHR[i]];
  P.xp+=xp;P.drip+=drip;const got=it&&!P.owned.includes(it.id);if(got){P.owned.push(it.id);P.eq[it.slot]=P.eq[it.slot]||it.id}const ups=[];
  while(P.lvl<MAXL&&P.xp>=need(P.lvl)){P.xp-=need(P.lvl);P.lvl++;const bonus=100+P.lvl*20;P.drip+=bonus;const un=unlockLvl(P.lvl);un.forEach(j=>{if(!P.owned.includes(j.id))P.owned.push(j.id)});ups.push([P.lvl,bonus,un])}
  if(P.lvl>=MAXL)P.xp=Math.min(P.xp,need(MAXL));save();pill();
  toast('CHAPTER '+(i+1)+' CLEARED',`+${xp} XP · +${drip} DRIP`);cash();if(it)toast(got?'NEW GEAR!':'GEAR',it.n+(got?' · yours, in the Locker':' · already yours'),it.id);
  ups.forEach(([l,b,un])=>{toast('LEVEL '+l+'!',`+${b} DRIP`+(un.length?` · unlocked ${un.map(j=>j.n).join(', ')}`:''),un[0]&&un[0].id);setTimeout(fanfare,600)});
  return{xp,drip,item:it&&it.n}}
window.ACE_GEAR.chapter=chapter;
let wasOn=false;
setInterval(()=>{const on=!!LV.on;
  if(on&&!wasOn){// wear your top on court
    const top=P.eq.top&&G.court[P.eq.top];if(top&&typeof player!=='undefined'){player.shirt=top}}
  if(!on&&wasOn){const T2=LV.TS||{},won=T2.winner&&T2.winner===LV.myTeam,pts=(LV.log||[]).filter(e=>/^US /.test(e)).length;
    if(T2.done||T2.winner)award(!!won,pts,LV.botCfg&&LV.oppName?'story':'live')}
  wasOn=on},300);
// everything else you wear goes on your 3D player too: hat, shades, chain, earrings, piercings, watch, wristband, armband, racket, shoes
function wearAcc(){if(typeof player==='undefined')return;const a={};Object.entries(P.eq).forEach(([s,id])=>{if(s!=='top'&&BY[id])a[s]=id});
  const sig=JSON.stringify(a);if(player.__accSig!==sig){player.__accSig=sig;player.acc=a}}
setInterval(wearAcc,500);
// keep the shirt on through the match (the live module sets the kit when the match starts)
setInterval(()=>{if(LV.on&&P.eq.top&&G.court[P.eq.top]&&typeof player!=='undefined'&&player.shirt!==G.court[P.eq.top])player.shirt=G.court[P.eq.top]},1000);

/* ---------- menu: a LOCKER button under STORY MODE, and your level + DRIP on it ---------- */
function pill(){const b=document.getElementById('bLocker');if(b)b.querySelector('#gearPill').textContent='LV '+P.lvl+' · 💧'+P.drip.toLocaleString()}
(function hook(){const s=document.getElementById('bStory');if(!s||!s.onclick||s.onclick.name!=='openHub'){setTimeout(hook,300);return}
  if(!document.getElementById('bLocker')){const b=document.createElement('button');b.className='btn b1';b.id='bLocker';
    b.style.cssText='font-size:22px;padding:11px 10px 8px;background:linear-gradient(180deg,#ffc93a,#ff8a1c);color:#2a1400';
    b.innerHTML='👕 LOCKER & STORE<span id="gearPill"></span>';s.parentNode.insertBefore(b,s.nextSibling);b.onclick=()=>{try{audioInit()}catch(e){}open()};pill()}
  // the first time you open Story Mode you create your player
  const prev=s.onclick;if(prev&&!s.__hero){s.__hero=1;s.onclick=function(){if(window.ACE_HERO&&(!window.ACE_HERO.isSet()||(window.ACE_HERO.isCoach&&window.ACE_HERO.isCoach())))window.ACE_HERO.pick(()=>prev.call(s),'story');else prev.call(s)}}
  // coming back from the reload after a hero change
  let back='';try{back=sessionStorage.getItem('aceHeroBack')||'';sessionStorage.removeItem('aceHeroBack')}catch(e){}
  if(back==='story')setTimeout(()=>s.onclick&&s.onclick(),600);if(back==='locker')setTimeout(open,600)})();
function open(){tab='lock';slot='all';render();L.classList.remove('hide')}
window.ACE_GEAR.open=open;
})();
