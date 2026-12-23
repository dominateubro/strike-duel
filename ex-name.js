// ===== player name: saved on this device, checked against an explicit-word filter, read out by the commentator =====
(function(){
const BAD = ['fuck','fuk','fck','shit','sht','bitch','btch','cunt','dick','cock','pussy','puss','asshole','arse','bastard','slut','whore',
'hoe','fag','faggot','nigg','nigga','nigger','retard','rape','rapist','penis','vagina','boob','tits','titty','cum','jizz','porn','sex','sexy',
'anal','anus','dildo','horny','nazi','hitler','kkk','spic','chink','kike','wetback','tranny','twat','wank','damn','hell','crap','piss',
'bollock','bugger','douche','motherf','milf','nude','naked','orgasm','scrotum','testicle','balls','butt','booty','pedo','molest','kill','die'];
const ALLOW = ['hello','shelly','michelle','dickson','dickens','richard','hancock','babcock','peacock','hitchcock','cassidy','cassie','sussex',
'essex','hellen','helen','scunthorpe','buttler','butterfield','analise','analia','dieter','diego','killian','kilian','dieguez','assunta','cumberland'];
function norm(s){return String(s).toLowerCase().replace(/[0@]/g,'o').replace(/[1!|]/g,'i').replace(/3/g,'e').replace(/[4]/g,'a').replace(/[5$]/g,'s').replace(/7/g,'t').replace(/[^a-z]/g,'');}
function isCleanName(name){
const raw=String(name||'').trim();
if(raw.length<2||raw.length>16||!/^[A-Za-z][A-Za-z '\-]*$/.test(raw))return false;
const words=raw.toLowerCase().split(/[\s\-]+/);
for(const w of words){const n=norm(w);if(ALLOW.includes(n))continue;
for(const b of BAD){if(b.length<=4?n===b||n.startsWith(b)&&n.length<=b.length+2:n.includes(b))return false;}}
const all=norm(raw);for(const b of BAD)if(b.length>=5&&all.includes(b)&&!ALLOW.some(a=>all.includes(a)))return false;
return true;}
window.__cleanName=isCleanName;
const st=document.createElement('style');st.textContent=`
.namebox{margin:2px 0 14px;text-align:left}
.namebox label{display:flex;align-items:baseline;gap:8px;font:13px 'Russo One',sans-serif;color:#cfe0ff;letter-spacing:.04em;margin-bottom:6px}
.namebox label small{font:700 11px Barlow,sans-serif;color:#7f8cc0;letter-spacing:.02em}
.namebox .nrow{display:flex;gap:8px}
.namebox input{flex:1;min-width:0;font:600 16px Barlow,sans-serif;color:#fff;background:rgba(6,10,36,.75);border:1.5px solid rgba(127,180,255,.35);border-radius:12px;padding:11px 12px;outline:none;-webkit-appearance:none}
.namebox input:focus{border-color:#ffc83d;box-shadow:0 0 0 3px rgba(255,200,61,.18)}
.namebox button{font:15px 'Russo One',sans-serif;letter-spacing:.04em;color:#0a1240;background:linear-gradient(180deg,#ffe07a,#ffb800);border:0;border-radius:12px;padding:0 16px;box-shadow:0 3px 0 #a06a00}
#pnameMsg{display:block;min-height:16px;margin-top:5px;font:700 12px Barlow,sans-serif}`;document.head.appendChild(st);
function wire(){const inp=document.getElementById('pname'),ok=document.getElementById('pnameOk'),msg=document.getElementById('pnameMsg');if(!inp)return setTimeout(wire,300);
try{inp.value=localStorage.getItem('sd-name')||'';}catch(e){}
if(inp.value){msg.style.color='#7dff6a';msg.textContent='The commentator knows you as '+inp.value+'.';}
const save=()=>{const v=inp.value.trim().replace(/\s+/g,' ');
if(!v){try{localStorage.removeItem('sd-name');}catch(e){}msg.style.color='#9fb6e6';msg.textContent='No name: the commentator keeps it generic.';return;}
if(!isCleanName(v)){msg.style.color='#ff6b78';msg.textContent=/[^A-Za-z '\-]/.test(v)||v.length<2?'Letters only, 2 to 16 characters.':'That name is not allowed. Keep it clean.';return;}
try{localStorage.setItem('sd-name',v);}catch(e){}inp.value=v;msg.style.color='#7dff6a';msg.textContent='Saved. Listen for "'+v+'" from the booth.';inp.blur();
try{window.__namePreload&&window.__namePreload();}catch(e){}};
ok.addEventListener('click',e=>{e.stopPropagation();save();});
inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')save();});
inp.addEventListener('blur',()=>{if(inp.value.trim()&&inp.value.trim()!==(localStorage.getItem('sd-name')||''))save();});
['pointerdown','touchstart','mousedown'].forEach(ev=>{inp.addEventListener(ev,e=>e.stopPropagation(),{passive:true});ok.addEventListener(ev,e=>e.stopPropagation(),{passive:true});});}
wire();
})();