/* ===== ACE DUEL SOUND + BOOTH =====
   Sound on court: a racket "pop" that grows with the shot, a player grunt on every big hit (him at the near end, her at the
   far end), the ball's bounce, sneaker squeaks when a player plants and changes direction.
   The crowd: the shared recorded crowd from the Ballpark Duel sound store (tennis set), reacting to every point.
   The booth: a two-man commentary team with the same quirky humor as Ballpark Duel, plus a chair umpire.
     BIG DAVE (play-by-play, the Ballpark Duel announcer voice) calls the point; SKIP (color) chimes in now and then.
     Each line shows as a small TV caption at the top. When the recorded voice packs are in the sound store
     (snd_tn_pbp, snd_tn_col, snd_tn_ump, snd_tn_grm, snd_tn_grf, snd_tn_hit, snd_tn_bnc, snd_tn_sqk) they play instead
     of the built-in sounds: every pack holds its clips one after another with silence between, and is cut up here. */
(function(){
const LV=window.LIVE;if(!LV)return;
/* one voice at a time: the booth, the umpire, the story scenes and the rival intros all share this lock (on the real clock,
   since a story checkpoint freezes performance.now) */
const RN0=performance.now.bind(performance);
const AV=window.ACE_VOICE=window.ACE_VOICE||{until:0,hushers:[]};
AV.hushers=AV.hushers||[];AV.hush=()=>{AV.until=0;AV.hushers.forEach(f=>{try{f()}catch(e){}})};
AV.busy=()=>RN0()<AV.until||(()=>{const sc=document.getElementById('stScene');return !!(sc&&!sc.classList.contains('hide'))})();
AV.hold=ms=>{AV.until=Math.max(AV.until,RN0()+ms)};

/* ---------- the match is real tennis now: best of 3 sets, 6-game sets, tiebreak at 6-6. Keep every rules line saying so ---------- */
const RULES=[[/first to 4 games\s*·\s*tiebreak at 3-3/gi,'best of 3 sets · tiebreak at 6-6'],
  [/Real tennis scoring: 15, 30, 40, deuce\. First to 4 games, tiebreak at 3-3\./g,'Real tennis: 15, 30, 40, deuce, advantage. 6-game sets, tiebreak at 6-6, best of 3 sets.'],
  [/first to 4 games\./g,'best of 3 sets.']];
function fixRules(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){let t=n.nodeValue,t2=t;RULES.forEach(([re,to])=>t2=t2.replace(re,to));if(t2!==t)n.nodeValue=t2}}
['padHelp','menu'].forEach(id=>{const el=document.getElementById(id);if(!el)return;fixRules(el);new MutationObserver(()=>fixRules(el)).observe(el,{childList:true,subtree:true})});

/* ---------- the shared real crowd, tennis set ---------- */
try{if(!window.__CROWDKIT){window.__ARCADEPASS=window.__ARCADEPASS||1;const s=document.createElement('script');s.src='https://ballpark-duel.vercel.app/crowd-kit.js?v=1';s.setAttribute('data-sport','tn');document.head.appendChild(s)}}catch(e){}
const crowd=k=>{try{window.CROWDKIT&&CROWDKIT.react(k,'')}catch(e){}};

/* ---------- the booth's lines (the order matches the recorded packs) ---------- */
const PBP=['ace','winner','net','long','wide','dfault','rally','deuce','bp','game','mp','match','start','whiff'];
const PBPT={ace:"ACE! Never saw it coming. I'm not sure that ball has landed yet!",winner:"WINNER! Wave goodbye, folks, that one is not coming back!",
  net:"Into the net! The net would like to thank you for your generous donation.",long:"Long! That ball is racking up frequent flyer miles!",
  wide:"Wide! Wider than my waistline after Thanksgiving.",dfault:"Double fault! Somebody check the toaster, because that serve is burnt.",
  rally:"What a rally! I'm exhausted, and I'm sitting down eating nachos!",deuce:"Deuce! Nobody wants to go home tonight!",
  bp:"Break point! Hold on to your visors, everybody!",game:"That's the game! And the crowd goes wild!",mp:"Match point! This is it. Somebody hold my nachos.",
  match:"Game, set, and match! Pack it up, that's a wrap, everybody go home happy!",start:"Alright folks, quiet please. That means you, buddy in the giant foam finger.",
  whiff:"Whiffed it! Swung at that like swatting a mosquito!"};
const COL=["Whoa. That grunt just registered on the Richter scale.","My hamstrings hurt just watching that.","If that ball was any closer to the line, it'd be paying rent.",
  "That's what we in the business call... a tennis shot.","Oh, somebody is NOT happy. That racket might be getting a time-out.","Somebody get this kid an energy drink. Actually, no. Get me one.",
  "Lob! Up, up, and... yep. It's coming down eventually.","Boom goes the dynamite! Wait, wrong broadcast.","I've seen grandmas move faster. Strong grandmas. But still.",
  "Playing chess out there. Tennis chess. Which is just... tennis."];
const C={grunt:0,ham:1,line:2,shot:3,mad:4,drink:5,lob:6,boom:7,slow:8,chess:9};
const MORE_DAVE={"ace":[["dave2_00","ACE! The returner is still looking for it. Somebody send a search party!"],["dave2_01","Ace! That serve had a cheat code on it!"],["dave2_02","ACE! I blinked and missed it, and I get paid to watch this!"],["dave2_03","Another ace! Untouchable! You could not touch that with a ten foot racket!"],["dave2_04","Ace! The returner just waved at it, like saying hi to an old friend!"]],"winner":[["dave2_05","Winner! Painted the line like Picasso!"],["dave2_06","Oh, put it away! That's a highlight reel shot right there!"],["dave2_07","WINNER! Do not try that at home, kids. Try it at the park!"],["dave2_08","Clean winner! Nobody's getting to that, not even with a jetpack."],["dave2_09","What a shot! Right in the corner pocket!"]],"net":[["dave2_10","Into the tape! So close, and yet, so net."],["dave2_11","The net strikes again! Undefeated, folks. The net has never lost a match."],["dave2_12","Netted! That ball just wanted to see the other side and couldn't make it."],["dave2_13","Into the net. You hate to see it. Well, half of us hate to see it."],["dave2_14","And the net says NO! Get that weak stuff outta here!"]],"long":[["dave2_15","Long! That one's headed for the parking lot. Check your windshields!"],["dave2_16","Way long! That ball wanted a better view of the game."],["dave2_17","Out the back! A little too much sauce on that one."],["dave2_18","Long! That landed in a different zip code."],["dave2_19","Long! Somebody tell that ball the court ends right there."]],"wide":[["dave2_20","Wide! Missed it by thiiis much."],["dave2_21","Wide! That ball took the scenic route."],["dave2_22","Wide again! The lines are not a suggestion, folks."],["dave2_23","Out wide! That was aimed at the ball kid, I swear."],["dave2_24","Wide. So wide, it needs its own area code."]],"dfault":[["dave2_25","Double fault! Ooh, that's a gift-wrapped point."],["dave2_26","Two faults. The serve has left the building."],["dave2_27","Double fault! You can hear the coach crying from up here."],["dave2_28","Double fault! Hey, at least they're consistent."],["dave2_29","Double fault! That toss looked like a confused pigeon."]],"rally":[["dave2_30","What a rally! Back and forth like my in-laws at Thanksgiving dinner!"],["dave2_31","This rally! I need a nap and I'm just watching!"],["dave2_32","Neither one will quit! This point has its own weather system!"],["dave2_33","What a rally! I've watched shorter movies!"],["dave2_34","UNBELIEVABLE exchange! Give these two a raise!"]],"deuce":[["dave2_35","Deuce again! This game is in overtime!"],["dave2_36","Back to deuce! Get comfortable, folks, we're gonna be here a while."],["dave2_37","Deuce! Ping, pong, ping, pong. Somebody pick a winner!"],["dave2_38","Deuce! Nobody blinks first!"],["dave2_39","Deuce. My coffee just went cold. Worth it."]],"bp":[["dave2_40","Break point. This is where legends are made, or ruined."],["dave2_41","Break point! Big moment. Huge moment. Medium-large moment!"],["dave2_42","Break point on the line! Sweaty palms all around!"],["dave2_43","Break point. I'm whispering, because it's that serious."],["dave2_44","Break point! The crowd is on its feet. The ones who can stand, anyway."]],"game":[["dave2_45","Game! Hold that serve and pass the snacks!"],["dave2_46","That's the game! Make a note, Skip."],["dave2_47","Game over, this game anyway! Next!"],["dave2_48","And that'll do it for the game. Change of ends, stretch those legs!"],["dave2_49","Game! The scoreboard guy is earning his money tonight!"]],"mp":[["dave2_50","Match point! Everybody hold your breath. Not too long though."],["dave2_51","Match point! One more and we all go home."],["dave2_52","It's match point! My heart's doing a drum solo!"],["dave2_53","Match point. Somebody close the concession stand."],["dave2_54","Here it is. Match point. Everything on one swing."]],"match":[["dave2_55","That's the match! What a show! Tell your friends!"],["dave2_56","GAME, SET, MATCH! Somebody get a trophy out here!"],["dave2_57","And it's over! What a night of tennis, folks!"],["dave2_58","That's all she wrote! Match over, and wow!"],["dave2_59","Match is done! I'm out of voice and out of snacks!"]],"start":[["dave2_60","Welcome to the court, everybody! Grab a seat and grab a snack!"],["dave2_61","Big Dave here with my partner Skip. Let's play some tennis!"],["dave2_62","Quiet please, the players are ready. Skip, put the phone away."],["dave2_63","The lights are on, the crowd's loud, let's get this thing started!"],["dave2_64","Evening, tennis fans! We've got a good one for you tonight!"]],"whiff":[["dave2_65","Swing and a miss! Wrong sport, buddy!"],["dave2_66","Totally whiffed it! That racket had a hole in it, I'm sure of it."],["dave2_67","Missed it clean! That's gonna be on the blooper reel."],["dave2_68","Whiff! Like trying to catch a fly with chopsticks."],["dave2_69","Air ball! Oh wait, wrong sport again."]],"serve":[["dave2_70","Bouncing the ball. One, two, three... okay, any time now."],["dave2_71","Here's the toss..."],["dave2_72","The server takes a deep breath. Skip takes a deep bite of his hot dog."],["dave2_73","Ready to serve. Crowd settles in."],["dave2_74","Lining it up. You can see the gears turning."],["dave2_75","Looks focused. Real focused. Scary focused."],["dave2_76","And we're ready to go."],["dave2_77","They're staring down the other side like it owes them money."]]};
const MORE_SKIP={"grunt":[["skip2_00","That grunt just set off three car alarms."],["skip2_01","You can hear that grunt from the parking lot."],["skip2_02","That grunt had more power than the shot."]],"ham":[["skip2_03","I pulled something just watching that run."],["skip2_04","That's a lot of running. I get winded opening a bag of chips."],["skip2_05","The legs on this player. Like a gazelle. A sweaty gazelle."]],"line":[["skip2_06","That's on the chalk! Chalk flew up, I saw it!"],["skip2_07","On the line! Closer than my last parking job."],["skip2_08","Right on the line. Somebody measure it with a ruler, I dare you."]],"shot":[["skip2_09","Now that, Dave, is what we call textbook."],["skip2_10","I've practiced that shot for twenty years. Still can't do it."],["skip2_11","That's a shot you put on a postcard and mail to your mom."]],"mad":[["skip2_12","Uh oh. Somebody's having a talk with their racket."],["skip2_13","That face! That's my face when the drive-thru forgets my fries."],["skip2_14","Frustration level: stubbed toe at three in the morning."]],"drink":[["skip2_15","Dave, I need a juice box and a nap."],["skip2_16","They're running a marathon out there. I'm running out of popcorn."],["skip2_17","Get these two some water. Get ME some water."]],"lob":[["skip2_18","Big lob! Is that a ball or a weather balloon?"],["skip2_19","That one's high enough to get a pilot's license."],["skip2_20","Lob! Takes a lot of nerve to throw that up there."]],"boom":[["skip2_21","Kaboom! Somebody call the fire department!"],["skip2_22","Oh, that's spicy! Extra hot sauce on that serve!"],["skip2_23","Did that ball just break the sound barrier?"]],"slow":[["skip2_24","Moving like it's Sunday morning."],["skip2_25","I've seen snails with more urgency. Fast snails, but still."],["skip2_26","And they're... still getting there. Any second now."]],"chess":[["skip2_27","Smart point. Big brain tennis."],["skip2_28","Setting it up like a pool shot. Corner pocket."],["skip2_29","They're thinking three shots ahead. I can't think three seconds ahead."]],"idle":[["skip2_30","Dave, how many nachos is that? Don't answer, I've been counting."],["skip2_31","The ball kid just yawned. Somebody wake up the ball kid."],["skip2_32","You think the umpire ever wants to just yell 'that was awesome'?"],["skip2_33","Fun fact, Dave: a tennis ball is fuzzy so it doesn't get lonely."],["skip2_34","Somebody in row three is wearing a bucket hat with a propeller. Respect."],["skip2_35","I brought my racket tonight, Dave. Just in case they need a sub."],["skip2_36","If I bounce the ball nine times before serving, is that a ritual or a stall?"],["skip2_37","Camera found a guy asleep in the front row. Buddy, it's a big match!"],["skip2_38","The wind just picked up. Or that was Dave's sandwich wrapper."]]};
const UMP=['out','fault','dfault','let','deuce','ad','game','quiet'];

/* ---------- recorded packs from the sound store, cut at the silences ---------- */
const PACK={pbp:{n:'snd_tn_pbp',gap:.75},col:{n:'snd_tn_col',gap:.75},ump:{n:'snd_tn_ump',gap:.75},grm:{n:'snd_tn_grm',gap:.3},grf:{n:'snd_tn_grf',gap:.3},
  hit:{n:'snd_tn_hit',gap:.25},bnc:{n:'snd_tn_bnc',gap:.25},sqk:{n:'snd_tn_sqk',gap:.25}};
const CLIPS={};let loading=false;
function cut(buf,minGap){const d=buf.getChannelData(0),sr=buf.sampleRate,w=Math.round(sr*.01),n=Math.floor(d.length/w),rms=new Float32Array(n);let pk=0;
  for(let i=0;i<n;i++){let s=0;for(let j=i*w;j<(i+1)*w;j++)s+=d[j]*d[j];rms[i]=Math.sqrt(s/w);if(rms[i]>pk)pk=rms[i]}
  const th=Math.max(pk*.04,.003),g=Math.round(minGap/.01),out=[];let st=-1,quiet=0;
  for(let i=0;i<n;i++){if(rms[i]>th){if(st<0)st=i;quiet=0}else if(st>=0){quiet++;if(quiet>=g){out.push([st,i-quiet]);st=-1;quiet=0}}}
  if(st>=0)out.push([st,n-1]);
  return out.filter(([a,b])=>b-a>=4).map(([a,b])=>({t0:Math.max(0,a*.01-.03),t1:Math.min(buf.duration,b*.01+.12),buf}))}
function loadPacks(){if(loading||typeof AC==='undefined'||!AC)return;loading=true;
  Object.entries(PACK).forEach(([k,p])=>{fetch('/api/art?n='+p.n).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no)))
    .then(b=>{CLIPS[k]=cut(b,p.gap)}).catch(()=>{})})}
function playClip(c,vol,rate,pan,dry){if(!c||!AC||!MG)return 0;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=c.buf;s.playbackRate.value=rate||1;g.gain.value=vol;
  s.connect(g);g.connect(dry?MG:outNode(pan||0));s.start(0,c.t0,c.t1-c.t0);return (c.t1-c.t0)/(rate||1)}
const pick=a=>a&&a.length?a[Math.random()*a.length|0]:null;

/* ---------- the court mix: everything on court goes through a gentle compressor and a stadium reverb ---------- */
let BUS=null;
function bus(){if(BUS||!AC)return BUS;try{const dry=AC.createGain(),comp=AC.createDynamicsCompressor(),rv=AC.createConvolver(),wet=AC.createGain();
  comp.threshold.value=-18;comp.knee.value=12;comp.ratio.value=3;comp.attack.value=.004;comp.release.value=.18;
  // an open-air stadium: a short pre-delay, then a soft 1.8 s tail that is darker as it fades
  const sr=AC.sampleRate,len=Math.round(sr*1.9),ir=AC.createBuffer(2,len,sr);
  for(let ch=0;ch<2;ch++){const d=ir.getChannelData(ch);let lp=0;for(let i=0;i<len;i++){const t=i/sr;if(t<.025){d[i]=0;continue}
    const n=Math.random()*2-1;lp+=(n-lp)*(.55-.4*Math.min(1,t/1.6));d[i]=lp*Math.pow(1-t/1.9,2.4)*.6}}
  rv.buffer=ir;wet.gain.value=.22;dry.connect(comp);dry.connect(rv);rv.connect(wet);wet.connect(comp);comp.connect(MG);BUS=dry}catch(e){BUS=MG}return BUS}
function outNode(pan){const b=bus()||MG;if(!AC.createStereoPanner)return b;const p=AC.createStereoPanner();p.pan.value=pan||0;p.connect(b);return p}

/* ---------- built-in court sounds (used until the recorded packs are in) ---------- */
function env(g,t,a,peak,d){g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+a+d)}
function popSynth(p,pan){if(!AC)return;const t=AC.currentTime,out=AC.createGain();out.gain.value=.9;out.connect(outNode(pan));
  // the strings: a very short bright crack (high-passed noise), the ball's "thock" (a falling low tone) and a quick string ring
  const s=AC.createBufferSource();s.buffer=NB;const hp=AC.createBiquadFilter();hp.type='highpass';hp.frequency.value=2200+p*900;const pk=AC.createBiquadFilter();pk.type='peaking';pk.frequency.value=4200;pk.gain.value=6;
  const g=AC.createGain();env(g,t,.001,.5+p*.35,.028);s.connect(hp).connect(pk).connect(g).connect(out);s.start(t,Math.random(),.06);
  const th=AC.createOscillator(),tg=AC.createGain();th.type='sine';th.frequency.setValueAtTime(240+p*60,t);th.frequency.exponentialRampToValueAtTime(110,t+.05);env(tg,t,.0015,.42+p*.25,.06);th.connect(tg).connect(out);th.start(t);th.stop(t+.09);
  [[610,.06],[915,.035],[1380,.02]].forEach(([f,a])=>{const r=AC.createOscillator(),rg=AC.createGain();r.type='triangle';r.frequency.value=f*(1+p*.06);env(rg,t,.001,a*(1+p),.07);r.connect(rg).connect(out);r.start(t);r.stop(t+.1)})}
function bounceSynth(v,pan){if(!AC)return;const t=AC.currentTime,out=AC.createGain();out.gain.value=v;out.connect(outNode(pan));
  const o=AC.createOscillator(),g=AC.createGain();o.frequency.setValueAtTime(190,t);o.frequency.exponentialRampToValueAtTime(95,t+.045);env(g,t,.0015,.32,.05);o.connect(g).connect(out);o.start(t);o.stop(t+.08);
  const s=AC.createBufferSource();s.buffer=NB;const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=1500;bp.Q.value=1.4;const ng=AC.createGain();env(ng,t,.001,.12,.025);s.connect(bp).connect(ng).connect(out);s.start(t,Math.random(),.05)}
function squeakSynth(v,pan){if(!AC)return;const t=AC.currentTime,o=AC.createOscillator(),o2=AC.createOscillator(),f=AC.createBiquadFilter(),g=AC.createGain();o.type='sawtooth';o2.type='sawtooth';
  const f0=2100+Math.random()*500;o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f0*1.35,t+.06);o.frequency.linearRampToValueAtTime(f0*1.2,t+.09);o2.frequency.setValueAtTime(f0*1.004,t);o2.frequency.linearRampToValueAtTime(f0*1.36,t+.06);
  f.type='bandpass';f.frequency.value=2900;f.Q.value=4;env(g,t,.006,.035*v,.08);o.connect(f);o2.connect(f);f.connect(g).connect(outNode(pan));o.start(t);o2.start(t);o.stop(t+.11);o2.stop(t+.11)}
// a short effort grunt: a breathy voiced "hhuh!" (a glottal tone rich in low harmonics, with jitter) through soft vowel formants
let GW=null;
function gruntSynth(fem,p,pan){if(!AC)return;const t=AC.currentTime,f0=(fem?285:128)*(.95+Math.random()*.1),out=AC.createGain();out.gain.value=.75;out.connect(outNode(pan));
  if(!GW){const n=40,re=new Float32Array(n),im=new Float32Array(n);for(let k=1;k<n;k++)im[k]=1/Math.pow(k,1.35);GW=AC.createPeriodicWave(re,im)}
  const v=AC.createOscillator();v.setPeriodicWave(GW);v.frequency.setValueAtTime(f0*1.18,t);v.frequency.exponentialRampToValueAtTime(f0,t+.04);v.frequency.exponentialRampToValueAtTime(f0*.72,t+.24);
  const jit=AC.createOscillator(),jg=AC.createGain();jit.frequency.value=23;jg.gain.value=f0*.025;jit.connect(jg).connect(v.frequency);
  const vg=AC.createGain();env(vg,t,.012,.09+p*.06,.2);
  [[fem?820:620,3.2,1],[fem?1350:1080,4,.5],[fem?2700:2400,6,.16]].forEach(([fr,q,a])=>{const bp=AC.createBiquadFilter();bp.type='bandpass';bp.frequency.value=fr;bp.Q.value=q;const ga=AC.createGain();ga.gain.value=a*2.4;v.connect(bp).connect(ga).connect(vg)});
  vg.connect(out);v.start(t);v.stop(t+.3);jit.start(t);jit.stop(t+.3);
  // the breath: the "h" before the voice and the air at the end
  const b=AC.createBufferSource();b.buffer=NB;const bf=AC.createBiquadFilter();bf.type='bandpass';bf.frequency.value=fem?1600:1150;bf.Q.value=.9;const bg=AC.createGain();
  bg.gain.setValueAtTime(.0001,t);bg.gain.exponentialRampToValueAtTime(.05+p*.03,t+.01);bg.gain.exponentialRampToValueAtTime(.02,t+.05);bg.gain.exponentialRampToValueAtTime(.0001,t+.26);b.connect(bf).connect(bg).connect(out);b.start(t,Math.random(),.28)}

/* ---------- court sound events ---------- */
const sideOf=()=>ball.z<NET?1:-1;// 1 = near end (him), -1 = far end (her)
let lastHit=0,hits=0,lastStyle='';
function hitSound(perfect){if(!AC)return;const now=performance.now();if(now-lastHit<90)return;lastHit=now;hits++;
  const near=sideOf()>0,pan=clamp(ball.x/9,-.6,.6),p=perfect?1:.55,vol=near?1:.6;
  if(CLIPS.hit&&CLIPS.hit.length){const c=CLIPS.hit[Math.min(CLIPS.hit.length-1,Math.floor((perfect?.7:.3+Math.random()*.4)*CLIPS.hit.length))];playClip(c,.9*vol,1,pan)}else popSynth(p,pan);
  // the grunt: almost always on a big hit, sometimes on a normal one, never twice in a row too quickly
  if(Math.random()<(perfect?.85:.45)){const g=near?CLIPS.grm:CLIPS.grf;setTimeout(()=>{if(g&&g.length)playClip(pick(g),.75*vol,.97+Math.random()*.06,pan);else gruntSynth(!near,p,pan)},18)}}
const s0={hit:SFX.hit,perfect:SFX.perfect,bounce:SFX.bounce};
SFX.hit=function(){if(LV.on)return hitSound(false);return s0.hit.apply(this,arguments)};
SFX.perfect=function(){if(LV.on)return hitSound(true);return s0.perfect.apply(this,arguments)};
// the live crowd is the real recorded one: quiet the old synth crowd while a live match runs
['cheer','groan','claps','ooh'].forEach(k=>{const f=SFX[k];if(f)SFX[k]=function(){if(LV.on&&window.CROWDKIT)return;return f.apply(this,arguments)}});

// bounces and squeaks, watched every frame
let pH=null,pV=0,mv={},bTime=0;
function watch(){requestAnimationFrame(watch);if(!LV.on||!AC){pH=null;return}if(!CLIPS.__asked){CLIPS.__asked=1;loadPacks()}
  if(ball.vis){const h=ball.h;if(pH!=null){const v=h-pH;if(pV<-.002&&v>=-.0005&&h<.25&&performance.now()-bTime>150){bTime=performance.now();const near=ball.z<NET,pan=clamp(ball.x/9,-.6,.6),vol=near?1:.55;
        if(CLIPS.bnc&&CLIPS.bnc.length)playClip(pick(CLIPS.bnc),.7*vol,1,pan);else bounceSynth(vol,pan)}pV=v}pH=h}else{pH=null;pV=0}
  // a squeak when someone plants hard: a big drop in speed or a sharp change of direction
  const now=performance.now();[player].concat(typeof opp!=='undefined'&&opp?[opp]:[]).forEach(o=>{if(!o)return;const m=mv[o===player?'p':'o']||(mv[o===player?'p':'o']={x:o.x,z:o.z,vx:0,vz:0,t:now,last:0});
    const dt=(now-m.t)/1000;if(dt<.03)return;const vx=(o.x-m.x)/dt,vz=(o.z-m.z)/dt,sp0=Math.hypot(m.vx,m.vz),sp1=Math.hypot(vx,vz),dot=m.vx*vx+m.vz*vz;
    if(now-m.last>350&&((sp0>4.5&&sp1<1.8)||(sp0>3&&sp1>3&&dot<0))){m.last=now;const near=o===player,pan=clamp(o.x/9,-.6,.6);
      if(CLIPS.sqk&&CLIPS.sqk.length)playClip(pick(CLIPS.sqk),(near?.5:.25),1,pan);else squeakSynth(near?1:.5,pan)}
    m.vx=vx;m.vz=vz;m.x=o.x;m.z=o.z;m.t=now})}
requestAnimationFrame(watch);

/* ---------- the booth: captions, voices, timing ---------- */
const bcss=document.createElement('style');bcss.textContent=`
#booth{position:fixed;left:calc(max(8px,env(safe-area-inset-left)) + 262px);right:calc(max(8px,env(safe-area-inset-right)) + 112px);margin:0 auto;width:fit-content;max-width:520px;top:calc(max(8px,env(safe-area-inset-top)) + 4px);transform:translateY(-140%);z-index:20;pointer-events:none;
  display:flex;align-items:center;gap:8px;padding:6px 12px 6px 6px;border-radius:12px;background:rgba(10,14,36,.86);border:2px solid rgba(255,255,255,.25);box-shadow:0 4px 14px rgba(0,0,0,.35);
  font:800 13px/1.25 Nunito,system-ui,sans-serif;color:#fff;transition:transform .25s cubic-bezier(.2,1.4,.4,1),opacity .2s;opacity:0}
#booth.on{transform:translateY(0);opacity:1}
#booth i{flex:0 0 auto;font:15px/1 'Luckiest Guy',Impact,sans-serif;font-style:normal;padding:6px 8px 4px;border-radius:8px;color:#1b1b2a;background:#ffd23a;white-space:nowrap}
#booth.col i{background:#7fe3ff}
@media (max-height:460px){#booth{font-size:11.5px}#booth i{font-size:13px}}
@media (orientation:portrait){#booth{left:8px;right:8px;top:calc(max(8px,env(safe-area-inset-top)) + 112px)}}
`;document.head.appendChild(bcss);
const cap=document.createElement('div');cap.id='booth';cap.innerHTML='<i></i><span></span>';document.body.appendChild(cap);
let capT=0,busy=0,lastTalk=0;
function caption(who,txt,ms){cap.className=who==='SKIP'?'col on':'on';cap.querySelector('i').textContent='\u{1F399} '+who;cap.querySelector('span').textContent=txt;clearTimeout(capT);capT=setTimeout(()=>cap.className=cap.className.replace(' on','').replace('on',''),ms)}
/* every call has several takes: the first is in the recorded pack, the rest are separate clips.
   A shuffle bag per call means you hear every take before any one comes back, and never the same one twice running. */
const XC={},XL={};let xBase=null;
function xUrl(n){if(xBase==null){xBase=(window.ACE_ASSET!=null?window.ACE_ASSET:'')+'vo2/'}return xBase+n+'.mp3'}
function xLoad(n){if(XC[n]||XL[n]||!AC)return;XL[n]=1;fetch(xUrl(n)).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()}).then(ab=>new Promise((ok,no)=>AC.decodeAudioData(ab,ok,no)))
  .then(b=>{XC[n]={t0:0,t1:b.duration,buf:b}}).catch(()=>{XL[n]=0})}
/* your name, called by Big Dave: a recorded lead-in ("What a shot by...") then your name, straight after it */
const LEADS=["Ladies and gentlemen, give it up for...","What a shot by...","Your winner, tonight...","Here comes...","Do not count out..."];
const myName=()=>{try{return window.ACE_HERO&&ACE_HERO.name&&ACE_HERO.name()}catch(e){return null}};
let nameUsed=0;
function sayName(li,force){const nm=myName();if(!nm||!nm.clip)return false;const L='dlead_0'+li,N=nm.clip;xLoad(L);xLoad(N);
  if(!XC[L]||!XC[N])return false;const now=performance.now();if(!force&&now-nameUsed<25000)return false;
  if(AV.busy())return false;nameUsed=now;const d1=voiceClip(XC[L]);const txt=LEADS[li].replace('...','… '+nm.name.toUpperCase()+'!');
  caption('BIG DAVE',txt,(d1+XC[N].t1+.3)*1000+700);AV.hold((d1+XC[N].t1)*1000+600);
  setTimeout(()=>{voiceClip(XC[N])},d1*1000+60);lastTalk=now;return true}
function preloadMore(){const nm=myName();if(nm&&nm.clip){[0,1,2,3,4].forEach(i=>xLoad('dlead_0'+i));xLoad(nm.clip)}[MORE_DAVE,MORE_SKIP].forEach(M=>Object.values(M).forEach(a=>a.forEach(([n])=>xLoad(n))))}
const BAG={},LAST={};
function draw(id,opts){// opts: [{clip,txt}] ; only takes whose sound is ready (or the pack take) are eligible
  const ok=opts.map((o,i)=>i).filter(i=>opts[i].ready());if(!ok.length)return null;
  let bag=(BAG[id]||[]).filter(i=>ok.includes(i));
  if(!bag.length){bag=ok.slice().sort(()=>Math.random()-.5);if(bag.length>1&&bag[0]===LAST[id])bag.push(bag.shift())}
  const i=bag.shift();BAG[id]=bag;LAST[id]=i;return opts[i]}
let voiceSrc=null;AV.hushers.push(()=>{try{voiceSrc&&voiceSrc.stop()}catch(e){}voiceSrc=null;cap.className=''});
function voiceClip(c){if(!c||!AC||!MG)return 0;const s=AC.createBufferSource(),g=AC.createGain();s.buffer=c.buf;g.gain.value=1;s.connect(g);g.connect(MG);
  s.start(0,c.t0,c.t1-c.t0);voiceSrc=s;s.onended=()=>{if(voiceSrc===s)voiceSrc=null};return c.t1-c.t0}
function sayClip(who,c,txt,after,tries){const now=RN0();
  // someone else is talking: wait for them if it's a short wait, otherwise let this line go
  if(AV.busy()){const w=AV.until-now;if(!tries&&w>0&&w<2600&&!document.querySelector('#stScene:not(.hide)')){setTimeout(()=>sayClip(who,c,txt,after,1),w+150);return true}return false}
  let dur=c?voiceClip(c):0;if(!dur)dur=Math.min(5,1.2+txt.split(' ').length*.28);
  AV.hold(dur*1000+300);lastTalk=performance.now();caption(who,txt,dur*1000+700);
  if(after)setTimeout(after,dur*1000+350);return true}
function daveOpts(k){const pi=PBP.indexOf(k),o=[];
  if(pi>=0&&PBPT[k])o.push({ready:()=>true,clip:()=>CLIPS.pbp&&CLIPS.pbp[pi],txt:PBPT[k]});
  (MORE_DAVE[k]||[]).forEach(([n,t])=>o.push({ready:()=>!!XC[n],clip:()=>XC[n],txt:t}));return o}
function dave(k,after){const o=draw('d:'+k,daveOpts(k));if(!o)return false;return sayClip('BIG DAVE',o.clip(),o.txt,after)}
const CK=Object.keys(C);
function skipOpts(i){const k=CK[i],o=[];if(typeof i==='number'&&COL[i])o.push({ready:()=>true,clip:()=>CLIPS.col&&CLIPS.col[i],txt:COL[i]});
  (MORE_SKIP[typeof i==='number'?k:i]||[]).forEach(([n,t])=>o.push({ready:()=>!!XC[n],clip:()=>XC[n],txt:t}));return o}
// Skip keeps each exact joke for a while, and a category never twice back to back
const colUsed={};
function skip(i){const now=performance.now();if(AV.busy())return false;const id='s:'+i,opts=skipOpts(i).filter(o=>!(colUsed[o.txt]&&now-colUsed[o.txt]<120000));
  const o=draw(id,opts);if(!o)return false;if(!sayClip('SKIP',o.clip(),o.txt))return false;colUsed[o.txt]=now;return true}
function ump(k){const c=CLIPS.ump&&CLIPS.ump[UMP.indexOf(k)];if(!c||document.querySelector('#stScene:not(.hide)'))return;if(RN0()<AV.until&&k!=='out'&&k!=='fault')return;const d=playClip(c,.8,1,0);AV.hold(d*1000+200)}// the umpire's mic sits in the stadium, so a touch of reverb
const maybe=p=>Math.random()<p;

/* point results, read from the match log; the score call under the scoreboard says deuce / advantage / game */
let quietSince=0,lastPress=-1,logN=0,wasOn=false,myPts=0,oppErrs=0,myErrs=0,lastPh='';
function onPoint(entry){const us=entry.indexOf('US ')===0,why=entry.replace(/^(US|THEM) /,''),rally=hits,ace=hits<=1&&/WINNER|MISSED/.test(why);hits=0;
  const outWide=Math.abs(ball.x)>HW+.15;
  // the crowd reacts at once
  if(ace||/WINNER/.test(why))crowd(us?'big':'small');else if(/OUT|NET/.test(why))crowd(us?'small':'groan');else if(/MISSED/.test(why))crowd(us?'small':'ooh');else if(/DOUBLE/.test(why))crowd('groan');
  if(/OUT/.test(why))ump('out');if(/DOUBLE/.test(why))ump('dfault');
  if(us){myErrs=0}else{myErrs+=/OUT|NET|MISSED|DOUBLE/.test(why)?1:0}
  setTimeout(()=>{const el=document.getElementById('lvC'),txt=el?el.textContent.toUpperCase():'';let k=null;
    if(/GAME|SET /.test(txt))ump('game');else if(/DEUCE/.test(txt))ump('deuce');else if(/\bAD\b/.test(txt))ump('ad');
    // what Big Dave says (he doesn't call every point; the big ones always)
    if(ace)k='ace';else if(rally>=8&&maybe(.7))k='rally';else if(/DOUBLE/.test(why))k=maybe(.8)?'dfault':null;
    else if(/WINNER/.test(why))k=maybe(.6)?'winner':null;else if(/NET/.test(why))k=maybe(.55)?'net':null;
    else if(/OUT/.test(why))k=maybe(.5)?(outWide?'wide':'long'):null;else if(/MISSED/.test(why)&&!us)k=maybe(.35)?'whiff':null;
    if(!k&&/SET /.test(txt))k='game';if(!k&&/GAME/.test(txt))k=maybe(.45)?'game':null;if(!k&&/DEUCE/.test(txt))k=maybe(.4)?'deuce':null;
    // the pressure points, straight from the score: match point always, break point most of the time
    if(LV.peek&&LV.server){const sv=LV.server(),rt=sv&&sv.team==='A'?'B':'A',mp=LV.peek('A')==='match'||LV.peek('B')==='match',
        bp=sv&&/game|set|match/.test(LV.peek(rt)||'');
      if(mp&&(!k||k==='deuce'||k==='game')&&lastPress!==LV.TS.n){k='mp';lastPress=LV.TS.n;crowd('big')}
      else if(bp&&!k&&maybe(.7)&&lastPress!==LV.TS.n){k='bp';lastPress=LV.TS.n}}
    // and Skip chimes in after him now and then
    let s=null;if(ace)s=maybe(.5)?C.boom:null;else if(rally>=8)s=maybe(.5)?(us?C.chess:C.drink):null;else if(myErrs>=2)s=maybe(.6)?C.mad:null;
    else if(/MISSED/.test(why)&&!us)s=maybe(.35)?C.slow:null;else if(/WINNER|OUT/.test(why))s=maybe(.25)?(maybe(.5)?C.line:C.shot):null;
    if(us&&(ace||/WINNER/.test(why))&&maybe(.35)&&sayName(1)){}
    else if(us&&/GAME|SET /.test(txt)&&myErrs===0&&(LV.TS.g[LV.myTeam==='A'?'B':'A']-LV.TS.g[LV.myTeam])>=1&&maybe(.5)&&sayName(4)){}
    else if(k){dave(k,s!=null&&maybe(.7)?()=>skip(s):null)}else if(s!=null&&performance.now()-lastTalk>6000&&maybe(.5))skip(s)},420)}
function tick(){requestAnimationFrame(tick);
  if(LV.on&&!wasOn){preloadMore();quietSince=performance.now();logN=(LV.log||[]).length;hits=0;myErrs=0;setTimeout(()=>{if(LV.on){ump('quiet');setTimeout(()=>{if(!(myName()&&myName().clip&&maybe(.75)&&sayName(maybe(.5)?0:3,true)))dave('start')},900)}},1600)}
  if(!LV.on&&wasOn){AV.until=0}wasOn=!!LV.on;if(!LV.on)return;
  const L=LV.log||[];while(logN<L.length){onPoint(String(L[logN]));logN++}
  const ph=game.phase;if(ph==='fault'&&lastPh!=='fault'){ump('fault');hits=0}
  // between points: now and then Big Dave sets up the serve, and when it's been quiet a while Skip fills the air
  const now=performance.now();if(ph!==lastPh&&/serve|ready|toss/.test(ph||'')&&now-lastTalk>9000&&maybe(.35))dave('serve');
  if(/post|wait|serveReady/.test(ph||'')&&now-lastTalk>16000&&now-quietSince>16000){quietSince=now;if(maybe(.55))skip('idle')}
  lastPh=ph}
requestAnimationFrame(tick);
// lobs and big power shots get a word from Skip
const sw1=LV.swing;if(sw1)LV.swing=function(a,s){const was=game.swung,r=sw1.apply(this,arguments);try{if(!was&&game.phase==='outgoing'&&s){lastStyle=s.t;
  if(s.t==='lob'&&maybe(.35)&&performance.now()-lastTalk>5000)setTimeout(()=>skip(C.lob),250);
  else if(s.t==='flat'&&s.pow>.9&&maybe(.12)&&performance.now()-lastTalk>7000)setTimeout(()=>skip(C.grunt),300);
  else if(Math.abs(player.x)>4.5&&maybe(.12)&&performance.now()-lastTalk>7000)setTimeout(()=>skip(C.ham),300)}}catch(e){}return r};
// the final call: on the match-over banner
{const f0=ctx.fillText;let said=-1e9;ctx.fillText=function(t){if((t==='YOU WIN!'||t==='MATCH LOST')&&performance.now()-said>8000){said=performance.now();AV.until=0;dave('match',t==='YOU WIN!'?()=>{AV.until=0;sayName(2,true)}:null)}return f0.apply(this,arguments)}}
})();
