/* iPasada landing page behaviour: menu, scroll reveals, tagline reveal, contact form. */

// Where the contact form goes. Set FORM_ENDPOINT to a form service URL (for example a Formspree
// form) that accepts a JSON POST. Until then the form opens an email to CONTACT_EMAIL.
const FORM_ENDPOINT = '';
const CONTACT_EMAIL = '{{contact_email}}';

document.documentElement.classList.add('js');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Mobile menu ---------- */
(() => {
  const toggle = document.querySelector('.menu-toggle');
  const menu = document.getElementById('mobile-menu');
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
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
  window.matchMedia('(min-width: 861px)').addEventListener('change', (e) => { if (e.matches) setOpen(false); });
})();

/* ---------- Current section in the nav ---------- */
(() => {
  const links = [...document.querySelectorAll('.nav-links a')];
  const sections = links.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if (!sections.length) return;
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

/* ---------- Tagline: words light up one at a time as the section scrolls ---------- */
(() => {
  const el = document.querySelector('[data-tagline]');
  if (!el) return;

  // Wrap every word in a span, keeping the <br> line breaks.
  const parts = el.innerHTML.split(/(<br\s*\/?>)/i);
  el.innerHTML = parts.map((part) =>
    /^<br/i.test(part) ? part : part.split(/(\s+)/).map((w) => (w.trim() ? `<span class="word">${w}</span>` : w)).join('')
  ).join('');
  const words = [...el.querySelectorAll('.word')];

  if (reduceMotion) { words.forEach((w) => w.classList.add('is-on')); return; }

  let ticking = false;
  const update = () => {
    ticking = false;
    const rect = el.getBoundingClientRect();
    const vh = window.innerHeight;
    // Starts when the text's top reaches 80% of the screen, ends when its bottom reaches 45%.
    const start = vh * 0.8;
    const end = vh * 0.45;
    const progress = (start - rect.top) / (start - end + rect.height);
    const lit = Math.round(Math.min(1, Math.max(0, progress)) * words.length);
    words.forEach((w, i) => w.classList.toggle('is-on', i < lit));
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };

  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { window.addEventListener('scroll', onScroll, { passive: true }); update(); }
      else window.removeEventListener('scroll', onScroll);
    });
  });
  io.observe(el);
})();

/* ---------- Contact form ---------- */
(() => {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');

  const phoneRe = /^(\+?63|0)9\d{9}$/;
  const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  const rules = {
    name: (v) => v.trim().length > 1,
    role: (v) => v !== '',
    town: (v) => v.trim().length > 1,
    contact: (v) => { const s = v.replace(/[\s-]/g, ''); return phoneRe.test(s) || emailRe.test(v.trim()); },
  };
  const ids = { name: 'f-name', role: 'f-role', town: 'f-town', contact: 'f-contact' };

  const check = (key) => {
    const input = document.getElementById(ids[key]);
    const ok = rules[key](input.value);
    const err = document.getElementById(ids[key] + '-err');
    input.setAttribute('aria-invalid', String(!ok));
    if (ok) input.removeAttribute('aria-describedby'); else input.setAttribute('aria-describedby', err.id);
    err.hidden = ok;
    return ok;
  };

  Object.keys(ids).forEach((key) => {
    const input = document.getElementById(ids[key]);
    input.addEventListener('blur', () => { if (input.value) check(key); });
    input.addEventListener('input', () => { if (input.getAttribute('aria-invalid') === 'true') check(key); });
  });

  const setStatus = (text, kind) => {
    status.textContent = text;
    status.className = 'form-status caption-2' + (kind ? ' is-' + kind : '');
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const results = Object.keys(ids).map(check);
    if (results.includes(false)) {
      setStatus('Some fields need a fix before we can send this.', 'error');
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    const data = Object.fromEntries(new FormData(form));

    if (!FORM_ENDPOINT) {
      const body = `Name: ${data.name}\nRole: ${data.role}\nTown: ${data.town}\nContact: ${data.contact}\n\n${data.message || ''}`;
      window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('iPasada for ' + data.town)}&body=${encodeURIComponent(body)}`;
      setStatus('Your email app should open with the message ready to send.', 'ok');
      return;
    }

    button.disabled = true;
    const label = button.textContent;
    button.textContent = 'Sending';
    setStatus('', '');
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error(String(res.status));
      form.reset();
      setStatus(`Thanks, ${data.name}. We will get back to you at ${data.contact}.`, 'ok');
    } catch {
      setStatus('Sending failed. Check your connection and try again.', 'error');
    } finally {
      button.disabled = false;
      button.textContent = label;
    }
  });
})();
