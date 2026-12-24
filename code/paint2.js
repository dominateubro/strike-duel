// Ace Duel: painted splash-art players, same pipeline as Ballpark Duel's Baseball Stars 2 view.
// Each sheet holds 4 hand-painted full-body poses. They are cut out of the sheet, anchored at the feet,
// recolored to the kit, and swapped (with a short cross-fade) as the player readies, swings and follows through.
'use strict';
(function(){
  const SHEETS={near:'ace_p1',near2:'ace_p1b',serve:'ace_p1s',far:'ace_p2',far2:'ace_p2b'};
  const SPR={},KIT={};let ready=0;
  const load=n=>new Promise(r=>{const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src='/api/art?n='+n+(/^ace_p1/.test(n)?'&w=2400':'')});
  /* key out the backdrop (transparent or white/checker paper) and split the sheet into its figures, left to right */
  function figures(img,want){
    const k0=Math.min(1,2400/img.naturalWidth),w=Math.round(img.naturalWidth*k0),h=Math.round(img.naturalHeight*k0),c=document.createElement('canvas');c.width=w;c.height=h;const g=c.getContext('2d');g.imageSmoothingQuality='high';g.drawImage(img,0,0,w,h);const unit=1280/img.naturalWidth/k0;
    const d=g.getImageData(0,0,w,h),a=d.data,N=w*h,bg=new Uint8Array(N),q=new Int32Array(N);let qh=0,qt=0;
    const isBg=i=>{if(a[i*4+3]<28)return true;const r=a[i*4],gg=a[i*4+1],b=a[i*4+2],mn=Math.min(r,gg,b),mx=Math.max(r,gg,b);return mn>214&&mx-mn<26};
    const push=i=>{if(!bg[i]&&isBg(i)){bg[i]=1;q[qt++]=i}};
    for(let x=0;x<w;x++){push(x);push((h-1)*w+x)}for(let y=0;y<h;y++){push(y*w);push(y*w+w-1)}
    while(qh<qt){const i=q[qh++],x=i%w;if(x>0)push(i-1);if(x<w-1)push(i+1);if(i>=w)push(i-w);if(i<N-w)push(i+w)}
    for(let i=0;i<N;i++){if(bg[i]){a[i*4+3]=0;continue}const x=i%w;let n=0;if(x>0&&bg[i-1])n++;if(x<w-1&&bg[i+1])n++;if(i>=w&&bg[i-w])n++;if(i<N-w&&bg[i+w])n++;if(n)a[i*4+3]=Math.min(a[i*4+3],n>1?110:190)}
    g.putImageData(d,0,0);
    const lab=new Int32Array(N),comps=[];let id=0;
    for(let s=0;s<N;s++){if(bg[s]||lab[s])continue;id++;let x0=w,x1=0,y0=h,y1=0,n=0;qh=qt=0;q[qt++]=s;lab[s]=id;
      while(qh<qt){const i=q[qh++],x=i%w,y=(i/w)|0;n++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;
        for(const j of [x>0?i-1:-1,x<w-1?i+1:-1,i>=w?i-w:-1,i<N-w?i+w:-1])if(j>=0&&!bg[j]&&!lab[j]){lab[j]=id;q[qt++]=j}}
      comps.push({x0,x1,y0,y1,n})}
    comps.forEach((c,i)=>c.id=i+1);comps.sort((p,r)=>r.n-p.n);const big=comps.slice(0,want).sort((p,r)=>p.x0-r.x0);big.forEach(b=>b.ids=[b.id]);
    for(const s of comps.slice(want))if(s.n>1400){let best=big[0],bd=1e9;for(const b of big){const dd=Math.abs((s.x0+s.x1)/2-(b.x0+b.x1)/2);if(dd<bd){bd=dd;best=b}}
      best.ids.push(s.id);best.x0=Math.min(best.x0,s.x0);best.x1=Math.max(best.x1,s.x1);best.y0=Math.min(best.y0,s.y0);best.y1=Math.max(best.y1,s.y1)}
    return big.map(b=>{const fw=b.x1-b.x0+1,fh=b.y1-b.y0+1,f=document.createElement('canvas');f.width=fw;f.height=fh;const fg=f.getContext('2d'),od=fg.createImageData(fw,fh),o=od.data,keep=new Set(b.ids);
      // copy only this figure's own pixels, so a neighbour's outstretched arm inside the box is left out
      for(let y=0;y<fh;y++)for(let x=0;x<fw;x++){const si=(b.y0+y)*w+b.x0+x;if(!keep.has(lab[si]))continue;const di=(y*fw+x)*4,s4=si*4;o[di]=a[s4];o[di+1]=a[s4+1];o[di+2]=a[s4+2];o[di+3]=a[s4+3]}
      fg.putImageData(od,0,0);
      const fd=fg.getImageData(0,Math.floor(fh*.9),fw,Math.ceil(fh*.1)).data;let sx=0,sn=0;
      for(let i=3;i<fd.length;i+=4)if(fd[i]>60){sx+=((i-3)/4)%fw;sn++}
      return{c:f,w:fw,h:fh,ax:sn?sx/sn:fw/2,base:b.y1,u:unit}})}
  Promise.all(Object.entries(SHEETS).map(([k,n])=>load(n).then(i=>{if(!i)return;try{const f=figures(i,4);if(f.length===4){
      // the tallest standing pose (ready) sets the scale so every frame keeps the same body size
      const base=Math.max(...f.map(x=>x.base));f.forEach(x=>x.drop=base-x.base);SPR[k]=f}}catch(e){console.warn('ace sprites',k,e)}}))).then(()=>{
    // the in-between sheets were painted at 2K: match their body size to the original poses (split-step ~ ready stance)
    [['near2','near'],['far2','far']].forEach(([k,b])=>{const S=SPR[k],B=SPR[b];if(!S||!B)return;const r=(B[0].h*B[0].u)/(S[0].h*S[0].u)*.97;S.forEach(f=>f.u*=r)});
    ready=SPR.near&&SPR.far?1:0;window.ACE_PAINT_READY=!!ready;window.ACE_SPR=SPR});
  /* Story Mode: each rival has her own painted sheet, so the player across the net is the woman in the scene portrait.
     ACE_SET_FAR(key) swaps the far-side sheet (sized to the default far player); ACE_SET_FAR(null) puts the default back. */
  const FARC={};let farDef=null,farKey=null;
  window.ACE_SET_FAR=key=>{if(!farDef&&SPR.far)farDef={far:SPR.far,far2:SPR.far2};key=key||null;if(key===farKey)return Promise.resolve(true);farKey=key;
    if(!key){if(farDef){SPR.far=farDef.far;SPR.far2=farDef.far2}return Promise.resolve(true)}
    const use=f=>{if(farKey!==key)return;SPR.far=f;SPR.far2=null};
    if(FARC[key]){use(FARC[key]);return Promise.resolve(true)}
    return load('ace_p2_'+key).then(i=>{if(!i)return false;try{const f=figures(i,4);if(f.length!==4)return false;const base=Math.max(...f.map(x=>x.base));f.forEach(x=>x.drop=base-x.base);
      const B=(farDef&&farDef.far)||SPR.far;if(B){const r=(B[0].h*B[0].u)/(f[0].h*f[0].u);f.forEach(x=>x.u*=r)}FARC[key]=f;use(f);return true}catch(e){console.warn('ace far',key,e);return false}})};
  /* stadium light on every painted frame (done once per kit colour): a warm key from above-left, cooler shade toward the feet
     (ambient occlusion near the ground) and a thin rim of light along the lit edge. At night the light comes from the
     floodlights above, so the rim is cooler and runs along both sides. */
  function lightFrame(c,g,w,h,night){try{
    g.save();g.globalCompositeOperation='source-atop';
    const v=g.createLinearGradient(0,0,0,h);
    if(night){v.addColorStop(0,'rgba(225,236,255,.13)');v.addColorStop(.42,'rgba(225,236,255,0)');v.addColorStop(.78,'rgba(6,10,30,.08)');v.addColorStop(1,'rgba(6,10,30,.3)')}
    else{v.addColorStop(0,'rgba(255,246,222,.12)');v.addColorStop(.45,'rgba(255,246,222,0)');v.addColorStop(.8,'rgba(10,16,40,.06)');v.addColorStop(1,'rgba(10,16,40,.24)')}
    g.fillStyle=v;g.fillRect(0,0,w,h);
    const hz=g.createLinearGradient(0,0,w,0);hz.addColorStop(0,night?'rgba(200,220,255,.05)':'rgba(255,240,210,.08)');hz.addColorStop(.55,'rgba(0,0,0,0)');hz.addColorStop(1,'rgba(8,12,34,.12)');g.fillStyle=hz;g.fillRect(0,0,w,h);
    g.restore();
    const d=Math.max(2,Math.round(w*.011)),rim=document.createElement('canvas');rim.width=w;rim.height=h;const r=rim.getContext('2d');
    const band=(dx,dy,col,al)=>{r.clearRect(0,0,w,h);r.globalCompositeOperation='source-over';r.drawImage(c,0,0);r.globalCompositeOperation='destination-out';r.drawImage(c,dx,dy);
      r.globalCompositeOperation='source-in';r.fillStyle=col;r.fillRect(0,0,w,h);g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=al;g.drawImage(rim,0,0);g.restore()};
    if(night){band(d,d*.3,'rgb(190,215,255)',.3);band(-d,d*.3,'rgb(190,215,255)',.22)}else band(d,d*.45,'rgb(255,238,205)',.34);
  }catch(e){}}
  /* recolor the lime-green kit into the player's kit, keeping the painted shading */
  function kit(set,col){const night=!!(typeof TH!=='undefined'&&TH&&TH.night),key=col+(night?'n':'d');set.kits=set.kits||{};if(set.kits[key])return set.kits[key];
    const n=parseInt(col.slice(1),16),kr=n>>16,kg=(n>>8)&255,kb=n&255;
    set.kits[key]=set.map(f=>{const c=document.createElement('canvas');c.width=f.w;c.height=f.h;const g=c.getContext('2d');g.drawImage(f.c,0,0);const id=g.getImageData(0,0,f.w,f.h),a=id.data;
      for(let i=0;i<a.length;i+=4){if(a[i+3]<8)continue;const r=a[i],gg=a[i+1],b=a[i+2],mx=Math.max(r,gg,b),mn=Math.min(r,gg,b);if(mx<28||mx-mn<mx*.3)continue;
        let hh;if(mx===gg)hh=60*((b-r)/(mx-mn))+120;else if(mx===r)hh=60*(((gg-b)/(mx-mn))%6);else hh=60*((r-gg)/(mx-mn))+240;if(hh<0)hh+=360;if(hh<68||hh>160)continue;
        const L=(.3*r+.59*gg+.11*b)/170;a[i]=Math.min(255,kr*L+Math.max(0,L-1)*90);a[i+1]=Math.min(255,kg*L+Math.max(0,L-1)*90);a[i+2]=Math.min(255,kb*L+Math.max(0,L-1)*90)}
      g.putImageData(id,0,0);lightFrame(c,g,f.w,f.h,night);return{c,w:f.w,h:f.h,ax:f.ax,drop:f.drop,u:f.u,src:f.c}});set.kits[key].col=col;return set.kits[key]}

  /* LOCKER gear on the painted player: each pose is measured once (head, neck, feet from its outline) and the gear is painted
     onto that pose, so hats, chains, earrings, shades and shoes move with the player. The near player is seen from behind. */
  const GC={gold:'#f4c430',gold2:'#a8780e',silv:'#dfe6ee',blk:'#15151a',neon:'#39ff8f',pink:'#ff3fb0',red:'#e0262b',wht:'#f6f6f6'};
  const HATS={h_visor:['band','#1b2c5c'],h_led:['band','#111',GC.neon],h_lace:['band','#111'],h_rainbow:['rainbow'],h_crown:['crown',GC.gold],h_snap:['cap','#151515',GC.gold],
    h_bucket:['bucket','#d8c08a'],h_prop:['prop','#3a66ff',GC.red],h_chef:['chef',GC.wht],h_witch:['witch','#24102e'],h_cowboy:['cowboy','#7a4a22'],h_horns:['horns',GC.red]};
  const SHOE={s_white:null,s_goth:'#18181e',s_clown:'#ff3b3b',s_gold:'#f4c430',s_neon:'#3dff9a',s_zombie:'#7c9a5a',s_red:'#e0262b',s_banana:'#ffe14a'};
  const NECK={n_rope:[GC.gold,'rope'],n_spike:[GC.blk,'spike'],n_pearl:['#fbf7ee','pearl'],n_ace:[GC.silv,'chain']};
  const EAR={e_hoops:[GC.gold,'hoop'],e_skull:['#f2efe6','stud'],e_ice:['#bff3ff','stud']};
  function measure(c,col,src){const w=c.width,h=c.height,a=c.getContext('2d').getImageData(0,0,w,h).data,sa=src?src.getContext('2d').getImageData(0,0,w,h).data:a;
    // anchor on the shirt as painted in the original sheet (green, before the kit recolor): its top is the shoulders, its middle is under the head
    const shirt=i=>{if(sa[i+3]<200)return false;const r=sa[i],g=sa[i+1],b=sa[i+2],mx=Math.max(r,g,b),mn=Math.min(r,g,b);if(mx<28||mx-mn<mx*.3)return false;
      let hh;if(mx===g)hh=60*((b-r)/(mx-mn))+120;else if(mx===r)hh=60*(((g-b)/(mx-mn))%6);else hh=60*((r-g)/(mx-mn))+240;if(hh<0)hh+=360;return hh>=68&&hh<=160};
    let ys=-1;const need=Math.max(10,Math.round(w*.08));
    for(let y=0;y<h&&ys<0;y++){let k=0;for(let x=0;x<w;x++)if(shirt((y*w+x)*4))k++;if(k>=need)ys=y}
    if(ys<0)ys=Math.round(h*.16);
    const sx=[];for(let y=ys;y<Math.min(h,ys+h*.05);y++)for(let x=0;x<w;x++)if(shirt((y*w+x)*4))sx.push(x);sx.sort((p,q)=>p-q);
    const cx=sx.length?sx[sx.length>>1]:w/2,band=Math.max(8,h*.07);
    // the head: opaque pixels in a column band above the shoulders, at most a head-and-neck's height up
    const op=(x,y)=>a[(y*w+x)*4+3]>120,rowN=(y,b2)=>{let k=0;for(let x=Math.max(0,Math.round(cx-b2));x<Math.min(w,cx+b2);x++)if(op(x,y))k++;return k};
    // walk up from the shoulders while the band stays filled (stops at the gap above the hair, so a raised racket is never counted)
    let top=ys;for(let y=ys-1;y>=Math.max(0,Math.round(ys-h*.13));y--){if(rowN(y,band)>=3)top=y;else break}
    if(ys-top>h*.125)top=Math.round(ys-h*.112);// ran into a raised racket: use a normal head height
    const my=Math.round(top+(ys-top)*.4),xs=[];for(let y=my-2;y<=my+2;y++)for(let x=Math.max(0,Math.round(cx-band*1.4));x<Math.min(w,cx+band*1.4);x++)if(op(x,y))xs.push(x);xs.sort((p,q)=>p-q);
    const lo=xs.length?xs[0]:cx-10,hi=xs.length?xs[xs.length-1]:cx+10,hx=(lo+hi)/2,hw=Math.max(6,Math.min(hi-lo,h*.11));
    // refine on the hair (dark, not the red racket) near the shoulders: catches a head that leans away from the shirt's middle
    {const hr=[];for(let y=Math.max(0,Math.round(ys-h*.14));y<ys-h*.02;y++)for(let x=Math.max(0,Math.round(cx-band*2.2));x<Math.min(w,cx+band*2.2);x++){const i=(y*w+x)*4;if(sa[i+3]<200)continue;const r=sa[i],g=sa[i+1],b=sa[i+2],mx=Math.max(r,g,b);if(mx<120&&mx>18&&r>=b&&r-g<50&&g>r*.5)hr.push([x,y])}
      if(hr.length>h*.25){hr.sort((p,q)=>p[1]-q[1]);const t2=hr[Math.floor(hr.length*.02)][1],xs2=hr.filter(p=>p[1]<t2+h*.05).map(p=>p[0]).sort((p,q)=>p-q);
        if(xs2.length>8){const hx2=xs2[xs2.length>>1],hw2=Math.max(6,Math.min(h*.1,(xs2[Math.floor(xs2.length*.95)]-xs2[Math.floor(xs2.length*.05)])*1.05));if(Math.abs(hx2-hx)>hw*.25||Math.abs(t2-top)>hw*.3){return{top:t2,hx:hx2,hw:hw2,bot:h-1,w,h,ys:Math.max(ys,t2+hw2*1.6)}}}}}
    let bot=h-1;for(;bot>0;bot--){let any=false;for(let x=0;x<w;x++)if(a[(bot*w+x)*4+3]>60){any=true;break}if(any)break}
    return{top,hx,hw,bot,w,h,ys}}
  function dress(F,acc,col){const m=F.m||(F.m=measure(F.c,col,F.src)),c=document.createElement('canvas');c.width=F.w;c.height=F.h;const g=c.getContext('2d');g.drawImage(F.c,0,0);
    const {top,hx,bot,h,ys}=m,hw=m.hw*1.02,r=hw/2,lw=Math.max(1,hw*.06);g.lineCap='round';g.lineJoin='round';
    // shoes: tint the bottom of the figure (the sneakers) in the shoe color
    const sc=SHOE[acc.shoes];if(sc){const sh=Math.max(4,h*.045);g.save();g.globalCompositeOperation='source-atop';g.globalAlpha=.62;g.fillStyle=sc;g.fillRect(0,bot-sh,F.w,sh+2);g.restore()}
    // necklace: an arc across the back of the neck
    const nk=NECK[acc.necklace];if(nk){const ny=ys+r*.05,nw=r*.8;g.save();g.strokeStyle=nk[0];g.lineWidth=lw*(nk[1]==='rope'?1.8:1.2);
      g.beginPath();g.ellipse(hx,ny-r*.3,nw,r*.42,0,.15,Math.PI-.15);g.stroke();
      if(nk[1]==='pearl'||nk[1]==='spike'){for(let i=0;i<=8;i++){const t=.15+i/8*(Math.PI-.3),x=hx+Math.cos(t)*nw,y=ny-r*.3+Math.sin(t)*r*.42;g.fillStyle=nk[0];g.beginPath();
        if(nk[1]==='pearl')g.arc(x,y,lw*1.3,0,7);else{g.moveTo(x-lw,y);g.lineTo(x,y+lw*2.6);g.lineTo(x+lw,y)}g.fill()}}
      g.strokeStyle='rgba(255,255,255,.55)';g.lineWidth=lw*.5;g.beginPath();g.ellipse(hx,ny-r*.33,nw,r*.4,0,.5,1.2);g.stroke();g.restore()}
    // earrings: at both sides of the head, just under the ears
    const er=EAR[acc.earrings];if(er)[-1,1].forEach(sd=>{const x=hx+sd*r*.96,y=top+(ys-top)*.6;g.fillStyle=g.strokeStyle=er[0];g.lineWidth=lw;
      if(er[1]==='hoop'){g.beginPath();g.arc(x,y+r*.22,r*.2,0,7);g.stroke()}else{g.beginPath();g.arc(x,y,lw*1.5,0,7);g.fill();g.fillStyle='rgba(255,255,255,.8)';g.beginPath();g.arc(x-lw*.4,y-lw*.4,lw*.5,0,7);g.fill()}});
    // shades from behind: the arms over the ears
    if(acc.shades){g.strokeStyle=acc.shades==='g_aviator'?GC.gold:acc.shades==='g_heart'?GC.pink:'#111';g.lineWidth=lw*.9;[-1,1].forEach(sd=>{g.beginPath();g.moveTo(hx+sd*r*.97,top+(ys-top)*.42);g.lineTo(hx+sd*r*.72,top+(ys-top)*.46);g.stroke()})}
    // the hat
    const H=HATS[acc.hat];if(H){const [k,c1,c2]=H,y0=top-r*.3;g.save();g.lineWidth=lw;g.strokeStyle='rgba(0,0,0,.55)';
      const band=(col,y,hh)=>{g.fillStyle=col;g.beginPath();g.ellipse(hx,y,r*1.04,hh,0,0,7);g.fill();g.stroke()};
      const dome=(col,ry)=>{g.fillStyle=col;g.beginPath();g.ellipse(hx,y0+r*.62,r*1.06,ry,0,Math.PI,0);g.closePath();g.fill();g.stroke()};
      if(k==='band'){g.fillStyle=c1;g.fillRect(hx-r*1.02,y0+r*.45,r*2.04,r*.3);g.strokeRect(hx-r*1.02,y0+r*.45,r*2.04,r*.3);if(c2){g.fillStyle=c2;g.fillRect(hx-r*.9,y0+r*.55,r*1.8,r*.08)}}
      if(k==='rainbow')['#ff4040','#ff9a20','#ffe040','#4cd060','#4080ff'].forEach((cc,i)=>{g.fillStyle=cc;g.fillRect(hx-r*1.02,y0+r*(.42+i*.07),r*2.04,r*.075)});
      if(k==='crown'){g.fillStyle=c1;g.beginPath();g.moveTo(hx-r,y0+r*.72);for(let i=0;i<=4;i++){const x=hx-r+i*r*.5;g.lineTo(x,y0+r*.72-(i%2?r*.25:r*.7))}g.lineTo(hx+r,y0+r*.72);g.closePath();g.fill();g.stroke();
        [-.5,0,.5].forEach(o=>{g.fillStyle=GC.red;g.beginPath();g.arc(hx+o*r,y0+r*.5,lw*1.3,0,7);g.fill()})}
      if(k==='cap'){dome(c1,r*.72);g.fillStyle=c2;g.fillRect(hx-r*.22,y0+r*.55,r*.44,r*.12)}
      if(k==='bucket'){dome(c1,r*.66);g.fillStyle=c1;g.beginPath();g.ellipse(hx,y0+r*.66,r*1.5,r*.22,0,0,7);g.fill();g.stroke()}
      if(k==='prop'){dome(c1,r*.7);g.fillStyle='#ffd23a';g.fillRect(hx-r*.08,y0-r*.3,r*.16,r*.32);g.fillStyle=c2;g.beginPath();g.ellipse(hx,y0-r*.32,r*.9,r*.12,0,0,7);g.fill();g.stroke()}
      if(k==='chef'){g.fillStyle=c1;g.fillRect(hx-r*.9,y0-r*.7,r*1.8,r*1.35);g.strokeRect(hx-r*.9,y0-r*.7,r*1.8,r*1.35);g.beginPath();g.ellipse(hx,y0-r*.75,r*1.15,r*.55,0,0,7);g.fill();g.stroke()}
      if(k==='witch'){g.fillStyle=c1;g.beginPath();g.ellipse(hx,y0+r*.62,r*1.75,r*.3,0,0,7);g.fill();g.stroke();g.beginPath();g.moveTo(hx-r*.85,y0+r*.6);g.lineTo(hx+r*.5,y0-r*2.2);g.lineTo(hx+r*.85,y0+r*.6);g.closePath();g.fill();g.stroke();
        g.fillStyle='#8a3cc0';g.fillRect(hx-r*.8,y0+r*.32,r*1.6,r*.18)}
      if(k==='cowboy'){g.fillStyle=c1;g.beginPath();g.ellipse(hx,y0+r*.6,r*1.8,r*.32,0,0,7);g.fill();g.stroke();g.beginPath();g.ellipse(hx,y0+r*.15,r*.85,r*.6,0,Math.PI,0);g.lineTo(hx+r*.85,y0+r*.55);g.lineTo(hx-r*.85,y0+r*.55);g.closePath();g.fill();g.stroke();g.fillStyle='#3a1f0c';g.fillRect(hx-r*.85,y0+r*.38,r*1.7,r*.14)}
      if(k==='horns')[-1,1].forEach(sd=>{g.fillStyle=c1;g.beginPath();g.moveTo(hx+sd*r*.35,y0+r*.35);g.quadraticCurveTo(hx+sd*r*1.05,y0+r*.1,hx+sd*r*.95,y0-r*.75);g.lineTo(hx+sd*r*.7,y0+r*.4);g.closePath();g.fill();g.stroke()});
      g.restore()}
    return{c,w:F.w,h:F.h,ax:F.ax,drop:F.drop,u:F.u}}
  function dressed(set,acc,setK){const sig=acc?Object.keys(acc).sort().map(k=>acc[k]).join(','):'';if(!sig)return set;set.dress=set.dress||{};
    if(set.dress[sig])return set.dress[sig];
    const W=window.ACE_WEAR,gd=W&&W.gender(),an=gd&&W.ANC[gd]&&W.ANC[gd][setK||'near'];
    const out=set.map((F,i)=>an&&an[i]?W.dressF(F,acc,F.src,an[i]):dress(F,acc,set.col));
    set.dress[sig]=out;if(out.some(f=>f._hatPending))setTimeout(()=>{if(set.dress[sig]===out)delete set.dress[sig]},900);return out}
  // the locker can show your dressed painted player too
  window.ACE_DRESS_M=fi=>{const set=kit(SPR.near,'#ff7a50');const F=set[fi];return F&&(F.m||(F.m=measure(F.c,'#ff7a50',F.src)))};
  window.ACE_DRESS_PREVIEW=(acc,col,fi)=>{if(!ready||!SPR.near)return null;const set=dressed(kit(SPR.near,col||'#ff7a50'),acc||{},'near');return set[fi||0]&&set[fi||0].c};
  /* which pose to show. Frames: near/far = ready, backswing, contact, follow-through; near2/far2 = split-step, forward swing,
     early follow-through, volley (near) / lunge (far); serve = setup, trophy, contact, follow-through */
  const SW=.5,has=k=>!!SPR[k];
  function pick(o,front,pose,an,now){
    if(o.swingT>0&&(!(an.swPrev>0)||o.swingT<an.swPrev)){an.sw0=now-o.swingT;an.swK=o.swingKind}an.swPrev=o.swingT;
    const e=an.sw0!=null?now-an.sw0:99,A=front?'far':'near',B=front?'far2':'near2',b2=has(B);
    if(!front&&pose==='serveReady')return['serve',0];
    if(!front&&pose==='toss')return['serve',1];
    if(front&&o.dive>0&&b2)return[B,3];
    if(e<SW){
      if(an.swK==='serve'&&!front&&has('serve'))return['serve',e<.1?2:3];
      if(an.swK==='volley'&&!front&&b2)return e<.11?[B,3]:e<.2?[B,2]:[A,3];
      // the swing starts the instant the finger lifts: forward swing, contact, early follow-through, full finish
      if(b2)return e<.04?[B,1]:e<.1?[A,2]:e<.18?[B,2]:[A,3];
      return[A,e<.03?1:e<.12?2:3]}
    // finger on the glass: load the racket right away
    const ctl=o===player;
    if(ctl&&typeof ptr!=='undefined'&&ptr&&(game.phase==='incoming')&&!game.swung)return game.kind==='volley'&&b2?[B,0]:[A,1];
    // ready, split-step, load as the ball comes
    let prep=0;const appr=front?ball.z>an.bz:ball.z<an.bz;
    if(ball.vis&&appr&&!(game.phase==='serveReady'||game.phase==='toss')&&(front?ball.z>NET:ball.z<NET)){const dz=front?o.z-ball.z:ball.z-o.z;prep=1-(dz-2)/9}
    if(ctl&&game.phase==='incoming'&&!game.swung){const left=game.T-game.time;prep=Math.max(prep,1-(left-.1)/.6)}
    if(prep>.62)return[A,1];
    if(prep>.3&&b2)return[B,0];
    return[A,0]}
  /* while the server is holding the ball the painted hand already shows it */
  const _db=drawBall;drawBall=function(){if(ready&&game.phase==='serveReady'&&SPR.serve)return;return _db.apply(this,arguments)};
  const draw2D=drawGuy;
  // a small, soft dark copy of a frame's outline, used as the shadow it casts
  function silOf(F){if(!F||!F.c)return null;if(F.sil)return F.sil;try{const w=Math.max(8,Math.round(F.w/4)),h=Math.max(8,Math.round(F.h/4)),c=document.createElement('canvas');c.width=w;c.height=h;
    const g=c.getContext('2d');g.drawImage(F.c,0,0,w,h);g.globalCompositeOperation='source-in';g.fillStyle='rgb(8,12,30)';g.fillRect(0,0,w,h);F.sil=c;return c}catch(e){return null}}
  drawGuy=function(o,front,extra,pose){
    if(!ready)return draw2D(o,front,extra,pose);
    const now=performance.now()/1000,an=o.anP||(o.anP={t:now,cur:null,prev:null,fade:1,px:o.x,pz:o.z,lean:0,bz:ball.z,run:0,hop:0,side:1,flip:1,puffs:[],step:0}),dt=Math.min(.05,Math.max(0,now-an.t));an.t=now;
    const sm=k=>1-Math.exp(-dt*k);
    let [setK,fi]=pick(o,front,pose,an,now);an.bz=ball.z;
    let set=kit(SPR[setK]||SPR[front?'far':'near'],o.shirt);if(o.acc&&!front)set=dressed(set,o.acc,setK);const f=set[fi],key=setK+fi;
    const swE=an.sw0!=null?now-an.sw0:99,swingOn=swE<SW;
    // a new pose arrives at full strength at once; the old one trails behind it for a moment (reads as motion, not a double exposure)
    if(an.key!==key){an.prev=an.curF;an.prevFlip=an.flip;an.fade=0;an.key=key}an.curF=f;an.fade=Math.min(1,an.fade+dt/(swingOn?.07:.13));
    // forehand or backhand: the side the ball is on, locked while a swing plays (near view: ball on screen-left = backhand; far view is mirrored)
    if(!swingOn){let bx=null;
      if(o===player&&window.LIVE&&LIVE.on&&LIVE.inc&&game.phase==='incoming'&&!game.swung)bx=LIVE.inc.E.x;
      else if(ball.vis&&(front?ball.z>NET:ball.z<NET))bx=ball.x;
      if(bx!=null){const d=bx-o.x,want=front?(d>.25?-1:d<-.1?1:an.side):(d<-.25?-1:d>.1?1:an.side);an.side=want}
      else if(!ball.vis)an.side=1}
    an.flip+=(an.side-an.flip)*sm(swingOn?60:22);
    // body motion between poses: run bob, lean into the run, breathing, a squash and a torso turn on each swing
    const vx=dt>0?(o.x-an.px)/dt:0,vz=dt>0?(o.z-an.pz)/dt:0;an.px=o.x;an.pz=o.z;const sp=Math.hypot(vx,vz);
    an.lean+=(clamp(vx*.02,-.11,.11)*(front?-1:1)-an.lean)*sm(9);an.run+=((o.run&&sp>.4?1:0)-an.run)*sm(10);
    const p=P(o.x,o.z,0),u=p.s*GUY*(extra||1),Hh=u*27,ph=o.run||0,bob=Math.abs(Math.sin(ph))*u*.9*an.run,br=1+Math.sin(now*2.4+(front?1.3:0))*.008;
    const sq=swE<.2?Math.sin(swE/.2*Math.PI)*.04:0,turn=swE<.32?Math.sin(swE/.32*Math.PI)*.07*an.side*(front?-1:1):0,lunge=swE<.3?Math.sin(swE/.3*Math.PI)*u*1.6*an.side*(front?-1:1):0;
    an.hop+=((((setK==='near2'||setK==='far2')&&fi===0)?u*1.2:0)-an.hop)*sm(16);
    // footfalls kick up a little dust when running hard
    const stp=Math.floor(ph/Math.PI);if(an.run>.6&&sp>3&&stp!==an.step){an.puffs.push({x:o.x+(stp%2?.18:-.18),z:o.z,t:0});if(an.puffs.length>6)an.puffs.shift()}an.step=stp;
    an.puffs.forEach(q=>q.t+=dt);an.puffs=an.puffs.filter(q=>q.t<.45);
    an.puffs.forEach(q=>{const pp=P(q.x,q.z,0),k=q.t/.45,r=pp.s*GUY*(3+k*6);ctx.fillStyle=`rgba(235,230,215,${.28*(1-k)})`;ctx.beginPath();ctx.ellipse(pp.x,pp.y-r*.2,r,r*.38,0,0,7);ctx.fill()});
    ctx.save();ctx.translate(p.x,p.y);
    // contact shadow + long cast shadow (same light as the court); the shadow stretches with the lunge
    {const sil=silOf(f),night=!!(typeof TH!=='undefined'&&TH&&TH.night);
      if(sil){const ref0=SPR.near[0].h*SPR.near[0].u,s0=Hh/ref0,k=s0*(f.u||1),fl0=Math.abs(an.flip)<.15?(an.flip<0?-.15:.15):an.flip;
        ctx.save();ctx.translate(lunge*.5,-an.hop*.3);ctx.transform(1,0,front?(night?-.04:-.3):(night?-.08:-.62),front?(night?.1:.14):(night?.2:.3),0,0);ctx.scale(fl0,1);ctx.globalAlpha*=night?.3:.34;
        ctx.drawImage(sil,-f.ax*k,-f.h*k,f.w*k,f.h*k);ctx.restore()}
      else{ctx.fillStyle='rgba(10,20,50,.2)';ctx.beginPath();ctx.ellipse(u*5.6+lunge*.5,-u*1.8,u*9.5,u*1.9,-.3,0,7);ctx.fill()}}
    const sg=ctx.createRadialGradient(0,0,1,0,0,u*4.6);sg.addColorStop(0,'rgba(10,15,40,.5)');sg.addColorStop(1,'rgba(10,15,40,0)');ctx.fillStyle=sg;ctx.beginPath();ctx.ellipse(lunge*.4,0,u*4.6*(1-an.hop/(u*6)),u*1.3,0,0,7);ctx.fill();
    if(o.dive)ctx.rotate(o.dive*o.diveDir*1.1);
    ctx.translate(lunge,-bob-an.hop);ctx.rotate(an.lean+turn);ctx.scale(1+sq,(1-sq)*br);
    const ref=SPR.near[0].h*SPR.near[0].u,s=Hh/ref;
    // racket swoosh: a bright arc that sweeps across the body through contact
    if(swE<.22&&an.swK!=='serve'){const k=swE/.22,dir=an.side*(front?-1:1),cy=-Hh*.52,R=Hh*.42,a0=dir>0?-.35:Math.PI+.35,sweep=Math.PI*.95*dir;
      const aEnd=a0+sweep*Math.min(1,k*1.4),aSt=a0+sweep*Math.max(0,k*1.4-.55);ctx.save();ctx.scale(1,.55);ctx.lineCap='round';
      for(let l=0;l<3;l++){ctx.strokeStyle=`rgba(255,255,255,${(.5-l*.14)*(1-k)})`;ctx.lineWidth=u*(2.4-l*.7);ctx.beginPath();ctx.arc(0,cy/.55,R*(1-l*.04),dir>0?aSt:aEnd,dir>0?aEnd:aSt);ctx.stroke()}ctx.restore()}
    const blit=(F,al,fl)=>{if(!F||al<=0)return;ctx.save();ctx.globalAlpha*=al;ctx.scale(fl,1);const k=s*(F.u||1);ctx.drawImage(F.c,-F.ax*k,-F.h*k,F.w*k,F.h*k);ctx.restore()};
    // feet stay planted: every frame is drawn with its own feet on the ground line; flipping turns through a narrow width instead of popping
    const fl=Math.abs(an.flip)<.15?(an.flip<0?-.15:.15):an.flip;
    if(an.prev&&an.fade<1)blit(an.prev,(1-an.fade)*.55,an.prevFlip!=null?(Math.abs(an.prevFlip)<.15?.15*Math.sign(an.prevFlip||1):an.prevFlip):fl);
    blit(f,1,fl);
    ctx.restore();
  };
})();

/* ---------- CONTROLS SCREEN ----------
   The controls are shown once, right before each match starts, on their own screen with a PLAY button.
   During play nothing covers the court: no legend, no pause, no hint bar. */
(function(){
  const css=document.createElement('style');css.textContent=`
#hint{display:none!important}
#ctl{position:fixed;inset:0;z-index:40;display:flex;align-items:center;justify-content:center;padding:max(16px,env(safe-area-inset-top)) 14px max(16px,env(safe-area-inset-bottom));
  background:radial-gradient(120% 80% at 50% 30%,rgba(18,34,90,.98),rgba(4,8,28,.99));font-family:Nunito,system-ui,sans-serif;color:#e8f3ff}
#ctl.hide{display:none}
#ctl .box{width:min(380px,100%);max-height:100%;overflow:auto;text-align:center}
#ctl h2{margin:0 0 2px;font:40px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:1px;color:#fff;text-shadow:0 4px 0 #1b1b2a,0 0 18px rgba(80,200,255,.5)}
#ctl .sub{font-size:13px;font-weight:800;color:#9fc4ff;margin-bottom:12px}
#ctl .card{text-align:left;background:rgba(255,255,255,.06);border:2px solid rgba(127,227,255,.55);border-radius:14px;padding:10px 12px 8px;margin:0 0 10px}
#ctl h4{margin:0 0 6px;font:17px/1.1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;color:#ffd23a}
#ctl .r{display:flex;align-items:center;gap:8px;font-size:14px;font-weight:800;line-height:1.2;padding:3px 0}
#ctl .r i{flex:0 0 28px;height:24px;display:flex;align-items:center;justify-content:center;font-style:normal;font-size:15px;background:rgba(255,255,255,.1);border-radius:7px}
#ctl .r b{color:#ffd23a;font-weight:900}#ctl .r em{font-style:normal;color:#7fe3ff;font-weight:900;margin-left:auto}
#ctl .btns{display:flex;gap:10px;justify-content:center;margin-top:4px}
#ctl button{font:24px/1 'Luckiest Guy',Impact,sans-serif;letter-spacing:.5px;border:3px solid #1b1b2a;border-radius:14px;padding:14px 22px 11px;cursor:pointer;box-shadow:0 4px 0 #1b1b2a;min-height:52px}
#ctl #ctlGo{background:#35d07f;color:#08210f;flex:1 1 auto}#ctl #ctlBack{background:#fff;color:#1b1b2a;font-size:18px}
`;document.head.appendChild(css);
  const d=document.createElement('div');d.id='ctl';d.className='hide';d.setAttribute('role','dialog');d.setAttribute('aria-label','How to swing');
  const SWINGS=`<div class="card"><h4>SWING TYPES · HOW YOU SWIPE</h4>
  <div class="r"><i>💨</i><span><b>FAST FLICK</b> · power, harder to keep in</span></div>
  <div class="r"><i>✔️</i><span><b>DIP, THEN UP</b> · topspin, dips in and kicks high</span></div>
  <div class="r"><i>↪️</i><span><b>CURVED SWIPE</b> · slice, stays low and bends</span></div>
  <div class="r"><i>🌙</i><span><b>SLOW, LONG SWIPE</b> · lob, high and deep</span></div>
 </div>`;
  const RALLY=(pts)=>`<div class="card"><h4>GROUNDSTROKES${pts?' &amp; VOLLEYS':''}</h4>
  <div class="r"><i>👇</i><span><b>HOLD</b> anywhere · backswing</span></div>
  <div class="r"><i>⬆️</i><span><b>SWIPE UP</b> · let go to swing</span></div>
  ${pts?`<div class="r"><i>↖️</i><span>Long + to the side · <b>CORNER</b></span><em>300</em></div>
  <div class="r"><i>⏫</i><span>Long, straight · <b>DEEP</b></span><em>150</em></div>
  <div class="r"><i>↗️</i><span>Short + to the side · <b>ANGLE</b></span><em>150</em></div>
  <div class="r"><i>⬆</i><span>Short, straight · <b>SAFE</b></span><em>60</em></div>`:`<div class="r"><i>↔️</i><span>Swipe left/right to aim · longer goes deeper</span></div>
  <div class="r"><i>🏃</i><span>You run to the ball yourself, but wide, fast shots can be out of reach</span></div>`}
  <div class="r"><i>⏱️</i><span>Swing early = goes left · late = right</span></div>
 </div>`;
  const SERVE=(pts)=>`<div class="card"><h4>SERVE</h4>
  <div class="r"><i>👆</i><span><b>TAP</b> · toss the ball</span></div>
  <div class="r"><i>👇</i><span><b>HOLD</b> · trophy pose</span></div>
  <div class="r"><i>⬆️</i><span><b>SWIPE UP</b> at the top of the toss</span></div>
  ${pts?`<div class="r"><i>⬆</i><span>Down the middle · <b>T</b></span><em>300</em></div>
  <div class="r"><i>↗️</i><span>Along the sideline · <b>WIDE</b></span><em>300</em></div>
  <div class="r"><i>➡️</i><span>In between · <b>BODY</b></span><em>100</em></div>
  <div class="r"><i>⭐</i><span>Perfect timing · <b>ACE</b></span><em>+150</em></div>`:`<div class="r"><i>🎯</i><span>Land it in the box across from you · 2 tries</span></div>`}
 </div>`;
  function fill(mode){const live=mode.indexOf('live')===0,two=mode==='live2';
    d.innerHTML=`<div class="box"><h2>HOW TO SWING</h2><div class="sub">${live?(two?'Live 2v2 · net player volleys, baseline covers lobs · ':'Live match · ')+'real tennis · first to 4 games, tiebreak at 3-3':'Read it now. Nothing covers the court once play starts.'}</div>
 ${RALLY(!live)}${live?SWINGS:''}${SERVE(!live)}
 <div class="btns"><button id="ctlBack">BACK</button><button id="ctlGo">${two?'PICK SPOT':live?'FIND PLAYER':'PLAY'}</button></div></div>`;
    document.getElementById('ctlBack').onclick=()=>{d.classList.add('hide');const mn=document.getElementById('menu');if(mn&&mn.classList.contains('hide')){try{toMenu()}catch(e){}}};
    document.getElementById('ctlGo').onclick=()=>{d.classList.add('hide');try{audioInit()}catch(e){}const f=goFn;goFn=null;f&&f()}}
  let goFn=null;
  window.showControls=(mode,go)=>{goFn=go;fill(mode);d.classList.remove('hide')};
  document.body.appendChild(d);
  /* no swipe hints or pointing hand on court during play, in any mode */
  drawTutorial=function(){};
  const sm0=startMatch;
  startMatch=function(m){window.showControls('solo',()=>sm0(m))};
  ['pointerdown','pointerup','pointermove'].forEach(t=>d.addEventListener(t,e=>e.stopPropagation()));
})();
