/* VNMSFX portfolio. No dependencies, no scroll-jacking: every film plays in one click. */
(() => {
  // group: ads / films / series, the tabs above the grid. TABS sets each tab's order and card size.
  // layout: feature = full width, wide = 8 of 12 columns, tall = 4 columns over two rows (vertical films), third = 4 columns
  const FILMS = [
    {
      id: 'easter', n: '00', title: 'Easter, in one spot', layout: 'tall', group: 'ads', vertical: true,
      result: '3&times; return on ad spend',
      kind: 'Paid social spot', runtime: '0:11', label: 'A New York chocolate brand',
      logline: 'Jellybeans and melting chocolate, cut for the feed. One Easter spot for a New York chocolate brand returned three times its ad&nbsp;spend.',
    },
    {
      id: 'shallow', n: '01', title: 'SHALLOW', layout: 'tall', group: 'ads', vertical: true,
      kind: 'Spec spot', runtime: '0:20', label: '9:16',
      logline: 'A drink called SHALLOW. Lightly sparkling, zero depth. Poolside, cut to the&nbsp;beat.',
    },
    {
      id: 'bank-heist', n: '02', title: 'Bank Heist', layout: 'wide', group: 'ads',
      kind: 'Brand film', runtime: '0:31', label: '35mm look',
      logline: '&ldquo;Checking or savings?&rdquo; Three women in VNMSFX jackets hold up a bank, then stop mid-robbery to argue about suede. The only witness statement: spell the logo on the&nbsp;back.',
    },
    {
      id: 'golden-hour', n: '03', title: 'Golden Hour', layout: 'third', group: 'ads',
      kind: 'Spec ad for FLORA', runtime: '1:14', label: 'Stylised 3D',
      logline: '4:51 PM on a desert road. A director who can&rsquo;t say no wrecks a car shoot one client note at a&nbsp;time.',
    },
    {
      id: 'laundromat', n: '04', title: 'Dry Clean Only', layout: 'third', group: 'ads',
      kind: 'High-fashion film', runtime: '0:19', label: 'No dialogue',
      logline: 'After hours in a laundromat. One coin rolls across the tiles, and two strangers in silver shades refuse to look&nbsp;first.',
    },
    {
      id: 'chimp-lab', n: '05', title: 'Chimp Alignment Lab', layout: 'wide', group: 'ads',
      kind: 'Satirical short', runtime: '0:27', label: 'Super 16 look',
      logline: 'Seven humans sit around one red balloon while chimps in lab coats take notes. One of them cracks. The chimps keep&nbsp;writing.',
    },
    {
      id: 'lane', n: '06', title: 'The Lane', layout: 'third', group: 'ads',
      kind: 'Surreal fashion film', runtime: '0:19', label: '4:3, film finish',
      logline: 'One black coat, one crosswalk in Times Square. Mid-stride the city slips: a grocery aisle, a glacier, a forest floor, then back to the yellow&nbsp;cabs.',
    },
    {
      id: 'rap-santa', n: '07', title: 'Rap Santa', layout: 'tall', group: 'originals', vertical: true,
      kind: 'Comedy music video', runtime: '1:07', label: '9:16, 35mm look',
      logline: '&ldquo;I came up in the trenches. North Pole, no heat.&rdquo; Ten million roofs, stale cookies, skim milk. Santa sits down for the interview, then takes the reindeer to the&nbsp;Bronx.',
    },
    {
      id: 'war-chimps', n: '08', title: 'War Chimps: GOMBE', layout: 'wide', group: 'originals',
      kind: 'Series trailer', runtime: '0:53', label: 'VNMSFX Originals',
      // full-quality cut lives in Vercel Blob when set; empty = the 1080p file in /portfolio/media
      hq: '',
      logline: 'Forty years of hunting come down to one chimp general and the red storm crossing&nbsp;Mars.',
    },
    {
      id: 'tornado', n: '09', title: 'Tornado', layout: 'third', group: 'originals',
      kind: 'Original short', runtime: '0:55', label: '2.13:1, desert storm',
      logline: 'Two storm chasers put a tornado in the ground. The desert gives it back, and there is only one seat&nbsp;out.',
    },
    {
      id: 'gta6', n: '10', title: '0.4 Miles: Countdown to GTA&nbsp;6', layout: 'third', group: 'originals',
      kind: 'Comedy short', runtime: '0:48', label: 'Made in 27 hours',
      logline: 'Midnight, launch night. A delivery driver skips the last stop and drives off with a kid&rsquo;s PS5. Three friends on scooters and a pit bull chase him&nbsp;down.',
    },
    {
      id: 'brush-first', n: '11', title: 'Brush First', layout: 'tall', group: 'originals', vertical: true,
      kind: 'Animated short', runtime: '0:28', label: '9:16',
      logline: 'A villain&rsquo;s lair, a crew on the couch, and two fighters going to war over one golden toothbrush. Somebody in this room needs it&nbsp;badly.',
    },
    {
      id: 'dorian-mv', n: '12', title: 'Dorian: the music video', layout: 'wide', group: 'originals',
      kind: 'Music video', runtime: '1:10', label: 'Made in one day',
      logline: 'Dorian re-books his prom and shoots it like an expensive rap video. He never takes the mask&nbsp;off.',
    },
    {
      id: 'dorian-ep1', n: '13', title: 'Dorian, Ep.&nbsp;1', layout: 'wide', group: 'originals',
      kind: 'Comedy short', runtime: '1:04', label: 'Deadpan, played straight',
      logline: 'His mask is knotted from his girlfriend&rsquo;s $400 hair extensions. Her mother tied the&nbsp;knots.',
    },
    {
      id: 'saints', n: '14', title: 'Saints of Bad Luck', layout: 'feature', group: 'series', href: '/saints-of-bad-luck',
      kind: 'Original series', runtime: 'Ep.&nbsp;1 free', label: 'Streaming on vnmsfx.com',
      logline: 'An alien and a gorilla go after her. Vernon Voss stands in their way. A crime series made entirely with AI, one episode at a&nbsp;time.',
    },
  ];
  const GROUP = { 'rap-santa': 'films', 'war-chimps': 'films', tornado: 'films', gta6: 'films', 'brush-first': 'films', 'dorian-mv': 'films', 'dorian-ep1': 'series' };
  FILMS.forEach(f => { f.group = GROUP[f.id] || f.group; });
  // each tab packs into full 12-column rows: tall + wide + wide, tall + wide + third + third, or one feature
  const TABS = {
    all: 'easter:tall dorian-mv:wide golden-hour:wide shallow:tall bank-heist:wide chimp-lab:wide brush-first:tall war-chimps:wide laundromat:third lane:third rap-santa:tall dorian-ep1:wide gta6:third tornado:third saints:feature',
    ads: 'easter:tall bank-heist:wide golden-hour:third laundromat:third shallow:tall chimp-lab:wide lane:wide',
    films: 'rap-santa:tall war-chimps:wide tornado:third gta6:third dorian-mv:wide brush-first:third',
    series: 'saints:feature dorian-ep1:feature',
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const saveData = !!(navigator.connection && navigator.connection.saveData);
  // phones get 720p loops (cellular); big screens get 1080p
  const phone = !fine && Math.min(screen.width, screen.height) < 600;
  const HD = !phone && !saveData && Math.max(screen.width, screen.height) * devicePixelRatio >= 1600;
  const LOOP = HD ? '-loop-1080' : '-loop';
  const media = (id, s) => `/portfolio/media/${id}${s}`;

  /* ---------- analytics: GA4 events for the funnel ---------- */
  const track = (name, params = {}) => { try { window.gtag && gtag('event', name, params); } catch (e) {} };

  /* ---------- logo (inline so it takes currentColor) ---------- */
  fetch('/assets/logo.svg').then(r => r.text()).then(svg => {
    const clean = svg.replace(/<\?xml[^>]*>/, '').replace(/<!DOCTYPE[^>]*>/, '').replace(/<metadata>[\s\S]*?<\/metadata>/, '')
      .replace(/width="[^"]*"\s*height="[^"]*"/, '');
    $$('[data-logo]').forEach(el => { el.innerHTML = clean; el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'VNMSFX'); });
  }).catch(() => $$('[data-logo]').forEach(el => (el.textContent = 'VNMSFX')));

  /* ---------- films ---------- */
  const plain = s => s.replace(/&nbsp;/g, ' ').replace(/&rsquo;/g, '’');
  const card = (f, layout, i) => `
    <article class="film film-${layout} rv" id="${f.id}" data-film="${f.id}">
      <div class="film-frame" style="background-image:url(${media(f.id, '-poster.jpg')})">
        ${f.result ? `<p class="film-result"><b>Result</b>${f.result}</p>` : ''}<video data-loop="${f.id}" muted loop playsinline preload="none" aria-hidden="true"></video>
        ${f.href ? `<a class="film-play" href="${f.href}"><span class="tri" aria-hidden="true"></span>Watch Episode&nbsp;1 free</a>` : `<button class="film-play" type="button" data-play="${f.id}" aria-label="Play ${plain(f.title)} with sound"><span class="tri" aria-hidden="true"></span>${layout === 'feature' ? `Watch with sound (${f.runtime})` : 'Watch'}</button>`}
      </div>
      <div class="film-info">
        <h3 class="film-t"><span class="n">${String(i + 1).padStart(2, '0')}</span>${f.title}</h3>
        <p class="film-tags mono">${f.kind} &middot; <b>${f.runtime}</b> &middot; ${f.label}</p>
        <p class="film-log">${f.logline}</p>
      </div>
    </article>`;
  const grid = $('[data-films]');
  let loops = [], near, vis, tabbed = false;
  const renderTab = tab => {
    grid.innerHTML = TABS[tab].split(' ').map((x, i) => { const [id, lay] = x.split(':'); return card(FILMS.find(f => f.id === id), lay, i); }).join('');
    loops = $$('[data-loop]', grid);
    if (near) loops.forEach(v => { near.observe(v); vis.observe(v); });
    $$('[data-tab]').forEach(b => b.setAttribute('aria-selected', String(b.dataset.tab === tab)));
    if (tabbed) $$('.rv', grid).forEach(el => el.classList.add('in'));
    tabbed = true;
  };
  $$('[data-tab]').forEach(b => b.addEventListener('click', () => { renderTab(b.dataset.tab); track('work_tab', { tab: b.dataset.tab }); }));

  // card loops play only while on screen, and load only when they get close
  if (!reduce) {
    near = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      const v = e.target; near.unobserve(v);
      const f = FILMS.find(x => x.id === v.dataset.loop);
      v.src = media(f.id, (f.layout === 'feature' || (f.vertical && HD) ? LOOP : '-loop') + '.mp4');
      v.addEventListener('playing', () => v.classList.add('on'), { once: true });
      // landed straight on this card (share link, fast flick): the visible check already fired before src existed
      if (v.dataset.vis) v.play().catch(() => {});
    }), { rootMargin: '60% 0px' });
    vis = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target;
      if (e.isIntersecting) v.dataset.vis = '1'; else delete v.dataset.vis;
      if (e.isIntersecting) { if (v.src) v.play().catch(() => {}); } else if (!v.paused) v.pause();
    }), { threshold: .35 });
  }
  renderTab('all');

  /* ---------- player ---------- */
  const dlg = $('[data-player]'), dv = $('video', dlg), cap = $('.player-cap', dlg), share = $('[data-share]', dlg);
  const big = () => !saveData && Math.min(screen.width, screen.height) * devicePixelRatio >= 900;
  let openFilm = null;
  const openPlayer = (f, from) => {
    openFilm = f;
    dv.src = big() && f.hq ? f.hq : media(f.id, big() ? '-1080.mp4' : '-720.mp4');
    dv.poster = media(f.id, '-poster.jpg');
    cap.innerHTML = `${f.n} &nbsp; ${f.title} &nbsp;/&nbsp; ${f.kind}, ${f.runtime}`;
    share.textContent = 'Copy link';
    loops.forEach(v => v.pause());
    dlg.showModal();
    requestAnimationFrame(() => dlg.classList.add('in'));
    dv.play().catch(() => {});
    track(from === 'hero' ? 'hero_play_click' : 'film_play', { film: f.id, from: from || 'card' });
  };
  document.addEventListener('click', e => {
    const card = e.target.closest('[data-play], .film');
    if (!card || e.target.closest('a')) return;
    const id = card.dataset.play || card.dataset.film;
    const f = FILMS.find(x => x.id === id);
    if (f && f.href) { location.href = f.href; return; }
    if (f) openPlayer(f, card.dataset.from);
  });
  const close = () => {
    if (!dlg.open) return;
    dv.pause(); dlg.classList.remove('in');
    setTimeout(() => {
      dv.removeAttribute('src'); dv.load(); dlg.close();
      loops.forEach(v => { const r = v.getBoundingClientRect(); if (v.src && r.bottom > 0 && r.top < innerHeight) v.play().catch(() => {}); });
    }, 260);
  };
  $('[data-close]', dlg).addEventListener('click', close);
  dlg.addEventListener('cancel', e => { e.preventDefault(); close(); });
  dlg.addEventListener('click', e => { if (e.target === dlg) close(); });
  // every film has its own link with a proper preview card: vnmsfx.com/film/<id>
  share.addEventListener('click', () => {
    const url = `${location.origin}/film/${openFilm.id}`;
    (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(
      () => { share.textContent = 'Link copied'; }, () => { share.textContent = url; });
  });
  // /film/<id> share links land on /#<id>: bring that film forward
  const deep = () => {
    const el = location.hash && FILMS.some(f => '#' + f.id === location.hash) && $(location.hash);
    if (!el) return;
    el.scrollIntoView({ block: 'center' });
    el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 2400);
  };
  addEventListener('hashchange', deep);
  if (document.readyState === 'complete') deep(); else addEventListener('load', deep);

  /* ---------- brands: static row when it fits, a slow drift when it doesn't ---------- */
  const brow = $('[data-brands]');
  if (brow && !reduce) {
    const orig = [...brow.children];
    let clones = [];
    const fit = () => {
      clones.forEach(c => c.remove()); clones = []; brow.classList.remove('drift');
      if (brow.scrollWidth <= brow.clientWidth + 2) return;
      orig.forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; brow.append(c); clones.push(c); });
      const set = clones[0].offsetLeft - orig[0].offsetLeft;
      brow.style.setProperty('--set', set + 'px');
      brow.style.setProperty('--dur', Math.round(set / 40) + 's');
      brow.classList.add('drift');
    };
    Promise.all(orig.map(li => li.querySelector('img').decode().catch(() => {}))).then(fit);
    let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(fit, 150); });
  }

  /* ---------- before / after ---------- */
  const cmp = $('[data-compare]');
  if (cmp) {
    const r = $('input', cmp); let told = false;
    r.addEventListener('input', () => {
      cmp.style.setProperty('--x', r.value + '%');
      if (!told) { told = true; track('craft_slider_drag'); }
    });
  }

  /* ---------- reveal on enter ---------- */
  $$('.sec-head, .steps li, .track-list li, .craft-top, .lead-h, .contact-h').forEach(el => el.classList.add('rv'));
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: .12 });
  $$('.rv').forEach(el => io.observe(el));

  /* ---------- dot wave for "sound" ---------- */
  function dotWave(cv) {
    const cx = cv.getContext('2d'), COLS = phone ? 58 : 92, ROWS = phone ? 58 : 92;
    let W = 0, H = 0, dpr = 1, raf = 0, run = false;
    const t0 = performance.now();
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    const draw = now => {
      const t = (now - t0) / 1000;
      if (cv.clientWidth !== W || cv.clientHeight !== H) size();
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      const fov = Math.min(W * .8, H * 1.55), cy = H * .5, spin = t * .55, cs = Math.cos(spin), sn = Math.sin(spin), tilt = .78;
      const beatT = t % .469, kick = Math.exp(-beatT / .09), bar = Math.floor(t / .469);
      for (let r = 0; r < ROWS; r++) {
        const v = (r / (ROWS - 1) - .5) * 4;
        for (let c = 0; c < COLS; c++) {
          const u = (c / (COLS - 1) - .5) * 4, d = Math.hypot(u, v);
          if (d > 2.05) continue;
          const edge = 1 - Math.pow(d / 2.05, 3);
          const env = .35 + .65 * Math.pow(Math.abs(Math.sin(u * 1.3 - t * 2.4) * Math.cos(v * .9 + t * 1.7)), .8);
          const wave = Math.sin(u * 3.4 - t * 6.5) * .34 + Math.sin(u * 8.1 + t * 9) * .12 + Math.sin(v * 2.6 + t * 4.2) * .16;
          const ripple = Math.sin(d * 6.5 - t * 9) * Math.exp(-d * .8) * (.18 + kick * .32);
          const y = 1.7 * (env * wave * (.8 + kick * .5) + ripple + kick * .38 * Math.exp(-d * d * 2.2) * (bar % 4 === 0 ? 1.5 : 1)) * edge;
          const x = u * cs - v * sn, zr = u * sn + v * cs;
          const yy = y * Math.cos(tilt) - zr * Math.sin(tilt), z = 4.6 + zr * Math.cos(tilt) + y * Math.sin(tilt);
          const sx = W / 2 + x * fov / z, sy = cy - yy * fov / z;
          const rad = Math.max(.6, 2.6 / z * (phone ? 1.15 : 1.4)), lit = y > .55;
          cx.globalAlpha = Math.min(1, (.42 + Math.abs(y) * .9) * (1.3 - (z - 2.6) / 4));
          cx.fillStyle = lit ? '#c8f02c' : '#ecebe5';
          cx.fillRect(sx - rad, sy - rad, rad * 2, rad * 2);
        }
      }
      cx.globalAlpha = 1;
      if (run) raf = requestAnimationFrame(draw);
    };
    return { set(on) { if (on === run) return; run = on; if (on && !reduce) raf = requestAnimationFrame(draw); else { cancelAnimationFrame(raf); if (on) { size(); draw(performance.now()); } } } };
  }

  /* ---------- campaign suite: tap a deliverable, see it; picks go into the booking ---------- */
  const suite = $('[data-suite]');
  if (suite) {
    const vids = $$('video', suite), stages = $$('.ss', suite), picks = $$('.suite-pick', suite), cta = $('[data-suite-cta]', suite);
    const wave = dotWave($('[data-wave]', suite));
    let loaded = false, inView = false, on = 0, touched = false, cycle = 0;
    const load = () => { if (loaded) return; loaded = true; vids.forEach(v => { v.src = media(v.dataset.src, '-loop.mp4'); }); };
    const playOn = () => vids.forEach(v => { const live = inView && v.closest('.ss').classList.contains('live'); if (live && v.paused) v.play().catch(() => {}); else if (!live && !v.paused) v.pause(); });
    const show = n => {
      on = n; suite.dataset.on = n;
      stages.forEach((st, i) => st.classList.toggle('live', i === n));
      picks.forEach((b, i) => b.classList.toggle('seen', i === n));
      playOn(); wave.set(inView && n === 3);
    };
    // until someone taps, the stage walks through the four deliverables on its own
    const auto = () => { clearInterval(cycle); if (!touched && inView && !reduce) cycle = setInterval(() => show((on + 1) % 4), 3400); };
    new IntersectionObserver(es => es.forEach(e => {
      inView = e.isIntersecting;
      if (inView) { load(); suite.style.setProperty('--t', 1); }
      playOn(); wave.set(inView && on === 3); auto();
    }), { threshold: .25 }).observe(suite);
    show(0);
    const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' + ' + a[a.length - 1];
    const sync = () => {
      const sel = picks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.pick);
      const what = sel.length === picks.length ? 'the full campaign' : join(sel);
      cta.innerHTML = (sel.length ? `Book a call: ${what}` : 'Book a call and tell us what you need') + ' <span aria-hidden="true">&rarr;</span>';
      cta.dataset.notes = sel.length ? `Interested in: ${what}` : '';
      // before the Cal embed loads the link opens cal.com in a tab: carry the picks there too
      cta.href = 'https://cal.com/vnmsfx/creative-call' + (sel.length ? '?notes=' + encodeURIComponent(cta.dataset.notes) : '');
    };
    picks.forEach((b, i) => {
      b.addEventListener('click', () => {
        const now = b.getAttribute('aria-pressed') !== 'true';
        b.setAttribute('aria-pressed', String(now));
        touched = true; clearInterval(cycle); show(i); sync();
        if (now) track('suite_pick', { item: b.dataset.pick });
      });
      if (fine) b.addEventListener('pointerenter', () => { touched = true; clearInterval(cycle); show(i); });
    });
  }

  /* ---------- book a call: Cal.com opens on the page; falls back to cal.com in a new tab ---------- */
  const CAL_LINK = 'vnmsfx/creative-call';
  let calReady = false;
  const loadCal = () => {
    if (window.Cal) return;
    (function (C, A, L) { const p = (a, ar) => a.q.push(ar), d = C.document; C.Cal = C.Cal || function () { const cal = C.Cal, ar = arguments; if (!cal.loaded) { cal.ns = {}; cal.q = cal.q || []; const sc = d.head.appendChild(d.createElement('script')); sc.src = A; sc.onload = () => { calReady = true; }; cal.loaded = true; } if (ar[0] === L) { const api = function () { p(api, arguments); }, ns = ar[1]; api.q = api.q || []; if (typeof ns === 'string') { cal.ns[ns] = cal.ns[ns] || api; p(cal.ns[ns], ar); p(cal, ['initNamespace', ns]); } else p(cal, ar); return; } p(cal, ar); }; })(window, 'https://app.cal.com/embed/embed.js', 'init');
    Cal('init', 'vx', { origin: 'https://cal.com' });
    Cal.ns.vx('ui', { theme: 'dark', layout: 'month_view', hideEventTypeDetails: false, cssVarsPerTheme: { dark: { 'cal-brand': '#c8f02c' } } });
  };
  // load it once the page has settled, so it never competes with the hero
  (window.requestIdleCallback || (f => setTimeout(f, 2500)))(loadCal, { timeout: 4000 });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cal]');
    if (!a) return;
    track('cal_modal_open', { from: a.dataset.from || 'link', mode: calReady ? 'modal' : 'tab' });
    if (!calReady) return; // not loaded yet: the link opens cal.com in a new tab
    e.preventDefault();
    if (dlg.open) close();
    const config = { layout: 'month_view', theme: 'dark' };
    if (a.dataset.notes) config.notes = a.dataset.notes;
    Cal.ns.vx('modal', { calLink: CAL_LINK, config });
  });

  /* ---------- Low Power Mode blocks autoplay until the first touch ---------- */
  const wake = () => {
    const hv = $('[data-hero]'); if (hv && hv.src && hv.paused) hv.play().catch(() => {});
    loops.forEach(v => { const r = v.getBoundingClientRect(); if (v.src && v.paused && r.bottom > 0 && r.top < innerHeight && !dlg.open) v.play().catch(() => {}); });
  };
  ['touchstart', 'click', 'scroll'].forEach(t => addEventListener(t, wake, { passive: true, once: true }));
})();
