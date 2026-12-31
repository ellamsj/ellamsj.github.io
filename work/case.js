// Shared behaviour for case study pages: theme toggle, reveal on scroll.
(() => {
  const root = document.documentElement;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); io.unobserve(e.target); }
  }), { threshold: .12 });
  document.querySelectorAll('.rv').forEach(el => io.observe(el));
  // bars fill once they are well inside the viewport, so the motion is seen
  const bo = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('in'); bo.unobserve(e.target); }
  }), { threshold: .6, rootMargin: '0px 0px -8% 0px' });
  document.querySelectorAll('.bars').forEach(el => bo.observe(el));

  // Factor screen sequences: each figure steps through data-step states on a timeline.
  const timelines = {
    pseq: { end: 7, steps: [[250, 1], [1550, 2], [3000, 3], [3700, 4], [4400, 5], [5500, 6], [6500, 7]], click: 1250 },
    mseq: { end: 6, steps: [[900, 1], [1700, 2], [4000, 3], [6600, 4], [7600, 5], [8900, 6]], click: 8600 },
    kseq: { end: 5, steps: [[400, 1], [1600, 3], [2080, 4], [3900, 5]], click: 1320 },
    sseq: { end: 2, steps: [[360, 1], [4880, 2]], click: 0 }
  };
  document.querySelectorAll('.pseq, .mseq, .kseq, .sseq').forEach(seq => {
    const tl = timelines[['mseq', 'kseq', 'sseq'].find(k => seq.classList.contains(k)) || 'pseq'];
    const set = n => { seq.dataset.step = n; };
    if (reduce) { set(tl.end); seq.dataset.done = '1'; return; }
    let timers = [];
    const cursor = seq.querySelector('.cursor');
    const sp = parseFloat(seq.dataset.speed) || 1;
    const play = () => {
      timers.forEach(clearTimeout); timers = [];
      set(0); delete seq.dataset.done;
      tl.steps.forEach(([ms, n]) => timers.push(setTimeout(() => set(n), ms * sp)));
      timers.push(setTimeout(() => { seq.dataset.done = '1'; }, tl.steps[tl.steps.length - 1][0] + 1400));
      if (seq.dataset.loop) timers.push(setTimeout(play, tl.steps[tl.steps.length - 1][0] * sp + 3000));
      if (cursor) timers.push(setTimeout(() => cursor.animate([{ transform: 'scale(1)' }, { transform: 'scale(.8)' }, { transform: 'scale(1)' }], { duration: 300 }), tl.click));
    };
    const seen = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { play(); seen.unobserve(seq); }
    }), { threshold: .45 });
    seen.observe(seq);
    const rp = seq.querySelector('.preplay');
    if (rp) rp.addEventListener('click', play);
  });

  function applyTheme(t){ root.dataset.theme = t; try { localStorage.setItem('ej-theme', t); } catch (e) {} }
  const btn = document.getElementById('themeBtn');
  if (btn) btn.addEventListener('click', e => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    if (!document.startViewTransition || reduce) { applyTheme(next); return; }
    const cx = e.clientX, cy = e.clientY, r = Math.hypot(Math.max(cx, innerWidth - cx), Math.max(cy, innerHeight - cy));
    root.classList.add('theme-vt');
    const vt = document.startViewTransition(() => applyTheme(next));
    vt.finished.finally(() => root.classList.remove('theme-vt'));
    vt.ready.then(() => root.animate({ clipPath: [`circle(0px at ${cx}px ${cy}px)`, `circle(${r}px at ${cx}px ${cy}px)`] },
      { duration: 750, easing: 'cubic-bezier(.7,0,.2,1)', pseudoElement: '::view-transition-new(root)' }));
  });
})();

/* positioning map: draw a dashed arrow from "today" to "redesigned" */
(() => {
  document.querySelectorAll('.map .mlink').forEach(svg => {
    const map = svg.closest('.map'), a = map.querySelector('.pt.ghost'), b = map.querySelector('.pt.me'), ln = svg.querySelector('line');
    if (!a || !b || !ln) return;
    const draw = () => {
      const m = map.getBoundingClientRect(), r1 = a.getBoundingClientRect(), r2 = b.getBoundingClientRect();
      svg.setAttribute('viewBox', `0 0 ${m.width} ${m.height}`);
      const x1 = r1.right - m.left + 8, y1 = r1.top + r1.height / 2 - m.top;
      const x2 = r2.left - m.left - 8, y2 = r2.top + r2.height / 2 - m.top;
      ln.setAttribute('x1', x1); ln.setAttribute('y1', y1); ln.setAttribute('x2', x2); ln.setAttribute('y2', y2);
      svg.style.visibility = x2 - x1 > 24 ? 'visible' : 'hidden';
    };
    draw(); addEventListener('resize', draw); new ResizeObserver(draw).observe(map);
    map.addEventListener("transitionend", draw); document.fonts && document.fonts.ready.then(draw);
  });
})();

/* silent looping clips: play while on screen, pause when off. Reduced motion gets controls instead. */
(() => {
  const vids = document.querySelectorAll('video[data-auto]');
  if (!vids.length) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
    vids.forEach(v => { v.removeAttribute('loop'); v.controls = true; v.style.pointerEvents = 'auto'; });
    return;
  }
  const vo = new IntersectionObserver(es => es.forEach(e => {
    const v = e.target;
    if (e.isIntersecting) { v.muted = true; const p = v.play(); if (p) p.catch(() => {}); }
    else v.pause();
  }), { threshold: .35 });
  vids.forEach(v => { v.muted = true; vo.observe(v); });
})();

/* demo lightbox: click a clip to watch it large */
(() => {
  const box = document.querySelector('.mv-box');
  if (!box) return;
  const bv = box.querySelector('video'), cap = box.querySelector('.mv-cap');
  document.querySelectorAll('.mv').forEach(b => b.addEventListener('click', () => {
    const li = b.closest('li'), v = b.querySelector('video');
    bv.src = v.currentSrc || v.src; bv.currentTime = v.currentTime || 0;
    cap.innerHTML = '<b>' + li.querySelector('h3').textContent + '</b>' + li.querySelector('p').textContent;
    box.showModal(); const p = bv.play(); if (p) p.catch(() => {});
  }));
  const close = () => { bv.pause(); box.close(); };
  box.querySelector('.mv-close').addEventListener('click', close);
  box.addEventListener('click', e => { if (e.target === box) close(); });
  box.addEventListener('close', () => bv.pause());
})();

/* sideways tracks (.rfx): arrow buttons below the track, keep buttons in sync while scrolling */
(() => {
  document.querySelectorAll('.rfx').forEach(tr => {
    const bar = tr.nextElementSibling;
    if (!bar || !bar.classList.contains('rfx-nav')) return;
    const cards = [...tr.children], [prev, next] = bar.querySelectorAll('.rfx-b');
    const idx = () => {
      const left = tr.getBoundingClientRect().left;
      let best = 0, d = Infinity;
      cards.forEach((c, i) => { const x = Math.abs(c.getBoundingClientRect().left - left); if (x < d) { d = x; best = i; } });
      return best;
    };
    const sync = () => {
      const end = tr.scrollLeft + tr.clientWidth >= tr.scrollWidth - 4;
      prev.disabled = tr.scrollLeft < 4; next.disabled = end;
    };
    const go = d => {
      const i = Math.max(0, Math.min(cards.length - 1, idx() + d));
      tr.scrollTo({ left: cards[i].offsetLeft - cards[0].offsetLeft, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    prev.addEventListener('click', () => go(-1)); next.addEventListener('click', () => go(1));
    let t; tr.addEventListener('scroll', () => { cancelAnimationFrame(t); t = requestAnimationFrame(sync); }, { passive: true });
    addEventListener('resize', sync); sync();
  });
})();

/* Beli: Rating / Ranking tabs. Panels share one grid cell so the height never jumps; switching restarts that demo. */
(() => {
  document.querySelectorAll('.rr').forEach(rr => {
    const tabs = [...rr.querySelectorAll('.rr-t')];
    const show = (t, focus) => {
      tabs.forEach(b => {
        const on = b === t, p = document.getElementById(b.getAttribute('aria-controls'));
        b.classList.toggle('on', on); b.setAttribute('aria-selected', on); b.tabIndex = on ? 0 : -1;
        p.classList.toggle('on', on); p.setAttribute('aria-hidden', !on);
        if (on) { const r = p.querySelector('.preplay'); if (r) r.click(); }
      });
      if (focus) t.focus();
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => { if (!t.classList.contains('on')) show(t); });
      t.addEventListener('keydown', e => {
        if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
        e.preventDefault(); show(tabs[(i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length], true);
      });
    });
  });
})();
