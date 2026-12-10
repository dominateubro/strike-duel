const parts=[],pops=[];
const FIX=1/60,SEED=20261208,REFH=760;
function ghostPins(f,n,glog){let pins=PH.newPins();
for(let k=0;k<n;k++){const g=glog.find(t=>t.f===f&&t.n===k);if(!g)return null;const W={t:0,ev:[],pins,ball:PH.newBall(g.x,g.an,g.sp,g.hk)};PH.setRnd(seeded(SEED));
let t0=null,i=0;for(;i<1500;i++){PH.step(W,FIX);W.ev.length=0;if(t0==null){if(W.ball.gone)t0=W.t;}else if((PH.settled(W)&&W.t-t0>0.5)||W.t-t0>4.5)break;}
for(let j=0;j<90;j++){PH.step(W,FIX);W.ev.length=0;}pins=PH.standing(W).length===0?PH.newPins():PH.newPins(W.pins);}
return pins;}
function seeded(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function burst(x,y,col,n,spd){for(let i=0;i<n;i++){const a=Math.random()*Math.PI*2,s=(spd||1)*(80+Math.random()*220);parts.push({x,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-120,life:0.6+Math.random()*0.5,c:col,r:1.5+Math.random()*2.5});}}
function dust(x,y,n){for(let i=0;i<n;i++){const a=-Math.PI*Math.random(),s=30+Math.random()*90;parts.push({x:x+(Math.random()-0.5)*30,y,vx:Math.cos(a)*s,vy:Math.sin(a)*s*0.6,life:0.7+Math.random()*0.6,c:'rgba(255,236,205,.35)',r:6+Math.random()*10,smoke:1});}}
function confetti(n){const cols=['#ffc83d','#3ee07a','#4db8ff','#ff4d5e','#ffffff','#a77bff'];for(let i=0;i<n;i++)parts.push({x:Math.random()*W,y:-10-Math.random()*60,vx:(Math.random()-0.5)*60,vy:60+Math.random()*120,life:1.8+Math.random(),c:cols[i%6],r:3+Math.random()*3,conf:1,rot:Math.random()*6});}
function pop(text,col,size,y){const busy=pops.filter(p=>p.max-p.life<0.6).length;pops.push({text,c:col||'#fff',size:size||24,y:(y||H*0.5)+busy*(size||24)*1.3,life:1.4,max:1.4});}
function banner(text,sub,col,led,rays){S.banner={text,sub,col,life:2.1,led,rays};}
let hudKey='';
function renderHud(){
const duel=twoUp();
const key=[S.phase==='ready'?1:Math.min(10,S.frame+1),S.disp,S.strikeRun,S.fire,S.phase==='aim',S.phase==='over'||S.phase==='ready',duel?S.cur+':'+liveOf(0)+':'+liveOf(1):''].join('|');if(key===hudKey)return;hudKey=key;
if(duel){$('hl1').textContent=S.players[0].name;$('tFrame').textContent=liveOf(0);$('hl2').textContent='Frame';$('tScore').textContent=Math.min(10,S.frame+1)+'/10';$('tScore').dataset.v='';$('hl3').textContent=S.players[1].name;$('tRun').textContent=liveOf(1);$('tRun').classList.remove('hot');
$('c1').className='cell'+(S.cur===0&&S.phase!=='over'?' act1':'');$('c3').className='cell'+(S.cur===1&&S.phase!=='over'?' act2':'');
const fb=$('fire');fb.classList.toggle('live',S.fire);$('fFill').style.width=(S.fire?100:Math.min(1,S.strikeRun/2)*100)+'%';$('fTxt').innerHTML=S.fire?`ON FIRE<small>${S.strikeRun} in a row</small>`:`FIRE<small>${S.strikeRun}/2 in a row</small>`;
$('pause').disabled=S.phase==='ready'||S.phase==='over';const inf=$('info');inf.classList.toggle('wait',S.phase!=='aim');inf.classList.toggle('fire',S.fire&&S.phase==='aim');return;}
$('hl1').textContent='Frame';$('hl2').textContent='Score';$('hl3').textContent='Strike run';$('c1').className='cell';$('c3').className='cell';
$('tFrame').textContent=(S.phase==='ready'?1:Math.min(10,S.frame+1))+'/10';
const sc=$('tScore');if(S.disp!==+sc.dataset.v){sc.textContent=S.disp;sc.dataset.v=S.disp;}
const tr=$('tRun');const run=S.strikeRun;tr.textContent=run>=3?(run===3?'TURKEY':run+'-BAG'):run>=2?'DOUBLE':run;tr.classList.toggle('hot',run>=2);
const fb=$('fire');fb.classList.toggle('live',S.fire);$('fFill').style.width=(S.fire?100:Math.min(1,run/2)*100)+'%';
$('fTxt').innerHTML=S.fire?`ON FIRE<small>${run} strikes in a row</small>`:`FIRE<small>${run}/2 strikes in a row</small>`;
$('pause').disabled=S.phase==='ready'||S.phase==='over';const inf=$('info');inf.classList.toggle('wait',S.phase!=='aim');inf.classList.toggle('fire',S.fire&&S.phase==='aim');
}
function setInfo(a,b){$('iMain').textContent=a;$('iSub').textContent=b;}
let ambN=null;
function ambStart(){const a=audio();if(!a||ambN)return;ensureNoise();const s=a.createBufferSource();s.buffer=noiseBuf;s.loop=true;const f=a.createBiquadFilter();f.type='bandpass';f.frequency.value=650;f.Q.value=0.5;const g=a.createGain();g.gain.value=0.0001;s.connect(f);f.connect(g);g.connect(master);s.start();ambN={s,g};}
function ambStop(){if(!ambN)return;try{ambN.g.gain.setTargetAtTime(0.0001,AC.currentTime,0.2);ambN.s.stop(AC.currentTime+1);}catch(e){}ambN=null;}
const UNL={lava:{t:'Bowl a strike'},gold:{t:'Score 150+'}};
const GOALS=[['strike','Bowl a strike'],['spare','Pick up a spare'],['double','Roll a double'],['pocket3','3 pocket hits in one game'],['turkey','Bowl a turkey'],['split','Convert a split'],['s150','Score 150 or more'],['clean','Clean game: no open frames'],['s200','Score 200 or more'],['five','Five strikes in a row'],['s250','Score 250 or more'],['perfect','Bowl a perfect 300']];
function goalsDone(){try{return JSON.parse(localStorage.getItem('sd-goals')||'[]')}catch(e){return []}}
function goal(id){if(S.mode!=='solo')return;const d=goalsDone();if(d.includes(id))return;d.push(id);try{localStorage.setItem('sd-goals',JSON.stringify(d))}catch(e){}(S.newGoals=S.newGoals||[]).push(id);const g=GOALS.find(x=>x[0]===id);
if(S.phase!=='over')setTimeout(()=>{pop('GOAL: '+g[1].toUpperCase(),'#3ee07a',17,H*0.25);[784,988,1319].forEach((f,i)=>tone(f,0.16,'triangle',0.09,i*0.06));},1100);}
function renderGoals(){const el=$('goals');if(!el)return;const d=goalsDone(),next=GOALS.filter(g=>!d.includes(g[0])).slice(0,3);
el.innerHTML=`<h4><span>GOALS</span><span>${d.length}/${GOALS.length}</span></h4>`+(next.length?next.map(g=>`<div><i></i>${g[1]}</div>`).join(''):'<div class="ok"><i>&#10003;</i>Every goal complete. Legend.</div>');}
function unlocked(){try{return JSON.parse(localStorage.getItem('sd-unl')||'[]')}catch(e){return []}}
function isUnl(k){return !UNL[k]||unlocked().includes(k);}
function unlock(k){if(isUnl(k))return false;const u=unlocked();u.push(k);try{localStorage.setItem('sd-unl',JSON.stringify(u))}catch(e){}return true;}
const LEAVES={'7-10':'7-10 SPLIT','4-6-7-10':'BIG FOUR','4-6-7-9-10':'GREEK CHURCH','4-6-7-8-10':'GREEK CHURCH','2-4-5-8':'BUCKET','3-5-6-9':'BUCKET','2-7':'BABY SPLIT','3-10':'BABY SPLIT','4-6':'4-6 SPLIT','7-9':'7-9 SPLIT','8-10':'8-10 SPLIT','4-7-10':'4-7-10 SPLIT','6-7-10':'6-7-10 SPLIT','1-2-10':'WASHOUT','1-2-4-10':'WASHOUT','1-3-7':'WASHOUT','1-3-6-7':'WASHOUT'};
function leaveName(st){if(st.length===1)return st[0]+' PIN';return LEAVES[st.slice().sort((a,b)=>a-b).join('-')]||null;}
function bumpScore(){setTimeout(()=>{const e=$('tScore');e.classList.remove('bump');void e.offsetWidth;e.classList.add('bump');},450);}
function coachTip(knocked,gut){if(S.frame>3||S.mode!=='solo')return null;const x=S.impactX,h=S.last?S.last.hook:0;
if(gut||x==null)return 'Tip: drag the ball toward the middle first';
if(Math.abs(x)<0.1)return 'Tip: hit just beside the head pin, not dead on';
if(Math.abs(x)>0.55)return x>0?'Tip: aim a little more to the left':'Tip: aim a little more to the right';
if(Math.abs(h)<0.12&&knocked<9)return 'Tip: curve your swipe to add hook';return null;}
function startReplay(){let i0=S.rec.findIndex(f=>f.b&&f.b.z>=44);if(i0<0)i0=0;let i1=S.rec.findIndex(f=>f.hit);i1=i1<0?S.rec.length:Math.min(S.rec.length,i1+58);S.rec=S.rec.slice(i0,i1);
S.rp={t:0,boom:false,pins:S.pins,ball:S.ball};S.phase='replay';S.timer=0;camS.p=v3(2.4,1.5,51.5);camS.t=v3(-0.2,0.7,61);S.trail=[];S.banner=null;tone(900,0.25,'sine',0.05,0,300);noise(0.35,1500,0.08,0,0.6,'bandpass',400);}
function applySnap(f){S.pins=f.p.map(p=>({...p}));S.ball=f.b?{...f.b}:null;}
function endReplay(){if(S.phase!=='replay')return;S.pins=S.rp.pins;S.ball=S.rp.ball;S.rp=null;startSweep();}
function drawReplayOverlay(){if(S.phase!=='replay')return;const bh=H*0.08;ctx.fillStyle='rgba(0,0,0,.85)';ctx.fillRect(0,0,W,bh+56);ctx.fillRect(0,H-bh,W,bh);
ctx.save();ctx.textAlign='left';ctx.textBaseline='middle';ctx.font="16px 'Russo One',sans-serif";const y=H-bh/2;if(Math.floor(S.clock*2.5)%2===0){ctx.fillStyle='#ff4d5e';ctx.beginPath();ctx.arc(20,y,6,0,Math.PI*2);ctx.fill();}
ctx.fillStyle='#fff';ctx.fillText('INSTANT REPLAY',34,y);ctx.textAlign='right';ctx.fillStyle='#a9b8e6';ctx.font='12px Barlow,sans-serif';ctx.fillText('Tap to skip',W-14,y);ctx.restore();}
let gameMode='solo',duelNames=['Player 1','Player 2'],GHOST=null;
const twoUp=()=>!!S.players&&(S.mode==='duel'||S.mode==='online');
const _rc0=renderCard;renderCard=function(){const m=S.mode;if(m==='online'&&S.players)S.mode='duel';try{_rc0();}finally{S.mode=m;}};
const SB='https://gmbxsdbasitqyxpjhxgb.supabase.co',SBK='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtYnhzZGJhc2l0cXl4cGpoeGdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3ODU1MDAsImV4cCI6MjExMjM2MTUwMH0.yYKUO9KCClVjeW7w-AkUeEjg5H4xEKK8GntPUPTgaiE',NETVER='2';
async function rpc(fn,args){const r=await fetch(SB+'/rest/v1/rpc/'+fn,{method:'POST',headers:{apikey:SBK,Authorization:'Bearer '+SBK,'Content-Type':'application/json'},body:JSON.stringify(args)});if(!r.ok)throw new Error('net '+r.status);const t=await r.text();return t?JSON.parse(t):null;}
function myToken(){let t=null;try{t=localStorage.getItem('sd-token')}catch(e){}if(!t){t=(crypto.randomUUID?crypto.randomUUID():'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g,()=>(Math.random()*16|0).toString(16)));try{localStorage.setItem('sd-token',t)}catch(e){}}return t;}
const NET={m:null,timer:null,q:[],busy:false,name:'',t0:0,last:''};
function netStop(){if(NET.timer){clearInterval(NET.timer);NET.timer=null;}}
function onlineMenu(){audio();sfx.drop();let nm='';try{nm=localStorage.getItem('sd-name')||''}catch(e){}
$('ov').innerHTML=`<div class="card"><h1>Online Match</h1><p>Get paired with a live opponent. You both bowl 10 frames at the same time, and each of you watches the other's score climb.</p>
<div class="names"><label><i style="background:#a77bff"></i><input id="nm" maxlength="12" value="${esc(nm)}" placeholder="Your name" aria-label="Your name"></label></div>
<div class="fair"><b>100% FAIR PLAY</b><div>✓ Same lane, same pins, same physics for both players</div><div>✓ Zero luck: the same swipe always gives the same result, on any phone</div><div>✓ No boosts or handicaps. Ball colours and fire effects are looks only</div><div>✓ Your opponent's ball shows as a ghost next to yours, frame by frame</div></div>
<button class="go pulse" id="findBtn" style="background:#a77bff;color:#fff;box-shadow:0 5px 0 #4b2a9c,0 0 24px rgba(167,123,255,.5)">FIND MATCH</button><br><br><button class="go" id="back" style="background:#152452;color:#fff;border:1px solid #2b3f80;min-height:46px;font-size:16px">Back</button></div>`;
$('findBtn').onclick=()=>{NET.name=($('nm').value.trim()||'Player').slice(0,12);try{localStorage.setItem('sd-name',NET.name)}catch(e){}searching();};$('back').onclick=()=>location.reload();}
function searching(){netStop();NET.m=null;NET.t0=performance.now();const ov=$('ov');ov.classList.remove('hide');
ov.innerHTML=`<div class="card"><div class="radar"><i></i><i></i><i></i><b>VS</b></div><h1 style="font-size:28px">Finding opponent</h1><p id="srch">Searching for a live player...</p><p id="srchT" style="font-size:13px;color:#a9b8e6">0s</p>
<div id="srchHelp"></div><br><button class="go" id="cancelS" style="background:#152452;color:#fff;border:1px solid #2b3f80;min-height:48px;font-size:17px">Cancel</button></div>`;
$('cancelS').onclick=async()=>{netStop();try{if(NET.m)await rpc('cancel_match',{p_id:NET.m.id,p_token:myToken()});}catch(e){}location.reload();};
const tick=async()=>{const el=$('srchT');if(!el){netStop();return;}const sec=Math.round((performance.now()-NET.t0)/1000);el.textContent=sec+'s';
if(sec>=25&&!$('srchHelp').innerHTML)$('srchHelp').innerHTML=`<p style="font-size:13px">Nobody online yet. Send this link to a friend and keep this screen open, and they'll join your match.</p><button class="go" id="inv" style="background:#ffc83d;color:#3a2600;min-height:46px;font-size:16px">Invite a friend</button>`,$('inv').onclick=async()=>{const t=`Bowl me in Strike Duel! ${location.href.split('#')[0]}`;try{if(navigator.share){await navigator.share({text:t});return;}}catch(e){return;}try{await navigator.clipboard.writeText(t);$('inv').textContent='Link copied!';}catch(e){}};
try{const m=NET.m?await rpc('poll_match',{p_id:NET.m.id,p_token:myToken()}):await rpc('find_match',{p_name:NET.name,p_token:myToken(),p_ver:NETVER});
if(!m||m.status==='cancelled'||m.status==='done'){NET.m=null;return;}NET.m=m;$('srch').textContent='Searching for a live player...';if(m.status==='live'){netStop();matched(m);}}
catch(e){$('srch').textContent='Connection trouble, retrying...';}};
tick();NET.timer=setInterval(tick,1500);}
function matched(m){sfx.strike(1);buzz([20,40,20]);const ov=$('ov');let n=3;
const draw=()=>{ov.innerHTML=`<div class="card"><p class="eyebrow" style="font:13px 'Russo One',sans-serif;letter-spacing:3px;color:#3ee07a">OPPONENT FOUND</p>
<div class="vs"><div class="pl"><span style="color:#4db8ff">YOU</span><b style="font-size:24px;line-height:1.3">${esc(m.me.name)}</b></div><em>VS</em><div class="pl"><span style="color:#ff7a3c">OPPONENT</span><b style="font-size:24px;line-height:1.3">${esc(m.opp.name)}</b></div></div>
<p style="font:64px 'Russo One',sans-serif;color:#ffc83d;margin:10px 0">${n||'GO!'}</p><p style="font-size:13px;color:#a9b8e6">Same lane · same pins · same physics</p></div>`;};
draw();say(m.opp.name+' accepts the challenge!');const iv=setInterval(()=>{n--;if(n>=0){draw();tone(n?660:990,0.15,'square',0.08);}if(n<0){clearInterval(iv);gameMode='online';start();}},800);}
function netPollGame(){netStop();NET.timer=setInterval(async()=>{if(S.mode!=='online'||!NET.m)return netStop();try{const m=await rpc('poll_match',{p_id:NET.m.id,p_token:myToken()});if(m)applyOpp(m);}catch(e){}},1500);}
function applyOpp(m){NET.m=m;const o=S.players&&S.players[1];if(!o)return;const key=JSON.stringify([m.opp.rolls,m.opp.done]);o.rolls=m.opp.rolls||[];o.log=m.opp.log||[];o.done=m.opp.done;o.score=m.opp.score;o.idle=m.opp.idle;
if(key!==NET.last){NET.last=key;if(S.phase!=='over')renderCard();}if(S.phase==='over'&&S.waitOpp)updateWait();}
function netSend(fn,args){NET.q.push([fn,args]);netFlush();}
async function netFlush(){if(NET.busy)return;NET.busy=true;while(NET.q.length){const [fn,args]=NET.q[0];try{const m=await rpc(fn,args);NET.q.shift();if(m&&m.opp)applyOpp(m);}catch(e){await new Promise(r=>setTimeout(r,1500));}}NET.busy=false;}
function endOnline(){S.phase='over';musicStop();rollStop();ambStop();const score=frameScores(S.rolls)[9].c||liveScore();S.disp=score;S.myScore=score;
netSend('finish_match',{p_id:NET.m.id,p_token:myToken(),p_score:score});S.waitOpp=true;S.waitT0=performance.now();updateWait();}
function updateWait(){const o=S.players[1];if(o.done){S.waitOpp=false;showOnlineResult(false);return;}
if(o.idle>75){S.waitOpp=false;showOnlineResult(true);return;}
const fr=frameScores(o.rolls);let f=0;fr.forEach((x,i)=>{if(x.r.length)f=i+1;});
$('ov').innerHTML=`<div class="card"><div class="radar"><i></i><i></i><i></i><b>${S.myScore}</b></div><h1 style="font-size:26px">You scored ${S.myScore}</h1><p>Waiting for <b style="color:#ff7a3c">${esc(o.name)}</b> to finish...</p><p style="font:22px 'Russo One',sans-serif;color:#fff">${esc(o.name)}: ${liveOf(1)} <span style="font-size:14px;color:#a9b8e6">after ${f} frame${f===1?'':'s'}</span></p><p style="font-size:12px;color:#7f8cc0">${liveOf(1)+ (10-f)*30<S.myScore?'They can no longer catch you!':'Still in reach of your score'}</p></div>`;$('ov').classList.remove('hide');}
function rollStats(r){const fr=frameScores(r);let st=0,sp=0,op=0,fb=[],run=0,best=0;fr.forEach((f,i)=>{const a=f.r;if(!a.length)return;fb.push(a[0]);
if(a[0]===10){st++;run++;best=Math.max(best,run);if(i===9){if(a[1]===10){st++;run++;best=Math.max(best,run);if(a[2]===10){st++;}}}}else{run=0;if(a.length>1&&a[0]+a[1]===10)sp++;else if(a.length>1)op++;}});
return {strikes:st,spares:sp,opens:op,bestRun:best,fb:fb.length?(fb.reduce((x,y)=>x+y,0)/fb.length).toFixed(1):'0'};}
function showOnlineResult(forfeit){netStop();sfx.buzzer();const me=S.players[0],o=S.players[1];me.name=NET.m.me.name;const a={name:me.name,rolls:S.rolls,score:S.myScore},b={name:o.name,rolls:o.rolls,score:forfeit?liveOf(1):(o.score!=null?o.score:liveOf(1))};
const win=forfeit||a.score>b.score,tie=!forfeit&&a.score===b.score;confetti(win?160:40);setTimeout(()=>say(tie?"It's a tie!":win?'You win!':o.name+' wins!'),300);
try{const rec=JSON.parse(localStorage.getItem('sd-online')||'{"w":0,"l":0,"t":0}');rec[tie?'t':win?'w':'l']++;localStorage.setItem('sd-online',JSON.stringify(rec));S.rec=rec;}catch(e){S.rec=null;}
const sa=rollStats(a.rolls),sb=rollStats(b.rolls),rows=[['Strikes','strikes'],['Spares','spares'],['Best run','bestRun'],['1st ball avg','fb'],['Open frames','opens']];
const mcls=x=>x==='X'?'x':x==='/'?'sp':x==='-'?'g':'',card=(p,i)=>`<div class="endcard two" style="--pc:${PCOL[i]}">`+frameScores(p.rolls).map((f,k)=>`<div><i>${k+1}</i><b>${marks(f,k).filter(x=>x!=='').map(x=>`<span class="${mcls(x)}">${x}</span>`).join('')||'-'}</b><em>${f.c!=null?f.c:''}</em></div>`).join('')+'</div>';
$('ov').innerHTML=`<div class="card endv"><p class="eyebrow">ONLINE MATCH</p><h1 style="font-size:36px;color:${tie?'#ffc83d':win?'#3ee07a':'#ff6b78'};text-shadow:0 0 20px ${tie?'#ffc83d':win?'#3ee07a':'#ff6b78'}">${tie?'DEAD HEAT':win?'VICTORY!':'DEFEAT'}</h1>${forfeit?'<p class="say2">Your opponent left the match. Win by forfeit.</p>':''}
<div class="vs"><div class="pl${win?' win':''}"><span style="color:#4db8ff">${esc(a.name)} (you)</span><b>${a.score}</b></div><em>VS</em><div class="pl${!win&&!tie?' win':''}"><span style="color:#ff7a3c">${esc(b.name)}</span><b>${b.score}</b></div></div>
${tie?'':`<p class="say2">${win?'Won':'Lost'} by ${Math.abs(a.score-b.score)} pin${Math.abs(a.score-b.score)===1?'':'s'}</p>`}${S.rec?`<p class="bestl">Online record: ${S.rec.w}W · ${S.rec.l}L${S.rec.t?' · '+S.rec.t+'T':''}</p>`:''}
${card(a,0)}${card(b,1)}
<table class="cmp">${rows.map(([l,k])=>{const x=+sa[k],y=+sb[k],lowBetter=k==='opens';const ax=lowBetter?x<y:x>y,by=lowBetter?y<x:y>x;return `<tr><td class="${ax?'bt':''}">${sa[k]}</td><td>${l}</td><td class="${by?'bt':''}">${sb[k]}</td></tr>`;}).join('')}</table>
<div class="endbtns"><button class="go pulse" id="again">NEW MATCH</button><button class="go" id="share" style="background:#152452;color:#fff;border:1px solid #2b3f80">Main menu</button></div></div>`;
$('ov').classList.remove('hide');$('again').onclick=()=>searching();$('share').onclick=()=>location.reload();renderCard();setInfo(tie?'DEAD HEAT':win?'VICTORY':'DEFEAT',a.score+' - '+b.score);}
const PCOL=['#4db8ff','#ff7a3c'],PK=['rolls','frame','ballN','strikeRun','fire','bestRun','strikes','spares','opens','gutters','splits','splitsMade','first','pockets','wasSplit','rackFresh','aimX','finished'];
function liveOf(i){const r=pRolls(i);const fr=frameScores(r);let t=0;for(const f of fr)t+=f.s!=null?f.s:f.r.reduce((a,b)=>a+b,0);return t;}
function freshPlayer(name){return {name,rolls:[],frame:0,ballN:0,strikeRun:0,fire:false,bestRun:0,strikes:0,spares:0,opens:0,gutters:0,splits:0,splitsMade:0,first:[],pockets:0,wasSplit:false,rackFresh:true,aimX:0.55,finished:false};}
function savePlayer(){const p=S.players[S.cur];for(const k of PK)p[k]=S[k];}
function loadPlayer(i){S.cur=i;const p=S.players[i];for(const k of PK)S[k]=Array.isArray(p[k])?p[k]:p[k];S.pins=PH.newPins();S.rackFresh=true;S.disp=liveScore();prevMk=[];prevC=frameScores(S.rolls).map(f=>f.c);renderCard();}
function showPass(){S.phase='pass';S.ball=null;S.W=null;const i=S.cur,p=S.players[i],o=S.players[1-i],me=liveOf(i),them=liveOf(1-i),d=me-them;
const lead=S.frame===0&&i===0?'First to bowl':d===0?'All square':(d>0?p.name+' leads by '+d:o.name+' leads by '+(-d));
const ov=$('ov');ov.innerHTML=`<div class="card"><p class="eyebrow" style="font:13px 'Russo One',sans-serif;letter-spacing:3px;color:#a9b8e6">FRAME ${Math.min(10,S.frame+1)} OF 10</p><h1 style="color:${PCOL[i]};text-shadow:0 0 18px ${PCOL[i]}">${esc(p.name)}</h1><p style="font:18px 'Russo One',sans-serif;color:#fff">YOUR TURN</p><p>${esc(lead)}</p><p style="font-size:13px;color:#a9b8e6">${i===0&&S.frame===0?'':'Pass the phone to '+esc(p.name)}</p><br><button class="go pulse" id="ready" style="background:${PCOL[i]};box-shadow:0 5px 0 rgba(0,0,0,.35),0 0 24px ${PCOL[i]}">I'M READY</button></div>`;
ov.classList.remove('hide');setInfo(p.name.toUpperCase()+' UP','Frame '+Math.min(10,S.frame+1));renderCard();
$('ready').onclick=()=>{ov.classList.add('hide');S.phase='aim';S.timer=0;S.ballIn=S.clock+0.15;S.ballThud=0;tone(660,0.1,'triangle',0.1);tone(990,0.14,'triangle',0.1,0.08);
setInfo('SWIPE TO BOWL',S.rackFresh?`${p.name} · frame ${Math.min(10,S.frame+1)}`:'Pick up the spare');say(p.name+", you're up!");};}
function esc(t){return String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));}
function start(){audio();try{speechSynthesis.cancel()}catch(e){}fresh();prevMk=[];prevC=[];scorePops.length=0;S.mode=gameMode;
if(S.mode==='online'){S.players=[freshPlayer(NET.m.me.name),Object.assign(freshPlayer(NET.m.opp.name),{log:[],done:false,idle:0})];S.cur=0;S.log=[];NET.last='';netPollGame();}
else if(S.mode==='duel'){S.players=[freshPlayer(duelNames[0]),freshPlayer(duelNames[1])];S.cur=0;loadPlayer(0);}else{try{GHOST=JSON.parse(localStorage.getItem('sd-ghost')||'null')}catch(e){GHOST=null}S.log=[];}
S.phase='intro';S.timer=0;banner('LANE 12','STRIKE DUEL','#4db8ff');camS.p=v3(0,2.7,54.4);camS.t=v3(0,1.05,61.8);camS.f=0.95;
$('ov').classList.add('hide');renderCard();setInfo('GET READY','Frame 1');musicStart();ambStart();sfx.roar(0.14);say("Let's bowl!");}
function throwBall(speed,ang,hook){
if(S.phase!=='aim')return;S.acc=0;S.G=null;
if(S.mode!=='duel'){S.log.push({f:S.frame,n:S.ballN,x:S.aimX,sp:speed,an:ang,hk:hook});
const glog=S.mode==='online'?(S.players&&S.players[1].log):(GHOST&&GHOST.log);
if(glog){const g=glog.find(t=>t.f===S.frame&&t.n===S.ballN),pins=g&&ghostPins(S.frame,S.ballN,glog);if(pins)S.G={W:{t:0,ev:[],pins,ball:PH.newBall(g.x,g.an,g.sp,g.hk)},rng:seeded(SEED),label:S.mode==='online'?S.players[1].name.toUpperCase():'BEST'};}}
S.rng=seeded(SEED);PH.setRnd(S.rng);S.pinsBefore=PH.standing({pins:S.pins}).length;
S.ball=PH.newBall(S.aimX,ang,speed,hook);S.W={t:0,ev:[],pins:S.pins,ball:S.ball};S.phase='roll';S.timer=0;S.impactX=null;S.pocket=false;S.trail=[];
S.last={mph:speed*0.6818,hook};S.throws=(S.throws||0)+1;sfx.release();rollStart();buzz(15);
const hk=Math.abs(hook)<0.12?'Straight':hook<0?`Hook ← ${Math.round(Math.abs(hook)*100)}%`:`Hook → ${Math.round(hook*100)}%`;
setInfo(`${(speed*0.6818).toFixed(1)} MPH`,hk);{const m=speed*0.6818,tag=m<11?'SLOW ROLL':m<14.5?'SMOOTH':m<17.5?'FAST':'HEAT!';pop(`${m.toFixed(1)} MPH · ${tag}`,m>=17.5?'#ff9a3c':'#c9d6ff',20,H*0.62);}S.wobbled={};S.rec=[];S.arrowDone=0;S.arrowHit=null;
}
function evaluate(){
const st=PH.standing(S.W),knocked=S.pinsBefore-st.length,full=S.rackFresh,gut=S.ball&&S.ball.gut&&knocked===0;
S.rolls.push(knocked);if(S.ballN===0||(S.frame===9&&full))S.first.push(knocked);
const strike=full&&knocked===10,spare=!full&&st.length===0;
const split=full&&!strike&&PH.isSplit(st);S.lastStrike=strike;if(knocked>0)bumpScore();
if(strike){if(unlock('lava'))setTimeout(()=>pop('LAVA BALL UNLOCKED','#ff7a3c',22,H*0.3),900);S.strikes++;S.strikeRun++;S.deckGlow=2.2;goal('strike');if(S.strikeRun>=2)goal('double');if(S.strikeRun>=3)goal('turkey');if(S.strikeRun>=5)goal('five');S.bestRun=Math.max(S.bestRun,S.strikeRun);const r=S.strikeRun;
const name=r>=12?'PERFECT GAME':r>=6?r+'-BAGGER':r===5?'5-BAGGER':r===4?'HAMBONE':r===3?'TURKEY':r===2?'DOUBLE':'STRIKE';
banner(name,r>1?'STRIKE':'ALL TEN','#ffc83d',name+'!  •  '+name+'!',true);sfx.strike(r);confetti(60+r*15);S.crowdJump=1;S.shake=0.5;S.flash=0.35;S.flashCol='255,215,120';buzz([30,40,90]);
const line=r>=12?'Perfect game!':r===2?'Double!':r===3?'Turkey!':r===4?'Hambone!':r>=5?r+' in a row!':'Strike!';setTimeout(()=>say(line),150);
if(r===2){S.fire=true;setTimeout(()=>{sfx.fire();pop('BALL ON FIRE','#ff7a3c',24,H*0.58);},700);setTimeout(()=>say("You're on fire!"),1300);}
}else if(spare){S.spares++;goal('spare');if(S.wasSplit){S.splitsMade++;goal('split');banner('SPLIT CONVERTED','SPARE','#3ee07a','WHAT A CONVERSION!');setTimeout(()=>say('What a conversion!'),150);confetti(70);S.crowdJump=1;}
else{banner('SPARE','CLEANED UP','#4db8ff','SPARE!');setTimeout(()=>say('Spare!'),150);confetti(30);S.crowdJump=0.7;}sfx.spare();S.flash=0.25;S.flashCol='120,200,255';}
else{if(knocked===0){if(gut){S.gutters++;pop('GUTTER BALL','#ff4d5e',30);sfx.aww();setTimeout(()=>say('Gutter ball.'),150);}else{pop('MISSED','#ff4d5e',28);sfx.aww();}}
else pop(knocked+(knocked===1?' PIN':' PINS'),'#ffffff',30);
const nm=full&&st.length?leaveName(st):null;if(!split&&nm&&knocked>0)pop(nm,'#c9d6ff',20);
if(full&&!strike){const tip=coachTip(knocked,gut);if(tip)setTimeout(()=>pop(tip,'#a9b8e6',16,H*0.72),900);}
if(st.some(n=>S.wobbled&&S.wobbled[n]))setTimeout(()=>pop('STILL STANDING','#ff9a3c',20,H*0.36),300);
if(split){S.splits++;const tag=nm&&/SPLIT|FOUR|CHURCH/.test(nm)?nm:'SPLIT';pop(tag,'#ff4d5e',26);sfx.split();setTimeout(()=>say(tag==='7-10 SPLIT'?'Seven ten split!':'Split!'),700);sfx.ooh();}
}
S.wasSplit=split;
if(full&&!strike&&(S.frame<9||S.ballN===0||S.ballN===1)){if(S.strikeRun>0&&S.fire)setTimeout(()=>sfx.open(),200);S.strikeRun=0;S.fire=false;}
if(!strike&&!spare&&!full){if(S.frame<9||S.ballN===1)S.opens++;sfx.open();}
// what's next
let next;
if(S.frame<9){if(strike||S.ballN===1)next='new';else next='keep';}
else{const fr=frameScores(S.rolls)[9].r;
if(S.ballN===0)next=strike?'new':'keep';
else if(S.ballN===1){const a=fr[0],b=fr[1];next=(a===10||a+b===10)?(a===10&&b!==10?'keep':'new'):'end';}
else next='end';}
S.next=next;S.disp=S.disp;renderCard();
if(S.mode==='online'&&NET.m){const e=Object.assign({},S.log[S.log.length-1],{k:knocked});netSend('submit_throw',{p_id:NET.m.id,p_token:myToken(),p_rolls:S.rolls.slice(),p_entry:e});}
S.phase='result';S.timer=0;
}
function startSweep(){S.phase='sweep';S.timer=0;S.sweep={t:0,mode:S.next==='keep'?'keep':'new',set:false};sfx.sweep();}
function afterSweep(){
const n=S.next;
if(S.mode==='duel'){const done=(S.frame<9&&n==='new')||n==='end';
if(done){if(n==='end')S.finished=true;else{S.frame++;S.ballN=0;}S.rackFresh=true;savePlayer();
if(S.cur===1&&S.finished){end();return;}loadPlayer(1-S.cur);showPass();return;}}
if(n==='end'){end();return;}
if(n==='keep'){S.ballN++;S.rackFresh=false;}
else{if(S.frame<9){S.frame++;S.ballN=0;}else S.ballN++;S.rackFresh=true;}
S.ball=null;S.W=null;S.phase='aim';S.timer=0;S.ballIn=S.clock+0.95;S.ballThud=0;renderCard();
const left=PH.standing({pins:S.pins}).length;
setInfo('SWIPE TO BOWL',S.ballN===0||left===10?`Frame ${S.frame+1}${S.frame===9&&S.ballN>0?' · bonus ball':''} · curve it to hook`:`${left} pin${left>1?'s':''} left · pick up the spare`);
if(S.frame===9&&S.ballN===0&&n==='new')pop('10TH FRAME','#ffc83d',28,H*0.3);else if(n==='new'&&S.ballN===0)pop('FRAME '+(S.frame+1),'#c9d6ff',24,H*0.3);
}
function endDuel(){S.phase='over';musicStop();rollStop();ambStop();sfx.buzzer();S.players.forEach((p,i)=>{p.score=frameScores(p.rolls)[9].c||liveOf(i);});
const [a,b]=S.players,tie=a.score===b.score,w=tie?-1:(a.score>b.score?0:1);confetti(140);setTimeout(()=>say(tie?"It's a tie!":S.players[w].name+' wins!'),400);
const fb=p=>p.first.length?(p.first.reduce((x,y)=>x+y,0)/p.first.length).toFixed(1):'0';
const rows=[['Strikes',p=>p.strikes],['Spares',p=>p.spares],['Best run',p=>p.bestRun],['1st ball avg',p=>+fb(p)],['Pocket hits',p=>p.pockets||0],['Splits made',p=>p.splitsMade]];
const mcls=x=>x==='X'?'x':x==='/'?'sp':x==='-'?'g':'',card=(p,i)=>`<div class="endcard two" style="--pc:${PCOL[i]}">`+frameScores(p.rolls).map((f,k)=>`<div><i>${k+1}</i><b>${marks(f,k).filter(x=>x!=='').map(x=>`<span class="${mcls(x)}">${x}</span>`).join('')||'-'}</b><em>${f.c!=null?f.c:''}</em></div>`).join('')+'</div>';
$('ov').innerHTML=`<div class="card endv"><p class="eyebrow">DUEL RESULT</p><h1 style="font-size:34px;color:${tie?'#ffc83d':PCOL[w]};text-shadow:0 0 20px ${tie?'#ffc83d':PCOL[w]}">${tie?'DEAD HEAT!':esc(S.players[w].name)+' WINS!'}</h1>
<div class="vs">${[0,1].map(i=>`<div class="pl${w===i?' win':''}"><span style="color:${PCOL[i]}">${esc(S.players[i].name)}</span><b>${S.players[i].score}</b></div>`).join('<em>VS</em>')}</div>
${tie?'':`<p class="say2">Won by ${Math.abs(a.score-b.score)} pin${Math.abs(a.score-b.score)===1?'':'s'}</p>`}
${card(a,0)}${card(b,1)}
<table class="cmp">${rows.map(([l,f])=>{const x=f(a),y=f(b);return `<tr><td class="${x>y?'bt':''}">${x}</td><td>${l}</td><td class="${y>x?'bt':''}">${y}</td></tr>`;}).join('')}</table>
<div class="endbtns"><button class="go pulse" id="again">REMATCH</button><button class="go" id="share" style="background:#152452;color:#fff;border:1px solid #2b3f80">Main menu</button></div></div>`;
$('ov').classList.remove('hide');$('again').onclick=start;$('share').onclick=()=>location.reload();renderCard();setInfo('DUEL OVER',tie?'Dead heat':S.players[w].name+' wins');}
function end(){
if(S.phase==='over')return;if(S.mode==='duel'){endDuel();return;}if(S.mode==='online'){endOnline();return;}S.phase='over';musicStop();rollStop();ambStop();sfx.buzzer();const score=frameScores(S.rolls)[9].c||liveScore();S.disp=score;
const perfect=score===300;confetti(perfect?200:90);setTimeout(()=>say(perfect?'Perfect game! Three hundred!':"That's the game!"),400);
let best=0;try{best=+localStorage.getItem('sd-best')||0;if(score>best)localStorage.setItem('sd-best',score);if(score>best||!localStorage.getItem('sd-ghost'))localStorage.setItem('sd-ghost',JSON.stringify({score,log:S.log,cum:frameScores(S.rolls).map(f=>f.c)}));}catch(e){}
const isBest=score>best,fb=S.first.length?(S.first.reduce((a,b)=>a+b,0)/S.first.length).toFixed(1):'0';
const grade=score>=240?['S','#3ee07a']:score>=190?['A','#4db8ff']:score>=150?['B','#ffc83d']:score>=110?['C','#ff9a3c']:['D','#ff4d5e'];
const fr=frameScores(S.rolls),mcls=x=>x==='X'?'x':x==='/'?'sp':x==='-'?'g':'',cells=fr.map((f,i)=>`<div class="${f.r[0]===10&&i<9?'xs':''}"><i>${i+1}</i><b>${marks(f,i).filter(x=>x!=='').map(x=>`<span class="${mcls(x)}">${x}</span>`).join('')||'-'}</b><em>${f.c!=null?f.c:''}</em></div>`).join('');
const say2=score>=270?'Legendary.':score>=240?'Pro-level bowling!':score>=190?'Big-time game.':score>=150?'Solid game!':score>=110?'Getting warmed up.':'Every pro started here.';
if(score>=150)goal('s150');if(score>=200)goal('s200');if(score>=250)goal('s250');if(perfect)goal('perfect');if(S.opens===0)goal('clean');
const ng=(S.newGoals||[]).map(id=>GOALS.find(x=>x[0]===id)[1]);
const gold=score>=150&&unlock('gold');
$('ov').innerHTML=`<div class="card endv"><p class="eyebrow">${perfect?'PERFECT GAME':'GAME OVER'}</p>
<div class="stamp" style="--gc:${grade[1]}"><span>${grade[0]}</span><small>GRADE</small></div>
<b id="fs" class="fscore">0</b><p class="say2">${say2}</p>
${isBest&&best>0?'<div class="ribbon">NEW PERSONAL BEST</div>':`<p class="bestl">Your best: ${Math.max(best,score)}</p>`}${gold?'<div class="ribbon gold">GOLD BALL UNLOCKED</div>':''}
${ng.length?`<div class="endgoals">${ng.map(t=>`<span>&#10003; ${t}</span>`).join('')}</div>`:''}<div class="endcard">${cells}</div>
<div class="stats3"><div><b style="color:#ffc83d">${S.strikes}</b><span>Strikes</span></div><div><b style="color:#4db8ff">${S.spares}</b><span>Spares</span></div><div><b>${S.bestRun}</b><span>Best run</span></div>
<div><b>${fb}</b><span>1st ball avg</span></div><div><b style="color:#3ee07a">${S.pockets||0}</b><span>Pocket hits</span></div><div><b>${S.splitsMade}/${S.splits}</b><span>Splits made</span></div></div>
<p class="lab2" style="margin-top:2px">Ball for next game</p><div class="chips" id="ballChips"></div><div class="endbtns"><button class="go pulse" id="again">PLAY AGAIN</button><button class="go" id="share">Share</button></div></div>`;
$('ov').classList.remove('hide');renderChips();{const el=$('fs'),t0=performance.now();const tick=now=>{const k=Math.min(1,(now-t0)/1300),e=1-Math.pow(1-k,3);el.textContent=Math.round(score*e);if(k<1)requestAnimationFrame(tick);};requestAnimationFrame(tick);}$('again').onclick=start;$('share').onclick=async()=>{const t=`I bowled ${score} in Strike Duel. Can you beat it? ${location.href}`;try{if(navigator.share){await navigator.share({text:t});return;}}catch(e){return;}try{await navigator.clipboard.writeText(t);$('share').textContent='Copied!';}catch(e){$('share').textContent='Copy failed';}};renderCard();setInfo('GAME OVER','Tap play again');
}
function handleEvents(){
const W2=S.W;if(!W2)return;for(const e of W2.ev){
if(e.k==='impact'){const n=S.pinsBefore;S.impactX=e.x;const full=S.rackFresh;const pocket=full&&Math.abs(e.x)>0.1&&Math.abs(e.x)<0.5;S.pocket=pocket;if(pocket){S.pockets=(S.pockets||0)+1;if(S.pockets>=3)goal('pocket3');}
sfx.crash(n);S.shake=0.25+n*0.035;buzz(25);S.crowdJump=0.6;
if(full){S.slow=pocket?0.7:0.45;if(pocket)pop('POCKET!','#3ee07a',24,H*0.6);}
const bs=ballScreen();if(bs){burst(bs.x,bs.y,'#ffffff',18,0.8);dust(bs.x,bs.y,full?16:8);}
const bz=S.ball?S.ball.z:60.5,bx=S.ball?S.ball.x:e.x;rings.push({x:bx,z:bz,t:0,dur:0.7,max:3.2,col:S.fire?'255,120,50':pocket?'120,255,170':'200,220,255'});if(pocket)rings.push({x:bx,z:bz,t:-0.12,dur:0.8,max:4.4,col:'255,215,110'});}
else if(e.k==='ballpin'||e.k==='pinpin'){sfx.pin(e.sp/10);const p=S.pins[e.p-1],s=proj(v3(p.x,0.8,p.z));if(s&&e.sp>3)burst(s.x,s.y,e.sp>7?'#ffe2b8':'#ffffff',e.sp>7?6:3,0.5);}
else if(e.k==='thud'){sfx.thud();}
else if(e.k==='gutter'){sfx.gutter();rollSet(0.3,true);S.shake=0.15;buzz(20);const bs=ballScreen();if(bs)burst(bs.x,bs.y,'#4db8ff',10,0.5);}
else if(e.k==='pit'){sfx.pit();rollStop();}
else if(e.k==='wall')sfx.wall();
else if(e.k==='latefall'){sfx.ooh();S.crowdJump=0.5;pop('IT FALLS!','#3ee07a',22,H*0.36);if(S.wobbled)delete S.wobbled[e.p];}
else if(e.k==='wobble'){if(S.wobbled)S.wobbled[e.p]=1;}
}W2.ev.length=0;}
function camTarget(){
if(S.phase==='aim'||S.phase==='pass'||S.phase==='over'||S.phase==='ready'||S.phase==='intro')return {p:v3(S.aimX*0.45+Math.sin(S.clock*0.7)*0.05,3.3+Math.sin(S.clock*0.9)*0.04,-10.5),t:v3(S.aimX*0.12,0.3,42),r:3,f:1.4};
if(S.phase==='roll'&&S.ball){const b=S.ball,z=Math.min(b.z,49);return {p:v3(b.x*0.35,3.0+Math.max(0,z-30)*0.03,Math.max(-10.5,z-11.5)),t:v3(b.x*0.2,0.3,Math.min(61.5,z+42)),r:7,f:1.4-Math.max(0,z-20)/29*0.3};}
if(S.phase==='replay'){const k=S.rec.length?S.rp.t/S.rec.length:0;return {p:v3(2.4-k*1.2,1.5,51.5+k*2.5),t:v3(-0.2,0.7,61),r:4,f:1.0};}
if(S.phase==='settle'&&S.pins.some(p=>p.st==='stand'&&p.wob>0.25)){const w=S.pins.filter(p=>p.st==='stand'&&p.wob>0.25)[0];return {p:v3(w.x*0.6,1.9,55.6),t:v3(w.x,0.9,w.z),r:2.5,f:1.1};}
if(S.phase==='result'&&S.lastStrike){const a=Math.sin(S.timer*0.9)*1.3;return {p:v3(a,3.0,54.6),t:v3(a*0.15,1.0,61.8),r:2.2,f:0.95};}
return {p:v3(0,2.7,54.4),t:v3(0,1.05,61.8),r:3.6,f:0.95};}
function update(dt){
S.clock+=dt;S.timer+=dt;if(!S.drag)S.pull=Math.max(0,(S.pull||0)-dt*4);if(ambN&&AC)ambN.g.gain.setTargetAtTime(0.028+S.crowdJump*0.07,AC.currentTime,0.25);
S.crowdJump=Math.max(0,S.crowdJump-dt*0.7);S.flash=Math.max(0,S.flash-dt);S.shake=Math.max(0,S.shake-dt*1.6);S.swipeFade=Math.max(0,S.swipeFade-dt*2.5);
if(S.disp<liveScore())S.disp=Math.min(liveScore(),S.disp+1+Math.floor(dt*30));
for(let i=parts.length-1;i>=0;i--){const p=parts[i];p.life-=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;if(p.conf){p.vx+=Math.sin(S.clock*3+i)*20*dt;p.rot+=dt*6;}else if(p.fl){p.vy-=40*dt;p.r*=1+dt*1.2;}else if(p.smoke){p.vx*=1-dt*2;p.vy=p.vy*(1-dt*2)-12*dt;p.r*=1+dt*1.6;}else p.vy+=420*dt;if(p.life<=0)parts.splice(i,1);}
for(let i=pops.length-1;i>=0;i--){const p=pops[i];p.life-=dt;p.y-=30*dt;if(p.life<=0)pops.splice(i,1);}
for(let i=scorePops.length-1;i>=0;i--){scorePops[i].life-=dt;if(scorePops[i].life<=0)scorePops.splice(i,1);}
S.deckGlow=Math.max(0,(S.deckGlow||0)-dt);
if(S.phase==='aim'&&S.ballIn!=null&&!S.ballThud&&S.clock-S.ballIn>0.34){S.ballThud=1;sfx.thud();buzz(10);}
for(let i=rings.length-1;i>=0;i--){rings[i].t+=dt;if(rings[i].t>=rings[i].dur)rings.splice(i,1);}
if(S.ball&&!S.ball.gut&&S.ball.z>13&&S.ball.z<16&&!S.arrowDone){S.arrowDone=1;const bw=2*LH/39,bd=(LH-S.ball.x)/bw;let best=null,bd2=9;for(const b of [5,10,15,20,25,30,35])if(Math.abs(b-bd)<bd2){bd2=Math.abs(b-bd);best=b;}if(bd2<3){S.arrowHit={b:best,t:S.clock};sfx.tick();}}
for(let i=flashes.length-1;i>=0;i--){flashes[i].l-=dt;if(flashes[i].l<=0)flashes.splice(i,1);}
if(S.banner){S.banner.life-=dt;if(S.banner.life<=0)S.banner=null;}
// camera
const ct=camTarget(),k=Math.min(1,dt*(S.phase==='intro'?2.2:ct.r));
if(S.phase!=='intro'||S.timer>0.5){camS.p=v3(lerp(camS.p.x,ct.p.x,k),lerp(camS.p.y,ct.p.y,k),lerp(camS.p.z,ct.p.z,k));camS.t=v3(lerp(camS.t.x,ct.t.x,k),lerp(camS.t.y,ct.t.y,k),lerp(camS.t.z,ct.t.z,k));camS.f=lerp(camS.f,ct.f,k);}
const zt=S.slow>0?1:0;S.zoom+=(zt-S.zoom)*Math.min(1,dt*4);
if(S.phase==='intro'){if(S.timer>2.3&&S.mode==='duel'){showPass();return;}if(S.timer>2.3){S.phase='aim';S.timer=0;setInfo('SWIPE TO BOWL','Curve it to hook · drag the ball to move');}return;}
if(S.phase==='roll'||S.phase==='settle'||S.phase==='result'){
// fixed 1/60 s physics steps: identical swipe = identical result on any device or frame rate
S.acc=(S.acc||0)+dt;let guard=0;
while(S.acc>=FIX&&guard++<12){S.acc-=FIX;PH.setRnd(S.rng);PH.step(S.W,FIX);if(S.G){PH.setRnd(S.G.rng);PH.step(S.G.W,FIX);S.G.W.ev.length=0;PH.setRnd(S.rng);}const bb=S.ball;
if(S.impactX==null&&S.W.ev.some(e=>e.k==='impact'))S.impactX=S.W.ev.find(e=>e.k==='impact').x;
if(S.phase!=='result'&&S.rec&&S.rec.length<420){S.rec.push({b:bb?{x:bb.x,y:bb.y,z:bb.z,roll:bb.roll,vx:bb.vx,gone:bb.gone,gut:bb.gut}:null,p:S.pins.map(p=>({n:p.n,x:p.x,z:p.z,y:p.y,st:p.st,th:p.th,dir:p.dir,wob:p.wob,wobPh:p.wobPh,gone:p.gone})),hit:S.impactX!=null});}
if(S.phase==='roll'&&bb&&bb.gone){S.phase='settle';S.timer=0;S.t0=S.W.t;}
else if(S.phase==='settle'&&((PH.settled(S.W)&&S.W.t-S.t0>0.5)||S.W.t-S.t0>4.5)){handleEvents();evaluate();}}
handleEvents();const b=S.ball;
if(b&&!b.gone){const sp=Math.hypot(b.vx,b.vz);rollSet(b.gut?0.28:0.22+sp*0.006,b.gut,sp/(2*Math.PI*PH.BALL_R)*0.5);
const s=proj(v3(b.x,PH.BALL_R+b.y,b.z));if(s){S.trail.push({x:s.x,y:s.y,r:PH.BALL_R*s.s});if(S.trail.length>8)S.trail.shift();
if(S.fire)for(let q=0;q<2;q++)parts.push({x:s.x+(Math.random()-0.5)*PH.BALL_R*s.s*1.4,y:s.y-PH.BALL_R*s.s*0.3,vx:(Math.random()-0.5)*30,vy:-30-Math.random()*60,life:0.3+Math.random()*0.3,c:Math.random()<0.5?'#ffc23a':'#ff4a1a',r:PH.BALL_R*s.s*(0.5+Math.random()*0.5),fl:1});}}
if(S.phase==='result'&&S.timer>(S.next==='end'?1.8:S.lastStrike?1.4:1.5)){if(S.lastStrike&&S.rec&&S.rec.length>30)startReplay();else startSweep();}
}
if(S.phase==='replay'){const r=S.rp;r.t+=dt*60*0.42;const i=Math.min(S.rec.length-1,Math.floor(r.t));applySnap(S.rec[i]);if(!r.boom&&S.rec[i].hit){r.boom=true;sfx.crash(10);S.shake=0.3;}if(r.t>=S.rec.length-1)endReplay();}
if(S.phase==='sweep'){const sw=S.sweep;sw.t+=dt;const t=sw.t/1.6;
sw.rz=t<0.22?57.4:t<0.52?lerp(57.4,64.3,(t-0.22)/0.3):t<0.72?lerp(64.3,57.4,(t-0.52)/0.2):57.4;
sw.ry=t<0.18?lerp(3.2,0.32,t/0.18):t<0.74?0.32:Math.min(3.2,lerp(0.32,3.2,(t-0.74)/0.18));
sw.lift=sw.mode==='keep'?(t<0.1?0:t<0.22?(t-0.1)/0.12*1.6:t<0.74?1.6:t<0.9?1.6*(1-(t-0.74)/0.16):0):0;
for(const p of S.pins){if(p.gone)continue;const dead=p.st!=='stand'||sw.mode==='new';if(!dead)continue;if(t>0.22&&t<0.55&&p.z<sw.rz+0.3){p.z=sw.rz+0.3;}if(p.z>63.5||(t>0.55&&p.z<57.5))p.gone=true;}
if(sw.mode==='new'&&t>=0.74&&!sw.set){sw.set=true;S.pins=PH.newPins();for(const p of S.pins)p.drop=1.8;}
if(sw.set)for(const p of S.pins){p.drop=Math.max(0,1.8*(1-(t-0.74)/0.2));if(p.drop===0&&!sw.clack){sw.clack=true;sfx.drop();}}
if(t>=1){if(sw.mode==='keep')S.pins=PH.newPins(S.pins);S.sweep=null;afterSweep();}}
}
function drawPinsAndBall(){
const items=[];
if(S.phase==='aim'&&!S.rackFresh){ctx.save();ctx.globalCompositeOperation='lighter';const pu=0.45+0.25*Math.sin(S.clock*5);for(const p of S.pins){if(p.gone||p.st!=='stand')continue;glow(v3(p.x,0.01,p.z),0.75,'77,184,255',pu,0.4);}ctx.restore();}
for(const p of S.pins){if(p.gone||p.st==='pit')continue;const y=p.y+(p.drop||0)+(S.sweep&&p.st==='stand'?S.sweep.lift:0);items.push({d:cam(v3(p.x,0.6,p.z)).z,f:()=>{if(y<0.5)pinShadow(p.x,p.z,0.4*(1-y*1.4));drawPin(p.x,y+0.19*Math.sin(p.th||0),p.z,pinAxis(p));}});}
const bw=ballWorld(),showBall=!(S.ball&&S.ball.gone)&&S.phase!=='ready'&&S.phase!=='intro'&&S.phase!=='sweep'&&S.phase!=='over';
if(showBall)items.push({d:cam(bw).z,f:()=>{const b=S.ball;
if(b&&S.trail.length){const col=S.fire?'255,110,40':'180,160,255';S.trail.forEach((t,i)=>{const a=(i+1)/S.trail.length*(S.fire?0.3:0.12);ctx.fillStyle=`rgba(${col},${a})`;ctx.beginPath();ctx.arc(t.x,t.y,t.r*(0.5+0.5*(i+1)/S.trail.length),0,Math.PI*2);ctx.fill();});}
const sh=proj(v3(bw.x,b&&b.gut?-0.28:0,bw.z));if(sh){ctx.fillStyle='rgba(20,8,0,.45)';ctx.beginPath();ctx.ellipse(sh.x,sh.y,0.42*sh.s,0.13*sh.s,0,0,Math.PI*2);ctx.fill();}
const s=proj(bw);if(s)drawBallScr(s.x,s.y,PH.BALL_R*s.s,b?b.roll:0,b?b.vx/12:0);}});
if(S.G&&S.G.W.ball&&!S.G.W.ball.gone&&(S.phase==='roll'||S.phase==='settle'||S.phase==='result')){const gb=S.G.W.ball,gw=v3(gb.x,PH.BALL_R+gb.y,gb.z);
items.push({d:cam(gw).z+0.01,f:()=>{const s=proj(gw);if(!s)return;const R=PH.BALL_R*s.s;ctx.save();ctx.globalAlpha=0.55;const g=ctx.createRadialGradient(s.x-R*0.35,s.y-R*0.4,R*0.05,s.x,s.y,R);g.addColorStop(0,'#ffffff');g.addColorStop(0.5,'rgba(120,220,255,.75)');g.addColorStop(1,'rgba(77,184,255,.25)');
ctx.fillStyle=g;ctx.beginPath();ctx.arc(s.x,s.y,R,0,Math.PI*2);ctx.fill();ctx.globalAlpha=0.9;ctx.strokeStyle='#bfe9ff';ctx.lineWidth=Math.max(1,R*0.08);ctx.setLineDash([R*0.3,R*0.2]);ctx.stroke();ctx.setLineDash([]);
if(R>4){ctx.font=`${Math.max(9,Math.min(14,R*0.7))}px 'Russo One',sans-serif`;ctx.textAlign='center';ctx.fillStyle='#bfe9ff';ctx.fillText(S.G.label||'BEST',s.x,s.y-R-6);}ctx.restore();}});}
items.sort((a,b)=>b.d-a.d);for(const it of items)it.f();
}
function drawReflections(){
if(!path3(quad(-LH,LH,0,0,Math.max(0,P.z+1),ZEND)))return;ctx.save();ctx.clip();
{const b=S.ball,bw=ballWorld(),show=S.phase==='aim'||(b&&!b.gone&&!b.gut&&S.phase!=='sweep');if(show){const s=proj(v3(bw.x,-bw.y,bw.z));if(s&&s.s>1){const hf=S.fire;S.fire=false;ctx.globalAlpha=0.1*Math.max(0,1-bw.z/58);drawBallScr(s.x,s.y,PH.BALL_R*s.s,-(b?b.roll:0),b?b.vx/12:0);ctx.globalAlpha=1;S.fire=hf;}}}
for(const p of S.pins){if(p.gone||p.st==='pit'||p.st==='down')continue;const y=p.y+(p.drop||0)+(S.sweep&&p.st==='stand'?S.sweep.lift:0);drawPin(p.x,y,p.z,pinAxis(p),{mirror:true,alpha:0.16});}
ctx.restore();}
function drawNeighborPins(ox){const items=[];for(let n=1;n<=10;n++){const sp=PH.SPOT[n];items.push({d:cam(v3(ox+sp.x,0.6,sp.z)).z,x:ox+sp.x,z:sp.z});}
items.sort((a,b)=>b.d-a.d);for(const it of items){pinShadow(it.x,it.z,0.3);drawPin(it.x,0,it.z,UP,{dim:true});}}
const rings=[];
function drawRings(){for(const r of rings){const k=r.t/r.dur,R=0.4+k*r.max,c=proj(v3(r.x,0.02,r.z));if(!c)continue;ctx.save();ctx.globalCompositeOperation='lighter';ctx.strokeStyle=`rgba(${r.col},${(1-k)*0.85})`;ctx.lineWidth=Math.max(1.5,(1-k)*0.18*c.s);ctx.shadowColor=`rgb(${r.col})`;ctx.shadowBlur=14;
ctx.beginPath();let first=true;for(let a=0;a<=Math.PI*2+0.01;a+=Math.PI/24){const q=proj(v3(r.x+Math.cos(a)*R,0.02,r.z+Math.sin(a)*R));if(!q){first=true;continue;}first?ctx.moveTo(q.x,q.y):ctx.lineTo(q.x,q.y);first=false;}ctx.stroke();ctx.restore();}}
function drawRake(){const sw=S.sweep;if(!sw)return;const y=sw.ry,z=sw.rz;
for(const sd of [-1,1])thick(v3(sd*2.5,y,z),v3(sd*2.5,4.8,z),0.12,'#3a456a');
thick(v3(-2.5,y,z),v3(2.5,y,z),0.22,'#1c2442');thick(v3(-2.5,y+0.1,z-0.02),v3(2.5,y+0.1,z-0.02),0.06,'#ffc83d');
if(sw.mode==='keep'&&sw.lift>0.05){const ty=1.45+sw.lift;fill3([v3(-1.9,ty,59.2),v3(1.9,ty,59.2),v3(1.9,ty,63.2),v3(-1.9,ty,63.2)],'rgba(20,28,60,.92)');}
if(sw.set){const ty=1.45+Math.max(...S.pins.map(p=>p.drop||0));fill3([v3(-1.9,ty,59.2),v3(1.9,ty,59.2),v3(1.9,ty,63.2),v3(-1.9,ty,63.2)],'rgba(20,28,60,.92)');}
}
function drawAimGuide(){
if(S.phase!=='aim')return;const x=S.aimX;ctx.save();const a=0.35+0.2*Math.sin(S.clock*4);
for(let z=1.2;z<15;z+=0.9){const s=proj(v3(x,0.01,z));if(!s)continue;ctx.fillStyle=`rgba(255,255,255,${a*(1-z/16)})`;ctx.beginPath();ctx.ellipse(s.x,s.y,0.07*s.s,0.025*s.s,0,0,Math.PI*2);ctx.fill();}
const bs=proj(v3(x,PH.BALL_R,-0.9));if(bs){const r=PH.BALL_R*bs.s,o=r*1.9+Math.sin(S.clock*5)*3;ctx.fillStyle=`rgba(255,255,255,${0.55})`;
for(const sd of [-1,1]){ctx.beginPath();ctx.moveTo(bs.x+sd*(o+r*0.45),bs.y);ctx.lineTo(bs.x+sd*o,bs.y-r*0.35);ctx.lineTo(bs.x+sd*o,bs.y+r*0.35);ctx.closePath();ctx.fill();}}
ctx.restore();}
function drawSwipe(){const pts=S.drag&&S.drag.mode!=='move'?S.drag.pts:S.swipeFade>0?S.swipe:null;if(!pts||pts.length<2)return;
ctx.save();ctx.globalAlpha=S.drag?0.9:S.swipeFade;ctx.lineCap='round';ctx.lineJoin='round';
for(const [w,c] of [[16,S.fire?'rgba(255,90,40,.25)':'rgba(167,123,255,.25)'],[6,S.fire?'#ffb03a':'#e9dcff']]){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.beginPath();pts.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));ctx.stroke();}
if(S.drag&&S.drag.mode==='swipe'&&pts.length>4&&pts[0].y-pts[pts.length-1].y>30){const hk=swipeHook(pts),q=pts[pts.length-1],txt=Math.abs(hk)<0.12?'STRAIGHT':(hk<0?'HOOK ← ':'HOOK → ')+Math.round(Math.abs(hk)*100)+'%';
ctx.globalAlpha=1;ctx.font="15px 'Russo One',sans-serif";ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(4,8,26,.9)';ctx.strokeText(txt,q.x,q.y-34);ctx.fillStyle=Math.abs(hk)<0.12?'#ffffff':'#a77bff';ctx.fillText(txt,q.x,q.y-34);
const mph=swipeSpeed(pts)*0.6818,pk=Math.max(0,Math.min(1,(mph-9.2)/(20.1-9.2))),gx=22,gh=H*0.34,gy=H*0.42,gw=12;
ctx.fillStyle='rgba(4,8,26,.8)';ctx.beginPath();ctx.roundRect(gx-4,gy-4,gw+8,gh+8,10);ctx.fill();ctx.strokeStyle='rgba(120,150,255,.35)';ctx.lineWidth=1;ctx.stroke();
const mg=ctx.createLinearGradient(0,gy+gh,0,gy);mg.addColorStop(0,'#4db8ff');mg.addColorStop(0.6,'#ffc83d');mg.addColorStop(1,'#ff4d2e');ctx.fillStyle=mg;const fh=Math.max(8,gh*pk);ctx.beginPath();ctx.roundRect(gx,gy+gh-fh,gw,fh,6);ctx.fill();
if(pk>0.75){ctx.save();ctx.shadowColor='#ff7a2e';ctx.shadowBlur=16;ctx.fill();ctx.restore();}
ctx.textAlign='left';ctx.font="16px 'Russo One',sans-serif";ctx.lineWidth=4;const ty=gy+gh-fh;ctx.strokeText(mph.toFixed(1),gx+gw+10,ty+4);ctx.fillStyle=pk>0.75?'#ff9a3c':'#ffffff';ctx.fillText(mph.toFixed(1),gx+gw+10,ty+4);
ctx.font="10px 'Russo One',sans-serif";ctx.fillStyle='#a9b8e6';ctx.strokeText('MPH',gx+gw+10,ty+18);ctx.fillText('MPH',gx+gw+10,ty+18);}
ctx.restore();}
function drawPinDiagram(){
if(S.phase==='ready')return;
if(S.mode==='solo'&&GHOST&&S.phase!=='over'){const fr=frameScores(S.rolls);let f=-1;fr.forEach((x,i)=>{if(x.c!=null)f=i;});ctx.save();ctx.fillStyle='rgba(5,10,30,.8)';ctx.strokeStyle='#2b6fa8';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(10,112,86,44,10);ctx.fill();ctx.stroke();
ctx.textAlign='center';ctx.fillStyle='#bfe9ff';ctx.font="10px 'Russo One',sans-serif";ctx.fillText('VS YOUR BEST',53,125);let t='--',c='#ffffff';if(f>=0&&GHOST.cum[f]!=null){const d=fr[f].c-GHOST.cum[f];t=(d>0?'+':'')+d;c=d>0?'#3ee07a':d<0?'#ff6b78':'#ffffff';}
ctx.font="18px 'Russo One',sans-serif";ctx.fillStyle=c;ctx.fillText(t,53,146);ctx.restore();}
const cx=W-50,cy=S.mode!=='solo'?150:132,sp=12;ctx.save();
ctx.fillStyle='rgba(5,10,30,.8)';ctx.strokeStyle='#2b3f80';ctx.lineWidth=1;ctx.beginPath();ctx.roundRect(cx-40,cy-20,80,74,10);ctx.fill();ctx.stroke();
const stand=new Set(S.pins.filter(p=>!p.gone&&p.st==='stand').map(p=>p.n));
for(let n=1;n<=10;n++){const s=PH.SPOT[n],x=cx+s.x*sp*1.15,y=cy+28-(s.z-60)/0.866*sp*0.95,on=stand.has(n);
if(on){ctx.fillStyle='rgba(255,255,255,.18)';ctx.beginPath();ctx.arc(x,y,7,0,Math.PI*2);ctx.fill();}ctx.fillStyle=on?'#ffffff':'rgba(120,135,190,.35)';ctx.beginPath();ctx.arc(x,y,on?4.6:3.4,0,Math.PI*2);ctx.fill();}
ctx.fillStyle='#a9b8e6';ctx.font='11px Barlow,sans-serif';ctx.textAlign='center';ctx.fillText(S.frame===9?`Ball ${S.ballN+1}`:`Ball ${S.ballN+1}/2`,cx,cy+48);ctx.restore();}
function drawHint(){if(S.phase!=='aim'||(S.throws||0)>0||S.drag||S.timer<0.8)return;
const t=(S.clock%1.7)/1.7,tt=Math.min(1,t*1.25),x0=W*0.5,y0=H*0.9,y1=H*0.56,P2=u=>({x:x0+Math.sin(u*Math.PI)*W*0.09,y:y0+(y1-y0)*u});
ctx.save();ctx.globalAlpha=Math.sin(Math.PI*tt)*0.95;ctx.lineCap='round';ctx.strokeStyle='rgba(233,220,255,.55)';ctx.lineWidth=6;ctx.beginPath();
for(let u=0;u<=tt;u+=0.04){const p=P2(u);u?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);}ctx.stroke();
const p=P2(tt);ctx.fillStyle='#fff';ctx.shadowColor='#a77bff';ctx.shadowBlur=16;ctx.beginPath();ctx.arc(p.x,p.y,11,0,Math.PI*2);ctx.fill();
ctx.shadowBlur=0;ctx.strokeStyle='rgba(255,255,255,.7)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(p.x,p.y,18+6*Math.sin(S.clock*8),0,Math.PI*2);ctx.stroke();
ctx.globalAlpha=0.9;ctx.font="16px 'Russo One',sans-serif";ctx.textAlign='center';ctx.lineWidth=5;ctx.strokeStyle='rgba(4,8,26,.85)';ctx.strokeText('SWIPE UP · CURVE TO HOOK',W/2,H*0.95);ctx.fillStyle='#fff';ctx.fillText('SWIPE UP · CURVE TO HOOK',W/2,H*0.95);ctx.restore();}
function draw(){
setCam();ctx.clearRect(0,0,W,H);
drawBackground();drawMasking();
for(const ox of LANES){drawLane(ox,false);}
for(const ox of LANES){drawNeighborPins(ox);drawKickbacks(ox);}
drawLane(0,true);drawReflections();drawRings();drawAimGuide();drawKickbacks(0);drawRake();
drawPinsAndBall();
ctx.save();ctx.globalCompositeOperation='lighter';
for(const p of parts){if(!p.fl)continue;ctx.globalAlpha=Math.max(0,Math.min(1,p.life*2.5));const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(255,60,0,0)');ctx.fillStyle=g;ctx.fillRect(p.x-p.r,p.y-p.r,2*p.r,2*p.r);}
ctx.restore();
for(const p of parts){if(!p.smoke)continue;ctx.globalAlpha=Math.max(0,Math.min(1,p.life*1.4));const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r);g.addColorStop(0,p.c);g.addColorStop(1,'rgba(255,236,205,0)');ctx.fillStyle=g;ctx.fillRect(p.x-p.r,p.y-p.r,2*p.r,2*p.r);}
for(const p of parts){if(p.fl||p.smoke)continue;ctx.globalAlpha=Math.max(0,Math.min(1,p.life*1.5));ctx.fillStyle=p.c;
if(p.conf){ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.rot);ctx.fillRect(-p.r,-p.r*0.5,p.r*2,p.r);ctx.restore();}else{ctx.beginPath();ctx.arc(p.x,p.y,p.r,0,Math.PI*2);ctx.fill();}}
ctx.globalAlpha=1;
if(S.phase==='roll'&&S.ball&&!S.ball.gut&&S.ball.z<46){const sp=Math.hypot(S.ball.vx,S.ball.vz)*0.6818,k=Math.max(0,Math.min(1,(sp-14)/5));if(k>0){ctx.save();ctx.globalCompositeOperation='lighter';const cx=W/2,cy=H*0.47;let sd=Math.floor(S.clock*30);const R=()=>(sd=sd*16807%2147483647)/2147483647;
for(let i=0;i<Math.round(10+k*18);i++){const a=R()*Math.PI*2,r0=W*(0.4+R()*0.3),r1=r0+W*(0.12+R()*0.35*k);ctx.strokeStyle=S.fire?`rgba(255,${140+Math.round(R()*80)},60,${0.12+0.25*k})`:`rgba(220,230,255,${0.08+0.18*k})`;ctx.lineWidth=1+R()*2.5;ctx.beginPath();ctx.moveTo(cx+Math.cos(a)*r0,cy+Math.sin(a)*r0);ctx.lineTo(cx+Math.cos(a)*r1,cy+Math.sin(a)*r1);ctx.stroke();}ctx.restore();}}
drawSwipe();
const vg=ctx.createRadialGradient(W/2,H*0.5,Math.min(W,H)*0.35,W/2,H*0.5,Math.max(W,H)*0.75);vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,10,.55)');ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
if(S.fire){const pulse=0.35+0.2*Math.sin(S.clock*8);const eg=ctx.createRadialGradient(W/2,H/2,Math.min(W,H)*0.45,W/2,H/2,Math.max(W,H)*0.72);eg.addColorStop(0,'rgba(255,77,40,0)');eg.addColorStop(1,`rgba(255,77,40,${pulse})`);ctx.fillStyle=eg;ctx.fillRect(0,0,W,H);}
if(S.flash>0){ctx.fillStyle=`rgba(${S.flashCol},${S.flash*0.45})`;ctx.fillRect(0,0,W,H);}
ctx.textAlign='center';ctx.textBaseline='middle';
for(const p of pops){const age=p.max-p.life,sc=age<0.15?0.6+age/0.15*0.5:age<0.25?1.1-(age-0.15):1;ctx.save();ctx.globalAlpha=Math.min(1,p.life*1.8);ctx.translate(W/2,p.y);ctx.scale(sc,sc);
ctx.font=`${p.size}px 'Russo One',sans-serif`;ctx.lineJoin='round';ctx.textBaseline='middle';
// glossy arcade lettering: drop shadow, thick ink outline, bright-to-colour gradient and a soft glow
ctx.fillStyle='rgba(2,4,16,.55)';ctx.fillText(p.text,0,p.size*0.12);ctx.lineWidth=Math.max(5,p.size*0.24);ctx.strokeStyle='rgba(4,8,26,.95)';ctx.strokeText(p.text,0,0);
ctx.lineWidth=Math.max(2,p.size*0.08);ctx.strokeStyle='rgba(255,255,255,.18)';ctx.strokeText(p.text,0,-1);
{const gr=ctx.createLinearGradient(0,-p.size*0.5,0,p.size*0.5);gr.addColorStop(0,'#ffffff');gr.addColorStop(0.42,p.c);gr.addColorStop(1,p.c);ctx.fillStyle=gr;}ctx.shadowColor=p.c;ctx.shadowBlur=p.size*0.5;ctx.fillText(p.text,0,0);ctx.shadowBlur=0;ctx.restore();}
drawHint();if(S.phase!=='replay')drawPinDiagram();drawScorePops();
if(S.banner&&S.banner.rays){const b=S.banner,a=Math.min(1,b.life*1.2)*0.3;ctx.save();ctx.globalCompositeOperation='lighter';ctx.translate(W/2,H*0.64);ctx.rotate(S.clock*0.5);const R=Math.max(W,H)*0.85;
for(let i=0;i<14;i++){ctx.rotate(Math.PI*2/14);const g=ctx.createLinearGradient(0,0,R,0);g.addColorStop(0,`rgba(255,205,80,${a})`);g.addColorStop(1,'rgba(255,205,80,0)');ctx.fillStyle=g;ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(R,-R*0.1);ctx.lineTo(R,R*0.1);ctx.closePath();ctx.fill();}ctx.restore();}
if(S.banner){const b=S.banner,age=2.1-b.life,sc=age<0.2?0.5+age/0.2*0.7:age<0.3?1.2-(age-0.2)*2:1;ctx.save();ctx.globalAlpha=Math.min(1,b.life*2);ctx.translate(W/2,H*0.64);ctx.scale(sc,sc);
const bg=b.col==='#ffc83d'?'rgba(40,26,0,.82)':b.col==='#3ee07a'?'rgba(4,30,14,.82)':'rgba(4,18,40,.82)';
ctx.fillStyle=bg;ctx.beginPath();ctx.roundRect(-W*0.44,-H*0.065,W*0.88,H*0.13,16);ctx.fill();ctx.strokeStyle=b.col;ctx.lineWidth=3;ctx.stroke();
ctx.fillStyle='#fff';ctx.globalAlpha*=0.85;ctx.font=`${Math.round(H*0.022)}px 'Russo One',sans-serif`;ctx.fillText(b.sub,0,-H*0.033);ctx.globalAlpha=Math.min(1,b.life*2);
let fs=Math.round(H*0.055);ctx.font=`${fs}px 'Russo One',sans-serif`;const tw=ctx.measureText(b.text).width;if(tw>W*0.8){fs=Math.floor(fs*W*0.8/tw);ctx.font=`${fs}px 'Russo One',sans-serif`;}
ctx.lineWidth=6;ctx.strokeStyle='rgba(0,0,0,.5)';ctx.strokeText(b.text,0,H*0.018);ctx.fillStyle=b.col;ctx.shadowColor=b.col;ctx.shadowBlur=20;ctx.fillText(b.text,0,H*0.018);ctx.restore();}
drawReplayOverlay();
}
let last=performance.now(),paused=false;
function frame(now){let dt=Math.min(0.05,(now-last)/1000);last=now;if(!paused){if(S.slow>0){S.slow-=dt;dt*=0.38;}for(let i=0;i<(window.__spd||1);i++)update(dt);}draw();renderHud();requestAnimationFrame(frame);}
function local(e){const r=stage.getBoundingClientRect();return {x:e.clientX-r.left,y:e.clientY-r.top,t:performance.now()};}
stage.addEventListener('pointerdown',e=>{if(e.target.closest('.ov'))return;e.preventDefault();audio();if(S.phase==='replay'){endReplay();return;}if(S.phase!=='aim'||S.drag)return;
if(S.ballIn!=null&&S.clock-S.ballIn<0.75){S.ballIn=S.clock-0.75;S.ballThud=1;}
const p=local(e),bs=ballScreen();const near=bs&&Math.abs(p.x-bs.x)<Math.max(60,bs.r*3)&&Math.abs(p.y-bs.y)<Math.max(50,bs.r*2.5);
S.drag={id:e.pointerId,pts:[p],mode:near?'maybe':'swipe',x0:S.aimX,s:bs?bs.s:40};try{stage.setPointerCapture(e.pointerId)}catch(_){}});
stage.addEventListener('pointermove',e=>{const d=S.drag;if(!d||d.id!==e.pointerId)return;const p=local(e);d.pts.push(p);if(d.pts.length>90)d.pts.splice(1,1);
const dx=p.x-d.pts[0].x,dy=p.y-d.pts[0].y;
if(d.mode==='maybe'){if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)*1.3)d.mode='move';else if(dy<-18)d.mode='swipe';}
if(d.mode==='swipe')S.pull=Math.max(0,Math.min(1,-dy/(H*0.35)));
if(d.mode==='move'){const nx=Math.max(-1.42,Math.min(1.42,d.x0+dx/d.s));if(Math.round(nx*10)!==Math.round(S.aimX*10))sfx.tick();S.aimX=nx;}});
function endDrag(e){const d=S.drag;if(!d||d.id!==e.pointerId)return;S.drag=null;if(d.mode==='move'||S.phase!=='aim')return;d.pts.push(local(e));tryThrow(d.pts);}
stage.addEventListener('pointerup',endDrag);stage.addEventListener('pointercancel',e=>{S.drag=null;});
function swipeHook(pts){const a=pts[0],b=pts[pts.length-1],cx=b.x-a.x,cy=b.y-a.y,len=Math.hypot(cx,cy)||1;let bul=0;for(const p of pts){const d=((p.x-a.x)*cy-(p.y-a.y)*cx)/len;if(Math.abs(d)>Math.abs(bul))bul=d;}
let bn=-bul/len;bn=Math.abs(bn)<0.03?0:bn-Math.sign(bn)*0.03;return Math.max(-1,Math.min(1,-bn*6.2));}
function swipeSpeed(pts){let fast=0;for(let j=1;j<pts.length;j++){let k=j;while(k>0&&pts[j].t-pts[k].t<90)k--;const dt=pts[j].t-pts[k].t;if(dt>=30)fast=Math.max(fast,(pts[k].y-pts[j].y)/dt*1000/REFH);}
return Math.max(13.5,Math.min(29.5,12+fast*0.85*5));}
function tryThrow(pts){
const a=pts[0],b=pts[pts.length-1],dy=a.y-b.y;if(dy<70){if(dy>8)pop('SWIPE UP FASTER','#c9d6ff',18,H*0.62);return;}
const speed=swipeSpeed(pts);
const cx=b.x-a.x,hook=swipeHook(pts);
const ang=Math.max(-0.09,Math.min(0.09,Math.atan2(cx,dy)*0.17-hook*0.028));
S.swipe=pts.slice();S.swipeFade=1;throwBall(speed,ang,hook);}
window.addEventListener('keydown',e=>{if(S.phase==='aim'){if(e.code==='ArrowLeft')S.aimX=Math.max(-1.42,S.aimX-0.1);if(e.code==='ArrowRight')S.aimX=Math.min(1.42,S.aimX+0.1);
if(e.code==='Space'||e.code==='ArrowUp'){e.preventDefault();throwBall(23,-S.aimX*0.004,e.shiftKey?-0.7:0);}}
if(e.code==='Enter'&&(S.phase==='ready'||S.phase==='over'))start();});
document.addEventListener('contextmenu',e=>e.preventDefault());
$('start').addEventListener('click',()=>{gameMode='solo';start();});
$('onlineBtn').addEventListener('click',onlineMenu);
$('duelBtn').addEventListener('click',()=>{audio();sfx.drop();const ov=$('ov'),old=ov.innerHTML;
ov.innerHTML=`<div class="card"><h1>2-Player Duel</h1><p>Take turns frame by frame on one phone.</p>
<div class="names"><label><i style="background:#4db8ff"></i><input id="n1" maxlength="12" value="${esc(duelNames[0])}" aria-label="Player 1 name"></label><label><i style="background:#ff7a3c"></i><input id="n2" maxlength="12" value="${esc(duelNames[1])}" aria-label="Player 2 name"></label></div>
<div class="fair"><b>100% FAIR PLAY</b><div>✓ Same lane, same pins, same physics for both players</div><div>✓ Zero luck: the exact same swipe always gives the exact same result</div><div>✓ No boosts or handicaps. Ball colours and fire effects are looks only</div><div>✓ Same 10 frames and real bowling scoring</div></div>
<button class="go pulse" id="goDuel">START DUEL</button><br><br><button class="go" id="back" style="background:#152452;color:#fff;border:1px solid #2b3f80;min-height:46px;font-size:16px">Back</button></div>`;
$('goDuel').onclick=()=>{duelNames=[($('n1').value.trim()||'Player 1').slice(0,12),($('n2').value.trim()||'Player 2').slice(0,12)];gameMode='duel';start();};
$('back').onclick=()=>location.reload();});
function pauseGame(){if(S.phase==='ready'||S.phase==='over'||paused)return;paused=true;S.drag=null;musicStop();rollStop(true);ambStop();try{speechSynthesis.cancel()}catch(e){}
const ov=$('ov');ov.innerHTML=`<div class="card"><h1>Paused</h1>${S.mode==='online'?'<p style="color:#ffc83d">Online match: your opponent keeps playing. Leaving counts as a forfeit.</p>':''}<p>Frame ${Math.min(10,S.frame+1)} · Score ${liveScore()}</p><div class="pmenu"><button class="go pulse" id="resume">RESUME</button>${S.mode==='online'?'':'<button class="go alt" id="restart">Restart game</button>'}<button class="go alt" id="quit">Main menu</button></div></div>`;ov.classList.remove('hide');
$('resume').onclick=()=>{ov.classList.add('hide');paused=false;last=performance.now();musicStart();ambStart();if(S.ball&&!S.ball.gone)rollStart();};
if($('restart'))$('restart').onclick=()=>{paused=false;last=performance.now();rollStop(true);start();};
$('quit').onclick=()=>{location.reload();};}
$('pause').addEventListener('click',()=>{audio();pauseGame();});
document.addEventListener('visibilitychange',()=>{if(document.hidden)pauseGame();});
function renderChips(){if(!isUnl(ballSkin))ballSkin='galaxy';$('ballChips').innerHTML=Object.entries(BALLS).map(([k,b])=>{const u=isUnl(k);return `<button data-k="${k}" class="${k===ballSkin?'on':''}${u?'':' lock'}"${u?'':' aria-disabled="true"'}><i style="background:radial-gradient(circle at 35% 30%,${b.c[0]},${b.c[1]} 55%,${b.c[2]})"></i><span>${b.name}${u?'':`<small>${UNL[k].t}</small>`}</span></button>`;}).join('');}
document.addEventListener('click',e=>{const b=e.target.closest('#ballChips button');if(!b)return;if(!isUnl(b.dataset.k)){sfx.open();return;}ballSkin=b.dataset.k;try{localStorage.setItem('sd-ball',ballSkin)}catch(_){}renderChips();audio();sfx.drop();});renderChips();
const mb=$('mute');mb.classList.toggle('off',muted);
mb.addEventListener('click',()=>{muted=!muted;mb.classList.toggle('off',muted);try{localStorage.setItem('sd-muted',muted?'1':'0')}catch(e){}const a=audio();if(a)master.gain.value=muted?0:0.7;if(muted)try{speechSynthesis.cancel()}catch(_){}if(!muted)sfx.drop();});
window.__S=()=>S;window.__bs=()=>ballScreen();window.__throw=(sp,an,hk,x)=>{if(x!=null)S.aimX=x;throwBall(sp,an,hk);};
