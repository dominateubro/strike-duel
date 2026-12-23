// ===== levels and locker: a 100-level season pass of jerseys, pants, kicks, gloves, headwear, balls, auras, titles and trails (looks only) =====
(function(){
const RAR={common:{n:'Common',c:'#9fb3d9'},rare:{n:'Rare',c:'#3fa9ff'},epic:{n:'Epic',c:'#b26bff'},legendary:{n:'Legendary',c:'#ffc23d'},mythic:{n:'Mythic',c:'#ff4d8d'}};
const SLOTS=[['jersey','Jerseys'],['pants','Pants'],['shoes','Kicks'],['glove','Gloves'],['head','Headwear'],['ball','Balls'],['aura','Auras'],['trail','Trails'],['title','Titles']];
const SEASON={id:'s1',n:1,name:'Opening Night',ends:new Date('2027-03-01T06:00:00Z')};
// new bowling balls on the road
Object.assign(BALLS,{tiger:{name:'Tiger',c:['#ffd08a','#ff7a12','#3a1400'],sw:['rgba(20,8,0,.9)','rgba(20,8,0,.75)','rgba(255,220,120,.5)']},
toxic:{name:'Toxic',c:['#e2ffb8','#39e639','#062b06'],sw:['rgba(10,40,10,.85)','rgba(210,255,90,.75)','rgba(255,255,255,.45)']},
diamond:{name:'Diamond',c:['#ffffff','#9ee8ff','#2a4f8a'],sw:['rgba(255,140,230,.65)','rgba(255,255,255,.95)','rgba(120,200,255,.75)']},
blackhole:{name:'Black Hole',c:['#8a6cff','#160a33','#000000'],sw:['rgba(255,130,40,.85)','rgba(170,110,255,.75)','rgba(255,255,255,.7)']}});
const I=(id,slot,name,lvl,r,p,c,x)=>Object.assign({id,slot,name,lvl,r,p,c},x||{});
const ITEMS=[
I('j0','jersey','Lane Blue',1,'common','solid',['#2f6bff','#ffffff']),I('p0','pants','Charcoal',1,'common','solid',['#3a3d46']),I('s0','shoes','Classic Red',1,'common','solid',['#d8262b','#f4f4f4']),
I('g0','glove','Bare Hands',1,'common','none',[]),I('h0','head','No Hat',1,'common','none',[]),I('a0','aura','No Aura',1,'common','none',[]),
I('t0','title','Bowler',1,'common','title',[]),I('r0','trail','No Trail',1,'common','none',[]),
I('galaxy','ball','Galaxy',1,'common','ball',[]),I('ice','ball','Ice',1,'common','ball',[]),
// levels 2 to 20: quick and painless
I('j1','jersey','Fire Red',2,'common','solid',['#d9261f','#ffd23a'],{d:'A bold red home jersey with gold trim.'}),
I('t1','title','Rookie Roller',3,'common','title',[],{d:'Everybody starts somewhere.'}),
I('s1','shoes','Neon Kicks',4,'common','solid',['#2fe07a','#0b3d22'],{d:'Bright green kicks that pop on the approach.'}),
I('g1','glove','Pro Wrist Glove',5,'common','solid',['#1b1d24','#3a3f4c'],{d:'Black leather wrist support glove.'}),
I('r1','trail','Sky Streak',6,'common','trail',['#7fd4ff','#2f6bff'],{d:'A cool blue streak behind your ball.'}),
I('p1','pants','Denim',7,'common','denim',['#2d4a7a','#4f6fa6'],{d:'Classic washed denim.'}),
I('h1','head','Snapback',8,'rare','cap',['#e0262b','#ffffff'],{d:'A red snapback worn backwards.'}),
I('t2','title','Pin Pal',9,'common','title',[],{d:'The pins kind of like you.'}),
I('j2','jersey','Pinstripe Pro',10,'rare','pin',['#f2f4f8','#1b2a6b'],{d:'Old-school white with navy pinstripes.'}),
I('tiger','ball','Tiger',11,'rare','ball',[],{d:'Orange and black tiger stripes.'}),
I('r2','trail','Ember',12,'rare','trail',['#ffb347','#ff5a1e'],{d:'Glowing embers follow the ball.'}),
I('p2','pants','Racing Stripe',13,'rare','race',['#15161c','#ffffff','#e0262b'],{d:'Black track pants with racing seams.'}),
I('t3','title','Lane Hustler',14,'rare','title',[],{d:'Always on the approach.'}),
I('s2','shoes','Checkerboard',15,'rare','check',['#f2f2f2','#18181c'],{d:'Black and white check kicks.'}),
I('j8','jersey','Sunset Fade',16,'rare','fade',['#ff7a1e','#7a2cff','#ffffff'],{d:'Orange melting into purple.'}),
I('g4','glove','Cherry Glove',17,'rare','solid',['#d9261f','#7a0e0e'],{d:'Bright red leather.'}),
I('t4','title','Split Doctor',18,'rare','title',[],{d:'Makes house calls on the 7-10.'}),
I('p6','pants','Arctic Camo',19,'rare','camo',['#e9edf5','#9aa6bd','#5d6780'],{d:'Snow camo for cold lanes.'}),
I('j3','jersey','Flame Thrower',20,'epic','flames',['#141418','#ff6a12','#ffd23a'],{d:'Flames licking up from the hem.'}),
// levels 21 to 49
I('r3','trail','Neon Pink',21,'rare','trail',['#ff8ad8','#ff2fa8'],{d:'Hot pink neon streak.'}),
I('h4','head','Knit Beanie',22,'rare','beanie',['#3fa9ff','#ffffff'],{d:'Cozy blue knit.'}),
I('t5','title','Turkey Hunter',23,'rare','title',[],{d:'Three in a row, every time.'}),
I('s5','shoes','Tiger Kicks',24,'rare','tiger',['#ff8a1e','#141414'],{d:'Orange and black tiger stripes.'}),
I('a1','aura','Sparkle',25,'epic','aura',['#bfe9ff'],{d:'Twinkling stars follow you down the lane.'}),
I('j9','jersey','Tiger Stripe',25,'epic','tiger',['#ff8a1e','#141414','#ffffff'],{d:'Unleash the beast.'}),
I('p3','pants','Woodland Camo',26,'rare','camo',['#4a5a2e','#2c3519','#7d6a3c'],{d:'Classic woodland camo.'}),
I('t6','title','Gutter Guard',27,'rare','title',[],{d:'Nothing gets past you.'}),
I('g2','glove','Carbon Fiber',28,'epic','carbon',['#2a2d36','#0b0c10'],{d:'Woven carbon fiber with a glossy finish.'}),
I('r4','trail','Toxic',29,'epic','trail',['#c8ff5a','#20d020'],{d:'Radioactive green streak.'}),
I('j4','jersey','Thunder',30,'epic','bolt',['#141f5a','#ffd23a','#ffffff'],{d:'Navy with yellow lightning bolts.'}),
I('toxic','ball','Toxic',31,'epic','ball',[],{d:'Glowing neon green swirl.'}),
I('t7','title','Pocket Sniper',32,'epic','title',[],{d:'Right in the 1-3, every time.'}),
I('s3','shoes','Lava Steps',33,'epic','flames',['#1b0b06','#ff5a1e','#ffd23a'],{d:'Molten flames on every step.'}),
I('p7','pants','Digital Camo',34,'epic','digital',['#2b3a55','#4f6a9a','#1a2236'],{d:'Pixel camo, special ops style.'}),
I('h2','head','Champ Headband',35,'epic','band',['#ffc23d','#ffffff'],{d:'A gold headband for big moments.'}),
I('t8','title','Hambone Hero',36,'epic','title',[],{d:'Four strikes? Pass the gravy.'}),
I('j10','jersey','Paint Splatter',37,'epic','splatter',['#f2f4f8','#ff2fa8','#2fd0ff'],{d:'Looks like an art studio exploded.'}),
I('r5','trail','Lightning',38,'epic','trail',['#ffffff','#5ab8ff'],{d:'Crackling electric streak.'}),
I('g5','glove','Tiger Glove',39,'epic','tiger',['#ff8a1e','#141414'],{d:'Claws out.'}),
I('p4','pants','Nebula',40,'epic','galaxy',['#120a33','#3b1c8a','#ff5ad5'],{d:'Deep-space purple with stars.'}),
I('t9','title','Strike Merchant',41,'epic','title',[],{d:'Strikes for sale. Wholesale prices.'}),
I('s6','shoes','Galaxy Kicks',42,'epic','galaxy',['#120a33','#f4f4f4','#ff5ad5'],{d:'Walk among the stars.'}),
I('j11','jersey','Retro Hoops',43,'epic','hoops',['#0d3b2e','#ffc23d','#ffffff'],{d:'Throwback green and gold hoops.'}),
I('r6','trail','Rainbow',44,'epic','trail',['rainbow','rainbow'],{d:'Every color at once.'}),
I('h5','head','Gamer Headband',45,'epic','band',['#ff2fa8','#ffffff'],{d:'Hot pink focus mode.'}),
I('t10','title','Lane Legend',46,'epic','title',[],{d:'They talk about you at the snack bar.'}),
I('p8','pants','Sunset Fade',47,'epic','fade',['#ff7a1e','#7a2cff'],{d:'Matches the Sunset Fade jersey.'}),
I('g6','glove','Galaxy Glove',48,'epic','galaxy',['#120a33','#ffffff','#ff5ad5'],{d:'Hold the universe.'}),
I('t11','title','Ten Pin Terror',49,'epic','title',[],{d:'Pins have nightmares about you.'}),
I('j5','jersey','Galaxy',50,'legendary','galaxy',['#120a33','#ffffff','#ff5ad5'],{d:'A swirling galaxy jersey with a glowing nebula.'}),
I('a2','aura','Flame Aura',50,'legendary','aura',['#ff7a1e'],{d:'You bowl on fire. Literally.'}),
// levels 51 to 79
I('r7','trail','Comet',51,'legendary','trail',['#ffffff','#ffd23a'],{d:'A blazing white-gold comet tail.'}),
I('s7','shoes','Carbon Kicks',52,'legendary','carbon',['#2a2d36','#0b0c10'],{d:'Stealth carbon fiber.'}),
I('t12','title','Seven-Ten Slayer',53,'legendary','title',[],{d:'You picked it up. Respect.'}),
I('p9','pants','Lava Pants',54,'legendary','flames',['#1b0b06','#ff5a1e','#ffd23a'],{d:'Flames climbing up both legs.'}),
I('g3','glove','Holo Glove',55,'legendary','holo',['#d9e6ff'],{d:'Rainbow holographic finish.'}),
I('diamond','ball','Diamond',56,'legendary','ball',[],{d:'Crystal clear with pink and cyan fire.'}),
I('t13','title','The Closer',57,'legendary','title',[],{d:'Tenth frame? Lights out.'}),
I('j12','jersey','Holo',58,'legendary','holo',['#e9eef8','#ffffff'],{d:'Shifts through every color as you move.'}),
I('h6','head','Gold Snapback',59,'legendary','cap',['#ffc23d','#141414'],{d:'Solid gold, worn backwards.'}),
I('r8','trail','Inferno',60,'legendary','trail',['#ffd23a','#ff2a00'],{d:'A roaring fire trail.'}),
I('p5','pants','Gold Trim',61,'legendary','race',['#0e0e12','#ffc23d','#fff1b8'],{d:'Black pants with gold racing seams.'}),
I('t14','title','Perfect Game Prophet',62,'legendary','title',[],{d:'You can see 300 coming.'}),
I('s4','shoes','Holo Kicks',63,'legendary','holo',['#e9eef8','#f4f4f4'],{d:'Shoes that shift through every color.'}),
I('j13','jersey','Carbon Ops',64,'legendary','carbon',['#2a2d36','#0b0c10','#ff3b3b'],{d:'Tactical carbon weave.'}),
I('a3','aura','Storm Aura',65,'legendary','aura',['#7fd4ff'],{d:'Lightning crackles around you.'}),
I('t15','title','King of the Lanes',66,'legendary','title',[],{d:'Bow down.'}),
I('g7','glove','Gold Glove',67,'legendary','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'Every ball you touch turns to gold.'}),
I('p10','pants','Holo Pants',68,'legendary','holo',['#e9eef8'],{d:'Rainbow holographic legs.'}),
I('r9','trail','Galaxy',69,'legendary','trail',['#ff5ad5','#7a5cff'],{d:'A swirl of stardust.'}),
I('j14','jersey','Volcano',70,'legendary','flames',['#1b0505','#ff2a00','#ffd23a'],{d:'Erupting from the waist up.'}),
I('h3','head','Gold Crown',71,'legendary','crown',['#ffc23d'],{d:'Bowling royalty.'}),
I('t16','title','Bowling Royalty',72,'legendary','title',[],{d:'Crown not included. Wait, it is.'}),
I('s8','shoes','Gold Kicks',73,'legendary','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'Solid gold sneakers.'}),
I('p11','pants','Black Ice',74,'legendary','carbon',['#1a2a44','#0a0f1c'],{d:'Frozen carbon weave.'}),
I('j6','jersey','Dragon Scale',75,'mythic','scales',['#0d5c3a','#2fe07a','#ffd23a'],{d:'Emerald dragon scales with a gold sheen.'}),
I('blackhole','ball','Black Hole',75,'mythic','ball',[],{d:'Swallows pins. Bends light.'}),
// levels 76 to 100: the long climb
I('r10','trail','Dragon Fire',76,'legendary','trail',['#2fe07a','#ffd23a'],{d:'Green dragon flames.'}),
I('t17','title','Pin Destroyer',77,'legendary','title',[],{d:'Leaves nothing standing.'}),
I('g8','glove','Dragon Glove',78,'legendary','scales',['#0d5c3a','#2fe07a','#ffd23a'],{d:'Scaled and gold-edged.'}),
I('s9','shoes','Dragon Kicks',79,'legendary','scales',['#0d5c3a','#2fe07a','#ffd23a'],{d:'Every step leaves a scorch mark.'}),
I('a5','aura','Galaxy Aura',80,'mythic','aura',['#ff5ad5'],{d:'Planets and stars orbit you.'}),
I('t18','title','Untouchable',81,'legendary','title',[],{d:'Good luck catching up.'}),
I('p12','pants','Dragon Scale',82,'legendary','scales',['#0d5c3a','#2fe07a','#ffd23a'],{d:'Matches the Dragon Scale jersey.'}),
I('j15','jersey','Royal Pinstripe',83,'legendary','pin',['#0e0e12','#ffc23d','#ffc23d'],{d:'Black with gold pinstripes.'}),
I('r11','trail','Gold Rush',84,'legendary','trail',['#fff4c2','#ffc23d'],{d:'A trail of pure gold.'}),
I('h7','head','Halo',85,'mythic','halo',['#fff4c2'],{d:'A glowing halo. Angelic form.'}),
I('t19','title','Hall of Famer',86,'legendary','title',[],{d:'They are clearing a spot on the wall.'}),
I('s10','shoes','Midas Kicks',87,'mythic','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'The Midas set, part one.'}),
I('g9','glove','Midas Glove',88,'mythic','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'The Midas set, part two.'}),
I('p13','pants','Midas Pants',89,'mythic','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'The Midas set, part three.'}),
I('j16','jersey','Neon Nights',90,'mythic','holo',['#141418','#ffffff'],{d:'Glowing neon on black.'}),
I('t20','title','The GOAT',91,'mythic','title',[],{d:'Greatest of all time. Allegedly.'}),
I('r12','trail','Event Horizon',92,'mythic','trail',['#ff8a1e','#160a33'],{d:'Light bends behind your ball.'}),
I('s11','shoes','Neon Night Kicks',93,'mythic','holo',['#141418','#f4f4f4'],{d:'Glow-in-the-dark holo kicks.'}),
I('h8','head','Diamond Crown',94,'mythic','crown',['#9ee8ff'],{d:'Ice-cold royalty.'}),
I('t21','title','Mr. 300',95,'mythic','title',[],{d:'Perfect is the standard.'}),
I('p14','pants','Neon Night Pants',96,'mythic','holo',['#141418'],{d:'Neon Nights set.'}),
I('g10','glove','Neon Night Glove',97,'mythic','holo',['#141418'],{d:'Neon Nights set.'}),
I('r13','trail','Golden Glory',98,'mythic','trail',['#fff4c2','#ffd23a'],{d:'Sparkling gold glitter trail.'}),
I('t22','title','Season One Champion',99,'mythic','title',[],{d:'You finished Season 1. Legend.'}),
I('j7','jersey','Hall of Fame Gold',100,'mythic','gold',['#ffd65a','#7a4d00','#fff4c2'],{d:'Solid gold. Only for level 100 legends.'}),
I('a4','aura','Golden Glory',100,'mythic','aura',['#ffd23a'],{d:'A golden glow and rising glitter.'})];
const BYID=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
// level curve: early levels come quickly, the top of the road takes real grinding
const need=L=>L<20?100+8*(L-1):380+7*(L-20),MAXL=100;
function lvlOf(xp){let L=1;while(L<MAXL&&xp>=need(L)){xp-=need(L);L++;}return {L,into:xp,next:L<MAXL?need(L):0};}
const get=(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v);}catch(e){return d;}},put=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));}catch(e){}};
// season XP: each season starts at level 1; anything unlocked is kept forever
let XP=get('sd-'+SEASON.id+'-xp',null);if(XP==null){XP=get('sd-xp',0);}const OWN=new Set(get('sd-owned',[]));
const DEF={jersey:'j0',pants:'p0',shoes:'s0',glove:'g0',head:'h0',aura:'a0',title:'t0',trail:'r0'};let EQ=Object.assign({},DEF,get('sd-gear',{}));let PV=null;
const level=()=>lvlOf(XP).L,owned=it=>it.lvl<=level()||OWN.has(it.id);
function keep(){let ch=0;for(const it of ITEMS)if(it.lvl>1&&it.lvl<=level()&&!OWN.has(it.id)){OWN.add(it.id);ch=1;}if(ch)put('sd-owned',[...OWN]);}keep();
for(const k of Object.keys(DEF))if(!BYID[EQ[k]]||!owned(BYID[EQ[k]]))EQ[k]=DEF[k];
// balls on the road unlock by level and also show up in the title-screen ball picker
function syncBalls(){keep();for(const it of ITEMS)if(it.slot==='ball'&&it.lvl>1){UNL[it.id]={t:'Level '+it.lvl};if(owned(it))try{unlock(it.id);}catch(e){}}try{renderChips();}catch(e){}}
syncBalls();
window.__gear=()=>{const g={};for(const k of Object.keys(DEF))g[k]=BYID[(PV&&PV[k])||EQ[k]];g.ball=(PV&&PV.ball)||ballSkin;return g;};
window.OUTFIT={shirt:'#2f6bff',shirt2:'#ffffff',pants:'#3a3d46',shoes:'#d8262b',sole:'#f4f4f4',skin:'#e0ac85',hair:'#2a1a0e'};
// ---------- pattern engine ----------
const hx=s=>{const n=parseInt((s||'#888888').slice(1),16);return [n>>16&255,n>>8&255,n&255];};
const mix=(a,b,t)=>[a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t];
const hsh=(x,y)=>{let n=(x*374761393+y*668265263)|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967295;};
const vn=(x,y)=>{const xi=Math.floor(x),yi=Math.floor(y),fx=x-xi,fy=y-yi,u=fx*fx*(3-2*fx),v=fy*fy*(3-2*fy),a=hsh(xi,yi),b=hsh(xi+1,yi),c=hsh(xi,yi+1),d=hsh(xi+1,yi+1);return a+(b-a)*u+(c-a)*v+(a-b-c+d)*u*v;};
const fbm=(x,y)=>vn(x,y)*0.5+vn(x*2.1+7,y*2.1+3)*0.3+vn(x*4.3+1,y*4.3+9)*0.2;
const hue=(h,s,l)=>{const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),f=n=>l-a*Math.max(-1,Math.min(k(n)-3,9-k(n),1));return [f(0)*255,f(8)*255,f(4)*255];};
// x,y in garment units (1 unit = 1% of body height), yr 0..1 down the garment, ed = distance to the garment's outer edge in units
function pat(it,x,y,yr,ed){const C=it.c.map(hx),A=C[0],B=C[1]||A,D=C[2]||B;switch(it.p){
case 'pin':return Math.abs(((x%3.4)+3.4)%3.4-1.7)<0.28?B:A;
case 'denim':{const tw=((x+y)%1.1+1.1)%1.1<0.35?0.22:0;return mix(mix(A,B,tw),[255,255,255],(fbm(x*0.4,y*0.08)-0.5)*0.25);}
case 'race':return ed<1.3?B:ed<1.8?D:A;
case 'flames':{const f=yr*1.35+(fbm(x*0.32,y*0.14+1)-0.5)*1.0;return f>1.12?D:f>0.92?mix(B,D,(f-0.92)/0.2):f>0.8?mix(A,B,(f-0.8)/0.12):A;}
case 'camo':{const n=fbm(x*0.16,y*0.16);return n<0.42?A:n<0.56?B:D;}
case 'check':return ((Math.floor(x/2.4)+Math.floor(y/2.4))&1)?A:B;
case 'carbon':{const cx=((x%1.3)+1.3)%1.3/1.3,cy=((y%1.3)+1.3)%1.3/1.3,c=(Math.floor(x/1.3)+Math.floor(y/1.3))&1;return mix(A,B,(c?cx:cy)*0.75);}
case 'bolt':{let m=0;for(let k=0;k<3;k++){const bx=-12+k*12+Math.abs(((y*0.2+k*1.7)%2+2)%2-1)*5-2.5,d=Math.abs(x-bx);if(d<0.55)m=Math.max(m,1);else if(d<1.6)m=Math.max(m,0.35*(1.6-d));}return m>=1?D:mix(A,B,m);}
case 'galaxy':{const n=fbm(x*0.07+3,y*0.07),neb=Math.pow(fbm(x*0.13+11,y*0.13+5),2.2);let c=mix(A,[A[0]*1.8+20,A[1]*1.6+10,A[2]*1.6+40],n);c=mix(c,D,Math.min(1,neb*1.5));if(hsh(Math.floor(x*2.2),Math.floor(y*2.2))>0.982)c=[255,255,255];return c;}
case 'gold':{const t=0.5+0.5*Math.sin((x*0.45+y*0.95)*0.32)+(fbm(x*0.6,y*0.05)-0.5)*0.4;return mix(B,t>0.82?D:A,Math.max(0,Math.min(1,t)));}
case 'holo':{const hc=hue(((x*7+y*5)%360+360)%360,0.75,0.62);return mix(hc,A,0.25);}
case 'scales':{const r=Math.floor(y/2.4),off=(r&1)*1.7,u=(((x+off)%3.4)+3.4)%3.4/3.4,v=((y%2.4)+2.4)%2.4/2.4,e=Math.hypot(u-0.5,v*0.9);return e>0.5?D:mix(B,A,v);}
case 'tiger':{const s2=Math.sin(y*0.42+fbm(x*0.18,y*0.05)*6+Math.abs(x)*0.12);return s2>0.55?B:A;}
case 'digital':{const n=fbm(Math.floor(x/1.6)*0.32,Math.floor(y/1.6)*0.32);return n<0.42?A:n<0.56?B:D;}
case 'hoops':{const r=((y%7)+7)%7;return r<1.6?B:r<2.1?D:A;}
case 'fade':return mix(A,B,Math.max(0,Math.min(1,yr*1.15-0.05)));
case 'splatter':{let c=A;for(let k=0;k<3;k++){const n=fbm(x*0.22+k*17,y*0.22+k*31);if(n>0.66)c=k%2?D:B;}if(hsh(Math.floor(x*1.3),Math.floor(y*1.3))>0.992)c=B;return c;}
default:return A;}}
// ---------- paint the painted sprite: find each garment by colour, then lay the reward's pattern over the original shading ----------
const H3=(r,g,b)=>{r/=255;g/=255;b/=255;const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;if(mx!==mn){const d=mx-mn;s=l>0.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60;}return [h,s,l];};
function classify(f){if(f.cls)return f.cls;const w=f.w,h=f.h,src=f.c.getContext('2d').getImageData(0,0,w,h).data,N=w*h,cl=new Uint8Array(N),L=new Float32Array(N);
const red=new Uint8Array(N),blu=new Uint8Array(N);
for(let i=0;i<N;i++){const a=src[i*4+3];if(a<30)continue;const [hh,s,l]=H3(src[i*4],src[i*4+1],src[i*4+2]);L[i]=l;
if(hh>195&&hh<252&&s>0.33&&l>0.12&&l<0.74)cl[i]=1,blu[i]=1;else if(hh>190&&hh<255&&l>=0.74&&i<N*0.62)cl[i]=2;else if((hh>342||hh<16)&&s>0.42&&l>0.12&&l<0.8&&i>=N*0.7)cl[i]=4,red[i]=1;else if(hh>255&&hh<320&&s>0.22&&l>0.08)cl[i]=6;
else if(hh>4&&hh<48&&s>0.18&&l>0.24&&l<0.9&&s<0.85)cl[i]=9;else if(hh>8&&hh<55&&s>0.15&&l>=0.05&&l<=0.26)cl[i]=8;}
const near=(m,R)=>{const o=new Uint8Array(N);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(m[y*w+x])for(let dy=-R;dy<=R;dy+=1)for(let dx=-R;dx<=R;dx+=R){const xx=x+dx,yy=y+dy;if(xx>=0&&yy>=0&&xx<w&&yy<h)o[yy*w+xx]=1;}return o;};
const nb=near(blu,Math.max(3,Math.round(h*0.02))),nr=near(red,Math.max(3,Math.round(h*0.012)));
let hairTop=h,hx0=w,hx1=0,hsum=0,hn=0;
for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x;if(src[i*4+3]<30||cl[i])continue;const [hh,s,l]=H3(src[i*4],src[i*4+1],src[i*4+2]);
if(s<0.22&&l>0.7){if(nb[i]&&y<h*0.62)cl[i]=2;else if(nr[i]&&y>h*0.72)cl[i]=5;}
else if(s<0.2&&l>0.1&&l<0.62&&y>h*0.32&&!nr[i])cl[i]=3;}
for(let y=0;y<h*0.45;y++)for(let x=0;x<w;x++){const i=y*w+x;if(cl[i]===8){if(y<hairTop)hairTop=y;hx0=Math.min(hx0,x);hx1=Math.max(hx1,x);hsum+=x;hn++;}}
let hairBot=hairTop;for(let y=hairTop;y<h*0.45;y++)for(let x=hx0;x<=hx1;x++)if(cl[y*w+x]===8)hairBot=y;
const head={x:hn?hsum/hn:w/2,y:hairTop,w:Math.max(4,hx1-hx0),h:Math.max(4,hairBot-hairTop)};
for(let i=0;i<N;i++)if(cl[i]===8&&(Math.floor(i/w)>head.y+head.h*1.4))cl[i]=0;
// the bowling hand: on the ball while holding it, otherwise the throwing hand at the end of the arm
let hand=null;const cxT=f.sx*w;
if(f.ball)hand=[f.ball[0]*w,f.ball[1]*h];else{let top=null,bot=null;for(let y=0;y<h;y++)for(let x=Math.round(cxT);x<w;x++){if(cl[y*w+x]!==9)continue;if(!top)top=[x,y];bot=[x,y];}hand=top&&top[1]<head.y+head.h*0.2?top:bot;}
const R=h*0.085;if(hand)for(let y=Math.max(0,Math.round(hand[1]-R));y<Math.min(h,hand[1]+R);y++)for(let x=Math.max(0,Math.round(hand[0]-R));x<Math.min(w,hand[0]+R);x++){const i=y*w+x;if(cl[i]===9&&Math.hypot(x-hand[0],y-hand[1])<R)cl[i]=7;}
// reference brightness of each garment, so patterns keep the painted folds and shading
const ref=new Float32Array(10),cnt=new Float32Array(10);for(let i=0;i<N;i++)if(cl[i]){ref[cl[i]]+=L[i];cnt[cl[i]]++;}for(let k=0;k<10;k++)ref[k]=cnt[k]?ref[k]/cnt[k]:0.5;
// outer edges of the pants, row by row, for seam stripes
const pl=new Int16Array(h).fill(-1),pr=new Int16Array(h).fill(-1);for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(cl[y*w+x]===3){if(pl[y]<0)pl[y]=x;pr[y]=x;}
const ext=k=>{let y0=h,y1=0;for(let i=0;i<N;i++)if(cl[i]===k){const y=Math.floor(i/w);if(y<y0)y0=y;if(y>y1)y1=y;}return [y0,Math.max(y0+1,y1)];};
f.cls={cl,L,ref,head,hand,pl,pr,ext:{1:ext(1),3:ext(3),4:ext(4),7:ext(7)}};return f.cls;}
window.__headOf=f=>{try{const C=classify(f);const hb=hairBox(f,C,C.head);return hb?{x:hb.x,y:hb.y+hb.h*0.08,w:hb.w,h:hb.h}:C.head;}catch(e){return null;}};
// the real outline of the hair (the classifier's head box also takes in the shoulders), so hats fit the head
function hairBox(f,C,head){if(f.hb!==undefined)return f.hb;const w=f.w,H=f.h,cl=C.cl;const Y=Math.floor(H*0.5),rc=new Int32Array(Y),rs=new Float64Array(Y);for(let y=0;y<Y;y++)for(let x=0;x<w;x++)if(cl[y*w+x]===8){rc[y]++;rs[y]+=x;}
// hair rows are wide; a shaded hand or ball overhead only gives a few dark pixels a row
let best=0,by=-1;for(let y=0;y<Y;y++){let n=0;for(let d=0;d<H*0.04&&y+d<Y;d++)n+=rc[y+d];if(n>best){best=n;by=y;}}
if(by<0||best<30)return f.hb=null;let ytop=by;const thr=Math.max(2,0.15*Math.max(...rc.slice(by,Math.min(Y,by+Math.ceil(H*0.04)))));while(ytop>0&&rc[ytop-1]>=thr)ytop--;
let sx=0,sn=0;for(let y=by;y<Math.min(Y,by+H*0.04);y++){sx+=rs[y];sn+=rc[y];}const mx=sx/Math.max(1,sn);
const R=H*0.065,xs=[],hy=[];for(let y=ytop;y<Math.min(H,ytop+H*0.1);y++)for(let x=Math.max(0,Math.floor(mx-R));x<Math.min(w,mx+R);x++){const k=cl[y*w+x];if(k===8||k===9)xs.push(x);if(k===8)hy.push(y);}
if(xs.length<20)return f.hb=null;xs.sort((a,b)=>a-b);hy.sort((a,b)=>a-b);const q=(A,t)=>A[Math.floor(t*(A.length-1))];
const x0=q(xs,0.04),x1=q(xs,0.96),yb=q(hy,0.85);return f.hb={x:(x0+x1)/2,w:Math.max(6,x1-x0),y:ytop,h:Math.max(4,yb-ytop)};}
function drawBeanie(g,hb,c0,c1){const cx=hb.x,hw=hb.w*0.58,top=hb.y-hb.h*0.22,base=hb.y+hb.h*0.78,lw=Math.max(1.2,hw*0.07),C=hx(c0);
const dk=`rgb(${C.map(v=>Math.round(v*0.55)).join(',')})`,lt=`rgb(${C.map(v=>Math.min(255,Math.round(v*1.2+30))).join(',')})`;g.save();
g.beginPath();g.moveTo(cx-hw,base);g.bezierCurveTo(cx-hw*1.02,top-hb.h*0.05,cx+hw*1.02,top-hb.h*0.05,cx+hw,base);g.closePath();
const gr=g.createRadialGradient(cx-hw*0.3,top+hb.h*0.25,hw*0.1,cx,base,hw*1.3);gr.addColorStop(0,lt);gr.addColorStop(0.6,c0);gr.addColorStop(1,dk);g.fillStyle=gr;g.fill();
g.save();g.clip();g.strokeStyle='rgba(0,0,0,.22)';g.lineWidth=Math.max(0.7,hw*0.05);for(let i=-5;i<=5;i++){g.beginPath();g.moveTo(cx+i*hw*0.18,top-hb.h*0.1);g.lineTo(cx+i*hw*0.2,base);g.stroke();}
const cuff=hb.h*0.32;g.fillStyle=c1&&c1!=='#ffffff'?c1:dk;g.fillRect(cx-hw*1.1,base-cuff,hw*2.2,cuff);g.strokeStyle='rgba(0,0,0,.3)';for(let i=-6;i<=6;i++){g.beginPath();g.moveTo(cx+i*hw*0.16,base-cuff);g.lineTo(cx+i*hw*0.16,base);g.stroke();}g.restore();
g.beginPath();g.moveTo(cx-hw,base);g.bezierCurveTo(cx-hw*1.02,top-hb.h*0.05,cx+hw*1.02,top-hb.h*0.05,cx+hw,base);g.closePath();g.strokeStyle='#120a06';g.lineWidth=lw;g.stroke();
g.beginPath();g.arc(cx,top+hb.h*0.02,hw*0.22,0,Math.PI*2);g.fillStyle=c1||'#fff';g.fill();g.strokeStyle='#120a06';g.lineWidth=lw*0.6;g.stroke();g.restore();}
function drawCap(g,hb,c0,c1){const cx=hb.x,hw=hb.w*0.66,top=hb.y-hb.h*0.16,dh=hb.h*0.72,base=top+dh,lw=Math.max(1.2,hw*0.07);
const C=hx(c0),dk=`rgb(${C.map(v=>Math.round(v*0.55)).join(',')})`,lt=`rgb(${C.map(v=>Math.min(255,Math.round(v*1.25+30))).join(',')})`;
g.save();g.lineJoin='round';
// dome
g.beginPath();g.moveTo(cx-hw,base);g.bezierCurveTo(cx-hw,top-dh*0.15,cx+hw,top-dh*0.15,cx+hw,base);g.quadraticCurveTo(cx,base+dh*0.16,cx-hw,base);g.closePath();
const gr=g.createRadialGradient(cx-hw*0.35,top+dh*0.2,hw*0.08,cx,base,hw*1.25);gr.addColorStop(0,lt);gr.addColorStop(0.55,c0);gr.addColorStop(1,dk);g.fillStyle=gr;g.fill();
g.strokeStyle='#120a06';g.lineWidth=lw;g.stroke();
// panel seams
g.save();g.clip();g.strokeStyle='rgba(0,0,0,.35)';g.lineWidth=Math.max(0.8,lw*0.45);for(const t of [-0.55,0,0.55]){g.beginPath();g.moveTo(cx,top+dh*0.06);g.quadraticCurveTo(cx+hw*t*0.9,top+dh*0.35,cx+hw*t,base+dh*0.1);g.stroke();}
// strap opening at the back: hair shows through
g.beginPath();g.ellipse(cx,base+dh*0.05,hw*0.3,dh*0.42,0,Math.PI,0);g.closePath();g.fillStyle='#2a1a10';g.fill();g.strokeStyle='#120a06';g.lineWidth=lw*0.7;g.stroke();
// adjustable strap with snaps
g.fillStyle=c1;g.fillRect(cx-hw*0.34,base-dh*0.12,hw*0.68,dh*0.17);g.strokeRect(cx-hw*0.34,base-dh*0.12,hw*0.68,dh*0.17);
g.fillStyle='#120a06';for(let i=-2;i<=2;i++){g.beginPath();g.arc(cx+i*hw*0.12,base-dh*0.035,Math.max(0.6,hw*0.025),0,Math.PI*2);g.fill();}
g.restore();
// sweatband edge + button on top
g.strokeStyle=dk;g.lineWidth=lw*0.9;g.beginPath();g.moveTo(cx-hw*0.97,base);g.quadraticCurveTo(cx,base+dh*0.15,cx+hw*0.97,base);g.stroke();
g.beginPath();g.arc(cx,top+dh*0.04,Math.max(1,hw*0.075),0,Math.PI*2);g.fillStyle=c0;g.fill();g.strokeStyle='#120a06';g.lineWidth=lw*0.6;g.stroke();
g.restore();}
function paintFrame(f,G){G=G||window.__gear();if(G.jersey.id==='j0'&&G.pants.id==='p0'&&G.shoes.id==='s0'&&G.glove.id==='g0'&&G.head.id==='h0'&&G.ball==='galaxy')return f.c;const key=[G.jersey.id,G.pants.id,G.shoes.id,G.glove.id,G.head.id,G.ball].join('|');f.tint=f.tint||{};if(f.tint[key])return f.tint[key];
const C=classify(f),w=f.w,h=f.h,c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.drawImage(f.c,0,0);const d=g.getImageData(0,0,w,h),a=d.data,u=100/h,cx=f.sx*w;
const B=BALLS[G.ball]||BALLS.galaxy,bh=H3(...hx(B.c[1]));const head=C.head;const hbB=(G.head.p==='band'&&hairBox(f,C,head))||head;
const shade=(col,l,k)=>{const s=Math.max(0.22,Math.min(1.45,l/(C.ref[k]||0.5)));const hi=Math.max(0,s-1)*0.6;return [Math.min(255,col[0]*s+255*hi*0.25),Math.min(255,col[1]*s+255*hi*0.25),Math.min(255,col[2]*s+255*hi*0.25)];};
const keep={1:G.jersey.id==='j0',2:G.jersey.id==='j0',3:G.pants.id==='p0',4:G.shoes.id==='s0',5:G.shoes.id==='s0',6:G.ball==='galaxy',7:G.glove.id==='g0',8:G.head.p!=='band',9:G.head.p!=='band'};
for(let i=0;i<w*h;i++){const k=C.cl[i];if(!k||keep[k])continue;const x=i%w,y=(i/w)|0,X=(x-cx)*u,Y=y*u,l=C.L[i];let col=null,kk=k;
if(k===1){const e=C.ext[1];col=pat(G.jersey,X,Y,(y-e[0])/(e[1]-e[0]),99);}
else if(k===2){col=hx(G.jersey.c[1]);if(G.jersey.p==='gold')col=hx(G.jersey.c[2]);}
else if(k===3){const e=C.ext[3],ed=Math.min(x-C.pl[y],C.pr[y]-x)*u;col=pat(G.pants,X,Y,(y-e[0])/(e[1]-e[0]),ed);}
else if(k===4){const e=C.ext[4];col=pat(G.shoes,X,Y,(y-e[0])/(e[1]-e[0]),99);}
else if(k===5){if(G.shoes.c[1]&&G.shoes.p!=='check')col=hx(G.shoes.c[1]);}
else if(k===6){const [hh,s]=H3(a[i*4],a[i*4+1],a[i*4+2]);const t=hue(bh[0],Math.min(1,bh[1]*1.05),Math.max(0.05,Math.min(0.92,l*(0.55+bh[2]))));col=t;kk=-1;}
else if(k===7){if(G.glove.p!=='none'){const e=C.ext[7];col=pat(G.glove,X,Y,(y-e[0])/(e[1]-e[0]),99);}}
else if(k===8||k===9){const hd=G.head;if(hd.p==='beanie'&&k===8&&y<head.y+head.h*0.8){const rib=(Math.floor((x-head.x)/Math.max(2,head.w*0.07))&1)?0.82:1;col=hx(hd.c[0]).map(v=>v*rib);if(y>head.y+head.h*0.62)col=hx(hd.c[1]||hd.c[0]);}
else if(hd.p==='band'&&y>hbB.y+hbB.h*0.62&&y<hbB.y+hbB.h*0.92&&Math.abs(x-hbB.x)<hbB.w*0.62)col=mix(hx(hd.c[0]),[255,255,255],Math.max(0,0.35-Math.abs(y-(hbB.y+hbB.h*0.75))/hbB.h));kk=8;}
if(!col)continue;const o=kk<0?col:shade(col,l,kk);a[i*4]=o[0];a[i*4+1]=o[1];a[i*4+2]=o[2];}
g.putImageData(d,0,0);
// snapback strap and button
if((G.head.p==='cap'||G.head.p==='beanie')&&head){const hb=hairBox(f,C,head);if(hb)(G.head.p==='cap'?drawCap:drawBeanie)(g,hb,G.head.c[0],G.head.c[1]||'#ffffff');}
return f.tint[key]=c;}
window.__paintFrame=paintFrame;
// ---------- headwear extras and auras, drawn live around the sprite ----------
function headExtra(g,f,x0,y0,k,G,t){const hd=G.head;if(hd.p!=='crown'&&hd.p!=='halo')return;const H=window.__headOf(f);if(!H)return;const cx=x0+H.x*k,top=y0+H.y*k,cw=H.w*k*0.95,ch=cw*0.5;
if(hd.p==='halo'){g.save();g.globalCompositeOperation='lighter';const hy=top-ch*0.55+Math.sin(t*2.2)*ch*0.06;for(const [lw,al] of [[cw*0.18,0.18],[cw*0.09,0.35],[cw*0.035,0.95]]){g.strokeStyle=`rgba(255,240,180,${al})`;g.lineWidth=Math.max(1,lw);g.beginPath();g.ellipse(cx,hy,cw*0.42,cw*0.12,0,0,Math.PI*2);g.stroke();}g.restore();return;}
const ice=hd.c[0]==='#9ee8ff';g.save();const gr=g.createLinearGradient(0,top-ch,0,top+ch*0.2);gr.addColorStop(0,ice?'#ffffff':'#fff3b0');gr.addColorStop(0.45,ice?'#9ee8ff':'#ffc23d');gr.addColorStop(1,ice?'#2a6fae':'#8a5a00');g.fillStyle=gr;g.strokeStyle='#3a2400';g.lineWidth=Math.max(1,cw*0.05);
g.beginPath();g.moveTo(cx-cw/2,top+ch*0.15);g.lineTo(cx-cw/2,top-ch*0.55);g.lineTo(cx-cw*0.25,top-ch*0.15);g.lineTo(cx,top-ch*0.85);g.lineTo(cx+cw*0.25,top-ch*0.15);g.lineTo(cx+cw/2,top-ch*0.55);g.lineTo(cx+cw/2,top+ch*0.15);g.closePath();g.fill();g.stroke();
for(const [gx,col] of [[-0.25,'#ff3355'],[0,'#3fa9ff'],[0.25,'#2fe07a']]){g.fillStyle=col;g.beginPath();g.arc(cx+cw*gx,top-ch*0.02,Math.max(1,cw*0.07),0,Math.PI*2);g.fill();}
g.globalCompositeOperation='lighter';g.fillStyle=`rgba(255,240,180,${0.35+0.25*Math.sin(t*5)})`;g.beginPath();g.arc(cx-cw*0.3,top-ch*0.5,Math.max(1,cw*0.05),0,Math.PI*2);g.fill();g.restore();}
const r1=i=>hsh(i,7),r2=i=>hsh(i,13);
function aura(g,x0,y0,w,h,G,t,al){const it=G.aura;if(!it||it.p!=='aura')return;const id=it.id;g.save();g.globalCompositeOperation='lighter';g.globalAlpha=al;
const cx=x0+w*0.5;
if(id==='a1'){for(let i=0;i<22;i++){const ph=(t*0.5+r1(i))%1,x=x0+w*(0.05+0.9*r2(i)),y=y0+h*(0.1+0.85*((r1(i+50)+ph*0.15)%1)),s=Math.max(1.5,h*0.018)*Math.sin(ph*Math.PI);if(s<=0)continue;
g.fillStyle='rgba(220,240,255,.95)';g.beginPath();g.moveTo(x,y-s*2);g.lineTo(x+s*0.4,y-s*0.4);g.lineTo(x+s*2,y);g.lineTo(x+s*0.4,y+s*0.4);g.lineTo(x,y+s*2);g.lineTo(x-s*0.4,y+s*0.4);g.lineTo(x-s*2,y);g.lineTo(x-s*0.4,y-s*0.4);g.closePath();g.fill();}}
else if(id==='a2'){const gl=g.createRadialGradient(cx,y0+h*0.95,0,cx,y0+h*0.95,w*0.7);gl.addColorStop(0,'rgba(255,120,30,.35)');gl.addColorStop(1,'rgba(255,60,0,0)');g.fillStyle=gl;g.fillRect(x0-w*0.3,y0+h*0.5,w*1.6,h*0.6);
for(let i=0;i<34;i++){const ph=(t*(0.9+r1(i)*0.6)+r2(i))%1,x=x0+w*(0.1+0.8*r1(i+9))+Math.sin(t*6+i)*w*0.03,y=y0+h*(1-ph*0.95),s=h*0.05*(1-ph)+1;
const c=g.createRadialGradient(x,y,0,x,y,s);c.addColorStop(0,`rgba(255,${200-ph*120|0},80,${0.75*(1-ph)})`);c.addColorStop(1,'rgba(255,40,0,0)');g.fillStyle=c;g.fillRect(x-s,y-s,s*2,s*2);}}
else if(id==='a3'){const gl=g.createRadialGradient(cx,y0+h*0.5,0,cx,y0+h*0.5,h*0.6);gl.addColorStop(0,'rgba(120,200,255,.12)');gl.addColorStop(1,'rgba(120,200,255,0)');g.fillStyle=gl;g.fillRect(x0-w,y0,w*3,h);
const slot=Math.floor(t*3.2);if(hsh(slot,3)>0.35){g.strokeStyle='rgba(200,235,255,.95)';g.shadowColor='#7fd4ff';g.shadowBlur=12;g.lineWidth=Math.max(1.5,h*0.008);for(let b=0;b<2;b++){const side=hsh(slot,b)>0.5?1:-1;let x=cx+side*w*(0.45+0.2*hsh(slot,b+4)),y=y0+h*0.05;g.beginPath();g.moveTo(x,y);for(let s=0;s<7;s++){x+=(hsh(slot*7+s,b)-0.5)*w*0.25;y+=h*0.12;g.lineTo(x,y);}g.stroke();}}}
else if(id==='a5'){for(let i=0;i<26;i++){const ph=t*(0.25+r1(i)*0.25)+r2(i)*6.283,rx=w*(0.45+r1(i+4)*0.25),ry=h*0.06+r2(i+9)*h*0.05,x=cx+Math.cos(ph)*rx,y=y0+h*(0.45+r1(i+2)*0.2)+Math.sin(ph)*ry,s=Math.max(1,h*(0.006+0.012*r2(i+1)));
const col=['255,120,220','150,120,255','120,220,255','255,255,255'][i%4];const gr=g.createRadialGradient(x,y,0,x,y,s*4);gr.addColorStop(0,`rgba(${col},.95)`);gr.addColorStop(1,`rgba(${col},0)`);g.fillStyle=gr;g.fillRect(x-s*4,y-s*4,s*8,s*8);}}
else if(id==='a4'){const gl=g.createRadialGradient(cx,y0+h*0.55,0,cx,y0+h*0.55,h*0.65);gl.addColorStop(0,'rgba(255,210,80,.28)');gl.addColorStop(1,'rgba(255,200,60,0)');g.fillStyle=gl;g.fillRect(x0-w,y0-h*0.1,w*3,h*1.2);
for(let i=0;i<40;i++){const ph=(t*0.35+r1(i))%1,x=x0+w*(r2(i)*1.2-0.1)+Math.sin(t*2+i)*w*0.05,y=y0+h*(1.05-ph*1.1),s=Math.max(1,h*0.008)*(1+r1(i+3));g.fillStyle=`rgba(255,${215+r1(i+5)*40|0},120,${0.9*Math.sin(ph*Math.PI)})`;g.fillRect(x-s,y-s,s*2,s*2);}}
g.restore();}
window.__afterBowler=(g,f,x,y,w,h,al)=>{const G=window.__gear(),t=performance.now()/1000;try{aura(g,x,y,w,h,G,t,al);headExtra(g,f,x,y,w/f.w,G,t);}catch(e){}};
// ---------- ball trails: a glowing ribbon behind the rolling ball (skips the faint lane reflection) ----------
const TP=[];const dbs0=drawBallScr;drawBallScr=function(x,y,R,roll,spinX){try{const tr=window.__gear().trail;
if(tr&&tr.p==='trail'&&S.phase==='roll'&&S.ball&&!S.ball.gone&&ctx.globalAlpha>0.5){const lst=TP[TP.length-1];if(!lst||Math.hypot(lst.x-x,lst.y-y)>R*0.2)TP.push({x,y,R});if(TP.length>24)TP.shift();
const n=TP.length;if(n>1){ctx.save();ctx.globalCompositeOperation='lighter';ctx.lineCap='round';const now=performance.now();
for(let i=0;i<n-1;i++){const p=TP[i],q=TP[i+1],k=(i+1)/n;ctx.strokeStyle=tr.c[0]==='rainbow'?`hsl(${(i*22+now/6)%360},100%,62%)`:(k>0.55?tr.c[0]:tr.c[1]);ctx.globalAlpha=0.6*k;ctx.lineWidth=Math.max(1,(p.R+q.R)*0.85*k);ctx.beginPath();ctx.moveTo(p.x,p.y);ctx.lineTo(q.x,q.y);ctx.stroke();}
if(tr.id==='r13'||tr.id==='r7'){for(let i=0;i<n;i+=2){const p=TP[i];ctx.globalAlpha=0.8*(i/n);ctx.fillStyle='#fff';const r=Math.max(1,p.R*0.12);ctx.fillRect(p.x+(Math.sin(i*7+now/90))*p.R*0.6-r,p.y+(Math.cos(i*5+now/70))*p.R*0.4-r,r*2,r*2);}}
ctx.restore();}}else if(S.phase!=='roll')TP.length=0;}catch(e){}dbs0(x,y,R,roll,spinX);};
// ---------- styles ----------
const st=document.createElement('style');st.textContent=`
.lvlb .ssn{display:block;white-space:nowrap;font:800 11px Barlow,sans-serif;color:#cfe0ff;letter-spacing:.04em;margin-bottom:4px}.lvlb .ssn b{display:inline;font:12px 'Russo One',sans-serif;color:#7fd4ff;margin-right:4px}.lvlb .ssn span{display:inline;margin-left:8px;color:#ffc83d;font-size:11px}.ssn span{margin-left:8px;color:#ffc83d}
.ttl{display:inline-block;margin-left:8px;font:800 11px Barlow,sans-serif;letter-spacing:.06em;text-transform:uppercase}
.ssnnote{font-size:11px;color:#a9b8e6;margin:2px 0 10px}
.lvlrow{display:flex;align-items:center;gap:10px;margin:2px 0 12px}.lvlb{flex:1;text-align:left}.lvlb b{font:15px 'Russo One',sans-serif;color:#ffc83d}.lvlb span{font-size:11px;color:#a9b8e6;margin-left:6px}
.lvlb em{display:block;font:normal 11px Barlow,sans-serif;font-weight:700;color:#ffe08a;margin-top:3px}
.xpbar{height:9px;border-radius:6px;background:#121f47;border:1px solid #2b3f80;overflow:hidden;margin-top:3px}.xpbar i{display:block;height:100%;background:linear-gradient(90deg,#3ee07a,#ffc83d);border-radius:6px;transition:width 1.2s cubic-bezier(.2,.8,.2,1)}
.lockbtn{min-height:46px!important;padding:0 16px!important;font:15px 'Russo One',sans-serif!important;background:linear-gradient(#ffd86a,#f0a51a)!important;color:#3a2600!important;box-shadow:0 4px 0 #8a5a00!important;border-radius:12px!important}
#lk{position:fixed;inset:0;z-index:60;background:radial-gradient(120% 70% at 50% 0%,#1b2f7a,#070c22 60%);color:#fff;display:flex;flex-direction:column;font-family:Barlow,sans-serif;padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)}
#lk .top{display:flex;gap:10px;align-items:stretch;padding:10px 12px 6px}#lk .stage{position:relative;width:128px;height:178px;flex:none;border-radius:14px;background:radial-gradient(70% 60% at 50% 80%,#2a4bb0,#0b1442);border:2px solid #050a1c;box-shadow:inset 0 2px 0 rgba(255,255,255,.2)}
#lk .stage canvas{position:absolute;inset:0;width:100%;height:100%}#lk .lkinfo{flex:1;display:flex;flex-direction:column;justify-content:center;gap:4px;min-width:0}
#lk h2{margin:0;font:24px 'Russo One',sans-serif;letter-spacing:1px}#lk .pv{font-size:13px;color:#cfe0ff;min-height:34px}#lk .pv b{display:block;font:15px 'Russo One',sans-serif}
#lk .tabs{display:flex;gap:6px;overflow-x:auto;padding:6px 12px 8px;scrollbar-width:none}#lk .tabs::-webkit-scrollbar{display:none}
#lk .tabs button{flex:none;min-height:38px;padding:0 12px;border-radius:10px;background:#152452;border:2px solid #050a1c;color:#cfe0ff;font:13px 'Russo One',sans-serif}#lk .tabs button.on{background:linear-gradient(#ffe27a,#f0a51a);color:#3a2600}
#lk .body{flex:1;overflow-y:auto;padding:4px 12px 90px;-webkit-overflow-scrolling:touch}
#lk .grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:9px}
.card{position:relative;border-radius:12px;padding:6px 5px 7px;background:linear-gradient(#1c2c66,#0d1740);border:2px solid var(--rc);box-shadow:0 0 0 1px #050a1c,0 4px 0 #050a1c;color:#fff;text-align:center;overflow:hidden;font-family:Barlow,sans-serif}
.card canvas{width:100%;aspect-ratio:1;display:block;border-radius:8px;background:radial-gradient(65% 65% at 50% 45%,color-mix(in srgb,var(--rc) 35%,#0b1442),#08102e)}
.card b{display:block;font:12px 'Russo One',sans-serif;margin-top:4px;line-height:1.1}.card small{display:block;font-size:10px;font-weight:700;color:var(--rc)}
.card.lk canvas{filter:saturate(.35) brightness(.55)}.card.lk:after{content:'LOCKED';position:absolute;top:6px;right:6px;font:8px 'Russo One',sans-serif;background:#050a1c;color:#8fa3d0;padding:2px 4px;border-radius:4px}
.card.eq{box-shadow:0 0 0 2px #fff,0 0 16px var(--rc)}.card.eq:before{content:'EQUIPPED';position:absolute;top:6px;left:6px;font:9px 'Russo One',sans-serif;background:#3ee07a;color:#05220f;padding:2px 4px;border-radius:4px;z-index:2}
.card.r-epic,.card.r-legendary,.card.r-mythic{background:linear-gradient(160deg,color-mix(in srgb,var(--rc) 30%,#1c2c66),#0d1740 60%)}
.card.r-legendary canvas,.card.r-mythic canvas{box-shadow:inset 0 0 18px color-mix(in srgb,var(--rc) 60%,transparent)}
.card.r-legendary:not(.lk) .sh,.card.r-mythic:not(.lk) .sh{position:absolute;inset:0;background:linear-gradient(105deg,transparent 35%,rgba(255,255,255,.35) 50%,transparent 65%);background-size:250% 100%;animation:shine 2.6s infinite;pointer-events:none}
.card.r-mythic{border-image:linear-gradient(90deg,#ff4d8d,#ffc23d,#3fa9ff,#b26bff) 1;animation:myth 3s linear infinite}
@keyframes shine{0%{background-position:150% 0}100%{background-position:-50% 0}}@keyframes myth{50%{filter:hue-rotate(40deg)}}
.road{display:flex;flex-direction:column;gap:0}.rrow{display:flex;gap:10px;align-items:center;position:relative;padding:6px 0}.rrow:before{content:'';position:absolute;left:21px;top:-6px;bottom:-6px;width:4px;background:#22306a}
.rrow.got:before{background:linear-gradient(#3ee07a,#3ee07a)}.rrow .lv{position:relative;z-index:1;width:46px;height:46px;flex:none;border-radius:50%;display:grid;place-items:center;font:16px 'Russo One',sans-serif;background:#152452;border:3px solid #050a1c;color:#8fa3d0}
.rrow.got .lv{background:linear-gradient(#6af59a,#1fbf5a);color:#062a14}.rrow.cur .lv{background:linear-gradient(#ffe27a,#f0a51a);color:#3a2600;box-shadow:0 0 0 4px rgba(255,200,61,.35),0 0 20px #ffc83d;animation:gp 1.2s ease-in-out infinite}
.rrow .cards{flex:1;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.rrow .cards .card{display:flex;gap:8px;align-items:center;text-align:left;padding:6px}.rrow .cards .card canvas{width:54px;flex:none}
.rrow .cards .card.solo{grid-column:span 2}.rrow .cards .card div{min-width:0}.rrow .cards .card b{margin:0;font-size:13px}.rrow .cards .card i{display:block;font-style:normal;font-size:11px;color:#a9b8e6;line-height:1.2;margin-top:2px}
.rrow .here{position:absolute;left:52px;top:-6px;font:10px 'Russo One',sans-serif;color:#ffc83d}
#lk .foot{position:fixed;left:0;right:0;bottom:0;padding:10px 12px calc(10px + env(safe-area-inset-bottom));display:flex;gap:8px;background:linear-gradient(rgba(7,12,34,0),#070c22 35%)}
#lk .foot button{flex:1;min-height:50px;border-radius:12px;border:3px solid #050a1c;font:16px 'Russo One',sans-serif;letter-spacing:1px;box-shadow:inset 0 3px 0 rgba(255,255,255,.35),0 4px 0 #050a1c}
#lk .eqb{background:linear-gradient(#6af59a,#1fbf5a);color:#062a14}#lk .eqb:disabled{background:#2a355e;color:#8fa3d0}#lk .fin{background:linear-gradient(#ffd86a,#f0a51a);color:#3a2600}
.xpgain{background:rgba(10,18,50,.75);border:1px solid #2b3f80;border-radius:14px;padding:10px 12px;margin:0 0 12px;text-align:left}.xpgain h4{margin:0 0 4px;font:13px 'Russo One',sans-serif;color:#3ee07a;display:flex;justify-content:space-between}.xpgain h4 span{color:#ffc83d}
.xpgain .nx{margin-top:6px;font-size:12px;color:#cfe0ff}.xpgain .nx b{color:#ffc83d}
#lvup{position:fixed;inset:0;z-index:70;display:grid;place-items:center;background:rgba(3,6,20,.82);font-family:Barlow,sans-serif;color:#fff;text-align:center;animation:fin .3s}
#lvup .rays{position:absolute;width:160vmax;height:160vmax;background:repeating-conic-gradient(from 0deg,rgba(255,210,80,.13) 0 8deg,transparent 8deg 20deg);animation:spin 14s linear infinite;pointer-events:none}
#lvup .box{position:relative;width:min(320px,86vw)}#lvup h1{margin:0 0 4px;font:34px 'Russo One',sans-serif;color:#ffd23a;text-shadow:0 4px 0 #050a1c}#lvup p{margin:0 0 12px;color:#cfe0ff}
#lvup .card{animation:flip .7s cubic-bezier(.2,.9,.3,1.3) both;padding:10px}#lvup .card canvas{width:70%;margin:0 auto}#lvup .card b{font-size:18px}#lvup .card small{font-size:12px}#lvup .card i{display:block;font-style:normal;font-size:12px;color:#cfe0ff;margin-top:4px}
#lvup .row{display:grid;gap:10px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}#lvup button{margin-top:14px;width:100%;min-height:50px;border-radius:12px;border:3px solid #050a1c;font:17px 'Russo One',sans-serif;background:linear-gradient(#6af59a,#1fbf5a);color:#062a14;box-shadow:0 4px 0 #050a1c}
@keyframes spin{to{transform:rotate(360deg)}}@keyframes fin{from{opacity:0}}@keyframes flip{from{transform:perspective(600px) rotateY(90deg) scale(.6);opacity:0}}`;document.head.appendChild(st);
// ---------- item icons: the real painted bowler wearing the item, cropped to the part that matters ----------
const icache={};
// small copies of the poses for icons, so a 100-level road stays quick to draw
const SMF={};function small(i){const FR=window.__spriteFrames&&__spriteFrames();if(!FR)return null;if(SMF[i])return SMF[i];const f=FR[i],k=Math.min(1,300/f.h),c=document.createElement('canvas');c.width=Math.round(f.w*k);c.height=Math.round(f.h*k);
const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(f.c,0,0,c.width,c.height);return SMF[i]={c,w:c.width,h:c.height,ball:f.ball,sx:f.sx,tint:{}};}
function icon(cv,it){const g=cv.getContext('2d'),W=cv.width,H=cv.height;g.clearRect(0,0,W,H);
if(it.slot==='title'){const rc=RAR[it.r].c;g.save();const y=H*0.3,h=H*0.4;const gr=g.createLinearGradient(0,y,0,y+h);gr.addColorStop(0,'#24357a');gr.addColorStop(1,'#0b1442');g.fillStyle=gr;g.strokeStyle=rc;g.lineWidth=Math.max(2,W*0.03);
g.beginPath();g.moveTo(W*0.06,y);g.lineTo(W*0.94,y);g.lineTo(W*0.86,y+h/2);g.lineTo(W*0.94,y+h);g.lineTo(W*0.06,y+h);g.lineTo(W*0.14,y+h/2);g.closePath();g.fill();g.stroke();
g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';let fs=W*0.15;g.font=`${fs}px 'Russo One',sans-serif`;const words=it.name.toUpperCase().split(' ');let lines=[words.join(' ')];if(g.measureText(lines[0]).width>W*0.7&&words.length>1){const m=Math.ceil(words.length/2);lines=[words.slice(0,m).join(' '),words.slice(m).join(' ')];}
fs=Math.min(fs,W*0.7/Math.max(...lines.map(l=>g.measureText(l).width/fs)));if(lines.length>1)fs=Math.min(fs,h*0.36);g.font=`${fs}px 'Russo One',sans-serif`;lines.forEach((l,i)=>g.fillText(l,W/2,y+h/2+(i-(lines.length-1)/2)*fs*1.05));
g.fillStyle=rc;for(const sx of [0.5]){g.beginPath();const sy=y-H*0.1,r=W*0.06;for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*0.45:r;g.lineTo(W*sx+Math.cos(a)*rr,sy+Math.sin(a)*rr);}g.fill();}g.restore();return;}
if(it.slot==='trail'){const b=BALLS.galaxy,r=W*0.17,x=W*0.72,y=H*0.5;if(it.p==='trail'){g.save();g.globalCompositeOperation='lighter';g.lineCap='round';for(let i=0;i<14;i++){const k=(i+1)/14,px=W*0.08+(x-W*0.08)*k,py=y+Math.sin(k*3.5)*H*0.06*(1-k);g.strokeStyle=it.c[0]==='rainbow'?`hsl(${i*26},100%,62%)`:(k>0.55?it.c[0]:it.c[1]);g.globalAlpha=0.7*k;g.lineWidth=r*1.7*k;g.beginPath();g.moveTo(px-W*0.06,py);g.lineTo(px,py);g.stroke();}g.restore();}
const gr=g.createRadialGradient(x-r*0.38,y-r*0.42,r*0.05,x,y,r);gr.addColorStop(0,b.c[0]);gr.addColorStop(0.5,b.c[1]);gr.addColorStop(1,b.c[2]);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=Math.max(1,W*0.015);g.stroke();return;}
if(it.slot==='ball'){const b=BALLS[it.id]||BALLS.galaxy,r=W*0.36,x=W/2,y=H/2;const gr=g.createRadialGradient(x-r*0.38,y-r*0.42,r*0.05,x,y,r);gr.addColorStop(0,b.c[0]);gr.addColorStop(0.5,b.c[1]);gr.addColorStop(1,b.c[2]);g.fillStyle=gr;g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.fill();
g.save();g.clip();let sd=it.id.length*977;const rr=()=>(sd=sd*16807%2147483647)/2147483647;for(let i=0;i<14;i++){g.strokeStyle=b.sw[i%b.sw.length];g.lineWidth=1+rr()*W*0.04;g.globalAlpha=0.6;g.beginPath();let px=x-r+rr()*2*r,py=y-r+rr()*2*r;g.moveTo(px,py);g.quadraticCurveTo(px+(rr()-0.5)*r*2,py+(rr()-0.5)*r*2,px+(rr()-0.5)*r*2,py+(rr()-0.5)*r*2);g.stroke();}g.restore();g.globalAlpha=1;
g.fillStyle='rgba(5,2,15,.85)';for(const [hx2,hy2,hr] of [[-0.18,-0.2,0.1],[0.12,-0.25,0.1],[0,0.08,0.12]]){g.beginPath();g.arc(x+hx2*r*1.6,y+hy2*r*1.6,hr*r,0,Math.PI*2);g.fill();}
const sp=g.createRadialGradient(x-r*0.36,y-r*0.44,0,x-r*0.36,y-r*0.44,r*0.5);sp.addColorStop(0,'rgba(255,255,255,.85)');sp.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=sp;g.fillRect(0,0,W,H);
g.strokeStyle='rgba(0,0,0,.6)';g.lineWidth=Math.max(1,W*0.02);g.beginPath();g.arc(x,y,r,0,Math.PI*2);g.stroke();return;}
const FR=window.__spriteFrames&&__spriteFrames();if(!FR){setTimeout(()=>icon(cv,it),250);return;}
const G=Object.assign({},(()=>{const o={};for(const k of Object.keys(DEF))o[k]=BYID[DEF[k]];o.ball='galaxy';return o;})());if(it.slot!=='aura')G[it.slot]=it;else G.aura=it;
const f=small(it.slot==='glove'&&FR[1]?1:0),img=paintFrame(f,G),C=classify(f);let box;
if(it.slot==='jersey')box=[0,0.1,1,0.42];else if(it.slot==='pants')box=[0.08,0.42,0.84,0.48];else if(it.slot==='shoes')box=[0,0.84,1,0.16];
else if(it.slot==='head'){const hb=hairBox(f,C,C.head);if(hb){const S=Math.max(hb.w*2.6,hb.h*3.6);box=[(hb.x-S/2)/f.w,Math.max(0,hb.y-S*0.38)/f.h,S/f.w,S/f.h];}else{const hd=C.head;box=[(hd.x-hd.w*1.1)/f.w,Math.max(0,(hd.y-hd.h*0.9))/f.h,hd.w*2.2/f.w,hd.h*2.6/f.h];}}
else if(it.slot==='glove'){const hp=C.hand||[f.w*0.7,f.h*0.3],s=f.h*0.17;box=[(hp[0]-s)/f.w,(hp[1]-s)/f.h,2*s/f.w,2*s/f.h];}else box=[0,0,1,1];
const sx=box[0]*f.w,sy=box[1]*f.h,sw=box[2]*f.w,sh=box[3]*f.h,k=Math.min(W/sw,H/sh)*0.92,dw=sw*k,dh=sh*k;
g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';const ox=(W-dw)/2,oy=(H-dh)/2;
if(it.slot==='aura'){aura(g,ox,oy,dw,dh,G,1.3,1);}
g.drawImage(img,sx,sy,sw,sh,ox,oy,dw,dh);if(it.slot==='head')headExtra(g,f,ox-sx*k,oy-sy*k,k,G,1);
if(it.slot==='aura'&&it.p==='aura'){g.save();g.globalCompositeOperation='lighter';aura(g,ox,oy,dw,dh,G,2.1,0.9);g.restore();}}
let IO=null;function drawOne(cv){const it=BYID[cv.dataset.ic];const d=Math.min(2,window.devicePixelRatio||1);if(!cv._s){cv.width=cv.height=Math.round(96*d);cv._s=1;}try{icon(cv,it);}catch(e){}}
function drawIcons(root){const list=root.querySelectorAll('canvas[data-ic]');if(!('IntersectionObserver' in window)){list.forEach(drawOne);return;}
if(!IO)IO=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){IO.unobserve(e.target);drawOne(e.target);}}),{rootMargin:'300px'});list.forEach(cv=>IO.observe(cv));}
const cardH=(it,cls,extra)=>{const lk=!owned(it),eq=isEq(it);return `<button class="card r-${it.r}${lk?' lk':''}${eq?' eq':''} ${cls||''}" data-i="${it.id}" style="--rc:${RAR[it.r].c}"><canvas data-ic="${it.id}" width="96" height="96"></canvas>${extra?`<div><b>${it.name}</b><small>${RAR[it.r].n} ${({jersey:'Jersey',pants:'Pants',shoes:'Kicks',glove:'Glove',head:'Headwear',ball:'Ball',aura:'Aura',trail:'Trail',title:'Title'})[it.slot]}</small><i>${lk?'Unlocks at level '+it.lvl:it.d||'Starter gear'}</i></div>`:`<b>${it.name}</b><small>${lk?'Lv '+it.lvl:RAR[it.r].n}</small>`}<span class="sh"></span></button>`;};
const isEq=it=>it.slot==='ball'?ballSkin===it.id:EQ[it.slot]===it.id;
// ---------- title screen row ----------
function nextReward(){const L=level();return ITEMS.filter(i=>i.lvl>L).sort((a,b)=>a.lvl-b.lvl)[0];}
const daysLeft=()=>Math.max(0,Math.ceil((SEASON.ends-Date.now())/864e5));const myTitle=()=>BYID[EQ.title]||BYID.t0;
const seasonTag=()=>`<div class="ssn"><b>SEASON ${SEASON.n}</b> ${SEASON.name}<span>${daysLeft()} days left</span></div>`;
function lvlRow(){const l=lvlOf(XP),nx=nextReward();return `<div class="lvlrow"><div class="lvlb">${seasonTag()}<b>LEVEL ${l.L}</b><span class="ttl" style="color:${RAR[myTitle().r].c}">${myTitle().name}</span><span>${l.next?l.into+' / '+l.next+' XP':'MAX LEVEL'}</span><div class="xpbar"><i style="width:${l.next?Math.round(l.into/l.next*100):100}%"></i></div>${nx?`<em>Next reward: ${nx.name} at level ${nx.lvl}</em>`:''}</div><button class="go lockbtn" id="lockBtn">LOCKER</button></div>`;}
function titleHook(){const m=document.querySelector('#ov .modes');if(m&&!$('lockBtn')){m.insertAdjacentHTML('beforebegin',lvlRow());$('lockBtn').onclick=()=>locker('road');}}
titleHook();new MutationObserver(titleHook).observe(document.getElementById('ov'),{childList:true});
// ---------- the locker ----------
let anim=0;
function locker(tab,focus){audio();sfx.drop();let el=$('lk');if(el)el.remove();el=document.createElement('div');el.id='lk';document.body.appendChild(el);let sel=focus?BYID[focus]:null;PV={};
const L=level(),l=lvlOf(XP);
const render=()=>{const tabs=[['road','Reward Road'],...SLOTS];
let body;if(tab==='road'){const byL={};ITEMS.filter(i=>i.lvl>1).forEach(i=>(byL[i.lvl]=byL[i.lvl]||[]).push(i));
body=seasonTag()+'<div class="ssnnote">Your level starts over each season. Everything you unlock is yours to keep.</div><div class="road">'+Array.from({length:MAXL},(_,k)=>k+1).map(n=>{const its=byL[n]||[];const cls=n<L?'got':n===L?'cur':'';
return `<div class="rrow ${cls}">${n===L?'<span class="here">YOU ARE HERE</span>':''}<div class="lv">${n}</div><div class="cards">${n===1?`<div class="card solo" style="--rc:#9fb3d9;text-align:left;padding:10px"><b>Starter kit</b><i style="display:block;font-style:normal;font-size:11px;color:#a9b8e6">Lane Blue jersey, Charcoal pants, Classic Red kicks, Galaxy and Ice balls, Bowler title</i></div>`:its.map(i=>cardH(i,its.length===1?'solo':'',true)).join('')}</div></div>`;}).join('')+'</div>';}
else body='<div class="grid">'+ITEMS.filter(i=>i.slot===tab).map(i=>cardH(i)).join('')+'</div>';
const s=sel;const can=s&&owned(s)&&!isEq(s);
el.innerHTML=`<div class="top"><div class="stage"><canvas id="lkc"></canvas></div><div class="lkinfo"><h2>LOCKER</h2><div class="lvlb"><b>LEVEL ${l.L}</b><span class="ttl" style="color:${RAR[myTitle().r].c}">${myTitle().name}</span><span>${l.next?l.into+' / '+l.next+' XP':'MAX'}</span><div class="xpbar"><i style="width:${l.next?Math.round(l.into/l.next*100):100}%"></i></div></div>
<div class="pv">${s?`<b style="color:${RAR[s.r].c}">${s.name}</b>${owned(s)?(isEq(s)?'Equipped':'Tap Equip to wear it'):'Preview. Unlocks at level '+s.lvl}`:'Tap any item to try it on. Locked gear can be previewed too.'}</div></div></div>
<div class="tabs">${tabs.map(([k,n])=>`<button data-t="${k}" class="${tab===k?'on':''}">${n}</button>`).join('')}</div><div class="body">${body}</div>
<div class="foot"><button class="eqb" id="lkEq" ${can?'':'disabled'}>${s&&!owned(s)?'LEVEL '+s.lvl:s&&isEq(s)?'EQUIPPED':'EQUIP'}</button><button class="fin" id="lkDone">DONE</button></div>`;
drawIcons(el);const cur=el.querySelector('.rrow.cur');if(tab==='road'&&cur&&!render.sc){render.sc=1;setTimeout(()=>cur.scrollIntoView({block:'center'}),30);}
el.querySelectorAll('[data-t]').forEach(b=>b.onclick=()=>{tab=b.dataset.t;render.sc=0;sfx.tick();render();});
el.querySelectorAll('[data-i]').forEach(b=>b.onclick=()=>{const it=BYID[b.dataset.i];sel=it;PV={};if(it.slot==='ball')PV.ball=it.id;else PV[it.slot]=it.id;sfx.tick();const y=el.querySelector('.body').scrollTop;render();el.querySelector('.body').scrollTop=y;});
$('lkEq').onclick=()=>{if(!sel||!owned(sel))return;if(sel.slot==='ball'){ballSkin=sel.id;try{localStorage.setItem('sd-ball',sel.id);}catch(e){}try{renderChips();}catch(e){}}else{EQ[sel.slot]=sel.id;put('sd-gear',EQ);}PV={};sfx.drop();const y=el.querySelector('.body').scrollTop;render();el.querySelector('.body').scrollTop=y;};
$('lkDone').onclick=()=>{PV=null;cancelAnimationFrame(anim);el.remove();sfx.tick();};};
render();
// live preview: the bowler cycles through his delivery wearing the selected gear
const loop=()=>{const cv=$('lkc');if(!cv){return;}const FR=window.__spriteFrames&&__spriteFrames();const d=Math.min(2,window.devicePixelRatio||1),W=cv.clientWidth*d,H=cv.clientHeight*d;if(cv.width!==W){cv.width=W;cv.height=H;}
const g=cv.getContext('2d');g.clearRect(0,0,W,H);if(FR){const t=performance.now()/1000,seq=FR.length>=8?[0,0,0,1,2,3,4,5,6,7,7,7]:[0,0,1,2,3,3],fi=seq[Math.floor(t*5)%seq.length],f=FR[fi];
const k=H*0.84/Math.max(...FR.map(q=>q.h)),w=f.w*k,h=f.h*k,x=W/2-f.sx*w,y=H*0.95-h;const G=window.__gear();
g.fillStyle='rgba(0,0,0,.35)';g.beginPath();g.ellipse(W/2,H*0.95,W*0.3,H*0.025,0,0,Math.PI*2);g.fill();aura(g,x,y,w,h,G,t,1);g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.drawImage(paintFrame(f,G),x,y,w,h);headExtra(g,f,x,y,k,G,t);}
anim=requestAnimationFrame(loop);};cancelAnimationFrame(anim);loop();}
window.__locker2=locker;
// ---------- XP awards and the level-up reveal ----------
function reveal(from,to){const its=ITEMS.filter(i=>i.lvl>from&&i.lvl<=to);const el=document.createElement('div');el.id='lvup';
el.innerHTML=`<div class="rays"></div><div class="box"><h1>LEVEL ${to}!</h1><p>${its.length?'New gear unlocked':'Keep bowling for the next reward'}</p><div class="row" style="--n:${Math.min(2,its.length||1)}">${its.slice(0,4).map(i=>`<div class="card r-${i.r}" style="--rc:${RAR[i.r].c}"><canvas data-ic="${i.id}" width="96" height="96"></canvas><b>${i.name}</b><small>${RAR[i.r].n}</small><i>${i.d||''}</i><span class="sh"></span></div>`).join('')}</div>
<button id="lvGo">${its.length?'SEE IT IN THE LOCKER':'NICE'}</button></div>`;document.body.appendChild(el);drawIcons(el);
$('lvGo').onclick=()=>{el.remove();if(its.length)locker(its[0].slot==='aura'||its[0].slot==='ball'?its[0].slot:its[0].slot,its[0].id);};try{sfx.strike(3);say('Level up!');}catch(e){}}
function award(gain,label){if(S.xpDone)return;S.xpDone=true;const before=lvlOf(XP);XP+=gain;put('sd-'+SEASON.id+'-xp',XP);const after=lvlOf(XP);syncBalls();
const card=document.querySelector('#ov .card');if(card){const nx=ITEMS.filter(i=>i.lvl>after.L).sort((a,b)=>a.lvl-b.lvl)[0];
const html=`<div class="xpgain"><h4>+${gain} XP<span>LEVEL ${after.L}</span></h4><div style="font-size:11px;color:#a9b8e6">${label}</div><div class="xpbar"><i id="xpFill" style="width:${before.L===after.L&&before.next?Math.round(before.into/before.next*100):0}%"></i></div>${nx?`<div class="nx">Next: <b>${nx.name}</b> (${RAR[nx.r].n}) at level ${nx.lvl}</div>`:''}</div>`;
const btns=card.querySelector('.endbtns');btns?btns.insertAdjacentHTML('beforebegin',html):card.insertAdjacentHTML('beforeend',html);
setTimeout(()=>{const f=$('xpFill');if(f)f.style.width=(after.next?Math.round(after.into/after.next*100):100)+'%';},120);}
if(after.L>before.L)setTimeout(()=>reveal(before.L,after.L),1300);}
function gameXP(rolls,fin){const fr=frameScores(rolls);const sc=fr[9].c||0;let st=0,sp=0;fr.forEach((f,i)=>{const a=f.r;if(i===9){a.forEach(x=>{if(x===10)st++;});if(a[0]!==10&&a.length>1&&a[0]+a[1]===10)sp++;return;}if(a[0]===10)st++;else if(a.length>1&&a[0]+a[1]===10)sp++;});return {sc,st,sp,xp:sc+st*10+sp*5+(fin?40:0)};}
const st0=start;start=function(){st0();S.xpDone=false;};
const en0=end;end=function(){const was=S.phase;en0();if(was==='over'||S.mode!=='solo')return;const g=gameXP(S.rolls,true);award(g.xp,`Score ${g.sc} · ${g.st} strikes · ${g.sp} spares · +40 for finishing`);};
const ed0=endDuel;endDuel=function(){ed0();const g=gameXP(S.players[0].rolls,true);award(g.xp,`${S.players[0].name}'s game: ${g.sc} · ${g.st} strikes · ${g.sp} spares`);};
const so0=showOnlineResult;showOnlineResult=function(f){so0(f);const g=gameXP(S.rolls,true),o=S.players[1],os=f?liveOf(1):(o.score!=null?o.score:liveOf(1)),win=f||S.myScore>os,tie=!f&&S.myScore===os;
award(g.xp+(win?100:tie?50:0),`Score ${g.sc} · ${g.st} strikes${win?' · +100 for the win':tie?' · +50 for the tie':''}`);};
window.__xp=()=>XP;window.__setXP=v=>{XP=v;put('sd-'+SEASON.id+'-xp',v);syncBalls();};window.__reveal=reveal;
})();