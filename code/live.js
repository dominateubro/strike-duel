/* ===== ACE DUEL LIVE: 1v1 and 2v2 =====
   Real-time matches against real players. Every player sees their own team at the near end of the court (no view
   advantage): each message is written in the sender team's own frame and the other team mirrors it (x -> -x, z -> L - z).
   Authority: your client times your own swing; the hitter's client calls its own out/net/fault; the player the ball is
   assigned to calls a missed or unreachable ball. One client decides each point, so a point is never counted twice.
   2v2: each player picks NET or BASELINE. Who must play a ball is decided from the shot itself: the net player volleys
   anything they can reach in the air, a lob over them goes to the baseline partner, and two players in the same spot
   split the court left/right. Doubles serving order and deuce/ad receivers follow real tennis.
   Transport: Supabase Realtime (presence lobby + broadcast room); a BroadcastChannel transport (add ?bc) lets tabs on
   one device play each other; practice bots fill any seat and play over the same protocol.
   Scoring: real tennis, best of 3 sets. A set is 6 games (win by 2) with a tiebreak to 7 at 6-6; 0-15-30-40, deuce and
   advantage; serve passes every game across the whole match (a tiebreak counts as a game). Play flows: a short score call between
   points, no big banners until the match ends. */
(function(){
const SB_URL='https://gmbxsdbasitqyxpjhxgb.supabase.co',
      SB_KEY='eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImdtYnhzZGJhc2l0cXl4cGpoeGdiIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3ODU1MDAsImV4cCI6MjExMjM2MTUwMH0.yYKUO9KCClVjeW7w-AkUeEjg5H4xEKK8GntPUPTgaiE';
const RUN=7.2,REACH=1.05,APEX=.55,ENTRY=100,PRIZE=180,NETZ=7.2,BASEZ=-.6;
const LV={on:false,mode:'1v1',role:'base',myTeam:'A',R:[],room:null,bots:[],real:false,inc:null,posT:0,heard:{},log:[]};
window.LIVE=LV;
let off=0;const ST=()=>(performance.now()+off)/1000;
const other=s=>s==='A'?'B':'A';
const myId=(Math.random().toString(36).slice(2,10));LV.myId=myId;
let myName='Player';try{myName=localStorage.getItem('aceName')||''}catch(e){}
if(!myName){myName='Player '+(1000+Math.floor(Math.random()*9000));try{localStorage.setItem('aceName',myName)}catch(e){}}
const mirP=p=>({x:-p.x,z:L-p.z,h:p.h});

/* ---------- extra figures for doubles ---------- */
const fresh=(src,shirt,z)=>{const o=Object.assign({},src);o.anP=null;o.swingT=0;o.dive=0;o.run=0;o.mood='';o.moodT=0;o.emote=null;o.shirt=shirt;o.z=z;o.x=o.tx=0;o.tz=z;return o};
let mate=null,opp2=null;
const figs=()=>LV.mode==='2v2'?[player,mate,opp,opp2]:[player,opp];

/* ---------- roster ---------- */
// R: [{id,team,role,name,bot}] identical on every client. Team order inside a team = sorted by id.
function teamOf(t){return LV.R.filter(p=>p.team===t).sort((a,b)=>a.id<b.id?-1:1)}
function byId(id){return LV.R.find(p=>p.id===id)}
function figOf(id){const p=byId(id);return p?p.fig:null}
function homeOf(p){// in that player's own team frame
  const mates=teamOf(p.team),z=p.role==='net'?NETZ:BASEZ;if(mates.length<2)return{x:-.5,z};
  const o=mates.find(q=>q.id!==p.id);if(o.role!==p.role)return{x:p.role==='net'?.9:-.7,z};
  return{x:mates[0].id===p.id?-2.2:2.2,z}}
function setFigHome(p){const h=homeOf(p),f=p.fig,mir=p.team!==LV.myTeam;f.tx=mir?-h.x:h.x;f.tz=mir?L-h.z:h.z}
function bindFigures(){
  const me=byId(myId);LV.myTeam=me.team;LV.role=me.role;me.fig=player;
  const mt=teamOf(me.team).find(p=>p.id!==myId),os=teamOf(other(me.team));
  if(LV.mode==='2v2'){mate=fresh(player,myKit,NETZ);opp2=fresh(opp,opp.shirt,L-NETZ)}
  if(mt)mt.fig=mate;if(os[0])os[0].fig=opp;if(os[1])os[1].fig=opp2;
  LV.R.forEach(p=>{setFigHome(p);p.fig.x=p.fig.tx;p.fig.z=p.fig.tz})}
function teamName(t){const ps=teamOf(t);return ps.map(p=>p.id===myId?'YOU':p.name).join(' + ')}

/* ---------- tennis score (by team) ---------- */
const TS={};
// best of 3 sets, 6-game sets, tiebreak at 6-6; a story match may set its own length (LV.fmt = {sets, games})
const fmtSets=()=>LV.fmt&&LV.fmt.sets||2,fmtGames=()=>LV.fmt&&LV.fmt.games||6,fmtShort=()=>!!(LV.fmt&&LV.fmt.short);
// a short story match: first to N games (no win-by-2, no tiebreak) and no-ad games (at deuce the next point wins)
function tsReset(){Object.assign(TS,{g:{A:0,B:0},p:{A:0,B:0},s:{A:0,B:0},hist:[],tg:0,tb:false,n:0,done:false,winner:null,faults:0,tbn:0})}
function order(){const a=teamOf('A'),b=teamOf('B'),o=[];for(let i=0;i<Math.max(a.length,b.length);i++){if(a[i])o.push(a[i]);if(b[i])o.push(b[i])}return o}
function server(){const O=order(),gi=TS.tg||0;if(!TS.tb)return O[gi%O.length];
  const k=gi%O.length,i=TS.tbn;return O[(k+(i===0?0:1+Math.floor((i-1)/2)))%O.length]}
function courtSide(){const k=TS.tb?TS.tbn:TS.p.A+TS.p.B;return k%2===0?1:-1}// 1 = deuce court
function receiver(){const s=server(),rt=teamOf(other(s.team));return rt.length>1&&courtSide()<0?rt[1]:rt[0]}
function pointWon(w){const o=other(w);TS.n++;TS.faults=0;let game=false;
  if(TS.tb){TS.p[w]++;TS.tbn++;if(TS.p[w]>=7&&TS.p[w]-TS.p[o]>=2)game=true}
  else{TS.p[w]++;if(TS.p[w]>=4&&(TS.p[w]-TS.p[o]>=2||fmtShort()))game=true}
  if(!game)return'';TS.g[w]++;TS.tg++;const wasTb=TS.tb;TS.p={A:0,B:0};TS.tbn=0;TS.tb=false;
  if(wasTb||(TS.g[w]>=fmtGames()&&(TS.g[w]-TS.g[o]>=2||fmtShort()))){TS.hist.push({A:TS.g.A,B:TS.g.B,tb:wasTb});TS.s[w]++;TS.g={A:0,B:0};
    if(TS.s[w]>=fmtSets()){TS.done=true;TS.winner=w;return'match'}return'set'}
  if(!fmtShort()&&TS.g.A===fmtGames()&&TS.g.B===fmtGames())TS.tb=true;return'game'}
/* what the next point would bring for team w, without touching the score (the booth uses it for set / match / break points) */
function peekPoint(w){const keep=JSON.stringify(TS),r=pointWon(w);Object.assign(TS,JSON.parse(keep));return r}
LV.peek=peekPoint;LV.server=()=>server();LV.TS=TS;LV.figs=()=>figs();LV.shiftClock=ms=>{if(!LV.real)off-=ms};
/* set scores so far plus the current set, from one team's side: "6-4 2-1" */
function setLine(t){const o=other(t);return TS.hist.map(h=>h[t]+'-'+h[o]).concat(TS.done?[]:[TS.g[t]+'-'+TS.g[o]]).join('  ')}
function ptLabel(t){if(TS.tb)return String(TS.p[t]);const a=TS.p[t],b=TS.p[other(t)];
  if(a>=3&&b>=3)return a===b?'40':a>b?'AD':'40';return['0','15','30','40'][Math.min(a,3)]}
function callScore(){if(TS.tb)return TS.p.A===TS.p.B?TS.p.A+' ALL':'';const a=TS.p.A,b=TS.p.B;
  if(a>=3&&b>=3){if(a===b)return'DEUCE';const lead=a>b?'A':'B';return lead===LV.myTeam?'AD YOU':'AD '+(LV.mode==='2v2'?'THEM':teamName(lead).toUpperCase())}return''}
const ptLabelMe=()=>ptLabel(LV.myTeam);

/* ---------- swing pattern ---------- */
let path=[];
cv.addEventListener('pointerdown',e=>{path=[[e.clientX,e.clientY,e.timeStamp]]});
cv.addEventListener('pointermove',e=>{if(!path.length)return;let L0=e.getCoalescedEvents?e.getCoalescedEvents():null;if(!L0||!L0.length)L0=[e];for(const c of L0)path.push([c.clientX,c.clientY,c.timeStamp||e.timeStamp]);if(path.length>240)path.splice(1,path.length-240)});
function classify(pts){
  if(!pts||pts.length<3)return{t:'flat',pow:.3,cv:0,aimFrom:null};
  const p0=pts[0],pn=pts[pts.length-1];let si=pts.findIndex(p=>Math.hypot(p[0]-p0[0],p[1]-p0[1])>10);if(si<0)si=pts.length-1;
  let lowI=0;for(let i=0;i<pts.length;i++){if(pts[i][1]>pts[lowI][1])lowI=i;if(p0[1]-pts[i][1]>30)break}
  const dip=pts[lowI][1]-p0[1],sp=dip>14?pts[lowI]:p0;
  const dx=pn[0]-sp[0],dy=pn[1]-sp[1],len=Math.max(1,Math.hypot(dx,dy)),up=-dy;
  const tms=Math.max(30,pn[2]-pts[Math.max(0,si-1)][2]),hs=Math.hypot(pn[0]-p0[0],pn[1]-p0[1])/H/(tms/1000);
  let dev=0;for(let i=1;i<pts.length-1;i++){const cr=((pts[i][0]-sp[0])*dy-(pts[i][1]-sp[1])*dx)/len;if(Math.abs(cr)>Math.abs(dev))dev=cr}
  const bend=Math.abs(dev)/len,pow=clamp((hs-1.9)/2.2,0,1);
  const out={pow,cv:0,aim:aimFrom(dx,dy)};
  if(dip>Math.max(14,H*.02)&&up>40)return Object.assign(out,{t:'topspin'});
  if(bend>.13&&len>60)return Object.assign(out,{t:'slice',pow:pow*.6,cv:clamp(dev/len*4,-1,1)});
  if(hs<.95&&up>H*.2)return Object.assign(out,{t:'lob',pow:0});
  return Object.assign(out,{t:'flat'})}
window.aceClassify=classify;


/* ---------- shots (built in the hitter's own frame: hitter near, target far) ---------- */
function qualityW(kind,dt,ws){const w=WIN[kind],a=Math.abs(dt),k=ws||1;return a<=w[0]*k?'PERFECT':a<=w[1]*k?'GOOD':a<=w[2]*k?(dt<0?'EARLY':'LATE'):null}
function mkShot(kind,aim,q,dt,sty,side,C,inc){
  const t=shotTarget(kind,aim,dt,side);let x=t.x,z=t.z;const p=sty.pow||0,sv=kind==='serve';
  let dur=(q==='PERFECT'?.66:q==='GOOD'?.76:.88)*(sv?.78:1),pk=sv?.3:1.7,t2,pk2,Eh,ws,cvv=0,lab,ty=sty.t;
  if(ty==='lob'&&sv)ty='flat';
  if(ty==='lob'){z=19.6+aim.len*4.6-Math.abs(dt)*6;x=aim.ax*3.1+dt*6;dur=1.75;pk=5.2;t2=.62;pk2=1.5;Eh=1.4;ws=1.15;lab='LOB'}
  // DROP SHOT (slice + down): dies just over the net; mistimed, it finds the tape
  else if(ty==='drop'){z=NET+1.5+aim.len*1.4-Math.abs(dt)*14-(q==='PERFECT'||q==='GOOD'?0:1.4);x=aim.ax*3+dt*5;dur=1.18;pk=1.25;t2=.5;pk2=.3;Eh=.42;ws=.92;lab='DROP SHOT'}
  // SMASH: a lob (or a high ball at the net) gets put away, fast and steep
  else if(ty==='smash'){dur*=.6;z-=.8;pk=.12;t2=.3;pk2=.55;Eh=1;ws=.68;lab='SMASH'}
  else if(ty==='topspin'){dur*=.98-.2*p;z-=sv?.6:1.3;pk=sv?.9:2.6;t2=.5;pk2=1.35;Eh=1.5;ws=.88;lab=sv?'KICK SERVE':'TOPSPIN'}
  else if(ty==='slice'){dur*=1.12;pk=sv?.25:.75;x+=sty.cv*(sv?.9:.6);cvv=sty.cv;t2=.33;pk2=.22;Eh=.5;ws=.84;lab=sv?'SLICE SERVE':'SLICE'}
  else{dur*=1.08-.38*p;z+=p*1.8*(sv?.5:1);pk=sv?.25:1.1;t2=.44-.12*p;pk2=.55;Eh=1;ws=1-.38*p;lab=p>.55?'POWER':sv?'FLAT SERVE':'FLAT'}
  if(inc&&inc.low&&ty==='flat'&&p>.4)z-=3.2*(p-.4);// powering through a low slice dumps it into the net
  if(inc&&inc.heavy&&ty!=='lob')x+=dt*4;// a heavy topspin ball is harder to direct
  const res=judge(kind,x,z,q,side),Lp={x,z,h:0};
  pk=clearPeak(C,Lp,pk);
  const E=ty==='drop'?{x:clamp(Lp.x*1.05,-6.2,6.2),z:Math.min(L,Lp.z+1.7),h:Eh}:{x:clamp(Lp.x*1.12+cvv*.6,-6.2,6.2),z:L+(ty==='lob'?.6:.2),h:Eh};
  const kmh=Math.round(Math.hypot(Lp.x-C.x,Lp.z-C.z)/dur*3.6*(sv?1.55:1.2));
  return{k:'shot',kind,C:{x:C.x,z:C.z,h:C.h},Lp,dur,pk,cv:cvv,ty,pow:p,inn:res.in,lab:res.label,shotLab:lab,E,t2,pk2,ws,low:ty==='slice',heavy:ty==='topspin',kmh,q}}
function shotSegs(sh,mir,onLand){
  const M=p=>mir?{x:-p.x,z:L-p.z,h:p.h}:{x:p.x,z:p.z,h:p.h};
  const A=(a,b,dur,peak,end,cvv)=>({dur,end,at:u=>{const o={x:lerp(a.x,b.x,u)+(cvv?cvv*1.1*Math.sin(Math.PI*u):0),z:lerp(a.z,b.z,u),h:lerp(a.h,b.h,u)+4*peak*u*(1-u)};return M(o)}});
  const C=sh.C,Lp=sh.Lp;
  if(sh.lab==='NET'){const N={x:lerp(C.x,Lp.x,.6),z:NET-.12,h:.55};return[A(C,N,sh.dur*.62,.4,null,0),A(N,{x:N.x,z:NET-1,h:0},.3,.1,()=>{bounceFX(true);onLand&&onLand()},0),{dur:.5,at:()=>M({x:N.x,z:NET-1,h:0}),end:()=>{ball.vis=false}}]}
  const s1=A(C,Lp,sh.dur,sh.pk,()=>{bounceFX();onLand&&onLand()},sh.cv);
  if(!sh.inn){const R={x:Lp.x*1.1,z:Lp.z+(Lp.z-C.z)*.22,h:0};return[s1,A(Lp,R,.45,.35,null,0),{dur:.4,at:()=>M(R),end:()=>{ball.vis=false}}]}
  const B={x:sh.E.x*1.2,z:L+5.5,h:.3};
  return[s1,A(Lp,sh.E,sh.t2,sh.pk2,null,0),A(sh.E,B,.38,.25,null,0),A(B,{x:B.x,z:L+6.4,h:0},.25,0,()=>{ball.vis=false},0)]}


/* who on the receiving team must play this ball, worked out in the hitter's frame from the shot itself */
function assign(sh,hitTeam){
  const rt=teamOf(other(hitTeam));if(sh.kind==='serve'){const r=receiver();return{to:r.id,vol:false}}
  if(rt.length===1)return{to:rt[0].id,vol:false};
  const zv=L-NETZ,C=sh.C,Lp=sh.Lp;let vh=-1,uv=0,vx=0;
  if(sh.inn&&Lp.z>zv+.3&&C.z<zv){uv=(zv-C.z)/(Lp.z-C.z);vh=lerp(C.h,0,uv)+4*sh.pk*uv*(1-uv);vx=lerp(C.x,Lp.x,uv)+(sh.cv?sh.cv*1.1*Math.sin(Math.PI*uv):0)}
  const volOK=vh>=.3&&vh<=2.5;
  const side=(-Lp.x<0)?0:1;// receiver-frame left half = first player of the team
  const net=rt.filter(p=>p.role==='net'),base=rt.filter(p=>p.role!=='net');
  let to,vol=false;
  if(net.length===1&&base.length===1){if(volOK){to=net[0];vol=true}else to=base[0]}
  else{to=rt[side];vol=net.length===2&&volOK}
  const out={to:to.id,vol};
  if(vol){out.uv=uv;out.VE={x:clamp(vx,-6.2,6.2),z:zv,h:vh}}
  return out}

/* ---------- transport: a hub that reaches the room (other players) and any local bots ---------- */
function send(m){m.from=myId;m.id=m.id||myId;m.team=m.team||LV.myTeam;if(m.n===undefined)m.n=TS.n;hubOut(m,null)}
function hubOut(m,fromBot){try{LV.room&&LV.room.send(m)}catch(e){}
  LV.bots.forEach(b=>{if(b!==fromBot)setTimeout(()=>b.recv(m),35+Math.random()*45)});
  if(fromBot)setTimeout(()=>onMsg(m),35+Math.random()*45)}
function onMsg(m){if(!m||m.from===myId)return;LV.heard[m.from]=performance.now();
  const h=H_[m.k];if(h)h(m)}
function roomIn(m){if(!m||m.from===myId)return;onMsg(m);LV.bots.forEach(b=>setTimeout(()=>b.recv(m),5))}
const H_={};
H_.ping=m=>{if(LV.host)send({k:'pong',t1:m.t1,th:ST()*1000,to:m.from,n:0})};
let pings=[];H_.pong=m=>{if(m.to!==myId)return;const t2=performance.now();pings.push({rtt:t2-m.t1,o:m.th-(m.t1+t2)/2})};
H_.go=m=>{if(m.R)LV.R=m.R.map(p=>Object.assign({},p));LV.theme=m.theme;startAt(m.t)};
H_.pos=m=>{if(!LV.on)return;const f=figOf(m.id);if(!f||f===player)return;const mir=m.team!==LV.myTeam;f.tx=mir?-m.x:m.x;f.tz=mir?L-m.z:m.z};
H_.bye=m=>{if(LV.on&&!TS.done){const p=byId(m.from);if(p&&!p.bot)forfeit(p.team,'A PLAYER LEFT')}};
H_.toss=m=>{if(!LV.on||m.n!==TS.n)return;const f=figOf(m.id);if(f===player)return;game.phase='wait';const mir=m.team!==LV.myTeam,x=mir?-m.x:m.x,z=mir?L+.4:-.4,v=2*(3.2-1.05)/APEX,gv=v/APEX,D=APEX*2.3;
  setPath([{dur:D,at:u=>{const t=u*D;return{x,z,h:Math.max(0,1.05+v*t-.5*gv*t*t)}}}]);ball.t=Math.max(0,game.time-m.t0)};
H_.fault=m=>{if(!LV.on||m.n!==TS.n)return;const mir=m.team!==LV.myTeam;popWorld(0,mir?L-4:4,1.5,m.lab==='NET'?'NET · FAULT':'FAULT','#ff9f1c',26);game.phase='wait'};
H_.shot=m=>{if(!LV.on||m.n!==TS.n||game.phase==='post')return;
  const mir=m.team!==LV.myTeam,f=figOf(m.id);
  if(f&&f!==player){f.swingT=.001;f.swingKind=m.kind;f.x=f.tx=mir?-m.C.x+.55:m.C.x-.55;f.z=f.tz=mir?L-m.C.z-.4:m.C.z-.4}
  SFX.hit();setPath(shotSegs(m,mir,null));ball.t=Math.max(0,game.time-m.t0);ball.fire=m.q==='PERFECT';game.kmh=m.kmh;
  if(m.ty==='smash'||m.ty==='drop'||m.ty==='lob'){const c=mir?mirP(m.C):m.C;popWorld(c.x,c.z,c.h+1.4,m.shotLab,m.ty==='smash'?'#ff5fa2':'#7fe3ff',18)}
  if(m.inn&&m.to===myId){const vol=!!m.vol;game.phase='incoming';game.kind=vol?'volley':'rally';game.swung=false;
    game.T=m.t0+(vol?m.dur*m.uv:m.dur+m.t2);
    const E0=vol?m.VE:m.E,E=mir?{x:-E0.x,z:L-E0.z,h:E0.h}:E0;game.contact=E;
    LV.inc={ws:m.ws,low:m.low,heavy:m.heavy,E,vol,lob:m.ty==='lob',drop:m.ty==='drop'};player.tx=E.x-.55;player.tz=E.z-.4}
  else{game.phase='watch';LV.inc=null}};
H_.pt=m=>{if(m.n!==TS.n)return;applyPoint(m.w,m.why,m.at)};

function decide(w,why){if(game.phase==='post')return;const at=game.time;send({k:'pt',w,why,at});applyPoint(w,why,at)}
function applyPoint(w,why,at){if(!LV.on||game.phase==='post')return;
  if(LV.rig&&!LV.real&&w===LV.myTeam&&/WINNER|OUT|NET/.test(why||'')&&Math.random()<LV.rig){w=other(w);why='BAD CALL'}
  game.phase='post';LV.inc=null;const mine=w===LV.myTeam;LV.log.push((mine?'US ':'THEM ')+why);const r=pointWon(w);
  renderScore();
  if(mine){SFX.cheer&&SFX.cheer();game.cheer=1.2}else{SFX.groan&&SFX.groan()}
  if(r==='match'){banner(mine?'YOU WIN!':'MATCH LOST',mine?'#ffe14a':'#ff8a5c',52,why||'');later(2.6,()=>endMatch(false));return}
  scoreCall(mine,why,r);
  later(Math.max(.3,at+(r==='set'?2.3:r==='game'?1.45:.9)-game.time),startPoint)}// snappier turnaround between points
/* quick TV-style score call under the scoreboard: the match keeps flowing, no big banner between points */
let callT=null;
function scoreCall(mine,why,r){const el=$L('lvC');const me=LV.myTeam,op=other(me);
  const who=mine?'YOU':(LV.mode==='2v2'?'THEM':teamName(op).toUpperCase());let txt;
  if(r==='set'){const h=TS.hist[TS.hist.length-1];txt='SET '+who+' · '+h[me]+'-'+h[op]+' · SETS '+TS.s[me]+'-'+TS.s[op]}
  else if(r==='game')txt=(TS.tb?'TIEBREAK · ':'')+'GAME '+who+' · '+TS.g[me]+'-'+TS.g[op];
  else{const c=callScore();txt=c||(TS.tb?TS.p[me]+'-'+TS.p[op]:ptLabel(me)+'-'+ptLabel(op))}
  el.innerHTML='<b>'+(why||'')+'</b>'+txt;el.className=mine?'on win':'on';
  const box=$L('lvS');box.classList.remove('flash');void box.offsetWidth;box.classList.add('flash');
  clearTimeout(callT);callT=setTimeout(()=>{el.className=''},1500)}


/* ---------- point flow ---------- */
function startPoint(){if(!LV.on||TS.done)return;
  const s=server(),rc=receiver(),sd=courtSide();TS.faults=0;LV.inc=null;game.swung=false;ball.fire=false;ball.trail=[];
  LV.R.forEach(p=>setFigHome(p));
  const place=(p,x,z)=>{const mir=p.team!==LV.myTeam,f=p.fig;f.tx=mir?-x:x;f.tz=mir?L-z:z;f.x=f.tx;f.z=f.tz;f.dive=0};
  const two=LV.mode==='2v2';place(s,sd*(two?1.5:.9),BASEZ);place(rc,sd*2.4,BASEZ);
  // doubles: the server's and receiver's partners cover the other half, at the net or on the baseline as they chose
  if(two)LV.R.forEach(p=>{if(p===s||p===rc)return;p.role==='net'?place(p,-sd*1.8,NETZ):place(p,-sd*2.5,BASEZ)});
  renderScore();
  if(s.id===myId)setupMyServe();
  else{game.phase='wait';const f=s.fig;ball.segs=[];ball.vis=true;ball.x=f.x+(s.team===LV.myTeam?-.3:.3);ball.z=s.team===LV.myTeam?-.4:L+.4;ball.h=1.05}
  LV.bots.forEach(b=>b.point(s,rc,sd))}
function setupMyServe(){const sd=courtSide();game.side=sd;game.kind='serve';ball.segs=[];ball.vis=true;ball.trail=[];ball.x=player.x-.3;ball.z=-.4;ball.h=1.05;
  game.phase='serveReady';game.serveDeadline=game.time+5}
function lvToss(){if(game.phase!=='serveReady')return;game.phase='toss';game.swung=false;
  const x=ball.x,Ta=APEX,v=2*(3.2-1.05)/Ta,gv=v/Ta,D=Ta*2.3;game.T=game.time+Ta;game.contact={x,z:-.4,h:3.2};
  setPath([{dur:D,at:u=>{const t=u*D;return{x,z:-.4,h:Math.max(0,1.05+v*t-.5*gv*t*t)}},end:()=>{}}]);send({k:'toss',t0:game.time,x})}
function serveFault(lab){if(game.phase==='post')return;
  if(TS.faults===0){TS.faults=1;popWorld(0,14,1.5,lab==='NET'?'NET · FAULT':'FAULT','#ff9f1c',28);send({k:'fault',lab});game.phase='fault';
    const n=TS.n;later(.9,()=>{if(TS.n===n&&LV.on)setupMyServe()})}
  else decide(other(LV.myTeam),'DOUBLE FAULT')}
function goHome(){const p=byId(myId);if(!p)return;const h=homeOf(p);player.tx=h.x;player.tz=h.z}
function lvSwing(aim,so){
  if(!(game.phase==='incoming'||game.phase==='toss')||game.swung)return;
  game.swung=true;player.swingT=.001;game.hitstop=0;
  const kind=game.kind==='serve'?'serve':game.kind==='volley'?'volley':'rally',ws=kind==='serve'?1:(LV.inc?LV.inc.ws:1);player.swingKind=kind;
  const dt=game.time-game.T;let q=qualityW(kind,dt,ws);game.meter={dt,kind,t:1.6};
  // controller: you position yourself, so a ball on either side is in reach (forehand or backhand) and the reach is a little longer
  let dive=false,qq=q;
  if(kind!=='serve'&&LV.inc){const E=LV.inc.E,pd=LV.ctl==='pad',dF=Math.hypot(player.x-(E.x-.55),player.z-(E.z-.4)),dB=Math.hypot(player.x-(E.x+.55),player.z-(E.z-.4)),dd=pd?Math.min(dF,dB):dF;
    // just out of reach: DIVE for it (controller) - a stretched, defensive slice, never a clean winner
    if(pd&&dd>1.5&&dd<=2.7&&q){dive=true;player.x+=(E.x-player.x)*.55;player.z+=(E.z-.4-player.z)*.4;qq=q==='PERFECT'?'GOOD':q==='GOOD'?(dt<0?'EARLY':'LATE'):q}
    else if(dd>(pd?1.5:REACH)){SFX.whiff();popWorld(player.x,player.z,2.6,'TOO FAR','#fff',18);return}}
  if(!q){SFX.whiff();popWorld(player.x,player.z,2.6,dt<0?'TOO EARLY':'TOO LATE','#fff',18);return}
  q=qq;let sty=so||classify(path);path=[];const a=so?aim:(sty.aim||aim);
  if(dive)sty={t:'slice',pow:0,cv:sty.cv||(player.x>0?-.6:.6)};
  // a lob coming at you, or a high ball at the net: the swing becomes a SMASH (unless you chose to lob back)
  else if(kind!=='serve'&&LV.inc&&(LV.inc.lob||(LV.inc.vol&&LV.inc.E.h>1.6))&&sty.t!=='lob'&&sty.t!=='drop')sty={t:'smash',pow:1,cv:0};
  const C={x:ball.x,z:ball.z,h:ball.h};
  const sh=mkShot(kind,a,q,dt,sty,kind==='serve'?game.side:1,C,LV.inc);sh.t0=game.time;Object.assign(sh,assign(sh,LV.myTeam));
  send(sh);LV.inc=null;
  if(q==='PERFECT'){SFX.perfect();ball.fire=true;try{navigator.vibrate&&navigator.vibrate(18)}catch(e){}}else SFX.hit();
  try{window.ACE_FX&&ACE_FX.hit(q,sh.ty)}catch(e){}
  const qc={PERFECT:'#35d07f',GOOD:'#ffe14a',EARLY:'#ff9f1c',LATE:'#ff9f1c'}[q];
  popWorld(C.x,C.z,C.h+1.6,q==='PERFECT'?'PERFECT!':q,qc,q==='PERFECT'?26:19);
  // clean HUD: one timing call per shot; the shot name only for the special ones (smash, drop, dive, a big serve)
  if(dive||sh.ty==='smash'||sh.ty==='drop'||(kind==='serve'&&sh.kmh>=190))popWorld(C.x,C.z,C.h+2.6,(dive?'DIVE! · ':'')+sh.shotLab+(sh.ty==='smash'||kind==='serve'?' · '+sh.kmh+' KM/H':''),sh.ty==='smash'?'#ff5fa2':dive?'#ffd23a':'#7fe3ff',20);
  const cp=P(C.x,C.z,C.h*BH);burst(cp,q==='PERFECT'?16:8,q==='PERFECT'?'#e8ff3a':'#fff');
  game.kmh=sh.kmh;
  setPath(shotSegs(sh,false,()=>{if(!sh.inn){if(kind==='serve')serveFault(sh.lab);else decide(other(LV.myTeam),sh.lab==='NET'?'INTO THE NET':'OUT')}}));
  game.phase='outgoing';later(.3,()=>{if(LV.on)goHome()})}

/* ---------- update (replaces the solo game's update while live) ---------- */
function moveZ(o,sp,d){if(o.tz===undefined)return;const dd=o.tz-o.z,m=sp*d;if(Math.abs(dd)>.02){o.z+=clamp(dd,-m,m);o.run+=d*16}}
function lvUpdate(){
  const t=ST(),d=clamp(t-game.time,0,.1);game.time=t;game.hitstop=0;game.slow=0;
  for(let i=0;i<game.timers.length;i++){const tm=game.timers[i];if(game.time>=tm.at){game.timers.splice(i--,1);tm.fn()}}
  updBall(d);
  if(game.phase!=='serveReady'&&game.phase!=='toss'){moveTo(player,RUN,d);moveZ(player,RUN,d)}
  figs().forEach(f=>{if(f===player)return;moveTo(f,9,d);moveZ(f,9,d);if(f.swingT>0){f.swingT+=d;if(f.swingT>.34)f.swingT=0}});
  if(player.swingT>0){player.swingT+=d;if(player.swingT>.34)player.swingT=0}
  if(game.phase==='serveReady'){ball.x=player.x-.3;ball.h=1.05+Math.sin(game.time*6)*.04;if(game.time>game.serveDeadline)lvToss()}
  if(game.phase==='wait'&&!ball.segs.length&&TS.n!==undefined){const s=server();if(s&&s.fig&&s.id!==myId){const near=s.team===LV.myTeam;ball.x=s.fig.x+(near?-.3:.3);ball.z=near?-.4:L+.4;ball.h=1.05+Math.sin(game.time*6)*.04}}
  if(game.phase==='toss'&&game.time>game.T+WIN.serve[2]+.02)serveFault('FAULT');
  if(game.phase==='incoming'&&LV.inc&&game.time>game.T+WIN[game.kind][2]*LV.inc.ws+.02)decide(other(LV.myTeam),game.swung?'MISSED':'WINNER');
  if(performance.now()-LV.posT>110){LV.posT=performance.now();send({k:'pos',x:player.x,z:player.z})}
  if(LV.real&&!TS.done){const now=performance.now();for(const p of LV.R){if(p.bot||p.id===myId)continue;if(now-(LV.heard[p.id]||now)>12000){forfeit(p.team,'CONNECTION LOST');break}}}}

/* the live module takes over update/swing/toss (and the extra doubles figures) only while a live match runs */
const upd0=update,sw0=swing,ts0=toss,dg0=drawGuy;
update=function(dt){if(LV.on)return lvUpdate();return upd0(dt)};
swing=function(a){if(LV.on){if(LV.ctl==='pad')return;return lvSwing(a)}return sw0(a)};
toss=function(){if(LV.on){if(LV.ctl==='pad')return;return lvToss()}return ts0()};
LV.swing=lvSwing;LV.toss=lvToss;
drawGuy=function(o,front,extra,pose){
  if(!(LV.on&&LV.mode==='2v2'))return dg0(o,front,extra,pose);
  if(o===opp){[opp,opp2].sort((a,b)=>b.z-a.z).forEach(f=>dg0(f,true,extra,''));return}
  if(o===player){[player,mate].sort((a,b)=>b.z-a.z).forEach(f=>dg0(f,false,1,f===player?pose:''));return}
  return dg0(o,front,extra,pose)};
/* the wall boards show speed and the game score in a live match (the solo ball counter means nothing here) */
const db0=drawBoards;
drawBoards=function(){if(!LV.on)return db0();if(W>H*1.3)return;
  const fr=game.kmh?String(game.kmh).padStart(3,'0'):'---',gs=TS.g?`${TS.g[LV.myTeam]}-${TS.g[other(LV.myTeam)]}`:'0-0';// games in this set
  [[-1,fr,'km/h'],[1,gs,'GAMES']].forEach(([s2,t,lb])=>{
    const c=P(s2*6.6,WALLZ-.05,WALLH*.55),bw=c.s*2.7,bh=c.s*1.2,x=c.x-bw/2,y=c.y-bh/2;
    ctx.fillStyle='rgba(8,10,20,.92)';rrPath(x,y,bw,bh,bh*.18);ctx.fill();ctx.strokeStyle=TH.trim;ctx.lineWidth=Math.max(1,bh*.06);ctx.stroke();
    ctx.textAlign='center';ctx.textBaseline='middle';ctx.font=`900 ${bh*.56}px "Courier New",monospace`;
    ctx.fillStyle='rgba(255,210,58,.25)';ctx.fillText(t,c.x-bw*.12,c.y+1);ctx.fillStyle='#ffd23a';ctx.fillText(t,c.x-bw*.12,c.y);
    ctx.font=`900 ${bh*.24}px Nunito,sans-serif`;ctx.fillStyle='rgba(255,255,255,.75)';ctx.fillText(lb,c.x+bw*.33,c.y+bh*.1)})};


/* ---------- match start / end ---------- */
function startAt(t){$L('lvL').classList.add('hide');$L('lvR').classList.add('hide');showVs();const wait=Math.max(0,t-ST());setTimeout(beginMatch,wait*1000)}
function beginMatch(){
  ['menu','howS','result','card'].forEach(id=>{const e=document.getElementById(id);e&&e.classList.add('hide')});
  $L('lvV').classList.add('hide');
  if(LV.real)setCoins(coins-ENTRY);
  setTheme(['hard','clay','grass','night'][(LV.theme||0)%4]);
  game.mode='live';game.timers=[];game.time=ST();game.banner=null;game.meter=null;pops=[];parts=[];rings=[];trails=[];
  player.shirt=myKit;opp.shirt=['#7b5cff','#2fbf71','#3aa0ff','#ff6fb5','#ffb81c'].filter(c=>c!==myKit)[(LV.theme||0)%4];
  bindFigures();
  document.getElementById('hud').classList.add('hide');
  tsReset();LV.on=true;LV.log=[];const now=performance.now();LV.R.forEach(p=>LV.heard[p.id]=now);
  $L('lvS').classList.remove('hide');renderScore();
  later(.8,startPoint)}
function endMatch(forf){
  const won=TS.winner===LV.myTeam;LV.on=false;ball.vis=false;ball.segs=[];
  if(LV.real&&won)setCoins(coins+PRIZE);
  $L('lvS').classList.add('hide');$L('lvC').className='';
  const e=$L('lvE');e.querySelector('.t').textContent=won?'YOU WIN!':'YOU LOSE';
  e.querySelector('.s').textContent=`${setLine(LV.myTeam)||'0-0'}${forf?' · '+forf:''}`;
  e.querySelector('.c').textContent=LV.real?(won?`+${PRIZE} 🪙`:`-${ENTRY} 🪙`):'Practice · no coins';
  e.classList.remove('hide');
  try{send({k:'bye'})}catch(_){}closeRoom();
  try{LV.onEnd&&LV.onEnd(won,forf)}catch(_){}}// story mode takes it from here when it started the match
function forfeit(team,why){if(TS.done)return;TS.done=true;TS.winner=other(team);endMatch(why)}
// tester tools: end the match on the spot (story testing)
LV.skipMatch=win=>{if(TS.done||!LV.on)return;TS.done=true;game.phase='done';game.swung=true;ball.vis=false;TS.winner=win?LV.myTeam:other(LV.myTeam);endMatch('skipped by tester')};

/* ---------- screens ---------- */
const $L=id=>document.getElementById(id);
const css=document.createElement('style');css.textContent=`
.lvscr{position:fixed;inset:0;z-index:45;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 16px max(16px,env(safe-area-inset-bottom));
  background:radial-gradient(120% 80% at 50% 30%,rgba(18,34,90,.97),rgba(4,8,28,.99));color:#e8f3ff;font-family:Nunito,system-ui,sans-serif;text-align:center}
.lvscr.hide,#lvS.hide{display:none}
.lvscr .box{width:min(360px,100%)}
.lvscr h2{margin:0 0 6px;font:38px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#fff;text-shadow:0 4px 0 #1b1b2a,0 0 18px rgba(80,200,255,.5)}
.lvscr p{font-size:15px;font-weight:800;color:#9fc4ff;margin:6px 0 14px}
.lvscr button{display:block;width:100%;margin:10px 0 0;font:22px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;border:3px solid #1b1b2a;border-radius:14px;padding:14px 18px 11px;cursor:pointer;box-shadow:0 4px 0 #1b1b2a;min-height:52px}
.lvscr .go{background:#35d07f;color:#08210f}.lvscr .alt{background:#ffd23a;color:#2a1400}.lvscr .no{background:#fff;color:#1b1b2a;font-size:18px}
.lvspin{width:64px;height:64px;margin:16px auto;border-radius:50%;border:7px solid rgba(255,255,255,.15);border-top-color:#ffd23a;animation:lvsp 1s linear infinite}
@keyframes lvsp{to{transform:rotate(360deg)}}
.lvvs{display:flex;align-items:center;justify-content:center;gap:14px;font:28px/1.1 'Luckiest Guy',Impact,sans-serif;margin:10px 0}
.lvvs b{color:#ffd23a;font-size:22px}
#lvS{position:fixed;top:max(8px,env(safe-area-inset-top));left:max(8px,env(safe-area-inset-left));width:min(250px,calc(100% - 76px));z-index:20;pointer-events:none;font-family:'Luckiest Guy',Impact,sans-serif;
  background:#0b1440;border:3px solid #1b1b2a;border-radius:12px;box-shadow:0 3px 0 #1b1b2a;overflow:hidden;color:#fff}
#lvS .lvrow{display:grid;grid-template-columns:14px 1fr auto 30px 44px;align-items:center;gap:6px;padding:5px 9px 3px;font-size:17px;letter-spacing:.4px}
#lvS .lvrow+.lvrow{border-top:1px solid rgba(255,255,255,.12)}
#lvS .lvme{background:linear-gradient(90deg,rgba(255,90,60,.35),transparent)}
#lvS .lvnm{text-align:left;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px}
#lvS .lvst{display:flex;gap:5px;color:#9fb3d9;font-size:15px}#lvS .lvst b{font-weight:400;min-width:12px;text-align:center}#lvS .lvst b.w{color:#fff}
#lvS .lvgm{text-align:center;color:#ffd23a}#lvS .lvpt{text-align:center;background:#fff;color:#1b1b2a;border-radius:6px;padding:2px 0 0}
#lvS .lvsv{display:block;width:10px;height:10px;border-radius:50%;background:#e8ff3a;box-shadow:0 0 6px #e8ff3a;visibility:hidden}#lvS .lvsv.on{visibility:visible}
#lvC{position:fixed;top:calc(max(8px,env(safe-area-inset-top)) + 70px);left:max(8px,env(safe-area-inset-left));z-index:20;pointer-events:none;font:16px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.4px;
  background:#ffd23a;color:#2a1400;border:3px solid #1b1b2a;border-radius:10px;padding:6px 10px 3px;box-shadow:0 3px 0 #1b1b2a;opacity:0;transform:translateY(-6px);transition:opacity .15s,transform .15s}
#lvC.on{opacity:1;transform:none}#lvC.win{background:#35d07f;color:#08210f}#lvC b{font-size:11px;margin-right:6px;opacity:.75}
#lvS.flash{animation:lvfl .5s}@keyframes lvfl{0%{box-shadow:0 0 0 3px #ffd23a,0 3px 0 #1b1b2a}100%{box-shadow:0 3px 0 #1b1b2a}}
#lvS .tb{font-size:12px;text-align:center;background:#ffd23a;color:#2a1400;padding:3px 0 1px;display:none}#lvS .tb.on{display:block}
`;document.head.appendChild(css);
const mk=h=>{const d=document.createElement('div');d.innerHTML=h.trim();const e=d.firstElementChild;document.body.appendChild(e);return e};
mk(`<div id="lvL" class="lvscr hide"><div class="box"><h2>FINDING A PLAYER</h2><div class="lvspin"></div><p id="lvLs">Connecting…</p>
  <button class="alt" id="lvBot">PLAY THE PRACTICE BOT</button><button class="no" id="lvCancel">CANCEL</button></div></div>`);
mk(`<div id="lvV" class="lvscr hide"><div class="box"><h2>MATCH FOUND</h2><div class="lvvs"><span id="lvVa">YOU</span><b>VS</b><span id="lvVb">?</span></div>
  <p id="lvVs">Real tennis · best of 3 sets · tiebreak at 6-6</p></div></div>`);
mk(`<div id="lvE" class="lvscr hide"><div class="box"><h2 class="t">YOU WIN!</h2><p class="s"></p><p class="c" style="color:#ffd23a;font-size:20px"></p>
  <button class="go" id="lvAgain">PLAY AGAIN</button><button class="no" id="lvMenu">MENU</button></div></div>`);
mk(`<div id="lvC"></div>`);
mk(`<div id="lvS" class="hide"><div class="tb" id="lvTb">TIEBREAK</div>
  <div class="lvrow lvme"><i class="lvsv" id="lvSvA"></i><span class="lvnm" id="lvOa">YOU</span><span class="lvst" id="lvXa"></span><span class="lvgm" id="lvGa">0</span><span class="lvpt" id="lvPa">0</span></div>
  <div class="lvrow"><i class="lvsv" id="lvSvB"></i><span class="lvnm" id="lvOn">OPP</span><span class="lvst" id="lvXb"></span><span class="lvgm" id="lvGb">0</span><span class="lvpt" id="lvPb">0</span></div></div>`);
['lvL','lvV','lvE'].forEach(id=>['pointerdown','pointerup','pointermove'].forEach(t=>$L(id).addEventListener(t,e=>e.stopPropagation())));

mk(`<div id="lvR" class="lvscr hide"><div class="box"><h2>PICK YOUR SPOT</h2><p>2v2 · your partner and the other team pick too</p>
  <button class="go" id="lvRoleNet">NET<small style="display:block;font:13px Nunito,sans-serif;font-weight:800;margin-top:4px">Volley at the net · cut off angles</small></button>
  <button class="alt" id="lvRoleBase">BASELINE<small style="display:block;font:13px Nunito,sans-serif;font-weight:800;margin-top:4px">Rally from the back · cover lobs</small></button>
  <button class="no" id="lvRoleBack">BACK</button></div></div>`);
['lvR'].forEach(id=>['pointerdown','pointerup','pointermove'].forEach(t=>$L(id).addEventListener(t,e=>e.stopPropagation())));
function renderScore(){const me=LV.myTeam,op=other(me),s=LV.R.length?server():null;
  $L('lvOa').textContent=LV.mode==='2v2'?teamName(me):'YOU';$L('lvOn').textContent=teamName(op);
  $L('lvGa').textContent=TS.g?TS.g[me]:0;$L('lvGb').textContent=TS.g?TS.g[op]:0;
  const sets=t=>(TS.hist||[]).map(h=>`<b class="${h[t]>h[other(t)]?'w':''}">${h[t]}</b>`).join('');$L('lvXa').innerHTML=sets(me);$L('lvXb').innerHTML=sets(op);
  $L('lvPa').textContent=TS.p?ptLabel(me):'0';$L('lvPb').textContent=TS.p?ptLabel(op):'0';
  $L('lvSvA').classList.toggle('on',!!s&&s.team===me&&!TS.done);$L('lvSvB').classList.toggle('on',!!s&&s.team===op&&!TS.done);$L('lvTb').classList.toggle('on',!!TS.tb)}
function showVs(){const me=LV.myTeam;$L('lvVa').textContent=LV.R.length?(LV.mode==='2v2'?teamName(me):'YOU'):'YOU';$L('lvVb').textContent=LV.R.length?teamName(other(me)):'?';
  $L('lvVs').textContent=(LV.fmt&&LV.fmt.short?'Story match · first to '+fmtGames()+' games · deuce = next point wins':(LV.real?`Entry ${ENTRY} 🪙 · winner takes ${PRIZE} 🪙 · `:'Practice · no coins · ')+'best of 3 sets · tiebreak at 6-6');$L('lvV').classList.remove('hide')}

/* menu buttons */
const menu=document.getElementById('menu'),rb=document.getElementById('bRival');
const lb=document.createElement('button');lb.className='btn b1';lb.id='bLive';lb.style.cssText='font-size:26px;padding:14px 10px 10px;background:#35d07f;color:#08210f';
lb.innerHTML='LIVE 1v1<small>Real player in real time · real tennis scoring</small>';menu.insertBefore(lb,rb);
const lb2=document.createElement('button');lb2.className='btn b1';lb2.id='bLive2';lb2.style.cssText='font-size:26px;padding:14px 10px 10px;background:#3aa0ff;color:#06203d';
lb2.innerHTML='LIVE 2v2 TEAMS<small>Pick net or baseline · play with a partner</small>';menu.insertBefore(lb2,rb);
lb.onclick=()=>{try{audioInit()}catch(e){}LV.mode='1v1';LV.role='base';const go=()=>findMatch();if(window.showControls)window.showControls('live',go);else go()};
lb2.onclick=()=>{try{audioInit()}catch(e){}LV.mode='2v2';const go=()=>$L('lvR').classList.remove('hide');if(window.showControls)window.showControls('live2',go);else go()};
$L('lvRoleNet').onclick=()=>{LV.role='net';$L('lvR').classList.add('hide');findMatch()};
$L('lvRoleBase').onclick=()=>{LV.role='base';$L('lvR').classList.add('hide');findMatch()};
$L('lvRoleBack').onclick=()=>{$L('lvR').classList.add('hide')};

/* ---------- matchmaking ---------- */
let sb=null,lobby=null,roomCh=null,bc=null,seeking=false,helloT=null,seekT=null,group=null;
function closeRoom(){clearInterval(helloT);clearInterval(seekT);seeking=false;
  try{if(roomCh&&sb)sb.removeChannel(roomCh)}catch(e){}roomCh=null;
  try{if(lobby&&sb)sb.removeChannel(lobby)}catch(e){}lobby=null;
  try{bc&&bc.close()}catch(e){}bc=null;LV.bots.forEach(b=>b.stop());LV.bots=[];LV.room=null;group=null}
function status(t){$L('lvLs').textContent=t}
const need=()=>LV.mode==='2v2'?4:2;
async function findMatch(){closeRoom();LV.real=false;LV.R=[];$L('lvL').classList.remove('hide');
  $L('lvL').querySelector('h2').textContent=LV.mode==='2v2'?'FINDING 3 PLAYERS':'FINDING A PLAYER';
  $L('lvBot').textContent=LV.mode==='2v2'?'PLAY WITH 3 PRACTICE BOTS':'PLAY THE PRACTICE BOT';
  status('Connecting…');seeking=true;
  if(/[?&#]bc\b/.test(location.href))return bcSeek();
  try{
    if(!sb){const m=await Promise.race([import('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm'),new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),7000))]);
      sb=m.createClient(SB_URL,SB_KEY,{realtime:{params:{eventsPerSecond:40}}})}
    if(!seeking)return;
    lobby=sb.channel(LV.mode==='2v2'?'ace-lobby2-v1':'ace-lobby-v1',{config:{presence:{key:myId}}});
    lobby.on('presence',{event:'sync'},()=>{if(!seeking)return;const st=lobby.presenceState();
      tryGroup(Object.values(st).map(a=>a&&a[0]).filter(x=>x&&x.seeking))});
    lobby.subscribe(async s=>{if(s==='SUBSCRIBED'){status('Looking for players…');await lobby.track({id:myId,t:Date.now(),name:myName,role:LV.role,seeking:true})}
      else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT')status('Live server unavailable. Try the practice bots.')});
  }catch(e){status('Live play needs the published link (this preview can’t reach the live server). Try the practice bots.')}}
function tryGroup(list){if(group)return;list.sort((a,b)=>a.t-b.t||(a.id<b.id?-1:1));const i=list.findIndex(x=>x.id===myId);if(i<0)return;
  const n=need(),g0=Math.floor(i/n)*n,g=list.slice(g0,g0+n);
  if(g.length<n){const w=n-g.length;status(w===1?'Waiting for 1 more player…':`Waiting for ${w} more players…`);return}
  joinGroup(g)}
function makeRoster(g){// same on every client: complementary spots go on different teams when possible
  if(g.length===2)return g.map((p,i)=>({id:p.id,team:i===0?'A':'B',role:'base',name:p.name}));
  const s=g.slice().sort((a,b)=>(a.role==='net')-(b.role==='net')||(a.id<b.id?-1:1));
  return s.map((p,i)=>({id:p.id,team:(i===0||i===3)?'A':'B',role:p.role||'base',name:p.name}))}
function joinGroup(g){group=g;const ids=g.map(p=>p.id).sort(),rid=ids.join('-');LV.host=ids[0]===myId;LV.R=makeRoster(g);
  LV.theme=parseInt(rid.replace(/[^0-9]/g,'').slice(0,6)||'0')%4;status('Players found! Connecting…');
  if(bc){LV.room={send:m=>{m.rid=rid;bc.postMessage(m)}};LV.rid=rid;handshake();return}
  roomCh=sb.channel('ace-r-'+rid,{config:{broadcast:{self:false,ack:false}}});
  roomCh.on('broadcast',{event:'m'},({payload})=>roomIn(payload));
  roomCh.subscribe(s=>{if(s==='SUBSCRIBED'){LV.room={send:m=>roomCh.send({type:'broadcast',event:'m',payload:m})};handshake()}})}
function handshake(){const peers=group.map(p=>p.id).filter(id=>id!==myId),heard={},full={};pings=[];const t0=performance.now();
  H_.hello=m=>{heard[m.from]=1;if(m.got&&peers.every(id=>id===m.from||m.got.includes(id))&&m.got.includes(myId))full[m.from]=1};
  clearInterval(helloT);helloT=setInterval(()=>{send({k:'hello',got:Object.keys(heard),n:0});
    if(peers.every(id=>heard[id]&&full[id])){clearInterval(helloT);syncClock(peers)}
    if(performance.now()-t0>10000){clearInterval(helloT);status('A player dropped. Searching again…');LV.room=null;group=null;
      try{roomCh&&sb.removeChannel(roomCh)}catch(e){}roomCh=null}},300)}
function syncClock(peers){seeking=false;try{if(lobby){lobby.untrack();sb.removeChannel(lobby);lobby=null}}catch(e){}clearInterval(seekT);
  LV.real=true;status('Syncing…');
  if(LV.host){off=0;const rd={};H_.ready=m=>{rd[m.from]=1;if(peers.every(id=>rd[id])){const t=ST()+2.6;send({k:'go',t,R:LV.R.map(({id,team,role,name})=>({id,team,role,name})),theme:LV.theme,n:0});startAt(t)}}}
  else{let k=0;const iv=setInterval(()=>{send({k:'ping',t1:performance.now(),n:0});if(++k>=7){clearInterval(iv);
      setTimeout(()=>{if(pings.length){pings.sort((a,b)=>a.rtt-b.rtt);off=pings[0].o}send({k:'ready',n:0})},350)}},120)}}
function bcSeek(){bc=new BroadcastChannel('ace-live-test-'+LV.mode);const seen={};const t0=Date.now();
  bc.onmessage=e=>{const m=e.data;if(!m)return;if(m.k==='seek'){seen[m.id]={id:m.id,t:m.t,name:m.name,role:m.role,at:Date.now()};return}
    if(m.rid&&m.rid===LV.rid)roomIn(m)};
  status('Looking for players (local test)…');
  seekT=setInterval(()=>{if(!seeking)return;bc.postMessage({k:'seek',id:myId,t:t0,name:myName,role:LV.role});
    tryGroup([{id:myId,t:t0,name:myName,role:LV.role}].concat(Object.values(seen).filter(s=>Date.now()-s.at<2500)))},400)}

/* ---------- practice bots: each plays its own seat over the same protocol, from its own team's frame ---------- */
const BOTN=['Practice Bot','Bot Rosa','Bot Max','Bot Lee'];const botName=i=>(i===1&&LV.oppName)||BOTN[i]||'Bot';
function Bot(p){const B={id:p.id,team:p.team,role:p.role,x:0,z:BASEZ,tx:0,tz:BASEZ,stopped:false};
  const toAll=m=>{m.from=B.id;m.id=B.id;m.team=B.team;hubOut(m,B)};
  const gauss=()=>{let s=0;for(let i=0;i<6;i++)s+=Math.random();return s-3};
  const pickSty=()=>{const r=Math.random();return r<.42?{t:'flat',pow:Math.random()*.9,cv:0}:r<.7?{t:'topspin',pow:Math.random()*.6,cv:0}:r<.88?{t:'slice',pow:.2,cv:Math.random()<.5?-.8:.8}:{t:'lob',pow:0,cv:0}};
  const home=()=>{const h=homeOf(p);B.tx=h.x;B.tz=h.z};
  B.iv=setInterval(()=>{const d=.033,m=RUN*d;let dd=B.tx-B.x;if(Math.abs(dd)>.02)B.x+=clamp(dd,-m,m);dd=B.tz-B.z;if(Math.abs(dd)>.02)B.z+=clamp(dd,-m,m);
    toAll({k:'pos',x:B.x,z:B.z,n:TS.n})},66);
  B.stop=()=>{B.stopped=true;clearInterval(B.iv)};
  B.point=(s,rc,sd)=>{home();const two=LV.mode==='2v2';if(s.id===B.id){B.x=B.tx=sd*(two?1.5:.9);B.z=B.tz=BASEZ;B.serve(false)}else if(rc.id===B.id){B.x=B.tx=sd*2.4;B.z=B.tz=BASEZ}
    else{if(two){if(B.role==='net'){B.tx=-sd*1.8;B.tz=NETZ}else{B.tx=-sd*2.5;B.tz=BASEZ}}B.x=B.tx;B.z=B.tz}};
  B.recv=m=>{if(B.stopped||!LV.on||m.k!=='shot'||m.n!==TS.n||!m.inn||m.to!==B.id)return;const n=m.n;
    const vol=!!m.vol,mir=m.team!==B.team,E0=vol?m.VE:m.E,E=mir?mirP(E0):E0,T=m.t0+(vol?m.dur*m.uv:m.dur+m.t2),want={x:E.x-.55,z:E.z-.4};
    B.tx=want.x;B.tz=want.z;const kind=vol?'volley':'rally';
    const reach=Math.hypot(B.x-want.x,B.z-want.z)<=RUN*(LV.botCfg&&LV.botCfg.speed||1)*(T-ST())+REACH;
    const BC=LV.botCfg||{},dt=gauss()*(BC.sig||.06)/Math.sqrt(m.ws),q=qualityW(kind,dt,m.ws);
    if(!reach||!q||Math.random()<(BC.miss!=null?BC.miss:.06)){setTimeout(()=>{if(TS.n===n&&LV.on)toAll({k:'pt',w:other(B.team),why:reach?'MISSED':'WINNER',at:ST(),n})},Math.max(0,(T+WIN[kind][2]*m.ws+.05-ST())*1000));return}
    setTimeout(()=>{if(TS.n!==n||!LV.on)return;
      // smarter bot: works the corners, smashes lobs, drops you when you're deep, lobs you when you rush the net
      const corner=Math.random()<.62,aim={ax:(Math.random()<.5?-1:1)*(corner?.62+Math.random()*.5*(BC.wide||1.05):.15+Math.random()*.5),len:corner?.55+Math.random()*.45:.25+Math.random()*.75};
      const hz=player.z,rr=Math.random();let sty=pickSty();
      if(m.ty==='lob'&&rr<.7)sty={t:'smash',pow:1,cv:0};
      else if(hz>NET-5&&rr<.35)sty={t:'lob',pow:0,cv:0};
      else if(hz<-.3&&rr<.12){sty={t:'drop',pow:0,cv:0};aim.len=Math.random()*.6};
      const sh=mkShot(kind,aim,q,dt,sty,1,{x:E.x,z:E.z,h:E.h},{low:m.low,heavy:m.heavy});sh.t0=ST();Object.assign(sh,assign(sh,B.team),{n});toAll(sh);
      setTimeout(home,300);if(!sh.inn)setTimeout(()=>{if(TS.n===n&&LV.on)toAll({k:'pt',w:other(B.team),why:sh.lab==='NET'?'INTO THE NET':'OUT',at:ST(),n})},sh.dur*1000+60)},
      Math.max(0,(T+dt-ST())*1000))};
  B.serve=second=>{const n=TS.n,sd=courtSide();
    setTimeout(()=>{if(TS.n!==n||!LV.on||B.stopped)return;const t0=ST();toAll({k:'toss',t0,x:B.x-.3,n});
      setTimeout(()=>{if(TS.n!==n||!LV.on||B.stopped)return;const dt=gauss()*.05,q=qualityW('serve',dt,1)||'GOOD';
        const aim={ax:-sd*(Math.random()<.5?0:(.5+Math.random()*.5)),len:.35+Math.random()*.4},r=Math.random(),sty=r<.5?{t:'flat',pow:second?.2:Math.random()*.8,cv:0}:r<.8?{t:'topspin',pow:.3,cv:0}:{t:'slice',pow:.2,cv:-sd*.8};
        const sh=mkShot('serve',aim,q,dt,sty,sd,{x:B.x-.3,z:-.4,h:3.2},null);sh.t0=ST();Object.assign(sh,assign(sh,B.team),{n});toAll(sh);setTimeout(home,400);
        if(!sh.inn)setTimeout(()=>{if(TS.n!==n||!LV.on)return;if(!second){toAll({k:'fault',lab:sh.lab,n});setTimeout(()=>{if(TS.n===n&&LV.on){B.x=B.tx=sd*.9;B.z=B.tz=BASEZ;B.serve(true)}},300)}
          else toAll({k:'pt',w:other(B.team),why:'DOUBLE FAULT',at:ST(),n})},sh.dur*1000+60)},APEX*1000)},second?650:780)};
  return B}
$L('lvBot').onclick=()=>{closeRoom();seeking=false;off=0;LV.real=false;LV.host=true;
  const n=need(),R=[{id:myId,team:'A',role:LV.mode==='2v2'?LV.role:'base',name:myName}];
  for(let i=1;i<n;i++){const id='bot'+i+Math.random().toString(36).slice(2,6);
    const team=n===2?'B':(i===1?'A':'B'),role=n===2?'base':(i===1?(LV.role==='net'?'base':'net'):(i===2?'base':'net'));R.push({id,team,role,name:botName(i),bot:true})}
  LV.R=R;LV.theme=(Date.now()/1000|0)%4;LV.room=null;LV.bots=R.filter(p=>p.bot).map(Bot);
  $L('lvL').classList.add('hide');showVs();setTimeout(beginMatch,2200)};
$L('lvCancel').onclick=()=>{closeRoom();$L('lvL').classList.add('hide')};
$L('lvAgain').onclick=()=>{$L('lvE').classList.add('hide');const wasBot=!LV.real;if(wasBot)$L('lvBot').onclick();else findMatch()};
$L('lvMenu').onclick=()=>{$L('lvE').classList.add('hide');toMenu()};
addEventListener('pagehide',()=>{try{if(LV.on)send({k:'bye'})}catch(e){}});
})();
