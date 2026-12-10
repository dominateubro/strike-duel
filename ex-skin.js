// ===== arcade skin: chunky retro panels, outlined titles, pixel bowler on the title screen =====
(function(){
const P0='#050a1c',BEV='inset 0 2px 0 rgba(255,255,255,.28),inset 0 -3px 0 rgba(0,0,0,.35)';
const css=`
#app .ov:not(.locker){background:linear-gradient(rgba(5,9,28,.55),rgba(5,9,28,.88) 46%,rgba(5,9,28,.97)),url(art/bowl_bg.jpg) center top/cover no-repeat}
#app .card{font-family:'Barlow',sans-serif}
#app .ov{align-items:start}#app .ov>.card{margin-block:auto}
#app .logo h1 span{font-family:'Russo One',sans-serif;background:linear-gradient(#fff6c8 0%,#ffd23a 38%,#ff9a1f 62%,#c4560a 100%);-webkit-background-clip:text;background-clip:text;color:transparent;filter:drop-shadow(2px 0 0 ${P0}) drop-shadow(-2px 0 0 ${P0}) drop-shadow(0 -2px 0 ${P0}) drop-shadow(0 6px 0 ${P0}) drop-shadow(0 0 16px rgba(255,170,40,.5));letter-spacing:2px}
#app .logo h1 em{font-family:'Russo One',sans-serif;color:#7fe0ff;-webkit-text-stroke:2px ${P0};paint-order:stroke fill;filter:drop-shadow(0 4px 0 ${P0}) drop-shadow(0 0 14px rgba(77,184,255,.7));letter-spacing:10px}
#app .logo .tag{color:#ffe08a;text-shadow:0 2px 0 ${P0};font-weight:700}
#app .logo .rack{display:none}
#app .hero{position:relative;height:190px;margin:0 auto -8px;display:flex;justify-content:center;align-items:flex-end}
#app .hero canvas{height:190px;width:auto;filter:drop-shadow(0 6px 0 rgba(0,0,0,.45))}
#app .hero:before{content:'';position:absolute;bottom:-4px;left:50%;width:150px;height:18px;margin-left:-75px;border-radius:50%;background:radial-gradient(rgba(0,0,0,.55),transparent 70%)}
#app .how div,#app .goals,#app .chips button,#app .xpgain,#app .stats div{background:linear-gradient(#22409e,#10225e)!important;border:3px solid ${P0}!important;border-radius:8px!important;box-shadow:${BEV},0 4px 0 ${P0}!important}
#app .how b{color:#ffd23a;text-shadow:0 2px 0 ${P0}}
#app .chips button.on{background:linear-gradient(#ffe27a,#f0a51a)!important;color:#3a2600!important}
#app .chips button.lock{filter:saturate(.4) brightness(.8)}
#app .go{border:3px solid ${P0}!important;border-radius:10px!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.35),inset 0 -5px 0 rgba(0,0,0,.25),0 5px 0 ${P0}!important;text-shadow:0 2px 0 rgba(0,0,0,.35);font-family:'Russo One',sans-serif!important;letter-spacing:2px}
#app .go:active{transform:translateY(3px);box-shadow:inset 0 3px 0 rgba(255,255,255,.35),inset 0 -3px 0 rgba(0,0,0,.25),0 2px 0 ${P0}!important}
#app .go.pulse{background:linear-gradient(#6af59a,#1fbf5a)!important;color:#062a14!important}
#app .go.onlinebtn{background:linear-gradient(#b48bff,#6a34e8)!important}
#app .go.duelbtn{background:linear-gradient(#ffae5a,#ef6a12)!important}
#app .lockbtn{border:3px solid ${P0}!important;box-shadow:inset 0 3px 0 rgba(255,255,255,.4),0 4px 0 ${P0}!important}
#app .xpbar{border:2px solid ${P0}!important;height:12px!important;border-radius:4px!important;background:#0a143a!important}
#app .xpbar i{border-radius:2px!important;background:repeating-linear-gradient(90deg,#3ee07a 0 6px,#2bc866 6px 8px)!important}
#app .sb .cell{background:linear-gradient(#22409e,#10225e)!important;border:3px solid ${P0}!important;border-radius:8px!important;box-shadow:${BEV},0 4px 0 ${P0}!important}
#app .sb .cell.main{background:linear-gradient(#3f8cff,#1c4fd8)!important;border-color:${P0}!important;box-shadow:inset 0 0 0 2px #ffd23a,${BEV},0 4px 0 ${P0},0 0 18px rgba(77,184,255,.5)!important}
#app .sb .cell b{font-family:'Russo One',sans-serif;text-shadow:0 3px 0 ${P0}}
#app .sb .lab{color:#ffe08a!important;text-shadow:0 2px 0 ${P0}}
#app .card10 .fr{background:linear-gradient(#1b3487,#0d1c52)!important;border:2px solid ${P0}!important;border-radius:5px!important;box-shadow:inset 0 1px 0 rgba(255,255,255,.2)}
#app .card10 .fr.cur{box-shadow:inset 0 0 0 2px #ffd23a,0 0 10px rgba(255,210,58,.6)!important}
#app .info,#app #fire{border:3px solid ${P0}!important;border-radius:10px!important;box-shadow:${BEV},0 4px 0 ${P0}!important}
#app .info{background:linear-gradient(rgba(34,64,158,.92),rgba(16,34,94,.92))!important}
#app .info b{font-family:'Russo One',sans-serif;text-shadow:0 2px 0 ${P0}}
#app #mute,#app #pause{border:3px solid ${P0}!important;background:linear-gradient(#22409e,#10225e)!important;box-shadow:${BEV},0 3px 0 ${P0}!important}
#app .stamp span{-webkit-text-stroke:2px ${P0};paint-order:stroke fill}
`;const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
// pixel bowler on the title, swinging through his poses
function hero(){const logo=document.querySelector('#ov .logo');if(!logo||logo.querySelector('.hero'))return;const h=document.createElement('div');h.className='hero';const c=document.createElement('canvas');c.width=180;c.height=190;h.appendChild(c);logo.insertBefore(h,logo.firstChild);if(window.__polyHero){c.style.height='190px';c.style.width='180px';window.__polyHero(c);return;}
let i=0;const step=()=>{if(!document.body.contains(c))return;const FR=window.__spriteFrames&&__spriteFrames();if(FR){const seq=FR.length>=8?[0,0,0,1,2,3,4,5,6,7,7,7]:[0,0,1,2,3,3],f=FR[seq[i%seq.length]];const g=c.getContext('2d');g.imageSmoothingEnabled=true;g.imageSmoothingQuality='high';g.clearRect(0,0,c.width,c.height);const k=c.height/Math.max(...FR.map(q=>q.h))*0.9,w=f.w*k,hh=f.h*k;g.drawImage(window.__paintFrame?__paintFrame(f):f.c,(c.width-w)/2,c.height-hh,w,hh);i++;}setTimeout(step,FR&&FR.length>=8?(i%12===0?1000:170):(i%6===0?900:260));};step();}
hero();new MutationObserver(()=>hero()).observe(document.getElementById('ov'),{childList:true,subtree:false});
})();