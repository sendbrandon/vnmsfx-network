/* VNMSFX portfolio: scroll engine. No dependencies. */
(() => {
  const FILMS = [
    {
      id: 'war-chimps', n: '01', title: ['War', 'Chimps'], sub: 'GOMBE, the trailer',
      kind: 'Series trailer', label: 'VNMSFX Originals', runtime: '0:53', dur: 52.83,
      year: '2026', extra: 'Premieres 02.12.27', accent: '#d8403b',
      // full-quality cut (45.9 Mbps, the social master) lives in Vercel Blob; too big for Git.
      // Paste its URL here. Empty = fall back to the 1080p file in /portfolio/media.
      hq: '',
      logline: 'Forty years of hunting come down to one chimp general and the red storm crossing&nbsp;Mars.',
    },
    {
      id: 'gta6', n: '02', title: ['0.4', 'Miles'], sub: 'Countdown to GTA&nbsp;6',
      kind: 'Comedy short', label: 'VNMSFX Originals', runtime: '0:48', dur: 48.0,
      year: '2026', extra: 'Made in 27 hours', accent: '#e8783a',
      logline: 'Midnight, launch night. A delivery driver skips the last stop and drives off with a kid&rsquo;s PS5. Three friends on scooters and a pit bull chase him&nbsp;down.',
    },
    {
      id: 'golden-hour', n: '03', title: ['Golden', 'Hour'], sub: 'A spec ad for Flora',
      kind: 'Spec commercial', label: 'Flora', runtime: '1:14', dur: 73.63,
      year: '2026', extra: 'Stylised 3D, felt and paint', accent: '#eaa64a',
      logline: '4:51 PM on a desert road. A director who can&rsquo;t say no wrecks a car shoot one client note at a&nbsp;time.',
    },
    {
      id: 'dorian-mv', n: '04', title: ['Dorian', 'MV'], sub: 'The music video',
      kind: 'Music video', label: 'VNMSFX Originals', runtime: '1:10', dur: 69.83,
      year: '2026', extra: 'Made in one day', accent: '#5fb6ae',
      logline: 'Dorian re-books his prom and shoots it like an expensive rap video. He never takes the mask&nbsp;off.',
    },
    {
      id: 'dorian-ep1', n: '05', title: ['Dorian', 'Ep.&nbsp;1'], sub: 'The skit',
      kind: 'Comedy short', label: 'VNMSFX Originals', runtime: '1:04', dur: 64.42,
      year: '2026', extra: 'Deadpan, played straight', accent: '#c9473a',
      logline: 'His mask is knotted from his girlfriend&rsquo;s $400 hair extensions. Her mother tied the&nbsp;knots.',
    },
  ];

  // 32px stills, shown blurred the instant the page paints, before posters or video arrive
  const LQIP = {
    'war-chimps': 'data:image/jpeg;base64,/9j//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABvAAADAQEBAAAAAAAAAAAAAAACAwQBBwUBAQEBAQEBAAAAAAAAAAAAAAABBAMCBRAAAQMCBQIHAQAAAAAAAAAAAQIDABExIRJBMnHBwtHhQoHxYSITEQEBAQEAAwEAAAAAAAAAAAAAAUERIiFxMf/AABEIABIAIAMBIgACEgADEgD/2gAMAwEAAhEDEQA/AOYtNOPlRTjQD6uTDVVlskhNVVGtRjp7yZh0pUaV0gPPFScpJwxTySamcNWfr6Nvh36wdWJSooCincnyrPPdbJFQLJHzKG315MhP5uAek3+lLn0pjStF9xmQt7ohy44jm90S5ccT3pqhzfbC8ILfbDHSSlFf/9k=',
    'gta6': 'data:image/jpeg;base64,/9j//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABvAAEBAQEAAAAAAAAAAAAAAAAFBgIEAQEBAQEBAAAAAAAAAAAAAAAAAgMBBBAAAgAEAwYHAQEAAAAAAAAAAQIDABEhBDESIkFCsVFxMhOBcsGRM9EFEQADAQEBAQEAAAAAAAAAAAAAASECMRFBcf/AABEIABIAIAMBIgACEgADEgD/2gAMAwEAAhEDEQA/AJH/AC8PH81QybAOup4dki2+9aGa7H4TzEV7VVhXLwnP6zmXg4nVbUUPWgPOevGY4BBDU3OZ6U/s89o8p5fIUTywIbMwZiCCDrvRQN2YrXtNVGgQTC0mKoBcsL5jTbcZg4sUWFCCcyDskbrdZ6tTQxpfMfamSdf6Eid5mHyU31taSkMwpJiHaX2LK0KSX8S+xZ6DMGH4e3zLWJ/RvTkJEfh7fMtYn9G9OQmvo+kvgfD/2Q==',
    'golden-hour': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xAB8AAEBAQEBAAAAAAAAAAAAAAAGBwMFBAEAAgMBAAAAAAAAAAAAAAAABQQAAQIDEAABAgQFAwIHAQAAAAAAAAABAhEAAyESBDFBBRMycVGxoTOyc4FyNGNhEQABAwMDBAMBAAAAAAAAAAABAgARITFxAwQSMkHBobFhkRP/wAARCAASACADASIAAhIAAxIA/9oADAMBAAIRAxEAPwDlKRCC24ImBHJewP8AO0Bx92pTKPLeJaQJhFWtJArcWeF/FhpY4lYgIMuigwBJNbg+hBpCupYZY9INZmvZtbVJ/oRFxT9ZlROmEqAEmfTmsuYszV3ptSFEFKFZu7UzjBiTkYYvt2GmGYmYqar/AGrkZeI5223YmbMCckuRTR6D39oJogTV8CkFCpHZgt4hZ4jiZrMVb51V8hW5r8vzY5KeVVB0DSCExSlWkkmjVPhRhnjviq+mPWBK9Ox+ZUa07BzTsG9uiYT9Dy63Vhjy9EdKzqEmsVfYgBhXYOSXOp7xKUdC/wAT6RWdj/UHdUaX0nIcX0nIYZNxgu03GC//2Q==',
    'dorian-mv': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xAB2AAADAQEBAAAAAAAAAAAAAAAHBgUCAQMBAQEBAQAAAAAAAAAAAAAAAAACAQMQAAIBAwIBCAsBAAAAAAAAAAECAxEABAUxIWFBIxI0gXFyBhMyFKHBsZHRYlEzEQACAwEBAQEAAAAAAAAAAAAAAQIxEUEyEiH/wAARCAASACADASIAAhIAAxIA/9oADAMBAAIRAxEAPwCZqOD71FVR0iCq8o51/HLcLSdVjxoXjyC1E4x0FSf6n32rfrMcmCpXMMgB4cGFfhaO0crSFgtSxr4mtxYWXRa/C5LHlhLb0hAFUxiR+z/IKfrbLpWqDUS6FBG6jrUBqCu3IaixiNMyCoeQRxKTuzcB3IDS3PTHxMJmdpy7BeoOjKJQ0rTctsOJvGcZSb35WmndJdxEnI3vGIB65e+95HtXzE/2HgbpUFQl6EvTHifs0nlsc89kafs0nlsc89zDoh02XBLh/9k=',
    'dorian-ep1': 'data:image/jpeg;base64,/9j/4AAQSkZJRgABAgAAAQABAAD//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABxAAADAQEBAAAAAAAAAAAAAAACAwUHCAQBAAMBAQEAAAAAAAAAAAAAAAACAwQBBRAAAQMCBAUFAQAAAAAAAAAAAQACAwQRIRJRMYEFMpFhIhNiUkFCEQEAAgIDAQEAAAAAAAAAAAAAAhEBIXExQkED/8AAEQgAEgAgAwEiAAISAAMSAP/aAAwDAQACEQMRAD8AyCnnfTyNkYbFp7+OK6Hkb7tPnH9xFw4tuuaQtop+dwU/LoGvGeQNdHkHxwF9AR+rz/1hco5a5YttvSOemaz+l21iqXL8ZH4bt34qLLIJLOGA0+vhHBXGnwyhwJude6Phq1Tsu05StFTj0pKcelMFPOeHfOeHnQFEhKYMYf/Z',
    'hero-reel': 'data:image/jpeg;base64,/9j//gAQTGF2YzYyLjI4LjEwMgD/2wBDAAgQEBMQExYWFhYWFhoYGhsbGxoaGhobGxsdHR0iIiIdHR0bGx0dICAiIiUmJSMjIiMmJigoKDAwLi44ODpFRVP/xABlAAEBAQEAAAAAAAAAAAAAAAADBAUHAQEBAQEBAAAAAAAAAAAAAAAAAwECBBAAAgEDBAMBAQAAAAAAAAAAAQIAAxEhMVESIqEzcUGREQEBAQADAQAAAAAAAAAAAAAAARESQQJR/8AAEQgAEgAgAwEiAAIRAAMRAP/aAAwDAQACEQMRAD8A5dSptVY9gCANTrcnEOuhpKpOb8t94VMkNeUOOaqCRgnG95Ht6OVszE9BSVYy9eQuQQOq/u4mchKcktrkRiW8DxFcz1YISpdf7JBLF1mKAb2j5EaG3tHyK0H1/9k=',
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const map = (v, a, b) => clamp((v - a) / (b - a));
  const ease = t => 1 - Math.pow(1 - t, 3);
  const easeIO = t => (t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const OPEN_MS = 950; // how long a video window takes to open once triggered
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  // 1080p loops wherever the frame is shown big enough to need them
  // phones get the 720p loops: the frame is never wider than ~1200 px there, and 1080p would cost ~50 MB on cellular
  const phone = !fine && Math.min(screen.width, screen.height) < 600;
  const HD = !phone && Math.max(screen.width, screen.height) * devicePixelRatio >= 1600 && !(navigator.connection && navigator.connection.saveData);
  const LOOP = HD ? '-loop-1080' : '-loop';
  const chars = (txt, start = 0) => {
    // split on characters but keep entities like &nbsp; whole
    const parts = txt.match(/&[a-z]+;|./g) || [];
    return parts.map((c, i) => `<span class="ch" style="--i:${start + i}">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  };

  /* ---------- logo (inline so it takes currentColor) ---------- */
  fetch('/assets/logo.svg').then(r => r.text()).then(svg => {
    const clean = svg.replace(/<\?xml[^>]*>/, '').replace(/<!DOCTYPE[^>]*>/, '').replace(/<metadata>[\s\S]*?<\/metadata>/, '')
      .replace(/width="[^"]*"\s*height="[^"]*"/, '');
    $$('[data-logo]').forEach(el => { el.innerHTML = clean; el.setAttribute('role', 'img'); el.setAttribute('aria-label', 'VNMSFX'); });
  }).catch(() => $$('[data-logo]').forEach(el => (el.textContent = 'VNMSFX')));

  /* ---------- build index + chapters ---------- */
  $('[data-index]').innerHTML = FILMS.map(f => `
    <li><a href="#${f.id}" data-peek="${f.id}" style="--accent:${f.accent}">
      <span class="ix-n mono">${f.n}</span>
      <span class="ix-t">${f.title[0]} <em>${f.title[1]}</em></span>
    </a></li>`).join('');

  $('[data-films]').innerHTML = FILMS.map(f => {
    const a = chars(f.title[0]);
    const b = chars(f.title[1], (f.title[0].match(/&[a-z]+;|./g) || []).length + 1);
    return `
    <section class="film" id="${f.id}" data-scene="film" data-film="${f.id}" style="--accent:${f.accent};--lq:url(${LQIP[f.id]})">
      <div class="pin">
        <div class="film-frame">
          <video class="film-video" src="/portfolio/media/${f.id}${LOOP}.mp4" poster="/portfolio/media/${f.id}-poster.jpg" muted playsinline preload="none"></video>
          <div class="film-shade"></div>
        </div>
        <h2 class="film-title" aria-label="${f.title.join(' ').replace(/&nbsp;/g, ' ')}">
          <span class="ft-a" aria-hidden="true">${a}</span>
          <span class="ft-b" aria-hidden="true"><em>${b}</em></span>
        </h2>
        <div class="film-meta">
          <p class="film-sub mono">${f.sub}</p>
          <p class="film-log">${f.logline}</p>
          <button class="film-play" data-play="${f.id}">
            <span class="fp-dot" aria-hidden="true"></span>
            <span>Watch the film</span>
          </button>
        </div>
      </div>
    </section>`;
  }).join('');

  /* ---------- scenes ---------- */
  const scenes = $$('[data-scene]').map(el => ({
    el, type: el.dataset.scene, p: 0, s: 0,
    video: $('video', el), tc: $('[data-scrub-tc]', el), top: 0, h: 0,
  }));

  const measure = () => {
    const y = scrollY;
    scenes.forEach(sc => { const r = sc.el.getBoundingClientRect(); sc.top = r.top + y; sc.h = sc.el.offsetHeight; });
  };

  const vh = () => innerHeight;
  const totalDur = FILMS.reduce((t, f) => t + f.dur, 0);
  const progEl = $('[data-progress]');
  const band = $('[data-band]');
  let lastY = scrollY, vel = 0, bandX = 0;

  const fmtTC = s => {
    const fr = Math.floor((s % 1) * 24), t = Math.floor(s);
    const p = n => String(n).padStart(2, '0');
    return `${p(Math.floor(t / 3600))}:${p(Math.floor(t / 60) % 60)}:${p(t % 60)}:${p(fr)}`;
  };

  // seek only when the decoder is free, so scrubbing never stacks up
  const seek = (v, t) => {
    if (!v || !v.duration || v.seeking) return;
    const target = clamp(t, 0, v.duration - 0.05);
    if (Math.abs(v.currentTime - target) > 1 / 30) v.currentTime = target;
  };

  let lastT = performance.now();
  const tick = (now = performance.now()) => {
    const y = scrollY, H = vh();
    // frame-rate independent smoothing: same feel at 30, 60 or 120 fps
    const dt = Math.min(1000, now - lastT) / 16.667; lastT = now;
    const k = 1 - Math.pow(1 - 0.14, dt);
    vel += ((y - lastY) / Math.max(dt, 1) - vel) * Math.min(1, 0.15 * dt); lastY = y;
    const docP = clamp(y / (document.documentElement.scrollHeight - H));
    progEl.style.transform = `scaleX(${docP})`;

    scenes.forEach(sc => {
      const span = Math.max(1, sc.h - H);
      const target = clamp((y - sc.top) / span);
      // smooth toward the scroll so motion feels weighted, not stepped
      sc.s += (target - sc.s) * (reduce ? 1 : k);
      if (Math.abs(target - sc.s) < 0.0005) sc.s = target;
      const p = sc.s;
      const on = y + H > sc.top && y < sc.top + sc.h;
      if (!on && sc.wasOff) return;
      sc.wasOff = !on;
      const st = sc.el.style;

      if (reduce) return;
      // the window open is triggered, not scrubbed: one flick past the line plays the whole open
      // hero: any scroll at all. films: once the small window is in view, one scroll plays the whole grow
      const lead = y - sc.top;
      const go = sc.type === 'hero' ? lead > 8 : lead > -H * .12;
      const back = sc.type === 'hero' ? lead < 2 : lead < -H * .5;
      if (go) sc.want = 1; else if (back) sc.want = 0;
      sc.ov = clamp((sc.ov || 0) + (sc.want ? 1 : -1) * (dt * 16.667) / OPEN_MS);
      const o = easeIO(sc.ov);
      if (sc.type === 'hero') {
        st.setProperty('--o', o.toFixed(4));
        st.setProperty('--q', ease(map(p, .2, .55)).toFixed(4));
      } else {
        const a = ease(map(p, 0, .14));
        const m = ease(map(p, .56, .74));
        const x = map(p, .92, 1);
        st.setProperty('--a', a.toFixed(4));
        st.setProperty('--o', o.toFixed(4));
        st.setProperty('--m', m.toFixed(4));
        st.setProperty('--x', x.toFixed(4));
        st.setProperty('--sp', p.toFixed(4));
        sc.el.classList.toggle('meta-on', m > .5);
        // desktop scrubs the film with the scroll; touch screens play it (iOS seeks too slowly to scrub)
        if (!reduce && on && fine) {
          const v = sc.video;
          seek(v, map(p, .02, .98) * (v.duration || 8));
          if (sc.tc && v.duration) sc.tc.textContent = `00:${String(Math.floor(v.currentTime)).padStart(2, '0')}:${String(Math.floor((v.currentTime % 1) * 24)).padStart(2, '0')}`;
        }
      }
    });

    // band drifts on its own and leans into scroll speed
    if (band) {
      bandX -= (0.6 + Math.abs(vel) * 0.35) * Math.min(dt, 4);
      const w = band.scrollWidth / 2;
      if (-bandX > w) bandX += w;
      band.style.transform = `translate3d(${bandX}px,0,0) skewX(${clamp(-vel * 0.12, -10, 10)}deg)`;
    }
    requestAnimationFrame(tick);
  };

  if (HD) { const hv = $('.hero-video'); hv.src = '/portfolio/media/hero-reel-1080.mp4'; hv.play().catch(() => {}); }

  /* ---------- reveal on enter ---------- */
  // watch the parent: a target hidden by its own clip-path is never reported as visible
  const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && e.target.__reveal.classList.add('in')), { threshold: 0.2 });
  $$('.brands-row li').forEach((li, i) => li.style.setProperty('--i', i));
  // brands: one line that drifts sideways (a copy follows so the loop never gaps); pauses under the cursor
  const brow = $('[data-brands]');
  if (brow && !reduce) {
    const orig = [...brow.children];
    orig.forEach(li => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelector('img').alt = ''; brow.append(c); });
    const measure = () => {
      const set = brow.children[orig.length].offsetLeft - orig[0].offsetLeft;
      brow.style.setProperty('--set', set + 'px');
      brow.style.setProperty('--dur', Math.round(set / 45) + 's');
    };
    brow.classList.add('drift');
    Promise.all(orig.map(li => li.querySelector('img').decode().catch(() => {}))).then(measure);
    addEventListener('resize', measure);
  }
  // each logo brightens with the cursor's distance, a soft key light follows it
  if (brow && fine && !reduce) {
    const lis = [...brow.children];
    brow.addEventListener('pointermove', e => {
      const r = brow.getBoundingClientRect();
      brow.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      brow.style.setProperty('--my', (e.clientY - r.top) + 'px');
      lis.forEach(li => {
        const c = li.getBoundingClientRect(), d = Math.hypot(e.clientX - (c.left + c.width / 2), e.clientY - (c.top + c.height / 2));
        const p = Math.max(0, 1 - d / (c.width * 1.1));
        li.style.setProperty('--p', p.toFixed(3));
      });
    });
    brow.addEventListener('pointerleave', () => {
      brow.style.setProperty('--mx', '-999px');
      lis.forEach(li => li.style.removeProperty('--p'));
    });
  }
  $$('[data-reveal], .index-list li, .brands').forEach(el => { const w = el.hasAttribute('data-reveal') ? el.parentElement : el; w.__reveal = el; io.observe(w); });

  /* ---------- index hover peek (desktop only) ---------- */
  const peek = $('.index-peek'), pv = $('video', peek);
  pv.muted = true;
  if (fine) {
    let px = 0, py = 0, tx = 0, ty = 0;
    $('.index').addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; });
    $$('[data-peek]').forEach(a => {
      a.addEventListener('pointerenter', () => {
        const src = `/portfolio/media/${a.dataset.peek}-loop.mp4`; // peek is small, 720p is plenty
        if (!pv.src.endsWith(src)) { pv.src = src; }
        pv.play().catch(() => {});
        peek.classList.add('on');
      });
      a.addEventListener('pointerleave', () => { peek.classList.remove('on'); });
    });
    const follow = () => {
      px += (tx - px) * 0.16; py += (ty - py) * 0.16;
      peek.style.transform = `translate3d(${px}px,${py}px,0) translate(-50%,-50%) rotate(${clamp((tx - px) * 0.04, -6, 6)}deg)`;
      requestAnimationFrame(follow);
    };
    follow();
  }

  /* ---------- player: the film settles out of its window into the player ---------- */
  const dlg = $('[data-player]'), dv = $('video', dlg), cap = $('.player-cap', dlg), share = $('[data-share]', dlg);
  const big = () => Math.min(screen.width, screen.height) * devicePixelRatio >= 900 && !(navigator.connection && navigator.connection.saveData);
  const settle = (from, back) => {
    // from: the rect of the window on the page. The player video is fitted inside the screen,
    // so start it scaled up to cover that window (the same crop you were looking at) and ease to fit.
    const to = dv.getBoundingClientRect();
    if (!from || !to.width || reduce) return Promise.resolve();
    const s = Math.max(from.width / to.width, from.height / to.height);
    const dx = (from.left + from.width / 2) - (to.left + to.width / 2), dy = (from.top + from.height / 2) - (to.top + to.height / 2);
    const k = [{ transform: `translate(${dx}px,${dy}px) scale(${s})` }, { transform: 'none' }];
    return dv.animate(back ? k.reverse() : k, { duration: back ? 420 : 720, easing: 'cubic-bezier(.2,.7,.1,1)', fill: back ? 'forwards' : 'none' }).finished;
  };
  let openFilm = null, fromRect = null;
  const still = v => {
    // the exact frame the scroll left on screen, so the hand-off has no jump
    try {
      if (!v || v.readyState < 2) return '';
      const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight;
      c.getContext('2d').drawImage(v, 0, 0); return c.toDataURL('image/jpeg', .85);
    } catch (e) { return ''; }
  };
  const openPlayer = (f, frameEl) => {
    openFilm = f;
    fromRect = frameEl ? frameEl.getBoundingClientRect() : null;
    dv.src = big() && f.hq ? f.hq : `/portfolio/media/${f.id}-${big() ? '1080' : '720'}.mp4`;
    dv.poster = still(frameEl && $('video', frameEl)) || `/portfolio/media/${f.id}-poster.jpg`;
    cap.innerHTML = `${f.n} &nbsp; ${f.title.join(' ')} &nbsp;/&nbsp; ${f.sub}`;
    share.textContent = 'Copy link';
    dlg.showModal();
    requestAnimationFrame(() => dlg.classList.add('in'));
    settle(fromRect).then(() => dv.play().catch(() => {}));
  };
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-play]');
    if (!b) return;
    const f = FILMS.find(x => x.id === b.dataset.play);
    const sec = b.closest('.film');
    openPlayer(f, sec && $('.film-frame', sec));
  });
  let closing = false;
  const close = async () => {
    if (closing || !dlg.open) return; closing = true;
    dv.pause(); dlg.classList.remove('in');
    await settle(fromRect, true).catch(() => {});
    dv.getAnimations().forEach(a => a.cancel());
    dv.removeAttribute('src'); dv.load(); dlg.close(); closing = false;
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

  /* ---------- claim: strike "8 weeks" as the line scrolls up the screen ---------- */
  const claim = $('[data-claim]');
  if (claim) {
    const cupd = () => { const r = claim.getBoundingClientRect(); claim.style.setProperty('--c', reduce ? 1 : ease(map(r.top, innerHeight * .75, innerHeight * .15)).toFixed(3)); };
    addEventListener('scroll', cupd, { passive: true }); addEventListener('resize', cupd); cupd();
  }

  /* ---------- dot wave: a perspective grid of dots riding layered sines, transients rolling through ---------- */
  function dotWave(cv) {
    const cx = cv.getContext('2d'), COLS = phone ? 58 : 92, ROWS = phone ? 58 : 92;
    let W = 0, H = 0, dpr = 1, raf = 0, run = false, t0 = performance.now();
    const size = () => { dpr = Math.min(2, devicePixelRatio || 1); W = cv.clientWidth; H = cv.clientHeight; cv.width = W * dpr; cv.height = H * dpr; };
    const draw = now => {
      const t = (now - t0) / 1000;
      if (cv.clientWidth !== W || cv.clientHeight !== H) size();
      cx.setTransform(dpr, 0, 0, dpr, 0, 0); cx.clearRect(0, 0, W, H);
      // the field spins, a kick drum pumps it, ripples fire from the centre, and a waveform runs across it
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
          // spin around the vertical axis, then tilt toward the camera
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

  /* ---------- campaign suite: scroll picks the deliverable, its media plays ---------- */
  const suite = $('[data-suite]');
  if (suite) {
    const vids = $$('video', suite);
    let loaded = false, inView = false, on = -1;
    const load = () => { if (loaded) return; loaded = true; vids.forEach(v => { v.src = `/portfolio/media/${v.dataset.src}${LOOP}.mp4`; }); };
    const playOn = () => vids.forEach(v => { const live = inView && v.closest('.ss').classList.contains('live'); if (live && v.paused) v.play().catch(() => {}); else if (!live && !v.paused) v.pause(); });
    const wave = dotWave($('[data-wave]', suite));
    new IntersectionObserver(es => es.forEach(e => { inView = e.isIntersecting; if (inView) load(); playOn(); wave.set(inView && on === 3); }), { rootMargin: '50% 0px' }).observe(suite);
    const stages = $$('.ss', suite);
    const upd = () => {
      const r = suite.getBoundingClientRect(), span = Math.max(1, suite.offsetHeight - innerHeight);
      const p = clamp(-r.top / span);
      const n = reduce ? 3 : Math.min(3, Math.floor(p * 4.6));
      suite.style.setProperty('--t', map(p, .82, 1).toFixed(3));
      if (n !== on) { on = n; suite.dataset.on = n; stages.forEach((st, i) => st.classList.toggle('live', i === n)); playOn(); wave.set(inView && n === 3); }
    };
    addEventListener('scroll', upd, { passive: true }); addEventListener('resize', upd); upd();

    // pick what you need: the call button carries the picks into the email subject
    const picks = $$('.suite-pick', suite), cta = $('[data-suite-cta]', suite);
    const join = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' + ' + a[a.length - 1];
    const sync = () => {
      const on = picks.filter(b => b.getAttribute('aria-pressed') === 'true').map(b => b.dataset.pick);
      const what = on.length === picks.length ? 'the full campaign' : join(on);
      cta.innerHTML = (on.length ? `Book a call: ${what}` : 'Tell us what you need') + ' <span aria-hidden="true">&rarr;</span>';
      cta.dataset.notes = on.length ? `Interested in: ${what}` : '';
    };
    picks.forEach(b => b.addEventListener('click', () => { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') === 'true' ? 'false' : 'true'); sync(); }));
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
  // load it once the page has settled, so it never competes with the films
  (window.requestIdleCallback || (f => setTimeout(f, 2500)))(loadCal, { timeout: 4000 });
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-cal]');
    if (!a || !calReady) return; // not loaded: the link opens cal.com in a new tab
    e.preventDefault();
    const config = { layout: 'month_view', theme: 'dark' };
    if (a.dataset.notes) config.notes = a.dataset.notes;
    Cal.ns.vx('modal', { calLink: CAL_LINK, config });
  });

  /* ---------- go ---------- */
  measure();
  addEventListener('resize', measure);
  addEventListener('load', measure);
  new ResizeObserver(measure).observe(document.body);
  const films = $$('.film-video');
  $('.hero-window').style.setProperty('--lq', `url(${LQIP['hero-reel']})`);
  // each film starts downloading only when it is about a screen and a half away, nearest first,
  // instead of all five loops (60+ MB at 1080p) racing the hero on page load
  const near = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    const v = e.target.__v; near.unobserve(e.target);
    v.preload = 'auto'; v.load();
    // Safari will not seek a video that has never played; prime it silently
    if (fine) v.play().then(() => v.pause()).catch(() => {});
  }), { rootMargin: '150% 0px' });
  films.forEach(v => { v.closest('.film').__v = v; near.observe(v.closest('.film')); });
  if (!fine) {
    // touch: each film loops while its chapter is on screen, pauses when it leaves
    const vio = new IntersectionObserver(es => es.forEach(e => {
      const v = e.target.__v;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }), { rootMargin: '25% 0px' });
    films.forEach(v => { v.loop = true; v.autoplay = true; vio.observe(v.closest('.film')); });
  }
  // Low Power Mode blocks autoplay until the first touch; start whatever is on screen then
  const wake = () => {
    const hv = $('.hero-video'); if (hv.paused) hv.play().catch(() => {});
    if (!fine) films.forEach(v => { const r = v.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight && v.paused) v.play().catch(() => {}); });
  };
  ['touchstart', 'touchend', 'click', 'scroll'].forEach(t => addEventListener(t, wake, { passive: true }));
  if (reduce) document.documentElement.classList.add('reduce');
  requestAnimationFrame(tick);
})();
