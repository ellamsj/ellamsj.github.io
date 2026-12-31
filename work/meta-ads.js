// Meta Ads coded prototype. Rebuilt from the Figma screens as a working mini app.
(() => {
  const root = document.getElementById('proto');
  if (!root) return;
  const A = '../assets/meta-ads/proto/';
  const IMG = { ad: A + 'croissant-tray.jpg', story: A + 'croissant-pile.jpg', av: A + 'logo.svg' };
  // recent posts and the photo album (Unsplash, see assets/meta-ads/proto/CREDITS.txt); only the ad photo can be picked
  IMG.posts = ['latte-cup', 'croissant-case', 'bread-basket', 'latte-saucer', 'cafe-bright', 'iced-coffee'].map(n => A + n + '.jpg');
  IMG.album = [IMG.ad, ...['latte-four', 'latte-cup', 'croissant-plate', 'croissant-pile', 'cafe-warm', 'latte-saucer', 'bread-basket', 'cafe-bright', 'iced-coffee', 'croissant-case', 'latte-four'].map(n => A + n + '.jpg')];

  /* ---------- icons ---------- */
  const sv = (d, w = 20, sw = 1.8, c = 'currentColor') => `<svg width="${w}" height="${w}" viewBox="0 0 24 24" fill="none" stroke="${c}" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
  const I = {
    back: sv('<path d="M15 5l-7 7 7 7"/>', 24, 2.2),
    x: sv('<path d="M6 6l12 12M18 6L6 18"/>', 22, 2),
    chev: sv('<path d="M9 6l6 6-6 6"/>', 18, 2),
    down: sv('<path d="M6 9l6 6 6-6"/>', 20, 2),
    left: sv('<path d="M15 6l-6 6 6 6"/>', 20, 2),
    mega: sv('<path d="M4 10v4h3l6 4V6L7 10H4z"/><path d="M17 9.5a3.5 3.5 0 010 5M19.5 7a7 7 0 010 10"/>', 18, 1.6),
    heart: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 18, 1.6),
    chat: sv('<path d="M4 12a8 8 0 1114.9 4L20 20l-4-1.1A8 8 0 014 12z"/>', 18, 1.6),
    globe: sv('<circle cx="12" cy="12" r="8"/><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16"/>', 18, 1.6),
    plus: sv('<path d="M12 5v14M5 12h14"/>', 20, 2.2, '#1C1E21'),
    pin: '<svg width="18" height="18" viewBox="0 0 24 24"><path d="M12 22s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z" fill="#0866FF"/><circle cx="12" cy="10" r="2.6" fill="#fff"/></svg>',
    search: sv('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', 18, 2, '#0866FF'),
    srchg: sv('<circle cx="11" cy="11" r="6"/><path d="M20 20l-4.5-4.5"/>', 16, 2, '#65676B'),
    rm: sv('<path d="M8 8l8 8M16 8l-8 8"/>', 12, 2.6),
    venn: '<svg width="30" height="22" viewBox="0 0 30 22"><circle cx="11" cy="11" r="8.5" fill="#B9DAFF" stroke="#0866FF" stroke-width="1.6"/><circle cx="19" cy="11" r="8.5" fill="#B9DAFF" fill-opacity=".7" stroke="#0866FF" stroke-width="1.6"/></svg>',
    ppl: sv('<circle cx="9" cy="9" r="3"/><path d="M3.5 19c.6-3 2.8-4.5 5.5-4.5s4.9 1.5 5.5 4.5"/><circle cx="16.5" cy="8" r="2.4"/><path d="M16 13.2c2.4 0 4 1.3 4.5 3.8"/>', 22, 1.6, '#0866FF'),
    cal: sv('<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M4 10h16M9 3v4M15 3v4"/>', 20, 1.7),
    shield: sv('<path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z"/><path d="M9 12l2 2 4-4"/>', 18, 1.8, '#1E7E34'),
    spark: '<svg width="18" height="18" viewBox="0 0 24 24" fill="#0866FF"><path d="M10 2l1.8 5.7L17.5 9.5l-5.7 1.8L10 17l-1.8-5.7L2.5 9.5l5.7-1.8z"/><path d="M18 13l.9 2.6 2.6.9-2.6.9L18 20l-.9-2.6-2.6-.9 2.6-.9z"/></svg>',
    check: sv('<circle cx="12" cy="12" r="9"/><path d="M8 12.5l2.5 2.5L16 9.5"/>', 22, 1.8, '#1E7E34'),
    eye: sv('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="3"/>', 14, 2, '#fff'),
    like: sv('<path d="M7 11v9H4v-9h3zM7 11l4-7c1.5 0 2.5 1 2.2 2.6L12.6 10H19a2 2 0 012 2.3l-1.2 6A2 2 0 0117.8 20H7"/>', 22, 1.6),
    share: sv('<path d="M14 5l7 7-7 7M21 12H10a7 7 0 00-7 7"/>', 22, 1.6),
    send: sv('<path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z"/>', 14, 1.8),
    save: sv('<path d="M6 3h12v18l-6-4-6 4z"/>', 14, 1.8),
    dots: '<svg width="20" height="20" viewBox="0 0 24 24" fill="#1C1E21"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>',
    menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>', 24, 2),
    msgr: '<svg width="26" height="26" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10" fill="#1C1E21"/><path d="M6.5 14.5l3.5-3.7 2.2 2 3.3-3.6-3.5 3.8-2.2-2z" fill="#fff" stroke="#fff" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    tick: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 26, 2.6, '#fff'),
    ckw: sv('<path d="M5 12.5l4.5 4.5L19 7.5"/>', 14, 3, '#fff'),
    hrt: sv('<path d="M12 20s-7-4.4-7-10a4 4 0 017-2.6A4 4 0 0119 10c0 5.6-7 10-7 10z"/>', 13, 2),
    cmt: sv('<path d="M4 12a8 8 0 1114.9 4L20 20l-4-1.1A8 8 0 014 12z"/>', 13, 2),
    up: sv('<path d="M6 15l6-6 6 6"/>', 18, 2.4, '#fff'),
  };

  const rs = (svg, n) => svg.replace(/width="\d+" height="\d+"/, `width="${n}" height="${n}"`);
  /* ---------- state ---------- */
  const fresh = () => ({
    goal: 'reach', fShow: { fb: 0, ig: 0 }, inq: null, inqCh: 'Messenger', sell: null, url: '',
    tab: 'new', media: 0, albSel: false, headline: '', text: '', post: 0,
    radius: 3, ages: ['18-24', '25-34'], genderOn: false, genders: ['Female', 'Male'],
    interests: ['Local food', 'Baking', 'Brunch'], sugg: ['Wellness', 'Coffee', 'Photography'], q: '',
    budget: 35, dur: 7, dates: false, start: new Date(2026, 9, 9), end: new Date(2026, 9, 16), pick: 'start', calM: 9,
    adv: false, when: 'Weekends', cpr: '',
    pl: { igFeed: 1, igStories: 1, igReels: 1, fbFeed: 1, fbStories: 1, fbMarket: 1, threads: 1, messenger: 1 },
    special: 'no', ai: false, auto: false,
  });
  let S = fresh();
  const AGES = ['18-24', '25-34', '35-44', '45-64', '65+'];
  const DURS = [[3, '3 days'], [7, '1 week'], [14, '2 weeks'], [30, '1 month']];
  const WD = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const MO = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const MOL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
  const money = n => '$' + n.toFixed(2);
  const k = n => n >= 1000 ? (n / 1000).toFixed(n < 10000 ? 1 : 0).replace(/\.0$/, '') + 'K' : String(Math.round(n / 10) * 10);
  const fmtD = d => `${WD[d.getDay()]}, ${MO[d.getMonth()]} ${d.getDate()}`;
  const days = () => S.dates ? (S.end ? Math.max(1, Math.round((S.end - S.start) / 864e5)) : 1) : S.dur;
  const endDate = () => S.dates ? S.end : new Date(S.start.getTime() + S.dur * 864e5);
  const perDay = () => S.budget / days();
  const people = () => {
    const ageF = Math.max(S.ages.length, 1) / 2;
    const gF = S.genderOn ? Math.max(S.genders.length, 1) / 3 : 1;
    const iF = 1 + .18 * (S.interests.length - 3);
    return Math.pow(S.radius, 1.6) * 1400 * ageF * gF * Math.max(iF, .4);
  };
  const fit = () => { const p = people(); return p < 3000 ? 'narrow' : p > 15000 ? 'broad' : 'good'; };
  const adImg = () => S.tab === 'recent' ? IMG.posts[S.post] : IMG.ad;
  const stImg = () => S.tab === 'recent' ? IMG.posts[S.post] : IMG.story;
  const plOn = () => Object.values(S.pl).filter(Boolean).length;

  /* ---------- shell ---------- */
  const scr = root.querySelector('.pr-screen');
  scr.innerHTML = `<div class="mp"><div class="mp-sb"><span>9:41</span><span class="ic">
    <svg width="18" height="12" viewBox="0 0 18 12" fill="#1C1E21"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12" fill="#1C1E21"><path d="M8 2.5c2.3 0 4.4.9 6 2.4l1.2-1.3A10.4 10.4 0 008 .7 10.4 10.4 0 00.8 3.6L2 4.9a8.6 8.6 0 016-2.4zm0 3.6c1.3 0 2.5.5 3.4 1.3l1.2-1.3A6.7 6.7 0 008 4.3c-1.8 0-3.4.7-4.6 1.8l1.2 1.3c.9-.8 2.1-1.3 3.4-1.3zM8 9.8l1.8-1.9a2.6 2.6 0 00-3.6 0z"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="#1C1E21" opacity=".4"/><rect x="2" y="2" width="20" height="9" rx="2" fill="#1C1E21"/><path d="M25 4.5v4c.8-.3 1.3-1.1 1.3-2s-.5-1.7-1.3-2z" fill="#1C1E21" opacity=".4"/></svg>
    </span></div><div class="mp-stage"></div><div class="mp-ov"><div class="mp-scrim"></div><div class="mp-sheet"><div class="mp-grab"></div><div class="mp-sbody"></div></div></div></div>`;
  const app = scr.querySelector('.mp');
  const stage = app.querySelector('.mp-stage');
  const ov = app.querySelector('.mp-ov');
  const sheet = ov.querySelector('.mp-sheet');
  const sbody = ov.querySelector('.mp-sbody');
  const fitScale = () => { app.style.transform = `scale(${scr.clientWidth / 393})`; };
  new ResizeObserver(fitScale).observe(scr); fitScale();

  /* ---------- in-place DOM patching (no flicker, CSS transitions keep running) ---------- */
  const syncAttrs = (a, b) => {
    for (const { name } of [...a.attributes]) if (!b.hasAttribute(name)) a.removeAttribute(name);
    for (const { name, value } of [...b.attributes]) if (a.getAttribute(name) !== value) a.setAttribute(name, value);
  };
  const morph = (a, b) => {
    if (a.nodeType !== b.nodeType || a.nodeName !== b.nodeName || (a.dataset && a.dataset.key !== b.dataset.key)) { a.replaceWith(b); return; }
    if (a.nodeType === 3) { if (a.nodeValue !== b.nodeValue) a.nodeValue = b.nodeValue; return; }
    if (a.nodeType !== 1) return;
    syncAttrs(a, b);
    if (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA') {
      const v = a.tagName === 'TEXTAREA' ? b.textContent : (b.getAttribute('value') || '');
      if (document.activeElement !== a && a.value !== v && a.type !== 'range') a.value = v;
      if (a.type === 'range' && document.activeElement !== a) a.value = b.getAttribute('value');
      return;
    }
    morphKids(a, b);
  };
  const morphKids = (a, b) => {
    const bk = [...b.childNodes];
    const keyed = new Map();
    [...a.childNodes].forEach(n => { if (n.nodeType === 1 && n.dataset.key) keyed.set(n.dataset.key, n); });
    let i = 0;
    for (const nb of bk) {
      let na = a.childNodes[i];
      const key = nb.nodeType === 1 && nb.dataset.key;
      if (key && keyed.has(key) && keyed.get(key) !== na) { na = keyed.get(key); a.insertBefore(na, a.childNodes[i] || null); }
      if (!na) a.appendChild(nb);
      else if (key && na.dataset?.key !== key) a.insertBefore(nb, na);
      else morph(na, nb);
      i++;
    }
    while (a.childNodes.length > bk.length) a.lastChild.remove();
  };
  const patch = (el, html) => { const t = document.createElement('div'); t.innerHTML = html; morphKids(el, t); };

  /* ---------- screen templates ---------- */
  const head = (title, step) => `<div class="mp-hd"><div class="mp-nav"><button class="mp-back" data-a="back" aria-label="Back">${I.back}</button><div class="t">${title}</div><span></span></div>
    <div class="mp-prog">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= step ? 'on' : ''}"></i>`).join('')}</div><div class="mp-stp">Step ${step} of 6</div></div>`;
  const foot = (label = 'Next', act = 'next', cls = '') => `<div class="mp-ft ${cls}"><button class="mp-btn" data-a="${act}">${label}</button></div>`;
  const radio = on => `<span class="mp-radio ${on ? 'on' : ''}"></span>`;
  const opt = (on, act, b, s) => `<button class="mp-opt ${on ? 'on' : ''}" data-a="${act}">${radio(on)}<span><b>${b}</b><small>${s}</small></span></button>`;
  const seg = (list, isOn, act) => `<div class="mp-seg">${list.map(v => `<button class="${isOn(v) ? 'on' : ''}" data-a="${act}" data-v="${v}">${v}</button>`).join('')}</div>`;

  const T = {};
  T.goal = () => {
    const card = (id, ic, t, d, tag, more = '') => `<div class="mp-card ${S.goal === id ? 'on' : ''}" data-g="${id}"><button class="top" data-a="goal" data-v="${id}">
      <span class="mp-gi">${ic}</span><span><span class="tt">${t}</span><span class="ds" style="display:block">${d}</span><span class="mp-tag">${tag}</span></span>${radio(S.goal === id)}</button>
      ${more ? `<div class="mp-more"><div><div class="in">${more}</div></div></div>` : ''}</div>`;
    const fol = `<div class="mp-q">Show it on</div>${seg(['Facebook', 'Instagram'], v => S.fShow[v === 'Facebook' ? 'fb' : 'ig'], 'fshow')}
      <div class="mp-note">Builds your audience. Won’t directly bring in orders. For that, try <b>Get Inquiries or Sell or book online.</b></div>`;
    const inq = `<div class="mp-q">What do you want to grow?</div>
      ${opt(S.inq === 'msg', 'inq" data-v="msg', 'More Messages', 'Opens a chat with your business')}
      ${opt(S.inq === 'call', 'inq" data-v="call', 'Call You', 'One tap dials #')}
      ${opt(S.inq === 'form', 'inq" data-v="form', 'Fill Out a Quick Form', 'Link to the form')}
      ${S.inq === 'msg' ? `<div class="mp-q" style="margin-top:12px">Show it on</div>${seg(['Messenger', 'DM', 'WhatsApp'], v => S.inqCh === v, 'inqch')}` : ''}`;
    const sell = `<div class="mp-q">Where do they buy or book?</div>
      ${opt(S.sell === 'site', 'sell" data-v="site', 'My Own Website', 'Your shop or booking page')}
      ${opt(S.sell === 'app', 'sell" data-v="app', 'A Link from Another App', 'Square, DoorDash, Linktree')}
      ${S.sell ? `<div class="mp-lab">${S.sell === 'site' ? 'Website Address' : 'Link Address'}</div><input class="mp-in" data-in="url" value="${S.url}" placeholder="${S.sell === 'site' ? 'www.yourbusines.com' : 'square.site/yourshop'}">` : ''}`;
    return `${head('Create ad', 1)}<div class="mp-body">
      <div class="mp-h1">Set the goal of your ad</div><div class="mp-sub">Pick one goal.<br>You can change it anytime before publishing</div>
      <div class="mp-cap">Get noticed</div>
      ${card('reach', I.mega, 'Reach People Nearby', 'Show your business to as many local people as possible', 'Awareness')}
      ${card('followers', I.heart, 'Grow your followers', 'Boost a post you’ve shared, or grow your followers', 'Engagement', fol)}
      <div class="mp-cap">Get customer to act</div>
      ${card('inquiries', I.chat, 'Get inquiries', 'Messages, calls or sign-ups from interested customers', 'Leads - Messages', inq)}
      ${card('sell', I.globe, 'Sell or book online', 'Send people to your website, booking link or Instagram profile', 'Traffic', sell)}
      </div>${foot()}`;
  };
  T.media = () => {
    const newAd = `<div class="mp-h2" style="margin-top:20px">1. Media ${Math.max(S.media, 1)}/5</div><div class="mp-help">Select multiple images or videos to create a carousel.</div>
      ${S.media ? `<div class="mp-thumbs"><div class="mp-th" data-key="m0"><img src="${IMG.ad}" alt=""><button class="rm" data-a="rmmedia" aria-label="Remove">${I.rm.replace('currentColor', '#fff')}</button></div>
        <button class="mp-th add" data-key="madd" data-a="addmedia" aria-label="Add media"><span class="mp-plus" style="margin:0">${I.plus}</span></button></div>`
      : `<button class="mp-drop" data-a="addmedia"><span class="mp-plus">${I.plus}</span><b>Add media</b><small>Multiple images or videos help keep your audience engaged.</small></button>`}
      <div class="mp-h2">2. Headline</div><input class="mp-in" data-in="headline" maxlength="25" value="${S.headline}" placeholder="Write here"><div class="mp-cnt" data-k="hcount">${S.headline.length}/25 characters</div>
      <div class="mp-h2" style="margin-top:14px">3. Write your ad text</div><textarea class="mp-in" data-in="text" placeholder="Write here">${S.text}</textarea>`;
    const STATS = [[140, 20], [96, 12], [212, 31], [58, 7], [173, 24], [81, 9]];
    const recent = `<div class="mp-posts">${IMG.posts.map((src, i) => `<button class="mp-post img ${S.post === i ? 'on' : ''}" data-a="post" data-v="${i}"><img src="${src}" alt=""><span class="ck">${I.ckw}</span><span class="st"><span>${I.hrt}${STATS[i][0]}</span><span>${I.cmt}${STATS[i][1]}</span></span></button>`).join('')}</div>`;
    return `${head('Promote Ad', 2)}<div class="mp-body">
      <div class="mp-h1">What do you want to promote?</div><div class="mp-sub">Choose what kind of ad to create</div>
      <div class="mp-tabs"><button class="${S.tab === 'recent' ? 'on' : ''}" data-a="tab" data-v="recent">Recent Posts</button><button class="${S.tab === 'new' ? 'on' : ''}" data-a="tab" data-v="new">New Ad</button></div>
      ${S.tab === 'new' ? newAd : recent}</div>${foot()}`;
  };
  const meter = () => {
    const f = fit(), p = people();
    const pos = Math.min(96, Math.max(4, (Math.log(p) - Math.log(800)) / (Math.log(60000) - Math.log(800)) * 100));
    const t = { narrow: 'Audience may be too narrow', good: 'Good fit for a local business', broad: 'Audience is getting too broad' }[f];
    const h = { narrow: 'Try a wider distance or add an interest.', good: '', broad: 'Try a shorter distance or remove an interest.' }[f];
    return { t, h, pos, pp: '~' + k(p) + ' people' };
  };
  T.audience = () => {
    const m = meter();
    return `${head('Audience', 3)}<div class="mp-body">
      <div class="mp-h1">Who should see your ad?</div><div class="mp-sub">Start near your store. You can widen it anytime.</div>
      <div class="mp-h2">Location</div><div class="mp-loc">${I.pin}<span style="flex:1">6200 Delmar Blvd, St. Louis</span>${I.srchg}</div>
      <div class="mp-map"><i class="cir" data-k="cir"></i><i class="dot"></i></div>
      <div class="mp-rng"><span>Within</span><b data-k="radius">${S.radius} miles</b></div>
      <input type="range" min="1" max="15" step="1" value="${S.radius}" data-in="radius" aria-label="Distance">
      <div class="mp-h2">Age</div><div class="mp-ages">${AGES.map(a => `<button class="mp-chip ${S.ages.includes(a) ? 'on' : ''}" data-a="age" data-v="${a}">${a}</button>`).join('')}</div>
      <div class="mp-row" style="margin-top:26px"><div class="l"><b>Specify Gender</b><small>${S.genderOn ? 'Will target the genders you pick' : 'defaulted to all genders'}</small></div><button class="mp-tg ${S.genderOn ? 'on' : ''}" data-a="gender" aria-label="Specify gender"></button></div>
      ${S.genderOn ? `<div class="mp-chips" style="margin-top:12px">${['Female', 'Male', 'Other'].map(g => `<button class="mp-chip ${S.genders.includes(g) ? 'on' : ''}" data-a="gpick" data-v="${g}">${g}</button>`).join('')}</div>` : ''}
      <div class="mp-h2">Interests</div><div class="mp-int"><div class="mp-srch">${I.search}<input data-in="q" placeholder="search interest" value="${S.q}" enterkeyhint="done"></div>
      <div class="mp-chips">${S.interests.map(t => `<span class="mp-ic" data-key="i-${t}">${t}<button data-a="rmint" data-v="${t}" aria-label="Remove ${t}"><i>${I.rm}</i></button></span>`).join('')}
      ${S.sugg.filter(t => !S.interests.includes(t)).map(t => `<button class="mp-ic sg" data-key="s-${t}" data-a="addint" data-v="${t}">+ ${t}</button>`).join('')}</div></div>
      <div class="mp-info">${I.venn}<div><b>Each interest you add reaches more people.</b><small>Your ad can show to anyone who matches at least one of them.</small></div></div>
      <div class="mp-meter"><b data-k="mt">${m.t}</b><div class="pp" data-k="pp">${m.pp}</div><div class="mp-bar"><i data-k="mk" style="left:${m.pos}%"></i></div>
      <div class="mp-bl"><span>Too narrow</span><span>Just right</span><span>Too broad</span></div><div class="mp-hint" data-k="mh" ${m.h ? '' : 'hidden'}>${m.h}</div></div>
      </div>${foot()}`;
  };
  const cal = () => {
    const y = 2026, mo = S.calM, first = new Date(y, mo, 1).getDay(), n = new Date(y, mo + 1, 0).getDate();
    const today = new Date(2026, 9, 9);
    let cells = '';
    for (let i = 0; i < first; i++) cells += '<span></span>';
    for (let d = 1; d <= n; d++) {
      const dt = new Date(y, mo, d), t = +dt;
      const cls = [t === +S.start ? 's' : '', S.end && t === +S.end ? 'e' : '', S.end && t > +S.start && t < +S.end ? 'in' : '', t < +today ? 'past' : ''].join(' ');
      cells += `<button class="d ${cls}" ${t < +today ? 'disabled' : `data-a="day" data-v="${t}"`}><span>${d}</span></button>`;
    }
    return `<div class="mp-cal"><div class="mh"><button data-a="calm" data-v="-1" aria-label="Previous month" ${mo <= 9 ? 'style="opacity:.3" disabled' : ''}>${I.left}</button>${MOL[mo]} ${y}<button data-a="calm" data-v="1" aria-label="Next month" ${mo >= 11 ? 'style="opacity:.3" disabled' : ''}>${I.chev}</button></div>
      <div class="g">${['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(w => `<span class="wd">${w}</span>`).join('')}${cells}</div></div>`;
  };
  const spendMeta = () => `${money(perDay())}/day × ${days()} days${S.dates ? '' : ' · Ends ' + fmtD(endDate())}`;
  const reach = () => { const d = perDay(); return `${k(d * 70)}–${k(d * 180)}`; };
  T.budget = () => {
    const whenTip = { Weekdays: 'We’ll show your ad more Mon–Fri, when people plan errands and lunch.', Weekends: 'We’ll show your ad more Thu–Sat, when people plan weekend trips.', Anytime: 'We’ll spread your ad evenly across the week.' }[S.when];
    const dur = S.dates
      ? `<div class="mp-dhd mp-h2"><span>When should it run?</span><button data-a="preset">Use a preset</button></div>
         <div class="mp-dfs"><button class="mp-df ${S.pick === 'start' ? 'on' : ''}" data-a="pick" data-v="start"><span><small>Starts</small><b>${fmtD(S.start)}</b></span>${I.cal}</button>
         <button class="mp-df ${S.pick === 'end' ? 'on' : ''}" data-a="pick" data-v="end"><span><small>Ends</small><b>${S.end ? fmtD(S.end) : 'Pick a day'}</b></span>${I.cal}</button></div>${cal()}`
      : `<div class="mp-h2">How long should it run?</div><div class="mp-durs">${DURS.map(([d, l]) => `<button class="mp-chip ${S.dur === d ? 'on' : ''}" data-a="dur" data-v="${d}">${l}</button>`).join('')}</div>
         <button class="mp-link" data-a="dates"><span>${I.cal}Choose specific dates</span>${I.chev}</button>`;
    return `${head('Budget', 4)}<div class="mp-body">
      <div class="mp-h1">How much and how long?</div><div class="mp-sub">You can change your budget or stop your ad anytime.</div>
      <div class="mp-h2">Total budget</div><div class="mp-box"><div class="mp-amt"><span data-k="amt">${money(S.budget)}</span> <small>USD</small></div><div class="mp-pd" data-k="pd">About ${money(perDay())} a day</div>
      <input type="range" min="1" max="100" step="1" value="${S.budget}" data-in="budget" aria-label="Total budget"><div class="mp-mm"><span>$1</span><span>$100</span></div>
      <div class="mp-est">${I.ppl}<div><small>Estimated reach</small><b data-k="reach">${reach()} people near you per day</b></div></div></div>
      ${dur}
      <div class="mp-spend"><div class="r"><span>You’ll spend at most</span><span data-k="amt2">${money(S.budget)}</span></div><div class="m" data-k="sm">${spendMeta()}</div>
      <div class="ok">${I.shield}<span>You’re only charged while your ad runs. Stop anytime.</span></div></div>
      <div class="mp-acc ${S.adv ? 'on' : ''}"><button data-a="adv">Advanced settings ${I.down}</button><div class="mp-bd"><div><div class="pad">
        <div class="it"><b>When do customers usually come?</b><small>We’ll spend more of your budget on these days.</small>${seg(['Weekdays', 'Weekends', 'Anytime'], v => S.when === v, 'when')}<div class="mp-spark">${I.spark}<span>${whenTip}</span></div></div>
        <div class="it mp-lr"><div class="l"><b>Bid strategy</b><small>Get the most results for your budget</small></div><span class="v">Highest volume ${I.chev}</span></div>
        <div class="it"><b>Cost per result goal (optional)</b><small>Tell Meta the average amount you’d like to pay for each result.</small><label class="mp-cur">$<input data-in="cpr" inputmode="decimal" placeholder="No goal set" value="${S.cpr}">USD</label></div>
        <div class="it mp-lr"><div class="l"><b>Account spending limit</b><small>Set a maximum for all of your ads combined</small></div><span class="v">None ${I.chev}</span></div>
      </div></div></div></div>
      </div>${foot()}`;
  };
  const PV = [
    ['ig-feed', 'Instagram Feed', 'igFeed'], ['fb-feed', 'Facebook Feed', 'fbFeed'],
    ['ig-story', 'IG Story', 'igStories'], ['ig-reel', 'IG Reel', 'igReels'], ['fb-story', 'FB Story', 'fbStories'], ['fb-reel', 'FB Reel', 'fbStories'],
  ];
  T.preview = () => {
    const feed = ([id, l, key]) => `<div class="mp-pv ${S.pl[key] ? '' : 'off'}"><span class="lb">${l}</span><button class="fr" data-a="pltog" data-v="${key}" aria-label="Turn ${l} on or off">
      <span class="mp-off">Off</span><span class="mp-onb">${I.ckw}</span><span class="fh"><img src="${IMG.av}" alt="">GreenStead</span>${id === 'fb-feed' ? '<span class="sk"></span><span class="sk" style="width:60%"></span>' : ''}<img class="ph" src="${adImg()}" alt="">
      <span class="mp-pvf">${id === 'fb-feed' ? rs(I.like, 14) + rs(I.chat, 14) + rs(I.share, 14) : `<span style="display:flex;gap:6px">${I.hrt}${I.cmt}${I.send}</span>${I.save}`}</span></button>
      <button class="mp-eye" data-a="pv" data-v="${id}">${I.eye}Preview</button></div>`;
    const story = ([id, l, key]) => `<div class="mp-pv st ${S.pl[key] ? '' : 'off'}"><span class="lb">${l}</span><button class="fr" data-a="pltog" data-v="${key}" aria-label="Turn ${l} on or off">
      <img class="bg" src="${stImg()}" alt=""><span class="bar"></span><span class="mp-who"><img src="${IMG.av}" alt=""><i></i></span><span class="mp-off">Off</span><span class="mp-onb">${I.ckw}</span></button>
      <button class="mp-eye" data-a="pv" data-v="${id}">${I.eye}Preview</button></div>`;
    return `${head('Preview Ad', 5)}<div class="mp-body">
      <div class="mp-h1">Preview and choose placements</div><div class="mp-sub">Tap a preview to turn it on or off</div>
      <div class="mp-green">${I.check}<div><b>Same ${money(S.budget).replace('.00', '')} budget, shown in every placement.</b><small>Adding Facebook or Instagram placements never costs extra.</small><button data-a="placements">Edit placements ${I.chev}</button></div></div>
      <div class="mp-sh">Feeds <small>· Vertical 4:5</small></div><div class="mp-feeds">${PV.slice(0, 2).map(feed).join('')}</div>
      <div class="mp-sh">Stories and Reels <small>· Vertical 9:16</small></div><div class="mp-stories">${PV.slice(2).map(story).join('')}</div>
      </div>${foot()}`;
  };
  const goalName = () => ({ reach: 'Reach people nearby', followers: 'Grow your followers', inquiries: { msg: 'Get more messages', call: 'Get more calls', form: 'Get quick form sign-ups' }[S.inq] || 'Get inquiries', sell: S.sell === 'app' ? 'Get link clicks' : 'Get website visits' }[S.goal]);
  const adText = () => S.text.trim() || 'Come visit Green Stead in Saint Louis. We often delicious baked bread and cakes...';
  const ageRange = () => {
    if (!S.ages.length) return 'all ages';
    const idx = S.ages.map(a => AGES.indexOf(a)).sort((a, b) => a - b);
    const lo = AGES[idx[0]].split('-')[0], hiA = AGES[idx[idx.length - 1]];
    return 'ages ' + (hiA === '65+' ? (lo === '65+' ? '65+' : lo + '+') : lo + '–' + hiA.split('-')[1]);
  };
  T.review = () => {
    const n = S.media || 1;
    const creation = S.tab === 'recent' ? 'Promoting a recent post' : [`${n} image${n > 1 ? 's' : ''}`, S.headline && 'headline', S.text && 'ad text'].filter(Boolean).join(', ').replace(/, ([^,]*)$/, ' and $1') + ' added';
    const row = (l, v, step) => `<div class="mp-rr"><div><small>${l}</small><b>${v}</b></div><button data-a="edit" data-v="${step}">Edit</button></div>`;
    const d = perDay();
    return `${head('Review and Publish', 6)}<div class="mp-body">
      <div class="mp-rc"><div class="hd"><b>Ad preview</b><button data-a="pv" data-v="fb-feed">Other Previews ${rs(I.down, 14)}</button></div>
        <div class="mp-ph" style="padding:12px 12px 8px"><img src="${IMG.av}" alt=""><div style="flex:1"><b>GreenStead</b><small>Sponsored · 🌐</small></div>${I.dots}</div>
        <div class="mp-ptx" style="padding:0 12px 10px">${adText()}</div><img class="mp-pimg" style="aspect-ratio:1.9" src="${adImg()}" alt="">
        <div class="fine">Ad rendering and interaction may vary based on device, format and other factors.</div></div>
      <div class="mp-rc">${row('Goal', goalName(), 'goal')}${row('Ad creation', creation, 'media')}${row('Audience', `${S.radius} mile radius, ${ageRange()}`, 'audience')}
        ${row('Budget and duration', `Total Budget ${money(S.budget)} · ${days()} days`, 'budget')}${row('Platforms', plOn() === 8 ? 'Automatic: Facebook and Instagram' : `Custom: ${plOn()} of 8 placements`, 'preview')}</div>
      <div class="mp-rc mp-rp"><b>Estimated daily results</b><div class="mp-kv"><span>Impressions</span><span>${k(d * 520)}–${k(d * 1020)}</span></div><small>How many times your ad may be shown each day.</small></div>
      <div class="mp-rc mp-rp"><b>Required details</b><div style="font-size:16px;line-height:1.35">Is this ad about housing, jobs, credit, social issues, or elections?</div>
        <div class="mp-yn"><button class="${S.special === 'yes' ? 'on' : ''}" data-a="special" data-v="yes">${radio(S.special === 'yes')}Yes</button><button class="${S.special === 'no' ? 'on' : ''}" data-a="special" data-v="no">${radio(S.special === 'no')}No</button></div>
        <button class="mp-ck" data-a="ai"><span class="mp-box2 ${S.ai ? 'on' : ''}">${S.ai ? I.ckw : ''}</span><span>This ad includes media created or edited by AI</span></button></div>
      <div class="mp-rc acc ${S.auto ? 'on' : ''}"><button data-a="auto">Settings applied automatically ${I.down}</button><div class="mp-bd"><div><div class="mp-rp" style="padding-top:0">
        <div class="mp-kv"><span>Placements</span><span>${plOn() === 8 ? 'Advantage+' : 'Manual'}</span></div><div class="mp-kv"><span>Bid strategy</span><span>Highest volume</span></div><div class="mp-kv"><span>Busiest days</span><span>${S.when}</span></div></div></div></div></div>
      <div class="mp-rc mp-rp"><b style="margin-bottom:2px">Payment summary</b><small>Your ad will run for ${days()} days.</small>
        <div class="mp-kv" style="margin-top:10px"><span>Budget</span><span>${money(S.budget)} USD</span></div><div class="mp-kv" style="border-top:1px solid #CED0D4"><span>Daily average</span><span>${money(d)} USD</span></div></div>
      </div>${foot('Publish ad', 'publish', 'line')}`;
  };
  T.done = () => `<div class="mp-hd" style="padding-bottom:0"><div class="mp-nav"><span></span><div class="t">Ad Submitted</div><button class="mp-x" data-a="restart" aria-label="Close">${I.x}</button></div></div>
    <div class="mp-done"><span class="mp-ok">${I.tick}</span><b>Your ad is in review</b><small>This usually takes less than 24 hours.<br>We’ll notify you on Facebook and Instagram when it starts running.</small><u>View Your Past Ads</u></div>
    <div class="mp-ft"><button class="mp-btn" data-a="restart">Done</button><button class="mp-btn mp-alt" data-a="restart">Create another ad</button></div>`;

  /* ---------- sheets ---------- */
  const SH = {};
  SH.placements = () => {
    const tg = (key, l) => `<button class="ro" data-a="pl" data-v="${key}">${l}<span class="mp-tg lt ${S.pl[key] ? 'on' : ''}"></span></button>`;
    const n = plOn(), d = perDay(), f = n / 8;
    const warn = n === 8 ? `<div class="mp-warn g">${I.ppl.replace('#0866FF', '#1E5631')}<span>All placements on. Reach ${reach()} people per day for ${money(S.budget).replace('.00', '')}.</span></div>`
      : `<div class="mp-warn y">${I.ppl.replace('#0866FF', '#5C4A12')}<span>Reach drops to ${k(d * 70 * f)}–${k(d * 180 * f)} people. Your budget stays ${money(S.budget).replace('.00', '')}.</span></div>`;
    return `<div class="mp-pl"><div class="hd"><div><b>Edit placements</b><small>Recommended: keep all on. Meta puts your budget where it gets the most results.</small></div><button data-a="close" aria-label="Close">${I.x}</button></div>
      <button class="all" data-a="plall" style="width:100%">All placements<span class="mp-tg lt ${n === 8 ? 'on' : ''}"></span></button>
      <div class="grp">Instagram</div>${tg('igFeed', 'Feed')}${tg('igStories', 'Stories')}${tg('igReels', 'Reels')}
      <div class="grp">Facebook</div>${tg('fbFeed', 'Feed')}${tg('fbStories', 'Stories and Reels')}${tg('fbMarket', 'Marketplace')}
      <div class="grp">Other</div>${tg('threads', 'Threads')}${tg('messenger', 'Messenger')}
      ${warn}<button class="mp-btn" style="margin-top:16px" data-a="close">Done</button></div>`;
  };
  SH.album = () => `<div class="mp-alb"><div class="hd"><button data-a="close">Cancel</button><b>Recents ${rs(I.down, 16)}</b><button class="add ${S.albSel ? '' : 'dis'}" data-a="albadd">Add</button></div>
    <div class="seg"><span class="on">Photos</span><span>Albums</span></div>
    <div class="grid">${IMG.album.map((src, i) => i === 0
      ? `<button class="ph ${S.albSel ? 'on' : ''}" data-a="albpick" aria-label="Select photo"><img src="${src}" alt=""><span class="sel">${S.albSel ? '1' : ''}</span></button>`
      : `<span class="ph off"><img src="${src}" alt=""></span>`).join('')}</div>
    <div class="ft">${S.albSel ? '1 photo selected' : 'Select a photo for your ad'}</div></div>`;
  const pvHead = t => `<div class="mp-pvh"><img src="${adImg()}" alt=""><div><b>${t}</b><small>Swipe down to go back</small></div></div>`;
  const cta = () => `<div class="mp-cta"><div><small>${S.url || 'greenstead.com'}</small><b>${S.headline || 'Fresh Baked Good!'}</b></div><span>Learn more</span></div>`;
  const FB = {
    plus: sv('<path d="M12 6v12M6 12h12"/>', 20, 2.2),
    srch: sv('<circle cx="10.5" cy="10.5" r="6"/><path d="M19 19l-4-4"/>', 20, 2.2),
    msgr: '<svg width="20" height="20" viewBox="0 0 24 24"><path d="M12 2.5C6.6 2.5 2.5 6.4 2.5 11.6c0 2.8 1.2 5.2 3.1 6.8v3.1l2.9-1.6c1.1.3 2.3.5 3.5.5 5.4 0 9.5-3.9 9.5-9.1S17.4 2.5 12 2.5z" fill="#1C1E21"/><path d="M6.8 14.3l3-4.6 2.3 1.8 3.2-1.8-3 4.6-2.3-1.8z" fill="#fff"/></svg>',
    home: '<svg width="26" height="26" viewBox="0 0 24 24"><path d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5v-6H9v6H4a1 1 0 01-1-1z" fill="#0866FF"/></svg>',
    video: sv('<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M10 9.5v5l4.5-2.5z"/>', 25, 1.8, '#65676B'),
    friends: sv('<circle cx="9" cy="8.5" r="3.2"/><path d="M3 19c.6-3.4 3-5 6-5s5.4 1.6 6 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M17 14c2.2 0 3.6 1.4 4 4"/>', 25, 1.8, '#65676B'),
    shop: sv('<path d="M4 9.5V20h16V9.5"/><path d="M3 9.5L5 4h14l2 5.5c0 1.4-1.1 2.5-2.5 2.5S16 10.9 16 9.5c0 1.4-1.8 2.5-4 2.5s-4-1.1-4-2.5C8 10.9 6.9 12 5.5 12S3 10.9 3 9.5z"/><path d="M10 20v-5h4v5"/>', 25, 1.8, '#65676B'),
    bell: sv('<path d="M6 16.5V11a6 6 0 0112 0v5.5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 004 0"/>', 25, 1.8, '#65676B'),
    menu: sv('<path d="M4 7h16M4 12h16M4 17h16"/>', 25, 1.8, '#65676B'),
    photo: '<svg width="24" height="24" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="3" fill="#45BD62"/><circle cx="9" cy="9.5" r="2" fill="#fff"/><path d="M5 18l5-5 3 3 2-2 4 4z" fill="#fff"/></svg>',
    globe: sv('<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.6 2.4 2.6 14.6 0 17M12 3.5c-2.6 2.4-2.6 14.6 0 17"/>', 11, 2, '#65676B'),
    x: sv('<path d="M6 6l12 12M18 6L6 18"/>', 20, 2, '#65676B'),
    like: sv('<path d="M7 10.5v9.5H4v-9.5h3zM7 10.5l4-7c1.6 0 2.6 1.1 2.3 2.7l-.6 3.8H19a2 2 0 012 2.3l-1.2 6.2a2 2 0 01-2 1.5H7"/>', 19, 1.8, '#65676B'),
    cmt: sv('<path d="M20.5 11.5c0 4.4-3.8 8-8.5 8-1.3 0-2.5-.3-3.6-.7L3.5 20l1.2-3.6a7.6 7.6 0 01-1.2-4.9c0-4.4 3.8-8 8.5-8s8.5 3.6 8.5 8z"/>', 19, 1.8, '#65676B'),
    share: sv('<path d="M13.5 5l7.5 7-7.5 7v-4c-5 0-8 1.5-10 5 .6-5.5 3.6-9.5 10-10z"/>', 19, 1.8, '#65676B'),
    thumb: '<svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#0866FF"/><path d="M8 11v6H6.5v-6zM9 11l2.5-4.5c1 0 1.6.7 1.4 1.7l-.4 2.3H16a1.2 1.2 0 011.2 1.4l-.7 3.7a1.2 1.2 0 01-1.2 1H9z" fill="#fff"/></svg>',
    love: '<svg width="18" height="18" viewBox="0 0 24 24"><circle cx="12" cy="12" r="12" fill="#F33E58"/><path d="M12 17.5s-5-3-5-6.6A2.7 2.7 0 0112 9.4a2.7 2.7 0 015 1.5c0 3.6-5 6.6-5 6.6z" fill="#fff"/></svg>',
  };
  const fbStories = [['Create story', IMG.av, 1], ['brewlab', A + 'latte-four.jpg'], ['crumb.stl', A + 'croissant-case.jpg'], ['dailygrind', A + 'iced-coffee.jpg']];
  SH['fb-feed'] = () => `${pvHead('Facebook feed post')}<div class="mp-fb">
    <div class="mp-fbpost">
      <div class="mp-fbph"><img src="${IMG.av}" alt=""><div><b>GreenStead</b><small>Sponsored · ${FB.globe}</small></div>${I.dots}${FB.x}</div>
      <div class="mp-fbtx">${adText()} <span>See more</span></div>
      <img class="mp-fbimg" src="${adImg()}" alt="">
      <div class="mp-fbcta"><div><small>${(S.url || 'greenstead.com').toUpperCase()}</small><b>${S.headline || 'Fresh Baked Good!'}</b></div><span>Learn more</span></div>
      <div class="mp-fbre"><span>${FB.thumb}${FB.love}<em>128</em></span><span>14 comments · 6 shares</span></div>
      <div class="mp-fbact"><span>${FB.like}Like</span><span>${FB.cmt}Comment</span><span>${FB.share}Share</span></div>
    </div></div>`;
  const IG = {
    plus: sv('<path d="M12 4v16M4 12h16"/>', 26, 1.8),
    heart: sv('<path d="M12 20.5s-8-4.9-8-11A4.5 4.5 0 0112 6.6a4.5 4.5 0 018 2.9c0 6.1-8 11-8 11z"/>', 25, 1.8),
    chat: sv('<path d="M20.5 12a8.5 8.5 0 01-12.6 7.4L3.5 20.5l1.1-4.4A8.5 8.5 0 1120.5 12z"/>', 24, 1.8),
    send: sv('<path d="M21.5 3.5L10 13M21.5 3.5l-6.5 17-5-7.5-7.5-3.5z"/>', 23, 1.8),
    save: sv('<path d="M6 3.5h12a1 1 0 011 1v16l-7-5-7 5v-16a1 1 0 011-1z"/>', 23, 1.8),
    menu: sv('<path d="M4 8h16M8 16h12"/>', 24, 1.9),
    home: '<svg width="24" height="24" viewBox="0 0 24 24"><path d="M3.5 10.2L12 3l8.5 7.2V20a1 1 0 01-1 1H15v-6h-6v6H4.5a1 1 0 01-1-1z" fill="#1C1E21"/></svg>',
    reels: sv('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><path d="M10 8.8v6.4l5.2-3.2z"/>', 23, 1.8),
    srch: sv('<circle cx="10.5" cy="10.5" r="6.5"/><path d="M20 20l-4.6-4.6"/>', 23, 1.9),
    mute: sv('<path d="M4 9.5v5h3l5 4v-13l-5 4z"/><path d="M16 9.5l5 5M21 9.5l-5 5"/>', 13, 2, '#fff'),
  };
  const igStories = [['Your story', IMG.av, 0], ['brewlab', A + 'latte-four.jpg', 'g'], ['crumb.stl', A + 'croissant-case.jpg', 'c'], ['dailygrind', A + 'iced-coffee.jpg', 'c']];
  SH['ig-feed'] = () => `${pvHead('Instagram feed post')}<div class="mp-ig">
    <div class="mp-igph"><span class="r"><img src="${IMG.av}" alt=""></span><div><b>greenstead</b><small>Sponsored</small></div>${IG.menu}</div>
    <div class="mp-igimg"><img src="${adImg()}" alt=""><span class="mu">${IG.mute}</span></div>
    <div class="mp-igcta"><span>Learn more</span>${rs(I.chev, 16)}</div>
    <div class="mp-igact"><span>${IG.heart}${IG.chat}${IG.send}</span>${IG.save}</div>
    <div class="mp-igcap"><b>greenstead</b> ${adText()}</div><div class="mp-igtime">Sponsored · ${S.headline || 'Fresh Baked Good!'}</div></div>`;
  const storySheet = t => () => `${pvHead(t)}<div class="mp-story"><img class="bg" src="${stImg()}" alt=""><div class="mp-bars"><i></i><i></i><i></i></div>
    <div class="mp-who"><img src="${IMG.av}" alt=""><div><b>GreenStead</b><small>Sponsored</small></div></div><span class="x">${I.x}</span><div class="lm">${I.up}<span>Learn More</span></div></div>`;
  SH['ig-story'] = storySheet('Instagram story'); SH['ig-reel'] = storySheet('Instagram reel');
  SH['fb-story'] = storySheet('Facebook story'); SH['fb-reel'] = storySheet('Facebook reel');

  let sheetId = null;
  const openSheet = id => { sheetId = id; sbody.innerHTML = SH[id](); sheet.dataset.kind = id; sbody.scrollTop = 0; sheet.style.height = id === 'placements' ? '' : 'calc(100% - 64px)'; ov.classList.add('on'); tipFor(); };
  const closeSheet = () => { sheetId = null; ov.classList.remove('on'); sheet.style.transform = ''; tipFor(); };
  const refreshSheet = () => { if (sheetId) patch(sbody, SH[sheetId]()); };
  ov.querySelector('.mp-scrim').addEventListener('click', closeSheet);
  // drag to dismiss
  let dy0 = null, dy = 0;
  const grab = ov.querySelector('.mp-grab');
  const startDrag = e => { dy0 = e.clientY; dy = 0; sheet.classList.add('drag'); e.target.setPointerCapture?.(e.pointerId); };
  grab.addEventListener('pointerdown', startDrag);
  sbody.addEventListener('pointerdown', e => { if (e.target.closest('.mp-pvh')) startDrag(e); });
  window.addEventListener('pointermove', e => { if (dy0 === null) return; const sc = scr.clientWidth / 393; dy = Math.max(0, (e.clientY - dy0) / sc); sheet.style.transform = `translateY(${dy}px)`; });
  window.addEventListener('pointerup', () => { if (dy0 === null) return; dy0 = null; sheet.classList.remove('drag'); if (dy > 110) closeSheet(); else sheet.style.transform = ''; });

  /* ---------- navigation ---------- */
  const FLOW = ['goal', 'media', 'audience', 'budget', 'preview', 'review', 'done'];
  const STEPS = ['Goal', 'Media', 'Audience', 'Budget', 'Preview', 'Review', 'Submitted'];
  let cur = null, curEl = null, busy = false;
  const render = el => { el.innerHTML = T[cur](); el.className = 'mp-scr' + (cur === 'review' || cur === 'done' ? ' gray' : ''); paint(el); };
  const refresh = () => { patch(curEl, T[cur]()); paint(curEl); };
  const go = (id, dirOverride) => {
    if (id === cur || busy) return;
    const dir = dirOverride || (FLOW.indexOf(id) > FLOW.indexOf(cur) ? 1 : -1);
    if (sheetId) closeSheet();
    const old = curEl; cur = id;
    const el = document.createElement('div');
    curEl = el; render(el);
    if (!old) { stage.appendChild(el); sync(); return; }
    busy = true;
    el.classList.add(dir > 0 ? 'in-r' : 'in-l'); el.style.zIndex = dir > 0 ? 2 : 0; old.style.zIndex = 1;
    stage.appendChild(el); void el.offsetWidth;
    el.classList.remove('in-r', 'in-l'); old.classList.add(dir > 0 ? 'in-l' : 'in-r');
    setTimeout(() => { old.remove(); el.style.zIndex = ''; busy = false; }, 440);
    sync();
  };

  /* live values while dragging sliders */
  const paint = (el = curEl) => {
    const set = (key, v) => { const n = el.querySelector(`[data-k="${key}"]`); if (n) n.textContent = v; };
    el.querySelectorAll('input[type=range]').forEach(r => r.style.setProperty('--p', (r.value - r.min) / (r.max - r.min) * 100 + '%'));
    if (cur === 'audience') {
      const c = el.querySelector('[data-k="cir"]'); if (c) { const d = 34 + S.radius * 16; c.style.width = c.style.height = d + 'px'; }
      const m = meter(); set('radius', S.radius + (S.radius === 1 ? ' mile' : ' miles')); set('mt', m.t); set('pp', m.pp);
      const mk = el.querySelector('[data-k="mk"]'); if (mk) mk.style.left = m.pos + '%';
      const mh = el.querySelector('[data-k="mh"]'); if (mh) { mh.textContent = m.h; mh.hidden = !m.h; }
    }
    if (cur === 'budget') { set('amt', money(S.budget)); set('amt2', money(S.budget)); set('pd', `About ${money(perDay())} a day`); set('reach', reach() + ' people near you per day'); set('sm', spendMeta()); }
    if (cur === 'media') set('hcount', `${S.headline.length}/25 characters`);
  };

  /* ---------- actions ---------- */
  const tog = (arr, v) => arr.includes(v) ? arr.filter(x => x !== v) : [...arr, v];
  const ACT = {
    back: () => go(FLOW[Math.max(FLOW.indexOf(cur) - 1, 0)]),
    next: () => go(FLOW[FLOW.indexOf(cur) + 1]),
    publish: () => go('done'),
    restart: () => { S = fresh(); go('goal', 1); },
    goal: v => { S.goal = v; curEl.querySelectorAll('.mp-card').forEach(c => { c.classList.toggle('on', c.dataset.g === v); c.querySelector('.mp-radio')?.classList.toggle('on', c.dataset.g === v); }); tipFor(); },
    fshow: v => { const key = v === 'Facebook' ? 'fb' : 'ig'; S.fShow[key] = S.fShow[key] ? 0 : 1; },
    inq: v => { S.inq = v; }, inqch: v => { S.inqCh = v; }, sell: v => { S.sell = v; },
    tab: v => { S.tab = v; }, post: v => { S.post = +v; },
    addmedia: () => { S.albSel = S.media > 0; openSheet('album'); }, rmmedia: () => { S.media = 0; },
    albpick: () => { S.albSel = !S.albSel; }, albadd: () => { if (!S.albSel) return; S.media = 1; closeSheet(); },
    age: v => { S.ages = tog(S.ages, v); }, gender: () => { S.genderOn = !S.genderOn; }, gpick: v => { S.genders = tog(S.genders, v); },
    rmint: v => { S.interests = S.interests.filter(t => t !== v); if (!S.sugg.includes(v)) S.sugg.unshift(v); },
    addint: v => { if (!S.interests.includes(v)) S.interests.push(v); },
    dur: v => { S.dur = +v; }, dates: () => { S.end = endDate(); S.dates = true; S.pick = 'start'; S.calM = S.start.getMonth(); },
    preset: () => { S.dates = false; }, pick: v => { S.pick = v; },
    day: v => {
      const d = new Date(+v);
      if (S.pick === 'start') { S.start = d; if (S.end && S.end <= d) S.end = null; S.pick = 'end'; }
      else if (d <= S.start) { S.start = d; S.end = null; S.pick = 'end'; }
      else { S.end = d; S.pick = 'start'; }
    },
    calm: v => { S.calM = Math.min(11, Math.max(9, S.calM + +v)); },
    adv: (v, b) => { S.adv = !S.adv; b.parentNode.classList.toggle('on', S.adv); }, when: v => { S.when = v; },
    pltog: v => { S.pl[v] = S.pl[v] ? 0 : 1; if (v === 'fbStories') { /* stories and reels share one switch */ } },
    placements: () => openSheet('placements'), pv: v => openSheet(v), close: () => closeSheet(),
    pl: v => { S.pl[v] = S.pl[v] ? 0 : 1; }, plall: () => { const on = plOn() === 8 ? 0 : 1; Object.keys(S.pl).forEach(x => { S.pl[x] = on; }); },
    edit: v => go(v), special: v => { S.special = v; }, ai: () => { S.ai = !S.ai; }, auto: (v, b) => { S.auto = !S.auto; b.parentNode.classList.toggle('on', S.auto); },
  };
  const NOREFRESH = new Set(['back', 'next', 'publish', 'restart', 'placements', 'pv', 'close', 'edit', 'goal', 'adv', 'auto', 'addmedia']);
  app.addEventListener('click', e => {
    const b = e.target.closest('[data-a]'); if (!b || !app.contains(b)) return;
    const a = b.dataset.a; if (!ACT[a]) return;
    e.preventDefault();
    ACT[a](b.dataset.v, b);
    if (NOREFRESH.has(a)) return;
    if (sheetId) { refreshSheet(); }
    refresh();
  });
  app.addEventListener('input', e => {
    const n = e.target.dataset.in; if (!n) return;
    const v = e.target.value;
    if (n === 'radius' || n === 'budget') S[n] = +v; else S[n] = v;
    paint();
  });
  app.addEventListener('keydown', e => {
    if (e.target.dataset.in === 'q' && e.key === 'Enter') {
      const v = S.q.trim(); if (v) { const t = v[0].toUpperCase() + v.slice(1); if (!S.interests.includes(t)) S.interests.push(t); }
      S.q = ''; refresh(); curEl.querySelector('[data-in="q"]')?.focus();
    }
  });

  /* ---------- side panel ---------- */
  const INFO = [
    { k: 'Step 1 of 6', t: 'Goal', n: 'Select a business goal in everyday language. Supporting tags introduce Meta’s advertising terminology as users&nbsp;progress.' },
    { k: 'Step 2 of 6', t: 'Media', n: 'Create new ad content or promote an existing post,<br class="dk">with optional support for writing captions.' },
    { k: 'Step 3 of 6', t: 'Audience', n: 'Review targeting criteria, adjust or remove selections, and save audiences for future ads. A visual indicator helps communicate audience fit.' },
    { k: 'Step 4 of 6', t: 'Budget', n: 'Set a total budget and review maximum spending before continuing.' },
    { k: 'Step 5 of 6', t: 'Preview', n: 'See how your ad appears across Facebook and Instagram and how your budget is shared across&nbsp;placements.' },
    { k: 'Step 6 of 6', t: 'Review', n: 'Check the ad details and return to individual settings before submitting.' },
    { k: 'Submitted', t: 'A clear finish', n: 'The ad goes into review, usually in under 24 hours,<br class="dk">and owners are notified on Facebook and Instagram.' },
  ];
  const TIPS = {
    goal: 'Pick a different <b>goal</b> to open its follow-up questions.',
    media: 'Tap <b>Add media</b> to open the photo album,<br class="dk"> then type a <b>headline</b>.',
    audience: 'Drag the <b>distance slider</b> or remove an <b>interest</b> and watch<br class="dk"> the audience meter&nbsp;react.',
    budget: 'Slide the <b>budget</b>, or open <b>Choose specific dates</b> and pick days on the&nbsp;calendar.',
    preview: 'Tap a <b>placement</b> to enable or disable it, or select <b>Preview</b> to view your ad in full&nbsp;screen.',
    review: 'Every choice is summarized here. Tap <b>Edit</b> to jump back to a&nbsp;step.',
    done: 'That’s the whole flow.<br class="dk">Tap <b>Done</b> to start&nbsp;again.',
    placements: 'Turn <b>placements</b> off to see the new reach. The budget stays the&nbsp;same.',
    pv: '<b>Drag the sheet down</b> or tap the dimmed area to&nbsp;close.',
    album: 'Pick the <b>croissant photo</b> and tap <b>Add</b>.',
  };
  const info = root.querySelector('.pr-info');
  const tipEl = root.querySelector('.pr-tip p');
  const list = root.querySelector('.pr-steps');
  const ACTGOAL = new Set(['inquiries', 'sell']);
  const tipFor = () => {
    if (sheetId) { tipEl.innerHTML = TIPS[sheetId] || TIPS.pv; return; }
    if (ACTGOAL.has(S.goal)) {
      tipEl.innerHTML = cur === 'goal' ? 'This goal shows its setup questions only. The next steps in this prototype follow the Get Noticed&nbsp;flow.'
        : cur === 'done' ? TIPS[cur] : 'You’re seeing the Get Noticed flow, the focus of this prototype. ' + TIPS[cur];
      return;
    }
    tipEl.innerHTML = TIPS[cur];
  };
  STEPS.forEach((t, i) => {
    const li = document.createElement('li');
    li.innerHTML = `<button type="button"><span>${i < 6 ? i + 1 : '✓'}</span>${t}</button>`;
    li.firstChild.addEventListener('click', () => go(FLOW[i]));
    list.appendChild(li);
  });
  let shown = -1;
  const sync = () => {
    const i = FLOW.indexOf(cur);
    tipFor();
    if (i !== shown) {
      shown = i; const d = INFO[i];
      info.querySelector('.pr-k').textContent = d.k;
      info.querySelector('h3').textContent = d.t;
      info.querySelector('.pr-notes').innerHTML = `<div class="note"><p>${d.n}</p></div>`;
      info.classList.remove('swap'); void info.offsetWidth; info.classList.add('swap');
    }
    list.querySelectorAll('li').forEach((li, j) => { li.classList.toggle('on', j === i); li.classList.toggle('done', j < i); });
    const on = list.querySelector('li.on');
    if (on && list.scrollWidth > list.clientWidth) list.scrollTo({ left: on.offsetLeft - list.offsetLeft - 8, behavior: 'smooth' });
  };
  root.querySelector('[data-go="next"]').addEventListener('click', () => { const i = FLOW.indexOf(cur); if (i < FLOW.length - 1) go(FLOW[i + 1]); });
  root.querySelector('[data-go="prev"]').addEventListener('click', () => ACT.back());
  // preload images
  [...new Set(Object.values(IMG).flat())].forEach(s => { const i = new Image(); i.src = s; });
  go('goal');
})();
