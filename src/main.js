import './style.css';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { MorphSVGPlugin } from 'gsap/MorphSVGPlugin';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { Draggable } from 'gsap/Draggable';
import { InertiaPlugin } from 'gsap/InertiaPlugin';
import Lenis from 'lenis';
import { MONO, NIB } from './marks.js';

gsap.registerPlugin(ScrollTrigger, SplitText, MorphSVGPlugin, DrawSVGPlugin, Draggable, InertiaPlugin);

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];
const html = document.documentElement;
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const finePointer = matchMedia('(hover: hover) and (pointer: fine)').matches;
if (reduced) html.classList.add('no-motion');

/* ---------- Smooth scroll ---------- */
let lenis;
if (!reduced) {
  lenis = new Lenis({ lerp: 0.1, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((t) => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
}
const scrollTo = (target) => (lenis ? lenis.scrollTo(target, { offset: -80, duration: 1.4 }) : $(target)?.scrollIntoView());

/* ---------- Logo: wordmark letters + DL ⇄ nib morph ---------- */
function splitWordmarks() {
  $$('[data-wordmark]').forEach((el) => {
    el.innerHTML = [...el.textContent].map((c) => `<span class="ch">${c === ' ' ? '&nbsp;' : c}</span>`).join('');
  });
}

function bindLogoMorph() {
  $$('[data-logo]').forEach((logo) => {
    const path = $('.mark-path', logo);
    if (!path) return;
    const chars = $$('.ch', logo);
    let tl;
    logo.addEventListener('mouseenter', () => {
      tl?.kill();
      tl = gsap.timeline()
        .to(path, { morphSVG: { shape: NIB, type: 'rotational' }, duration: 0.8, ease: 'expo.inOut' })
        .to(chars, { yPercent: -100, duration: 0.35, stagger: 0.02, ease: 'power3.in' }, 0)
        .set(chars, { yPercent: 100 })
        .to(chars, { yPercent: 0, duration: 0.5, stagger: 0.02, ease: 'power3.out' });
    });
    logo.addEventListener('mouseleave', () => {
      gsap.to(path, { morphSVG: { shape: MONO, type: 'rotational' }, duration: 0.8, ease: 'expo.inOut', overwrite: 'auto' });
    });
  });
}

/* ---------- First-visit loader ---------- */
function runLoader() {
  const loader = $('[data-loader]');
  if (!loader || !html.classList.contains('first-visit')) return Promise.resolve();
  return new Promise((resolve) => {
    lenis?.stop();
    const year = { v: 1999 };
    const yEl = $('[data-loader-year]', loader);
    const tl = gsap.timeline({
      onComplete: () => {
        loader.remove();
        html.classList.remove('first-visit');
        try { sessionStorage.setItem('dl-loaded', '1'); } catch {}
        lenis?.start();
      },
    });
    tl.fromTo('.loader-stroke', { drawSVG: '0%' }, { drawSVG: '100%', duration: 1.6, ease: 'power2.inOut' })
      .to('.loader-fill', { opacity: 1, duration: 0.6 }, 1.2)
      .to('.loader-stroke', { opacity: 0, duration: 0.4 }, 1.4)
      .from('.loader-name', { yPercent: 100, autoAlpha: 0, duration: 0.8, ease: 'expo.out' }, 0.4)
      .from('.loader-year', { autoAlpha: 0, duration: 0.6 }, 0.6)
      .to(year, { v: new Date().getFullYear(), duration: 1.4, ease: 'power2.inOut', onUpdate: () => (yEl.textContent = Math.round(year.v)) }, 0.6)
      .to('.loader-fill', { morphSVG: NIB, duration: 0.7, ease: 'expo.inOut' }, 2.1)
      .to('.loader-fill', { morphSVG: MONO, duration: 0.7, ease: 'expo.inOut' }, 2.8)
      .to('[data-loader-line]', { scaleX: 1, duration: 0.7, ease: 'expo.inOut' }, 3.0)
      .to('.loader-inner', { autoAlpha: 0, y: -20, duration: 0.5 }, 3.4)
      .add(() => resolve(), 3.6)
      .to('.loader-top', { yPercent: -100, duration: 1.1, ease: 'expo.inOut' }, 3.6)
      .to('.loader-bottom', { yPercent: 100, duration: 1.1, ease: 'expo.inOut' }, 3.6)
      .to('[data-loader-line]', { autoAlpha: 0, duration: 0.3 }, 3.6);
  });
}

/* ---------- Page transitions: two halves close like a ledger ---------- */
function ledgerIn() {
  if (!html.classList.contains('transitioning')) return;
  try { sessionStorage.removeItem('dl-transition'); } catch {}
  gsap.timeline({ onComplete: () => html.classList.remove('transitioning') })
    .to('.ledger-mark', { autoAlpha: 0, scale: 0.7, duration: 0.4 })
    .to('.ledger-top', { scaleY: 0, duration: 0.9, ease: 'expo.inOut' }, 0.15)
    .to('.ledger-bottom', { scaleY: 0, duration: 0.9, ease: 'expo.inOut' }, 0.15);
}

function bindPageLeave() {
  if (reduced) return;
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
    const url = new URL(a.href, location.href);
    if (a.target === '_blank' || url.origin !== location.origin || a.hasAttribute('download')) return;
    if (url.pathname === location.pathname) {
      if (url.hash) { e.preventDefault(); scrollTo(url.hash === '#top' ? 0 : url.hash); }
      return;
    }
    e.preventDefault();
    closeMenu();
    gsap.set('.ledger', { visibility: 'visible' });
    gsap.timeline({
      onComplete: () => {
        try { sessionStorage.setItem('dl-transition', '1'); } catch {}
        location.href = url.href;
      },
    })
      .fromTo('.ledger-top', { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.inOut' })
      .fromTo('.ledger-bottom', { scaleY: 0 }, { scaleY: 1, duration: 0.7, ease: 'expo.inOut' }, 0)
      .fromTo('.ledger-mark', { autoAlpha: 0, scale: 0.6 }, { autoAlpha: 1, scale: 1, duration: 0.4 }, 0.45)
      .fromTo('.ledger-mark .mark', { rotate: -30 }, { rotate: 0, duration: 0.5 }, 0.45);
  });
  addEventListener('pageshow', (e) => {
    if (e.persisted) gsap.set(['.ledger-top', '.ledger-bottom'], { scaleY: 0 });
  });
}

/* ---------- Header ---------- */
function bindHeader() {
  const header = $('[data-header]');
  const bar = $('[data-progress]');
  let last = 0;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const y = self.scroll();
      header.classList.toggle('is-scrolled', y > 40);
      header.classList.toggle('is-hidden', y > 500 && y > last && !html.classList.contains('menu-open'));
      last = y;
      gsap.set(bar, { scaleX: self.progress });
    },
  });
  const toggle = $('[data-menu-toggle]');
  toggle?.addEventListener('click', () => (html.classList.contains('menu-open') ? closeMenu() : openMenu()));
}

let menuTl;
function openMenu() {
  const m = $('[data-mobile-menu]');
  html.classList.add('menu-open');
  $('[data-menu-toggle]').setAttribute('aria-expanded', 'true');
  m.setAttribute('aria-hidden', 'false');
  lenis?.stop();
  menuTl?.kill();
  menuTl = gsap.timeline()
    .set(m, { visibility: 'visible' })
    .fromTo('.mm-bg', { clipPath: 'circle(0% at calc(100% - 3rem) 2.6rem)' }, { clipPath: 'circle(150% at calc(100% - 3rem) 2.6rem)', duration: 0.9, ease: 'expo.inOut' })
    .fromTo('.mobile-menu li a', { yPercent: 110 }, { yPercent: 0, duration: 0.8, stagger: 0.06, ease: 'expo.out' }, 0.35)
    .fromTo('.mm-meta', { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.5 }, 0.6);
}
function closeMenu() {
  if (!html.classList.contains('menu-open')) return;
  const m = $('[data-mobile-menu]');
  html.classList.remove('menu-open');
  $('[data-menu-toggle]').setAttribute('aria-expanded', 'false');
  m.setAttribute('aria-hidden', 'true');
  lenis?.start();
  menuTl?.kill();
  menuTl = gsap.timeline()
    .to('.mobile-menu li a', { yPercent: -110, duration: 0.4, stagger: 0.03, ease: 'power3.in' })
    .to('.mm-bg', { clipPath: 'circle(0% at calc(100% - 3rem) 2.6rem)', duration: 0.7, ease: 'expo.inOut' }, 0.2)
    .set(m, { visibility: 'hidden' });
}

/* ---------- Bar Council disclaimer ---------- */
function disclaimer() {
  const d = $('[data-disclaimer]');
  if (!d) return;
  let ok = false;
  try { ok = localStorage.getItem('dl-disclaimer') === '1'; } catch {}
  if (ok || location.pathname.startsWith('/disclaimer')) return;
  d.hidden = false;
  lenis?.stop();
  gsap.from('.disclaimer-card', { y: 50, autoAlpha: 0, duration: 1, ease: 'expo.out' });
  gsap.from('.dc-mark .mark-path, .dc-mark path', { morphSVG: NIB, duration: 1.2, ease: 'expo.inOut', delay: 0.3 });
  $('[data-disclaimer-agree]', d).focus({ preventScroll: true });
  $('[data-disclaimer-agree]', d).addEventListener('click', () => {
    try { localStorage.setItem('dl-disclaimer', '1'); } catch {}
    gsap.to(d, { autoAlpha: 0, duration: 0.5, onComplete: () => { d.hidden = true; lenis?.start(); } });
  });
}

/* ---------- Spotlight: reveals the lit layer under the pointer ---------- */
function spotlight() {
  $$('[data-spotlight]').forEach((el) => {
    const radius = el.matches('[data-hero]') ? Math.max(innerWidth, innerHeight) * 0.22 : 260;
    const state = { x: el.offsetWidth * 0.7, y: el.offsetHeight * 0.4, r: 0 };
    const apply = () => { el.style.setProperty('--mx', state.x + 'px'); el.style.setProperty('--my', state.y + 'px'); el.style.setProperty('--r', state.r + 'px'); };
    apply();
    if (!finePointer) {
      // Touch: let the light drift on its own.
      gsap.to(state, { r: radius * 1.1, duration: 2, delay: 0.8, onUpdate: apply });
      gsap.to(state, { x: el.offsetWidth * 0.3, y: el.offsetHeight * 0.55, duration: 7, ease: 'sine.inOut', yoyo: true, repeat: -1, onUpdate: apply });
      return;
    }
    gsap.to(state, { r: radius * 0.75, duration: 2.2, delay: 0.6, ease: 'expo.out', onUpdate: apply });
    const qx = gsap.quickTo(state, 'x', { duration: 0.9, ease: 'power3', onUpdate: apply });
    const qy = gsap.quickTo(state, 'y', { duration: 0.9, ease: 'power3', onUpdate: apply });
    el.addEventListener('mousemove', (e) => {
      const b = el.getBoundingClientRect();
      qx(e.clientX - b.left);
      qy(e.clientY - b.top);
    });
    el.addEventListener('mouseenter', () => gsap.to(state, { r: radius, duration: 0.8, ease: 'expo.out', onUpdate: apply, overwrite: 'auto' }));
    el.addEventListener('mouseleave', () => gsap.to(state, { r: radius * 0.45, duration: 1, ease: 'expo.out', onUpdate: apply, overwrite: 'auto' }));
  });
}

/* ---------- Hero ---------- */
function heroIntro() {
  const title = $('[data-hero-title]');
  if (!title) return;
  gsap.set('[data-hero-title], [data-hero-item], [data-hero-badge]', { visibility: 'visible' });
  if (reduced) return;
  const split = SplitText.create(title, { type: 'lines,chars', mask: 'lines', linesClass: 'line-mask' });
  const tl = gsap.timeline({ delay: 0.1 });
  tl.from(split.chars, { yPercent: 115, rotate: 8, duration: 1.3, stagger: 0.018, ease: 'expo.out' })
    .from('[data-hero-item]', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1, ease: 'expo.out' }, 0.5);

  const badge = $('[data-hero-badge]');
  if (badge) {
    tl.from(badge, { scale: 0.4, rotate: -120, autoAlpha: 0, duration: 1.6, ease: 'expo.out' }, 0.3);
    gsap.to('.badge-ring', { rotate: 360, duration: 30, repeat: -1, ease: 'none', transformOrigin: '50% 50%' });
    const p = $('.mark-path', badge);
    gsap.timeline({ repeat: -1, repeatDelay: 2.5, delay: 3 })
      .to(p, { morphSVG: { shape: NIB, type: 'rotational' }, duration: 1, ease: 'expo.inOut' })
      .to(p, { morphSVG: { shape: MONO, type: 'rotational' }, duration: 1, ease: 'expo.inOut' }, '+=2');
  }

  const hero = $('[data-hero]');
  if (hero) {
    const st = { trigger: hero, start: 'top top', end: 'bottom top', scrub: true };
    gsap.to('.hero-bg', { yPercent: 12, scale: 1.06, ease: 'none', scrollTrigger: st });
    gsap.to('.hero-inner', { yPercent: 18, autoAlpha: 0.2, ease: 'none', scrollTrigger: st });
    gsap.to(badge, { yPercent: -60, rotate: 90, ease: 'none', scrollTrigger: st });
  }
  const ph = $('.page-hero');
  if (ph) {
    gsap.to('.ph-mark', { rotate: 40, yPercent: -20, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.to('.ph-bg img', { yPercent: 10, ease: 'none', scrollTrigger: { trigger: ph, start: 'top top', end: 'bottom top', scrub: true } });
    gsap.from('.ph-mark', { scale: 0.5, rotate: -60, autoAlpha: 0, duration: 2, ease: 'expo.out' });
  }
}

/* ---------- Headings & reveals ---------- */
function headings() {
  $$('[data-split]').forEach((el) => {
    gsap.set(el, { visibility: 'visible' });
    if (reduced) return;
    const split = SplitText.create(el, { type: 'lines,words', mask: 'lines', linesClass: 'line-mask' });
    gsap.from(split.words, {
      yPercent: 110, duration: 1.2, stagger: 0.05, ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 86%', once: true },
    });
  });
  $$('[data-words]').forEach((el) => {
    if (reduced) return;
    const split = SplitText.create(el, { type: 'words' });
    gsap.fromTo(split.words, { opacity: 0.16 }, {
      opacity: 1, stagger: 0.1, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: true },
    });
  });
}

function reveals() {
  const items = $$('[data-reveal]');
  if (reduced) return gsap.set(items, { visibility: 'visible' });
  gsap.set(items, { visibility: 'visible', autoAlpha: 0, y: 40 });
  const show = (els) => gsap.to(els, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08, ease: 'expo.out', overwrite: true });
  ScrollTrigger.batch(items, { start: 'top 90%', once: true, onEnter: show });
  // Safety net: anything already above the fold line after a jump gets revealed.
  const sweep = () => {
    const hidden = items.filter((el) => gsap.getProperty(el, 'opacity') < 0.01 && el.getBoundingClientRect().top < innerHeight * 0.95);
    if (hidden.length) show(hidden);
  };
  ScrollTrigger.addEventListener('scrollEnd', sweep);
  ScrollTrigger.addEventListener('refresh', sweep);
}

/* ---------- Odometer numbers ---------- */
function odometers() {
  $$('[data-odo]').forEach((el) => {
    const digits = String(el.dataset.odo).split('').map(Number);
    const strips = $$('.odo-strip', el);
    // Proportional figures: size each column to the digit it lands on.
    // Columns are as wide as the widest digit while spinning, then settle to the landed digit.
    let landed = reduced;
    const w = (st, d) => st.children[d].getBoundingClientRect().width;
    const widest = (st) => Math.max(...[...st.children].map((c) => c.getBoundingClientRect().width));
    const fit = () => strips.forEach((st, i) => (st.parentElement.style.width = (landed ? w(st, digits[i]) : widest(st)) + 'px'));
    document.fonts.ready.then(fit);
    addEventListener('resize', fit);
    const set = (to) => strips.forEach((s, i) => gsap.set(s, { yPercent: -10 * to[i] }));
    if (reduced) return set(digits);
    set(digits.map(() => 0));
    ScrollTrigger.create({
      trigger: el,
      start: 'top 88%',
      once: true,
      onEnter: () => strips.forEach((s, i) => {
        // Spin each column through a full turn or two before landing.
        const dur = 1.6 + i * 0.25;
        gsap.fromTo(s, { yPercent: 0 }, { yPercent: -10 * digits[i], duration: dur, ease: 'expo.out', delay: i * 0.08 });
        gsap.to(s.parentElement, { width: w(s, digits[i]), duration: dur * 0.6, ease: 'expo.out', delay: i * 0.08 + dur * 0.3, onComplete: () => (landed = true) });
      }),
    });
  });
}

/* ---------- Ticker & marquee: velocity-reactive with skew ---------- */
function tickers() {
  const loops = [];
  $$('[data-ticker], [data-skew-marquee]').forEach((t) => {
    const tw = gsap.fromTo(t, { xPercent: 0 }, { xPercent: t.matches('[data-ticker]') ? -33.333 : -50, duration: t.matches('[data-ticker]') ? 30 : 40, ease: 'none', repeat: -1 });
    loops.push({ t, tw, skew: gsap.quickTo(t, 'skewX', { duration: 0.5, ease: 'power3' }) });
  });
  if (!loops.length || reduced) return;
  ScrollTrigger.create({
    start: 0,
    end: 'max',
    onUpdate: (self) => {
      const v = self.getVelocity();
      const boost = gsap.utils.clamp(1, 6, Math.abs(v) / 250);
      loops.forEach(({ tw, skew }) => {
        gsap.to(tw, { timeScale: self.direction * boost, duration: 0.2, overwrite: true });
        gsap.to(tw, { timeScale: self.direction, duration: 1.2, delay: 0.25 });
        skew(gsap.utils.clamp(-8, 8, v / -300));
      });
      clearTimeout(tickers.t);
      tickers.t = setTimeout(() => loops.forEach(({ skew }) => skew(0)), 120);
    },
  });
}

/* ---------- Practice panels ---------- */
function panels() {
  const wrap = $('[data-panels]');
  if (!wrap) return;
  const items = $$('[data-panel]', wrap);
  const activate = (p) => items.forEach((i) => i.classList.toggle('is-active', i === p));
  items.forEach((p) => {
    p.addEventListener('mouseenter', () => finePointer && activate(p));
    p.addEventListener('focus', () => activate(p));
    p.addEventListener('click', (e) => {
      if (!p.classList.contains('is-active')) { e.preventDefault(); activate(p); }
    });
  });
  if (reduced) return;
  gsap.from(items, {
    yPercent: 30, autoAlpha: 0, duration: 1.3, stagger: 0.06, ease: 'expo.out',
    scrollTrigger: { trigger: wrap, start: 'top 85%', once: true },
  });
  if (finePointer) {
    // Auto-advance gently until the visitor takes over.
    let i = 0, touched = false;
    wrap.addEventListener('mouseenter', () => (touched = true), { once: true });
    const auto = setInterval(() => {
      if (touched) return clearInterval(auto);
      if (!ScrollTrigger.isInViewport(wrap, 0.4)) return;
      i = (i + 1) % items.length;
      activate(items[i]);
    }, 2600);
  }
}

/* ---------- Pillars line ---------- */
function pillarsLine() {
  $$('[data-pillars]').forEach((g) => {
    const path = $('[data-pillars-path]', g);
    if (!path || reduced) return;
    gsap.fromTo(path, { drawSVG: '0%' }, { drawSVG: '100%', ease: 'none', scrollTrigger: { trigger: g, start: 'top 85%', end: 'top 35%', scrub: true } });
  });
}

/* ---------- Testimonials: draggable carousel ---------- */
function voices() {
  const vp = $('[data-voices]');
  if (!vp) return;
  const track = $('[data-voices-track]', vp);
  const cards = $$('[data-voice]', track);
  let index = 0;
  const maxX = () => Math.min(0, vp.offsetWidth - track.scrollWidth - 32);
  const snaps = () => cards.map((c) => Math.max(maxX(), -c.offsetLeft + cards[0].offsetLeft));
  const mark = () => {
    const x = gsap.getProperty(track, 'x');
    const s = snaps();
    index = s.reduce((best, v, i) => (Math.abs(v - x) < Math.abs(s[best] - x) ? i : best), 0);
    cards.forEach((c, i) => c.classList.toggle('is-current', i === index));
  };
  const go = (i) => {
    index = gsap.utils.clamp(0, cards.length - 1, i);
    gsap.to(track, { x: snaps()[index], duration: 1, ease: 'expo.out', onUpdate: mark });
  };
  const [drag] = Draggable.create(track, {
    type: 'x',
    inertia: true,
    edgeResistance: 0.85,
    bounds: { minX: maxX(), maxX: 0 },
    snap: (v) => gsap.utils.snap(snaps(), v),
    onPress: () => vp.classList.add('is-dragging'),
    onRelease: () => vp.classList.remove('is-dragging'),
    onDrag: mark,
    onThrowUpdate: mark,
  });
  addEventListener('resize', () => drag.applyBounds({ minX: maxX(), maxX: 0 }));
  $('[data-voices-prev]')?.addEventListener('click', () => go(index - 1));
  $('[data-voices-next]')?.addEventListener('click', () => go(index + 1));
  mark();
  if (!reduced) {
    gsap.from(cards, { x: 160, autoAlpha: 0, rotate: 3, duration: 1.4, stagger: 0.1, ease: 'expo.out', scrollTrigger: { trigger: vp, start: 'top 85%', once: true } });
  }
  if (finePointer) vp.addEventListener('mouseenter', () => cursorLabel('Drag'));
  if (finePointer) vp.addEventListener('mouseleave', () => cursorLabel(''));
}

/* ---------- Offices: flip cards ---------- */
function offices() {
  const cards = $$('[data-flip]');
  cards.forEach((c) => c.addEventListener('click', (e) => {
    if (finePointer || e.target.closest('a')) return;
    c.classList.toggle('is-flipped');
  }));
  if (!cards.length || reduced) return;
  $$('.offices-grid').forEach((g) => {
    gsap.from($$('.office', g), {
      rotateY: -70, x: -60, autoAlpha: 0, transformOrigin: '0% 50%', duration: 1.4, stagger: 0.12, ease: 'expo.out',
      scrollTrigger: { trigger: g, start: 'top 85%', once: true },
    });
  });
}

/* ---------- Footer giant letters ---------- */
function footerGiant() {
  const g = $('[data-footer-giant]');
  if (!g) return;
  // Scale the word so it spans the container edge to edge.
  const fit = () => {
    g.style.fontSize = '100px';
    const w = [...g.children].reduce((t, c) => t + c.getBoundingClientRect().width, 0);
    g.style.fontSize = (100 * g.clientWidth) / w * 0.995 + 'px';
  };
  document.fonts.ready.then(fit);
  addEventListener('resize', fit);
  if (reduced) return;
  gsap.from(g.children, {
    yPercent: 100, duration: 1.2, stagger: 0.05, ease: 'expo.out',
    scrollTrigger: { trigger: g, start: 'top 95%', once: true },
  });
}

/* ---------- Image parallax on cards ---------- */
function parallax() {
  if (reduced) return;
  $$('.pcard-img img').forEach((img) => {
    gsap.fromTo(img, { yPercent: -6 }, { yPercent: 6, ease: 'none', scrollTrigger: { trigger: img.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } });
  });
}

/* ---------- Next-area: image follows pointer ---------- */
function nextArea() {
  const a = $('[data-next]');
  if (!a || !finePointer) return;
  const img = $('.na-img', a);
  const qx = gsap.quickTo(img, 'x', { duration: 0.7, ease: 'power3' });
  const qy = gsap.quickTo(img, 'y', { duration: 0.7, ease: 'power3' });
  const qr = gsap.quickTo(img, 'rotate', { duration: 0.7, ease: 'power3' });
  let lx = 0;
  a.addEventListener('mousemove', (e) => {
    const b = a.getBoundingClientRect();
    const x = e.clientX - b.left - img.offsetWidth / 2;
    qx(x); qy(e.clientY - b.top - img.offsetHeight / 2); qr(gsap.utils.clamp(-12, 12, (x - lx) * 0.4)); lx = x;
  });
}

/* ---------- Accordion ---------- */
function accordions() {
  $$('[data-accordion]').forEach((acc) => {
    $$('.acc-head', acc).forEach((head, i) => {
      const body = head.closest('.acc-item').querySelector('.acc-body');
      const toggle = (open) => {
        head.setAttribute('aria-expanded', open);
        gsap.to(body, { height: open ? 'auto' : 0, duration: 0.8, ease: 'expo.inOut', onComplete: () => ScrollTrigger.refresh() });
      };
      head.addEventListener('click', () => {
        const open = head.getAttribute('aria-expanded') !== 'true';
        $$('.acc-head[aria-expanded="true"]', acc).forEach((h) => h !== head && h.click());
        toggle(open);
      });
      if (i === 0) toggle(true);
    });
  });
}

/* ---------- Pointer niceties ---------- */
let cursorEl;
function cursorLabel(text) {
  if (!cursorEl) return;
  cursorEl.classList.toggle('is-label', !!text);
  cursorEl.firstElementChild.textContent = text;
}
function cursor() {
  cursorEl = $('[data-cursor]');
  if (!cursorEl || !finePointer || reduced) return;
  const qx = gsap.quickTo(cursorEl, 'x', { duration: 0.35, ease: 'power3' });
  const qy = gsap.quickTo(cursorEl, 'y', { duration: 0.35, ease: 'power3' });
  addEventListener('mousemove', (e) => { qx(e.clientX); qy(e.clientY); });
  document.addEventListener('mouseover', (e) => {
    cursorEl.classList.toggle('is-hover', !!e.target.closest('a, button, select, input, textarea, [data-flip]'));
  });
  $$('.panel').forEach((p) => {
    p.addEventListener('mouseenter', () => cursorLabel('Open'));
    p.addEventListener('mouseleave', () => cursorLabel(''));
  });
}

function magnetic() {
  if (!finePointer || reduced) return;
  $$('.magnetic').forEach((el) => {
    const qx = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    const qy = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'elastic.out(1, 0.4)' });
    el.addEventListener('mousemove', (e) => {
      const b = el.getBoundingClientRect();
      qx((e.clientX - b.left - b.width / 2) * 0.3);
      qy((e.clientY - b.top - b.height / 2) * 0.3);
    });
    el.addEventListener('mouseleave', () => { qx(0); qy(0); });
  });
}

function tilt() {
  if (!finePointer || reduced) return;
  $$('[data-tilt]').forEach((el) => {
    const rx = gsap.quickTo(el, 'rotateX', { duration: 0.8, ease: 'power3' });
    const ry = gsap.quickTo(el, 'rotateY', { duration: 0.8, ease: 'power3' });
    gsap.set(el, { transformPerspective: 1000 });
    el.addEventListener('mousemove', (e) => {
      const b = el.getBoundingClientRect();
      const nx = (e.clientX - b.left) / b.width;
      const ny = (e.clientY - b.top) / b.height;
      ry((nx - 0.5) * 8); rx((0.5 - ny) * 8);
      el.style.setProperty('--tx', nx * 100 + '%');
      el.style.setProperty('--ty', ny * 100 + '%');
    });
    el.addEventListener('mouseleave', () => { rx(0); ry(0); });
  });
}

/* ---------- Consultation form: composes an email (no backend) ---------- */
function forms() {
  const f = $('[data-enquiry]');
  if (!f) return;
  const status = $('[data-form-status]', f);
  f.addEventListener('submit', (e) => {
    e.preventDefault();
    let bad = false;
    $$('[required]', f).forEach((inp) => {
      const invalid = !inp.value.trim();
      inp.closest('.field').classList.toggle('is-invalid', invalid);
      if (invalid) bad = true;
    });
    if (bad) {
      status.textContent = 'Please add your name and phone number.';
      gsap.fromTo(f, { x: -8 }, { x: 0, duration: 0.6, ease: 'elastic.out(1, 0.3)' });
      return;
    }
    const d = Object.fromEntries(new FormData(f));
    const body = [`Name: ${d.name}`, `Phone: ${d.phone}`, d.email && `Email: ${d.email}`, d.area && `Practice area: ${d.area}`, `Preferred office: ${d.office}`, '', d.message].filter((x) => x !== undefined && x !== '').join('\n');
    location.href = `mailto:connect@diligentlawyers.in?subject=${encodeURIComponent('Consultation request: ' + d.name)}&body=${encodeURIComponent(body)}`;
    status.textContent = 'Your email app should open with the request ready to send. If it does not, write to connect@diligentlawyers.in.';
  });
}

/* ---------- Boot ---------- */
splitWordmarks();
bindLogoMorph();
bindHeader();
bindPageLeave();
headings();
reveals();
odometers();
tickers();
panels();
pillarsLine();
voices();
offices();
footerGiant();
parallax();
nextArea();
accordions();
cursor();
magnetic();
tilt();
forms();
spotlight();
ledgerIn();

runLoader().then(() => {
  heroIntro();
  disclaimer();
  ScrollTrigger.sort();
  ScrollTrigger.refresh();
});

if (location.hash) addEventListener('load', () => setTimeout(() => scrollTo(location.hash), 400));
