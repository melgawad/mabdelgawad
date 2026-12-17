/* Progressive enhancement: the page is fully readable without this file. */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  const menuBtn = $('.menu-btn');
  const menuLabel = $('.menu-label', menuBtn);
  const menu = $('#nav-links');
  const setMenu = (open) => {
    menu.classList.toggle('open', open);
    menuBtn.setAttribute('aria-expanded', String(open));
    menuLabel.textContent = open ? 'Close' : 'Menu';
  };
  menuBtn.addEventListener('click', () => setMenu(!menu.classList.contains('open')));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setMenu(false); });
  document.addEventListener('click', (e) => { if (!e.target.closest('.nav')) setMenu(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('open')) { setMenu(false); menuBtn.focus(); }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 1040) setMenu(false); });

  /* ---------- Reveal on scroll, with a small stagger per group ---------- */
  const reveals = $$('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    const groups = new Map();
    reveals.forEach((el) => {
      const parent = el.parentElement;
      const i = groups.get(parent) || 0;
      groups.set(parent, i + 1);
      el.style.setProperty('--d', Math.min(i, 6) * 0.07 + 's');
    });
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('in'));
  }

  /* ---------- Rotating specialization ---------- */
  const rot = $('.rotator');
  if (rot) {
    rot.setAttribute('aria-hidden', 'true');
    const words = rot.dataset.words.split('|');
    if (reduceMotion) {
      rot.classList.add('static');
    } else {
      let w = 0, c = words[0].length, deleting = true;
      const tick = () => {
        if (deleting) {
          c -= 1;
          rot.textContent = words[w].slice(0, c) || '\u200b';
          if (c === 0) { deleting = false; w = (w + 1) % words.length; }
          setTimeout(tick, 40);
        } else {
          c += 1;
          rot.textContent = words[w].slice(0, c);
          if (c === words[w].length) { deleting = true; setTimeout(tick, 2200); } else setTimeout(tick, 75);
        }
      };
      setTimeout(tick, 2400);
    }
  }

  /* ---------- Count-up stats ---------- */
  const counters = $$('.count');
  const runCount = (el) => {
    const to = Number(el.dataset.to);
    const start = performance.now();
    const dur = 1200;
    const step = (t) => {
      const p = Math.min((t - start) / dur, 1);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  };
  if ('IntersectionObserver' in window && !reduceMotion) {
    const co = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { runCount(en.target); co.unobserve(en.target); } });
    }, { threshold: 0.6 });
    counters.forEach((el) => co.observe(el));
  }

  /* ---------- Pipeline stages as an accessible tab set ---------- */
  const list = $('.stages');
  const tabs = $$('.stage');
  list.setAttribute('role', 'tablist');
  list.setAttribute('aria-label', 'Observability pipeline stages');
  $$('li', list).forEach((li) => li.setAttribute('role', 'presentation'));
  const panelOf = (tab) => document.getElementById(tab.getAttribute('aria-controls'));
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute('aria-selected', String(on));
    t.tabIndex = on ? 0 : -1;
    panelOf(t).hidden = !on;
  });
  tabs.forEach((tab, i) => {
    tab.setAttribute('role', 'tab');
    const panel = panelOf(tab);
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', tab.id);
    panel.tabIndex = 0;
    tab.addEventListener('click', () => select(tab));
    tab.addEventListener('keydown', (e) => {
      const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      let next = step ? tabs[(i + step + tabs.length) % tabs.length] : null;
      if (e.key === 'Home') next = tabs[0];
      if (e.key === 'End') next = tabs[tabs.length - 1];
      if (next) { e.preventDefault(); select(next); next.focus(); }
    });
  });
  select(tabs[0]);

  /* ---------- Course filters, with counts ---------- */
  const filters = $$('.filter');
  const creds = $$('.cred');
  filters.forEach((btn) => {
    const key = btn.dataset.filter;
    const n = key === 'all' ? creds.length : creds.filter((c) => c.dataset.category === key).length;
    $('.n', btn).textContent = n;
    btn.addEventListener('click', () => {
      filters.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      let shown = 0;
      creds.forEach((c) => {
        const hide = key !== 'all' && c.dataset.category !== key;
        c.hidden = hide;
        c.classList.remove('enter');
        if (!hide) {
          c.style.animationDelay = Math.min(shown, 10) * 0.035 + 's';
          void c.offsetWidth; // restart animation
          c.classList.add('enter');
          shown += 1;
        }
      });
      $('#filter-status').textContent = shown + ' courses shown';
    });
  });

  /* ---------- Card spotlight following the pointer ---------- */
  if (window.matchMedia('(hover: hover)').matches) {
    $$('.skill-card, .project').forEach((card) => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', e.clientX - r.left + 'px');
        card.style.setProperty('--my', e.clientY - r.top + 'px');
      });
    });
  }

  /* ---------- Scroll: progress bar, active link, header state, back to top ---------- */
  const links = $$('a', menu);
  const sections = $$('main > section');
  const toTop = $('.to-top');
  const topbar = $('.topbar');
  const bar = $('.progress span');
  let queued = false;
  const onScroll = () => {
    queued = false;
    const doc = document.documentElement;
    const max = doc.scrollHeight - window.innerHeight;
    const y = window.scrollY;
    bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    topbar.classList.toggle('scrolled', y > 8);
    const atEnd = y >= max - 4;
    let current = sections[0];
    sections.forEach((s) => { if (s.getBoundingClientRect().top <= 160) current = s; });
    if (atEnd) current = sections[sections.length - 1];
    links.forEach((a) => {
      if (a.hash === '#' + current.id) a.setAttribute('aria-current', 'true');
      else a.removeAttribute('aria-current');
    });
    toTop.classList.toggle('show', y > 600);
  };
  window.addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(onScroll); }
  }, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  onScroll();

  /* ---------- Copy email ---------- */
  const copy = $('.copy');
  if (copy && navigator.clipboard && !copy.dataset.copy.includes('PLACEHOLDER')) {
    copy.hidden = false;
    copy.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(copy.dataset.copy);
        copy.textContent = 'Copied';
        $('#copy-status').textContent = 'Email address copied';
      } catch (err) {
        copy.textContent = 'Copy failed';
      }
      setTimeout(() => { copy.textContent = 'Copy'; }, 2500);
    });
  }


  /* ---------- Certificate viewer: in-page preview with open/download of the original PDF ---------- */
  const dlg = $('#cert-viewer');
  if (dlg && typeof dlg.showModal === 'function') {
    const img = $('#viewer-img');
    const frame = $('.viewer-frame', dlg);
    const err = $('.viewer-error', dlg);
    const titleEl = $('#viewer-title');
    const subEl = $('#viewer-sub');
    const countEl = $('#viewer-count');
    const openA = $('#viewer-open');
    const dlA = $('#viewer-download');
    const prevB = $('.viewer-nav.prev', dlg);
    const nextB = $('.viewer-nav.next', dlg);
    let items = [];
    let idx = 0;

    const metaOf = (a) => {
      const box = a.closest('.cred, .headline-cert');
      const t = box && $('h4, h3', box);
      const sub = box && $('.hc-label, h4 + p', box);
      return {
        title: t ? t.textContent.trim() : 'Certificate',
        sub: sub ? sub.textContent.trim() : ''
      };
    };
    const visibleItems = () => $$('[data-preview]').filter((a) => !a.closest('[hidden]'));

    const show = (i) => {
      idx = (i + items.length) % items.length;
      const a = items[idx];
      const m = metaOf(a);
      const pdf = a.getAttribute('href');
      titleEl.textContent = m.title;
      subEl.textContent = m.sub;
      countEl.textContent = (idx + 1) + ' of ' + items.length;
      openA.href = pdf;
      dlA.href = pdf;
      dlA.setAttribute('download', pdf.split('/').pop());
      prevB.disabled = nextB.disabled = items.length < 2;
      frame.classList.remove('loaded', 'zoomed');
      img.classList.remove('ready');
      err.hidden = true;
      img.alt = 'Certificate: ' + m.title;
      img.src = a.dataset.preview;
      if (img.complete && img.naturalWidth) onLoad();
      // warm the next image so navigation feels instant
      const nx = items[(idx + 1) % items.length];
      if (nx) { const pre = new Image(); pre.src = nx.dataset.preview; }
    };
    function onLoad() { frame.classList.add('loaded'); img.classList.add('ready'); }
    img.addEventListener('load', onLoad);
    img.addEventListener('error', () => { frame.classList.add('loaded'); err.hidden = false; });

    const open = (a) => {
      items = visibleItems();
      if (!items.includes(a)) items = [a];
      show(items.indexOf(a));
      document.documentElement.classList.add('viewer-open');
      dlg.showModal();
    };
    dlg.addEventListener('close', () => {
      document.documentElement.classList.remove('viewer-open');
      img.removeAttribute('src');
    });

    document.addEventListener('click', (e) => {
      const a = e.target.closest('[data-preview]');
      if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
      e.preventDefault();
      open(a);
    });
    $('.viewer-close', dlg).addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
    prevB.addEventListener('click', () => show(idx - 1));
    nextB.addEventListener('click', () => show(idx + 1));
    dlg.addEventListener('keydown', (e) => {
      if (e.target.closest('a, button') && (e.key === 'Enter' || e.key === ' ')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); show(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); show(idx - 1); }
    });
    img.addEventListener('click', () => frame.classList.toggle('zoomed'));

    // swipe between certificates on touch screens
    let sx = null, sy = null;
    frame.addEventListener('touchstart', (e) => { if (e.touches.length === 1) { sx = e.touches[0].clientX; sy = e.touches[0].clientY; } }, { passive: true });
    frame.addEventListener('touchend', (e) => {
      if (sx === null || frame.classList.contains('zoomed')) return;
      const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) show(idx + (dx < 0 ? 1 : -1));
      sx = sy = null;
    }, { passive: true });
  }

  $('#year').textContent = new Date().getFullYear();
})();
