// OpenVenn: scale the live prototype into each phone frame, and play the auto demo.
(() => {
  const frames = [...document.querySelectorAll('.mf-frame')];
  const fit = () => frames.forEach(f => { const s = f.parentElement.clientWidth / 393; f.style.transform = `scale(${s})`; });
  addEventListener('resize', fit); fit();
  if ('ResizeObserver' in window) { const ro = new ResizeObserver(fit); frames.forEach(f => ro.observe(f.parentElement)); }

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const demo = document.querySelector('.mf-frame[data-demo]');
  if (!demo || reduce) return;
  let visible = false;
  new IntersectionObserver(es => es.forEach(e => { visible = e.isIntersecting; }), { threshold: .3 }).observe(demo.closest('figure, .mb-phone'));
  const wait = ms => new Promise(r => setTimeout(r, ms));
  const until = async () => { while (!visible || document.hidden) await wait(400); };
  let run = 0;
  demo.addEventListener('load', async () => {
    const id = ++run, D = demo.contentDocument; if (!D) return;
    const q = s => D.querySelector(s);
    const click = s => { const el = q(s); if (el) el.click(); return !!el; };
    const step = async (ms) => { await wait(ms); await until(); if (id !== run) throw 0; };
    try {
      await step(1600); click('[data-a=signin]');
      await step(1300); click('[data-a=srcDone]');
      await step(1500);
      const inp = q('#homeAskIn'); if (!inp) return;
      for (const c of 'CSE 330 project check-in weekly') { inp.value += c; await step(55); }
      await step(600); q('form[data-f=homeAsk]').requestSubmit();
      await step(300); if (D.activeElement) D.activeElement.blur();
      await step(2200); click('[data-a=confirmAsk]');
      await step(5000); click('[data-a=proposeSheet]');
      await step(2200); click('[data-a=send]');
      await step(4600); click('[data-a=nudge]');
      await step(6500);
      demo.contentWindow.location.reload();
    } catch (e) { /* a newer run took over */ }
  });
})();

// Testing & refinement: pass each crop's shape to CSS so screens size to the window height.
document.querySelectorAll('.rf2 .rf2-v figure').forEach(f => { const c = f.querySelector('.crop'); if (c) f.style.setProperty('--ar', parseFloat(c.style.aspectRatio) || 1); });

// Restart: reload the live prototype from the beginning
document.querySelectorAll('.mf-restart').forEach(b => b.addEventListener('click', () => {
  const f = b.closest('.mf-live').querySelector('.mf-frame'); if (f) f.src = f.src;
}));
