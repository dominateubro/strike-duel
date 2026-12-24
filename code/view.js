/* ===== ACE DUEL VIEW: keep the play readable =====
   - The commentary caption has one home (low and centered sideways, under the score upright), is smaller, and stays off
     the screen while the ball is in play. The voice still talks; the text only shows between points.
   - The face cards stay hidden for the whole match instead of popping in and out on every point.
   - Your player turns see-through whenever the ball or where it is going is behind them, so you can always follow it. */
(function(){
if(window.ACE_VIEW)return;window.ACE_VIEW=1;
const LV=window.LIVE;
const RALLY={toss:1,incoming:1,outgoing:1,watch:1,wait:1};
const css=document.createElement('style');css.textContent=`
html body #booth:not(#zz){position:fixed!important;top:auto!important;bottom:calc(max(6px,env(safe-area-inset-bottom)) + 6px)!important;left:50%!important;right:auto!important;
  transform:translate(-50%,140%)!important;width:auto!important;max-width:min(40vw,400px)!important;margin:0!important;padding:4px 10px 4px 4px!important;gap:7px!important;
  background:rgba(8,12,34,.66)!important;backdrop-filter:blur(3px);-webkit-backdrop-filter:blur(3px);border-radius:10px!important;
  box-shadow:0 0 0 1px rgba(255,255,255,.14),0 4px 12px rgba(0,0,0,.3)!important;font-size:11.5px!important;line-height:1.2!important;opacity:0!important;
  transition:transform .28s cubic-bezier(.2,1.2,.4,1),opacity .2s!important}
html body #booth:not(#zz) i{font-size:11px!important;padding:4px 6px 3px!important;border-radius:6px!important}
html body #booth:not(#zz).on{transform:translate(-50%,0)!important;opacity:1!important}
html body.aceRally #booth:not(#zz).on,html body.aceReplay #booth:not(#zz).on{opacity:0!important;transform:translate(-50%,140%)!important}
@media (orientation:portrait){
  html body #booth:not(#zz){bottom:auto!important;top:calc(max(8px,env(safe-area-inset-top)) + 96px)!important;max-width:calc(100vw - 24px)!important;transform:translate(-50%,-40%)!important}
  html body #booth:not(#zz).on{transform:translate(-50%,0)!important}
  html body.aceRally #booth:not(#zz).on,html body.aceReplay #booth:not(#zz).on{transform:translate(-50%,-40%)!important}}
body.aceMatch .acePor{opacity:0!important;pointer-events:none!important;transition:opacity .3s}
`;document.head.appendChild(css);

/* body classes that follow the match */
let rally=false,match=false;
function tick(){requestAnimationFrame(tick);
  const on=!!(LV&&LV.on&&game.phase!=='menu'),r=on&&!!RALLY[game.phase];
  if(on!==match){match=on;document.body.classList.toggle('aceMatch',on)}
  if(r!==rally){rally=r;document.body.classList.toggle('aceRally',r)}}
tick();

/* see-through player when the ball is behind them */
let ga=1;
const BHk=typeof BH!=='undefined'?BH:1;
function overlap(){if(window.ACE_REPLAY&&ACE_REPLAY.on)return false;if(!LV||!LV.on||!(game.phase==='incoming'||game.phase==='outgoing'||game.phase==='watch'))return false;if(!ball.vis)return false;
  const feet=P(player.x,player.z,0),head=P(player.x,player.z,1.95),half=Math.max(18,feet.s*.62);
  const x0=feet.x-half,x1=feet.x+half,y0=head.y-feet.s*.1,y1=feet.y;
  const pts=[P(ball.x,ball.z,ball.h*BHk),P(ball.x,ball.z,0)];
  // where the ball is headed (its landing spot or the hitting spot) counts too
  try{const sg=ball.segs&&ball.segs[ball.segs.length-1];if(sg&&sg.x1!=null)pts.push(P(sg.x1,sg.z1,0))}catch(e){}
  if(pts.some(p=>p.x>x0&&p.x<x1&&p.y>y0&&p.y<y1))return true;
  // the rival standing right behind your head: let them show through too
  try{const of=P(opp.x,opp.z,0),oh=P(opp.x,opp.z,1.8),ow=Math.max(8,of.s*.4);if(of.x+ow>x0&&of.x-ow<x1&&oh.y<y0+(y1-y0)*.35&&of.y>y0)return .62}catch(e){}
  return false}
const g0=drawGuy;
window.ACE_VIEW_GA=()=>ga;
drawGuy=function(o){if(o!==player||ga>.99)return g0.apply(this,arguments);ctx.save();ctx.globalAlpha*=ga;try{return g0.apply(this,arguments)}finally{ctx.restore()}};
const d0=draw;
draw=function(rdt){const ov=overlap(),t=ov===true?.5:ov?ov:1;ga+=(t-ga)*Math.min(1,(rdt||.016)*(t<ga?14:6));return d0.apply(this,arguments)};
})();
