/* Pixel Ella: a tiny character that walks along the top edge of cards.
   Usage: <script src="walker.js" data-on=".bio,#pile,#friction" data-host=".hero" data-avoid=".badge" defer></script> */
(function(){
  const me=document.currentScript;
  const host=document.querySelector(me.dataset.host||'body');
  const sel=(me.dataset.on||'').split(',').map(s=>s.trim()).filter(Boolean);
  const avoidSel=me.dataset.avoid||'';
  const HOP='hop' in me.dataset;
  if(!host||!sel.length) return;
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;

  const FR={"stand": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWKWWWWKWKKK.|.KKKWKWWWWKWKKK.|.KKKRWWWWWWRKKK.|.KKKWWKWWKWWKKK.|.KKKWWWKKWWWKKK.|.KKKKWWWWWWKKKK.|.KKKKKLLLLKKKKK.|.KKKKLLLLLLKKKK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLWKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|......W..W......|......K..K......", "blink": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWKKWWKKWKKK.|.KKKRWWWWWWRKKK.|.KKKWWKWWKWWKKK.|.KKKWWWKKWWWKKK.|.KKKKWWWWWWKKKK.|.KKKKKLLLLKKKKK.|.KKKKLLLLLLKKKK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLWKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|......W..W......|......K..K......", "walk1": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWKWWWWKWKKK.|.KKKWKWWWWKWKKK.|.KKKRWWWWWWRKKK.|.KKKWWKWWKWWKKK.|.KKKWWWKKWWWKKK.|.KKKKWWWWWWKKKK.|.KKKKKLLLLKKKKK.|.KKKKLLLLLLKKKK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLWKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|.....W....W.....|.....K....K.....", "walk2": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWKWWWWKWKKK.|.KKKWKWWWWKWKKK.|.KKKRWWWWWWRKKK.|.KKKWWKWWKWWKKK.|.KKKWWWKKWWWKKK.|.KKKKWWWWWWKKKK.|.KKKKKLLLLKKKKK.|.KKKKLLLLLLKKKK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLWKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|.......WW.......|.......KK.......", "wave1": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKKW|.KKKWKWWWWKWKKKW|.KKKWKWWWWKWKKL.|.KKKRWWWWWWRKKL.|.KKKWWKWWKWWKKL.|.KKKWWWKKWWWKKL.|.KKKKWWWWWWKKKL.|.KKKKKLLLLKKKLL.|.KKKKLLLLLLKKLK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLLKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|......W..W......|......K..K......", "wave2": ".....KKKKKK.....|...KKKKKKKKKK...|..KKKKKKKKKKKK..|..KKKKKKKKKKKK..|.KKKWWWKWWWWKKK.|.KKKWWWWWWWWKKK.|.KKKWKWWWWKWKKK.|.KKKWKWWWWKWKKKW|.KKKRWWWWWWRKKKW|.KKKWWKWWKWWKKL.|.KKKWWWKKWWWKKL.|.KKKKWWWWWWKKKL.|.KKKKKLLLLKKKLL.|.KKKKLLLLLLKKLK.|.KKKKLLLLLLKKKK.|..KKWLLLLLLLKK..|..KK.LLLLLL.KK..|.....LLLLLL.....|......W..W......|......K..K......"};
  const COL={K:'#111111',W:'#FFE0CF',L:me.dataset.shirt||'var(--lime,#D7F26B)',R:'#FF9F9F'};
  const GW=16,GH=20;

  // build one svg holding every frame
  let svg='<svg viewBox="0 0 '+GW+' '+GH+'" shape-rendering="crispEdges" aria-hidden="true">';
  for(const [name,str] of Object.entries(FR)){
    svg+='<g data-f="'+name+'">';
    str.split('|').forEach((row,y)=>{
      let x=0;
      while(x<row.length){
        const c=row[x];let n=1;
        while(row[x+n]===c) n++;
        if(COL[c]) svg+='<rect x="'+x+'" y="'+y+'" width="'+n+'" height="1" fill="'+COL[c]+'"/>';
        x+=n;
      }
    });
    svg+='</g>';
  }
  svg+='</svg>';

  const css=`
  .ejw{position:absolute;left:0;top:0;z-index:6;pointer-events:none;--px:2.5px;width:calc(var(--px)*16);height:calc(var(--px)*20)}
  .ejw .clip{position:absolute;left:-30px;right:-30px;bottom:0;height:calc(100% + 60px);overflow:hidden}
  .ejw .body{position:absolute;left:30px;bottom:0;width:calc(var(--px)*16);height:calc(var(--px)*20);transform:translateY(105%);transition:transform .5s cubic-bezier(.2,.8,.2,1)}
  .ejw.up .body{transform:none}
  .ejw .spr{width:100%;height:100%;pointer-events:auto;cursor:pointer}
  .ejw svg{display:block;width:100%;height:100%;overflow:visible}
  .ejw svg g{display:none}
  .ejw svg g.on{display:inline}
  .ejw.flip .spr{transform:scaleX(-1)}
  .ejw .say{position:absolute;left:0;bottom:calc(100% + 10px);transform:translateY(4px);white-space:nowrap;font-family:var(--sans,'Geist',sans-serif);font-size:12px;font-weight:500;letter-spacing:-.005em;padding:6px 11px;border-radius:99px;background:var(--black,#121212);color:var(--on-black,#F3F3EF);box-shadow:0 8px 20px -10px rgba(0,0,0,.4);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none}
  .ejw .say.on{opacity:1;transform:none}
  :root[data-theme="dark"] .ejw svg{filter:drop-shadow(1.5px 0 0 rgba(241,241,236,.7)) drop-shadow(-1.5px 0 0 rgba(241,241,236,.7)) drop-shadow(0 -1.5px 0 rgba(241,241,236,.7))}
  @media (max-width:700px){.ejw{--px:2.2px}}`;
  const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

  if(getComputedStyle(host).position==='static') host.style.position='relative';
  const el=document.createElement('div');
  el.className='ejw';
  el.innerHTML='<div class="clip"><div class="body"><div class="spr">'+svg+'</div></div></div><span class="say">hi, I’m ella!</span>';
  host.appendChild(el);
  const groups={};el.querySelectorAll('g[data-f]').forEach(g=>groups[g.dataset.f]=g);
  const say=el.querySelector('.say'), spr=el.querySelector('.spr');
  let cur=null;
  function show(f){ if(cur===f) return; if(cur) groups[cur].classList.remove('on'); groups[f].classList.add('on'); cur=f; }
  show('stand');

  /* stage mode: a bigger Ella stands in one spot, breathes, blinks, waves and talks in a glass bubble */
  if(me.dataset.mode==='stage'){
    const pst=document.createElement('style');
    pst.textContent=`
    .ejw.st{left:auto;right:var(--r,30px);top:var(--t,64px);--px:7px;transform:none}
    .ejw.st .clip{overflow:visible}
    .ejw.st .body{transform:none;transition:none}
    .ejw.st .spr{animation:ejBreathe 1.4s steps(1) infinite}
    @keyframes ejBreathe{50%{transform:translateY(calc(var(--px) * -1))}}
    .ejw.st::after{content:"";position:absolute;left:18%;right:18%;bottom:calc(var(--px) * -1.4);height:calc(var(--px) * 1.2);border-radius:50%;background:rgba(17,17,17,.12)}
    .ejw.st .say{left:auto;right:calc(100% + 10px);bottom:auto;top:12%;transform:translateX(6px);font-size:var(--fs-small,14px);padding:8px 13px;
      background:rgba(255,255,255,.6);color:#111;backdrop-filter:blur(14px);-webkit-backdrop-filter:blur(14px);box-shadow:inset 0 0 0 1px rgba(255,255,255,.8),0 12px 26px -16px rgba(17,17,17,.35)}
    .ejw.st .say.on{transform:none}
    @media (max-width:700px){.ejw.st{--px:4.6px;--t:56px;--r:22px}}`;
    document.head.appendChild(pst);
    el.classList.add('st','up');
    const sayEl=el.querySelector('.say');
    const lines=(me.dataset.lines||'hi, I’m ella!').split('|').map(t=>t.trim()).filter(Boolean);
    const r=(a,b)=>a+Math.random()*(b-a);
    let li=0,waveI=0,busy=false;
    function wave(ms){ clearInterval(waveI); busy=true; let k=0; show('wave1'); waveI=setInterval(()=>show(++k%2?'wave2':'wave1'),220); setTimeout(()=>{ clearInterval(waveI); show('stand'); busy=false; },ms); }
    function talk(){ sayEl.textContent=lines[li++%lines.length]; sayEl.classList.add('on'); clearTimeout(sayEl._t); sayEl._t=setTimeout(()=>sayEl.classList.remove('on'),3400); }
    if(!reduce){
      (function blink(){ setTimeout(()=>{ if(!busy){ show('blink'); setTimeout(()=>{ if(!busy) show('stand'); },150); } blink(); }, r(1800,4200)); })();
      (function loop(){ setTimeout(()=>{ wave(1300); talk(); loop(); }, r(5200,7600)); })();
    }
    spr.addEventListener('mouseenter',()=>{ if(!busy){ wave(1100); talk(); } });
    spr.addEventListener('click',e=>{ e.preventDefault(); wave(1100); talk(); });
    const d=+(me.dataset.delay||900);
    setTimeout(()=>{ if(!reduce) wave(1400); talk(); }, d);
    return;
  }

  /* path mode: she walks along a traced outline (window[data-path]() returns points in host px)
     and turns 90 degrees at each corner, feet always on the edge */
  if(me.dataset.mode==='path'){
    const pst=document.createElement('style');
    pst.textContent=`
    .ejw.pt{transform-origin:0 0;--px:2.2px;opacity:0;transition:opacity .4s}
    .ejw.pt.on{opacity:1}
    .ejw.pt .clip{overflow:visible}
    .ejw.pt .body{transform:none;transition:none}
    .ejw-say{position:absolute;left:0;top:0;z-index:7;white-space:nowrap;font-family:var(--sans,'Geist',sans-serif);font-size:12px;font-weight:500;padding:6px 11px;border-radius:99px;background:#121212;color:#F3F3EF;opacity:0;transition:opacity .25s;pointer-events:none}
    .ejw-say.on{opacity:1}
    @media (max-width:700px){.ejw.pt{--px:1.9px}}`;
    document.head.appendChild(pst);
    el.classList.add('pt');
    const bub=el.querySelector('.say'); bub.remove();
    const sayEl=document.createElement('span'); sayEl.className='ejw-say'; host.appendChild(sayEl);
    const getPts=window[me.dataset.path]; if(typeof getPts!=='function') return;
    const lines=(me.dataset.lines||'hi, I’m ella!').split('|').map(t=>t.trim()).filter(Boolean);
    const r=(a,b)=>a+Math.random()*(b-a);
    let segs=[],total=0,W=40,H=50;
    function build(){
      const pts=getPts(); segs=[]; total=0;
      for(let i=1;i<pts.length;i++){
        const [x0,y0]=pts[i-1],[x1,y1]=pts[i],len=Math.hypot(x1-x0,y1-y0);
        if(len<1) continue;
        segs.push({x0,y0,dx:(x1-x0)/len,dy:(y1-y0)/len,len,start:total,ang:Math.atan2(y1-y0,x1-x0)*180/Math.PI});
        total+=len;
      }
      W=el.offsetWidth; H=el.offsetHeight;
    }
    const R=9; // corner radius, in px of path, over which she turns
    function pose(d){
      d=Math.max(0,Math.min(total,d));
      let i=segs.findIndex(g=>d<=g.start+g.len); if(i<0) i=segs.length-1;
      const g=segs[i], t=d-g.start;
      const x=g.x0+g.dx*t, y=g.y0+g.dy*t;
      let ang=g.ang;
      const blend=(a0,a1,k)=>{ let dd=((a1-a0+540)%360)-180; const e=k*k*(3-2*k); return a0+dd*e; };
      if(i<segs.length-1 && g.len-t<R){ ang=blend(g.ang,segs[i+1].ang,.5*(1-(g.len-t)/R)); }
      else if(i>0 && t<R){ ang=blend(segs[i-1].ang,g.ang,.5+.5*(t/R)); }
      return {x,y,ang};
    }
    let d=0,dir=1,target=0,state='idle',timer=0,last=0,fAcc=0,fi=0,blinkAt=1500,waveT=0,li=0,cur_ang=0,visible=true;
    const WALK=['walk1','stand','walk2','stand'], SPEED=34;
    const GAP=+(me.dataset.gap||0); // keep a little air between her feet and the edge
    function place(){
      const p=pose(d); cur_ang=p.ang;
      el.style.transform=`translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px) rotate(${p.ang.toFixed(1)}deg) translate(${(-W/2).toFixed(1)}px,${(-H-GAP).toFixed(1)}px)`;
      el.classList.toggle('flip',dir<0);
      if(sayEl.classList.contains('on')){
        const bw=sayEl.offsetWidth, hw=host.clientWidth;
        let l=p.x-bw/2; l=Math.max(6,Math.min(hw-bw-6,l));
        sayEl.style.transform=`translate(${l.toFixed(1)}px,${(p.y-H-GAP-38).toFixed(1)}px)`;
      }
    }
    const flat=()=>Math.abs(((cur_ang%360)+360)%360)<8||Math.abs(((cur_ang%360)+360)%360-360)<8;
    function speak(){ if(!flat()) return; sayEl.textContent=lines[li++%lines.length]; sayEl.classList.add('on'); place(); clearTimeout(sayEl._t); sayEl._t=setTimeout(()=>sayEl.classList.remove('on'),2400); }
    function pick(){
      // often go all the way to an end, so the corners get walked
      let t; const ends=Math.random()<.45;
      if(ends) t=d<total/2?total:0; else { let k=0; do{ t=r(0,total); k++; }while(Math.abs(t-d)<70&&k<20); }
      target=t; dir=t>d?1:-1; state='walk'; fi=0; fAcc=0;
    }
    function idle(ms){ state='idle'; timer=ms; el.querySelector('.spr'); show('stand'); blinkAt=r(700,1800); }
    function step(t){
      const dt=Math.min(50,t-(last||t)); last=t;
      if(visible){
        if(state==='walk'){
          const mv=SPEED*dt/1000, left=target-d;
          if(Math.abs(left)<=mv){ d=target; if(flat()&&Math.random()<.35){ state='wave'; timer=1300; waveT=0; if(Math.random()<.6) speak(); } else idle(r(1400,3800)); }
          else d+=Math.sign(left)*mv;
          fAcc+=dt; if(fAcc>130){ fAcc=0; fi=(fi+1)%4; } if(state==='walk') show(WALK[fi]);
        }else if(state==='idle'){
          timer-=dt; blinkAt-=dt;
          if(blinkAt<0){ show('blink'); if(blinkAt<-140){ show('stand'); blinkAt=r(1500,3200); } }
          if(timer<=0 && !reduce) pick();
        }else if(state==='wave'){
          timer-=dt; waveT+=dt; show(Math.floor(waveT/220)%2?'wave2':'wave1');
          if(timer<=0) idle(r(1200,3000));
        }
        place();
      }
      requestAnimationFrame(step);
    }
    function begin(){
      build(); if(!segs.length) return;
      d=Math.min(total*.12,40); dir=1; place();
      el.classList.add('up','on');
      state='wave'; timer=1200; waveT=0; setTimeout(speak,250);
      requestAnimationFrame(step);
    }
    spr.addEventListener('mouseenter',()=>{ if(state!=='wave'){ state='wave'; timer=1100; waveT=0; speak(); } });
    let rT; const rebuild=()=>{ clearTimeout(rT); rT=setTimeout(()=>{ const f=total?d/total:0; build(); d=f*total; target=Math.max(0,Math.min(total,target)); place(); },80); };
    addEventListener('resize',rebuild);
    if('ResizeObserver' in window) new ResizeObserver(rebuild).observe(host);
    if('IntersectionObserver' in window) new IntersectionObserver(es=>{ visible=es[0].isIntersecting; last=0; }).observe(host);
    const go=()=>setTimeout(begin,reduce?200:+(me.dataset.delay||1300));
    if(document.readyState==='complete') go(); else addEventListener('load',go);
    return;
  }

  /* peek mode: she hides behind a word and pops up over it now and then */
  if(me.dataset.mode==='peek'){
    const pst=document.createElement('style');
    pst.textContent=`
    .ejw.pk{left:var(--x,40%);top:auto;bottom:calc(100% - var(--cap,.24em));--px:3px}
    .ejw.pk .body{transition:transform .42s cubic-bezier(.3,1.45,.5,1)}
    .ejw.pk .say{left:50%;transform:translate(-50%,4px)}
    .ejw.pk .say.on{transform:translate(-50%,0)}
    @media (max-width:700px){.ejw.pk{--px:2.4px}}`;
    document.head.appendChild(pst);
    el.classList.add('pk');
    const lines=(me.dataset.lines||'hi, I’m ella!').split('|').map(t=>t.trim()).filter(Boolean);
    const trig=document.querySelector(me.dataset.trigger||me.dataset.host);
    const r=(a,b)=>a+Math.random()*(b-a);
    let up=false,next=0,waveI=0,blinkI=0,li=0,first=true;
    const T=[]; const later=(f,ms)=>T.push(setTimeout(f,ms));
    function waveFor(ms){ clearInterval(waveI); let k=0; waveI=setInterval(()=>show(++k%2?'wave2':'wave1'),220); later(()=>{ clearInterval(waveI); show('stand'); },ms); }
    function blinks(){ clearInterval(blinkI); blinkI=setInterval(()=>{ if(Math.random()<.5){ show('blink'); setTimeout(()=>show('stand'),140); } },900); }
    function say(text,ms){ el.querySelector('.say').textContent=text; const sy=el.querySelector('.say'); sy.classList.add('on'); clearTimeout(sy._t); sy._t=setTimeout(()=>sy.classList.remove('on'),ms); }
    function pop(){
      clearTimeout(next); T.splice(0).forEach(clearTimeout);
      // pick a spot along the word and a direction to face
      // stay clear of the line above (data-clear), and never stick out more than half of her
      const hb=host.getBoundingClientRect(), w=el.offsetWidth, cl=me.dataset.clear&&document.querySelector(me.dataset.clear);
      let lo=0, hi=hb.width-w*.5;
      if(cl){ lo=Math.max(lo, cl.getBoundingClientRect().right-hb.left+6); }
      hi=Math.max(hi,lo);
      el.style.setProperty('--x', (first?hi-(hi-lo)*.3:r(lo,hi)).toFixed(1)+'px');
      el.classList.toggle('flip', !first && Math.random()<.4);
      el.classList.add('up'); up=true; blinks();
      if(first||Math.random()<.6){ later(()=>waveFor(1300),420); }
      if(first||Math.random()<.45){ later(()=>say(lines[li++%lines.length],2200),500); }
      first=false;
      later(()=>{ el.classList.remove('up'); up=false; clearInterval(blinkI); next=setTimeout(pop,r(3500,7500)); }, r(3200,4600));
    }
    if(reduce){ el.style.setProperty('--x','55%'); el.classList.add('up'); return; }
    if(trig) trig.addEventListener('mouseenter',()=>{ if(!up) pop(); });
    spr.addEventListener('mouseenter',()=>{ waveFor(1100); });
    const d=+(me.dataset.delay||1400);
    const go=()=>setTimeout(pop,d);
    if(document.readyState==='complete') go(); else addEventListener('load',go);
    return;
  }

  // walkable range: platforms that share the first platform's top edge
  let top=0,minX=0,maxX=0,gaps=[],W=40,H=50;
  // layout box relative to host, ignoring reveal transforms
  function box(e){
    let l=0,t=0,n=e;
    while(n&&n!==host){ l+=n.offsetLeft; t+=n.offsetTop; n=n.offsetParent; }
    if(n!==host){ const hr=host.getBoundingClientRect(),r=e.getBoundingClientRect(); return {left:r.left-hr.left,top:r.top-hr.top,right:r.right-hr.left,bottom:r.bottom-hr.top,width:r.width}; }
    return {left:l,top:t,right:l+e.offsetWidth,bottom:t+e.offsetHeight,width:e.offsetWidth};
  }
  function measure(){
    const els=sel.map(s=>document.querySelector(s)).filter(Boolean).map(box).filter(r=>r.width>0);
    if(!els.length) return false;
    const t0=els[0].top;
    const row=els.filter(r=>Math.abs(r.top-t0)<3).sort((a,b)=>a.left-b.left);
    W=el.offsetWidth;H=el.offsetHeight;
    top=t0-H;
    minX=row[0].left+22;
    maxX=row[row.length-1].right-W-22;
    gaps=[];
    for(let i=1;i<row.length;i++) gaps.push([row[i-1].right,row[i].left]);
    if(avoidSel){
      document.querySelectorAll(avoidSel).forEach(a=>{
        const r=box(a);
        if(!r.width||!(r.bottom>t0-H-160&&r.top<t0)) return;
        const mid=(row[0].left+row[row.length-1].right)/2;
        // element on the left: stay to its right; on the right: stay to its left (skip if it leaves too little room)
        if((r.left+r.right)/2<mid){ const v=r.right+56; if(maxX-v>=140) minX=Math.max(minX,v); }
        else { const v=r.left-W-16; if(v-minX>=140) maxX=Math.min(maxX,v); }
      });
    }
    return maxX>minX;
  }

  let x=0,dir=1,y=0,target=null,state='hidden',timer=0,last=0,fAcc=0,fi=0,visible=true,blinkAt=0;
  const SPEED=48, WALK=['walk1','stand','walk2','stand'];
  function place(){
    el.style.transform='translate('+x.toFixed(1)+'px,'+(top+y).toFixed(1)+'px)'; el.classList.toggle('flip',dir<0);
    // keep the speech bubble centred over her but inside the hero
    const bw=say.offsetWidth, hw=host.clientWidth;
    let l=x+W/2-bw/2; l=Math.max(4,Math.min(hw-bw-4,l));
    say.style.left=(l-x).toFixed(1)+'px';
  }
  const rnd=(a,b)=>a+Math.random()*(b-a);
  function pickTarget(){
    let t,tries=0;
    const inGap=v=>gaps.some(([a,b])=>v+W/2>a-W*.7&&v+W/2<b+W*.7);
    do{ t=rnd(minX,maxX); tries++; }while((Math.abs(t-x)<Math.min(140,(maxX-minX)*.35)||inGap(t))&&tries<30);
    if(inGap(t)) t=x;
    target=t; dir=t>x?1:-1; state='walk'; fi=0; fAcc=0;
    if(lines.length>1 && Math.random()<.3) speak(nextLine(),2600);
  }
  let hopN=0;
  function hop(){ state='hop'; timer=0; hopN=Math.random()<.4?2:1; show('stand'); }
  function idle(ms){ state='idle'; timer=ms; target=null; show('stand'); blinkAt=rnd(900,2200); }

  let waveT=0,greet=false;
  const lines=(me.dataset.lines||'hi, I’m ella!').split('|').map(t=>t.trim()).filter(Boolean);
  let li=0, quick=false;
  function speak(text,ms){
    say.textContent=text; say.classList.add('on'); place();
    clearTimeout(say._t); say._t=setTimeout(()=>say.classList.remove('on'),ms);
  }
  const nextLine=()=>{ const t=lines[li%lines.length]; li++; return t; };
  function wave(ms,text){
    state='wave'; timer=ms; waveT=0; fi=0;
    if(text) speak(typeof text==='string'?text:nextLine(), Math.max(ms+400,2200));
  }

  function step(t){
    const dt=Math.min(50,t-(last||t)); last=t;
    if(visible&&state!=='hidden'){
      if(state==='walk'){
        const d=target-x, mv=SPEED*dt/1000;
        if(Math.abs(d)<=mv){ x=target; y=0; const r=Math.random(); if(HOP&&r<.45) hop(); else r<.6?wave(1600):idle(rnd(HOP?1500:3000,HOP?4000:7000)); }
        else x+=Math.sign(d)*mv;
        // little hop over gaps between cards
        y=0; const cx=x+W/2;
        for(const [a,b] of gaps){ const pad=W*.55; if(cx>a-pad&&cx<b+pad){ const p=(cx-(a-pad))/((b+pad)-(a-pad)); y=-Math.sin(p*Math.PI)*10; } }
        fAcc+=dt; if(fAcc>120){ fAcc=0; fi=(fi+1)%4; } if(state==='walk') show(WALK[fi]);
      }else if(state==='idle'){
        timer-=dt; blinkAt-=dt;
        if(blinkAt<0){ show('blink'); if(blinkAt<-140){ show('stand'); blinkAt=rnd(1800,3600); } }
        if(timer<=0 && !reduce) pickTarget();
      }else if(state==='hop'){
        timer+=dt; const p=Math.min(1,timer/460);
        y=-Math.sin(p*Math.PI)*18; show(p>.15&&p<.85?'wave2':'stand');
        if(p>=1){ y=0; if(--hopN>0) timer=0; else idle(rnd(1200,3000)); }
      }else if(state==='wave'){
        timer-=dt; waveT+=dt;
        show(Math.floor(waveT/220)%2?'wave2':'wave1');
        if(timer<=0){ if(quick&&!reduce){ quick=false; idle(rnd(300,700)); } else if(greet&&!reduce){ greet=false; if(me.dataset.start==='right'){ target=minX+rnd(0,Math.min(60,(maxX-minX)*.1)); dir=-1; state='walk'; fi=0; fAcc=0; if(lines.length>1) setTimeout(()=>speak(nextLine(),2800),900); } else pickTarget(); } else idle(rnd(2500,5500)); }
      }
      place();
    }
    requestAnimationFrame(step);
  }

  function start(){
    if(!measure()){ return; }
    const fromRight=me.dataset.start==='right';
    if(fromRight){ x=reduce?maxX-20:maxX-Math.min(80,(maxX-minX)*.1); dir=-1; }
    else { x=reduce?minX+20:minX+Math.min(80,(maxX-minX)*.15); dir=1; }
    place();
    el.classList.add('up');
    state='entering';
    setTimeout(()=>{ wave(1100,true); greet=true; },reduce?0:550);
    requestAnimationFrame(step);
  }

  spr.addEventListener('click',e=>{ e.preventDefault(); e.stopPropagation(); quick=true; wave(1200,true); });
  spr.addEventListener('mouseenter',()=>{ if(state!=='wave'){ quick=true; wave(1100,true); } });

  let rT;
  addEventListener('resize',()=>{ clearTimeout(rT); rT=setTimeout(()=>{ if(measure()){ x=Math.max(minX,Math.min(maxX,x)); if(target!=null) target=Math.max(minX,Math.min(maxX,target)); place(); } },120); });
  if('ResizeObserver' in window){ new ResizeObserver(()=>{ clearTimeout(rT); rT=setTimeout(()=>{ if(measure()){ x=Math.max(minX,Math.min(maxX,x)); if(target!=null) target=Math.max(minX,Math.min(maxX,target)); place(); } },60); }).observe(host); }
  if('IntersectionObserver' in window){ new IntersectionObserver(es=>{ visible=es[0].isIntersecting; last=0; },{threshold:0}).observe(host); }
  document.addEventListener('visibilitychange',()=>{ last=0; });

  const delay=+(me.dataset.delay||1800);
  const go=()=>setTimeout(start,reduce?200:delay);
  if(document.readyState==='complete') go(); else addEventListener('load',go);
})();
