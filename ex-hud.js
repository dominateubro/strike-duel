// ===== arcade HUD layout: corner cards, pin tile, floating glass panels =====
(function(){const st=document.createElement('style');st.textContent=`
#app{position:relative}#app .ctl{display:contents}
#pause,#mute{position:absolute;z-index:6;width:38px;height:38px;min-height:38px;border-radius:50%;padding:0;background:rgba(10,20,55,.75);border:2px solid rgba(140,190,255,.6);box-shadow:0 3px 10px rgba(0,0,0,.45)}
#pause{top:4px;left:4px}#mute{top:4px;right:4px}#pause svg{width:16px;height:16px}#mute svg{width:20px;height:20px}
#info{position:absolute;z-index:5;left:10px;bottom:calc(12px + env(safe-area-inset-bottom));width:min(54%,236px);min-height:66px;border-radius:12px;padding:6px 10px;
background:linear-gradient(rgba(52,104,214,.62),rgba(22,52,140,.62));border:2px solid rgba(150,200,255,.75);box-shadow:0 0 18px rgba(77,184,255,.35),inset 0 1px 0 rgba(255,255,255,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);transition:opacity .25s}
#info.wait{filter:none;opacity:.72}#info.fire{background:linear-gradient(rgba(220,70,40,.7),rgba(140,20,10,.7));border-color:rgba(255,190,140,.85);box-shadow:0 0 20px rgba(255,90,40,.5)}
#info b{font-size:15px;letter-spacing:.5px}#info small{font-size:11.5px;color:#dce8ff}
#fire{position:absolute;z-index:5;right:10px;bottom:calc(12px + env(safe-area-inset-bottom));width:96px;min-height:66px;border-radius:12px;background:rgba(10,20,55,.72);border:2px solid rgba(140,190,255,.45);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
#fire.live{border-color:#ffc08a}
.sb{top:6px;left:46px;right:46px;grid-template-columns:1fr 84px 1fr;align-items:start}
.sb .cell{border:2px solid rgba(110,170,255,.8);border-radius:12px;background:linear-gradient(rgba(16,32,80,.88),rgba(6,12,36,.88));box-shadow:0 0 14px rgba(40,120,255,.3),0 4px 12px rgba(0,0,0,.45);padding:3px 6px}
.sb .cell b{font-size:21px}.sb .lab{font:11px 'Russo One',sans-serif;letter-spacing:.5px;color:#a9c8ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:block}
#c2{background:linear-gradient(#3d8bff,#1c56d6);border:3px solid #eaf3ff;box-shadow:0 0 0 2px #1c3f9c,0 0 18px rgba(77,184,255,.55),0 5px 12px rgba(0,0,0,.4);padding:5px 4px 3px}
#c2 b{color:#fff;font-size:20px;text-shadow:0 2px 0 rgba(0,0,0,.3)}#c2 .lab{color:#dbe9ff}
.pd{position:relative;width:54px;height:30px;margin:0 auto 2px}.pd i{position:absolute;width:8px;height:8px;margin:-4px 0 0 -4px;border-radius:50%;background:#fff;box-shadow:0 0 5px rgba(255,255,255,.9);transition:background .2s,box-shadow .2s,transform .2s}
.pd i.d{background:rgba(10,30,90,.55);box-shadow:none;transform:scale(.75)}
.pd i.d.f{background:#ff4d5e;box-shadow:0 0 7px #ff4d5e;transform:scale(1.25)}
.card10{top:96px;opacity:.92}.card10.duel{top:94px}
#vsBest{position:absolute;left:10px;top:142px;z-index:2;pointer-events:none;padding:4px 10px;border-radius:10px;background:rgba(5,10,30,.8);border:1px solid #2b6fa8;font:10px 'Russo One',sans-serif;color:#bfe9ff;text-align:center;display:none}
#vsBest b{display:block;font-size:17px}
.card10.duel~#vsBest{display:none!important}
.ovon #info,.ovon #fire{display:none}
.pulling #info,.pulling #fire{opacity:0!important}
@media (max-height:740px){.rack{height:58px}.logo h1 span{font-size:46px}.logo h1 em{font-size:26px}.tip{display:none}.how{margin:10px 0 8px}}
@media (max-height:690px){.goals{display:none}}`;document.head.appendChild(st);
const c2=$('c2'),pd=document.createElement('div');pd.className='pd';const POS={7:[0,0],8:[1,0],9:[2,0],10:[3,0],4:[0.5,1],5:[1.5,1],6:[2.5,1],2:[1,2],3:[2,2],1:[1.5,3]};
const dots={};for(let n=1;n<=10;n++){const i=document.createElement('i');i.style.left=(6+POS[n][0]*14)+'px';i.style.top=(4+POS[n][1]*7.4)+'px';pd.appendChild(i);dots[n]=i;}c2.insertBefore(pd,c2.firstChild);
const vb=document.createElement('div');vb.id='vsBest';$('stage').appendChild(vb);
drawPinDiagram=function(){};let key='';
setInterval(()=>{$('app').classList.toggle('ovon',!$('ov').classList.contains('hide'));if(!S.pins)return;const st2=new Set(S.pins.filter(p=>!p.gone&&p.st==='stand').map(p=>p.n));let k='';for(let n=1;n<=10;n++){const on=st2.has(n);k+=on?1:0;}
if(k!==key){const old=key;key=k;for(let n=1;n<=10;n++){const dn=k[n-1]!=='1';if(dn&&old&&old[n-1]==='1'){dots[n].classList.add('f');setTimeout(()=>dots[n].classList.remove('f'),650);}dots[n].classList.toggle('d',dn);}}
const show=S.mode==='solo'&&GHOST&&S.phase!=='over'&&S.phase!=='ready'&&S.phase!=='replay';vb.style.display=show?'block':'none';
if(show){const fr=frameScores(S.rolls);let f=-1;fr.forEach((x,i)=>{if(x.c!=null)f=i;});let t='--',c='#fff';if(f>=0&&GHOST.cum[f]!=null){const d=fr[f].c-GHOST.cum[f];t=(d>0?'+':'')+d;c=d>0?'#3ee07a':d<0?'#ff6b78':'#fff';}
const h=`VS YOUR BEST<b style="color:${c}">${t}</b>`;if(vb.innerHTML!==h)vb.innerHTML=h;}},120);
})();