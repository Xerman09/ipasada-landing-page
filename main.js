/* iPasada landing page behaviour: theme, language, menu, reveals, videos, tagline, forms. */

// Where the forms go. Set FORM_ENDPOINT to a form service URL (for example a Formspree form)
// that accepts a JSON POST. Until then the forms open an email to CONTACT_EMAIL.
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = '{{contact_email}}';

// Store pages for each app. Leave a link empty until the store has published the app: an empty
// link hides its button, and the Android APK becomes the main download instead.
// Expected: https://play.google.com/store/apps/details?id=ph.itrike.customer (passenger),
// https://play.google.com/store/apps/details?id=ph.itrike.rider (driver), and the App Store
// links Apple gives each app (https://apps.apple.com/ph/app/ipasada/id...).
const STORE_LINKS = {
  passenger: { play: '', appStore: '' },
  driver: { play: '', appStore: '' },
};

const root = document.documentElement;
root.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const I18N = window.IPASADA_I18N || { fil: {}, ui: { en: {}, fil: {} } };

/* ---------- Language ---------- */
const lang = () => (root.getAttribute('lang') === 'fil' ? 'fil' : 'en');
const t = (key, vars = {}) => {
  const s = I18N.ui[lang()][key] ?? I18N.ui.en[key] ?? key;
  return s.replace(/\{(\w+)\}/g, (_, k) => vars[k] ?? '');
};

const english = new Map(); // element -> original English innerHTML
const englishAttr = new Map(); // element -> { attr: original }
document.querySelectorAll('[data-i18n]').forEach((el) => english.set(el, el.innerHTML));
document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
  const saved = {};
  el.dataset.i18nAttr.split(';').forEach((pair) => { const [attr] = pair.split(':'); saved[attr] = el.getAttribute(attr); });
  englishAttr.set(el, saved);
});

const onLangChange = [];
function applyLang(next, save) {
  root.setAttribute('lang', next);
  english.forEach((en, el) => {
    const fil = I18N.fil[el.dataset.i18n];
    el.innerHTML = next === 'fil' && fil ? fil : en;
  });
  englishAttr.forEach((saved, el) => {
    el.dataset.i18nAttr.split(';').forEach((pair) => {
      const [attr, key] = pair.split(':');
      const fil = I18N.fil[key];
      el.setAttribute(attr, next === 'fil' && fil ? fil : saved[attr]);
    });
  });
  document.querySelectorAll('[data-lang-toggle]').forEach((b) => {
    b.textContent = next === 'fil' ? 'EN' : 'FIL';
    b.setAttribute('aria-label', next === 'fil' ? 'Read in English' : 'Basahin sa Filipino');
  });
  updateThemeLabel();
  onLangChange.forEach((fn) => fn());
  if (save) { try { localStorage.setItem('ipasada-lang', next); } catch (e) {} }
}

/* ---------- Theme ---------- */
const systemDark = window.matchMedia('(prefers-color-scheme: dark)');
const isDark = () => root.dataset.theme ? root.dataset.theme === 'dark' : systemDark.matches;
function updateThemeLabel() {
  document.querySelectorAll('[data-theme-toggle]').forEach((b) =>
    b.setAttribute('aria-label', t(isDark() ? 'theme.toLight' : 'theme.toDark')));
}
document.querySelectorAll('[data-theme-toggle]').forEach((b) => b.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  root.dataset.theme = next;
  try { localStorage.setItem('ipasada-theme', next); } catch (e) {}
  updateThemeLabel();
}));
systemDark.addEventListener('change', updateThemeLabel);

document.querySelectorAll('[data-lang-toggle]').forEach((b) =>
  b.addEventListener('click', () => applyLang(lang() === 'fil' ? 'en' : 'fil', true)));

/* ---------- Mobile menu ---------- */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', t(open ? 'menu.close' : 'menu.open'));
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) {
      menu.hidden = false;
      requestAnimationFrame(() => menu.classList.add('is-open'));
    } else {
      menu.classList.remove('is-open');
      setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 300);
    }
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setOpen(false); toggle.focus(); }
  });
  window.matchMedia('(min-width: 1081px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();

/* ---------- Current section in the nav ---------- */
(() => {
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = [...document.querySelectorAll('main > section[id]')];
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((a) => {
        if (a.getAttribute('href') === '#' + entry.target.id) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  sections.forEach((s) => io.observe(s));
})();

/* ---------- Scroll reveals (once each) ---------- */
(() => {
  const items = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('is-visible')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('is-visible'); io.unobserve(entry.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px' });
  items.forEach((el) => io.observe(el));
})();

/* ---------- Clips: play only while on screen; never autoplay with reduced motion ---------- */
(() => {
  const clips = document.querySelectorAll('video.clip');
  if (reduceMotion) { clips.forEach((v) => { v.controls = true; }); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      const v = entry.target;
      if (entry.isIntersecting) { v.preload = 'auto'; v.play().catch(() => { v.controls = true; }); }
      else v.pause();
    });
  }, { threshold: 0.25 });
  clips.forEach((v) => io.observe(v));
})();

/* ---------- Tagline: words light up one at a time as the section scrolls ---------- */
(() => {
  const el = document.querySelector('[data-tagline]');
  if (!el) return;
  let words = [];

  const wrap = () => {
    const parts = el.innerHTML.split(/(<br\s*\/?>)/i);
    el.innerHTML = parts.map((part) =>
      /^<br/i.test(part) ? part : part.split(/(\s+)/).map((w) => (w.trim() ? `<span class="word">${w}</span>` : w)).join('')
    ).join('');
    words = [...el.querySelectorAll('.word')];
    if (reduceMotion) words.forEach((w) => w.classList.add('is-on')); else update();
  };

  let ticking = false;
  function update() {
    ticking = false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // Starts when the text's top reaches 80% of the screen, ends when its bottom reaches 45%.
    const start = vh * 0.8;
    const end = vh * 0.45;
    const progress = (start - rect.top) / (start - end + rect.height);
    const lit = Math.round(Math.min(1, Math.max(0, progress)) * words.length);
    words.forEach((w, i) => w.classList.toggle('is-on', i < lit));
  }
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  if (!reduceMotion) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); update(); }
        else window.removeEventListener('scroll', onScroll);
      });
    }).observe(el);
  }
  onLangChange.push(wrap);
  wrap();
})();

/* ---------- Sticky phone CTA: shown after the hero, hidden where the app buttons or a form already are ---------- */
(() => {
  const bar = document.querySelector('.sticky-cta');
  const heroActions = document.querySelector('.hero-actions');
  const hideAt = ['download', 'contact', 'get-app'].map((id) => document.getElementById(id)).filter(Boolean);
  if (!bar || !heroActions) return;
  let pastHero = false;
  const inView = new Set();
  const render = () => {
    const show = pastHero && inView.size === 0;
    bar.classList.toggle('is-shown', show);
    bar.setAttribute('aria-hidden', String(!show));
    bar.querySelector('a').tabIndex = show ? 0 : -1;
  };
  new IntersectionObserver(([e]) => { pastHero = !e.isIntersecting && e.boundingClientRect.top < 0; render(); }).observe(heroActions);
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) inView.add(e.target); else inView.delete(e.target); });
    render();
  });
  hideAt.forEach((el) => io.observe(el));
})();

/* ---------- Forms (contact and waitlist) ---------- */
(() => {
  const phoneRe = /^(\+?63|0)9\d{9}$/;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const rules = {
    text: (v) => v.trim().length > 1,
    select: (v) => v !== '',
    contact: (v) => phoneRe.test(v.replace(/[\s-]/g, '')) || emailRe.test(v.trim()),
  };

  document.querySelectorAll('form[data-form]').forEach((form) => {
    const status = form.querySelector('.form-status');
    const button = form.querySelector('button[type="submit"]');
    const inputs = [...form.querySelectorAll('[data-rule]')];

    const check = (input) => {
      const ok = rules[input.dataset.rule](input.value);
      const err = input.parentElement.querySelector('.field-error');
      if (!err.id) err.id = input.id + '-err';
      input.setAttribute('aria-invalid', String(!ok));
      if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', err.id);
      err.hidden = ok;
      return ok;
    };
    inputs.forEach((input) => {
      input.addEventListener('blur', () => { if (input.value) check(input); });
      input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(input); });
      input.addEventListener('change', () => { if (input.getAttribute('aria-invalid') === 'true') check(input); });
    });

    const setStatus = (text, kind) => {
      status.textContent = text;
      status.className = 'form-status caption-2' + (kind ? ' is-' + kind : '');
    };

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      const results = inputs.map(check);
      if (results.includes(false)) {
        setStatus(t('form.fix'), 'error');
        form.querySelector('[aria-invalid="true"]').focus();
        return;
      }
      const data = Object.fromEntries(new FormData(form));
      data.form = form.dataset.form;
      data.language = lang();

      if (!FORM_ENDPOINT) {
        const lines = Object.entries(data).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');
        const subject = form.dataset.form === 'waitlist' ? `iPasada waitlist: ${data.town}` : `iPasada for ${data.town}`;
        window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines)}`;
        setStatus(t('form.mail'), 'ok');
        return;
      }

      button.disabled = true;
      const label = button.innerHTML;
      button.textContent = t('form.sending');
      setStatus('', '');
      try {
        const res = await fetch(FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(data),
        });
        if (!res.ok) throw new Error(String(res.status));
        form.reset();
        inputs.forEach((i) => i.removeAttribute('aria-invalid'));
        setStatus(form.dataset.form === 'waitlist'
          ? t('form.okWaitlist', { town: data.town })
          : t('form.ok', { name: data.name, contact: data.contact }), 'ok');
      } catch {
        setStatus(t('form.failed'), 'error');
      } finally {
        button.disabled = false;
        button.innerHTML = label;
      }
    });
  });
})();

/* ---------- Store buttons ---------- */
(() => {
  const linkFor = (pair) => { const [app, store] = pair.split(':'); return (STORE_LINKS[app] || {})[store] || ''; };
  document.querySelectorAll('[data-store]').forEach((a) => {
    const url = linkFor(a.dataset.store);
    a.hidden = !url;
    if (url) { a.href = url; a.target = '_blank'; a.rel = 'noopener'; }
  });
  // A group with a live store link shows the APK as a quiet text link; without one the APK is the main button.
  document.querySelectorAll('[data-store-group]').forEach((g) => {
    const links = STORE_LINKS[g.dataset.storeGroup] || {};
    g.classList.toggle('has-store', Object.values(links).some(Boolean));
  });
  document.querySelectorAll('[data-store-fallback]').forEach((el) => { el.hidden = Boolean(linkFor(el.dataset.storeFallback)); });
})();

/* ---------- App downloads ---------- */
(() => {
  const links = document.querySelectorAll('[data-apk]');
  if (!links.length) return;
  const state = {}; // name -> { ok, size }
  const render = () => {
    links.forEach((a) => {
      const name = a.dataset.apk;
      const st = state[name];
      if (!st) return;
      document.querySelectorAll(`[data-apk-meta="${name}"]`).forEach((meta) => {
        if (st.ok) meta.textContent = st.size ? t('dl.size', { size: st.size }) : t('dl.apk');
        else meta.textContent = t('dl.soon');
      });
    });
  };
  // One check per file, shared by every link to it.
  const checks = {};
  links.forEach((a) => {
    const name = a.dataset.apk;
    const href = a.getAttribute('href');
    checks[href] = checks[href] || fetch(href, { method: 'HEAD', cache: 'no-store' });
    checks[href]
      .then((res) => {
        const ct = res.headers.get('content-type') || '';
        if (!res.ok || ct.includes('text/html')) throw new Error('missing');
        const bytes = Number(res.headers.get('content-length')) || 0;
        state[name] = { ok: true, size: bytes ? (bytes / 1048576).toFixed(1) : '' };
      })
      .catch(() => {
        state[name] = { ok: false };
        a.classList.add('is-disabled');
        const qr = document.querySelector(`[data-apk-qr="${name}"]`);
        if (qr) qr.hidden = true; // never show a code that leads to a missing file
        a.setAttribute('aria-disabled', 'true');
        a.removeAttribute('href');
        a.removeAttribute('download');
      })
      .finally(render);
  });
  onLangChange.push(render);
})();

/* ---------- Start ---------- */
if (lang() === 'fil') applyLang('fil', false); else updateThemeLabel();
