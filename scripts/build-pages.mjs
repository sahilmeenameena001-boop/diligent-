// Generates every HTML page from src/content.mjs. Runs before dev/build (npm run pages).
import { mkdirSync, readFileSync, writeFileSync, rmSync, existsSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { site, offices, nav, forums, numbers, practices, pillars, whyUs, value, testimonials, disclaimer, credits } from '../src/content.mjs';
import { MONO } from '../src/marks.js';

const root = resolve(import.meta.dirname, '..');
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const pad = (n) => String(n).padStart(2, '0');

/* ---------------- Fragments ---------------- */
const mark = (cls = '') => `<svg class="mark ${cls}" viewBox="-1 -1 54 54" aria-hidden="true"><path class="mark-path" fill-rule="evenodd" d="${MONO}"/></svg>`;
const arrow = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;
const arrowUp = `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 19V5M6 11l6-6 6 6"/></svg>`;
const ico = {
  phone: '<svg class="ico" viewBox="0 0 24 24"><path d="M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z"/></svg>',
  mail: '<svg class="ico" viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="1"/><path d="M3 7l9 6 9-6"/></svg>',
  pin: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 22s7-6.5 7-12a7 7 0 0 0-14 0c0 5.5 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  plus: '<svg class="ico" viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',
  quote: '<svg class="quote-ico" viewBox="0 0 64 48" aria-hidden="true"><path d="M0 48V28Q0 6 22 0l3 6Q12 11 12 24h12v24zM36 48V28q0-22 22-28l3 6q-13 5-13 18h12v24z"/></svg>',
};

const img = (name, alt, { cls = '', sizes = '100vw', eager = false } = {}) =>
  `<img class="${cls}" src="/images/${name}-lg.webp" srcset="/images/${name}-sm.webp 800w, /images/${name}-lg.webp 1600w" sizes="${sizes}" alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;

const btn = (href, label, cls = 'btn-copper') =>
  `<a class="btn ${cls} magnetic" href="${href}"><span class="btn-label" data-text="${esc(label)}">${label}</span><span class="btn-ico">${arrow}</span></a>`;

const kicker = (t, light = false) => `<p class="kicker${light ? ' kicker-light' : ''}" data-reveal><span class="kicker-dot"></span>${t}</p>`;

const logo = () => `
  <a class="logo" href="/" data-logo aria-label="${site.firm}, home">
    ${mark('logo-mark')}
    <span class="logo-text"><span class="logo-name" data-wordmark>${site.firm}</span><span class="logo-sub">Advocates · Est. ${site.founded}</span></span>
  </a>`;

const header = (path) => `
<header class="site-header" data-header>
  <div class="header-inner">
    ${logo()}
    <nav class="main-nav" aria-label="Primary"><ul>
      ${nav.map((n) => `<li><a class="nav-link${path === n.href ? ' is-current' : ''}" href="${n.href}"><span data-text="${n.label}">${n.label}</span></a></li>`).join('')}
    </ul></nav>
    <a class="btn btn-ghost btn-sm magnetic header-cta" href="/contact/"><span class="btn-label" data-text="Consultation">Consultation</span></a>
    <button class="menu-toggle" data-menu-toggle aria-expanded="false" aria-controls="mobile-menu" aria-label="Open menu"><span></span><span></span><span></span></button>
  </div>
  <div class="progress"><span data-progress></span></div>
</header>
<div class="mobile-menu" id="mobile-menu" data-mobile-menu aria-hidden="true">
  <div class="mm-bg"></div>
  <ul>${[...nav, { label: 'Contact', href: '/contact/' }].map((n, i) => `<li><a href="${n.href}"><small>${pad(i + 1)}</small><span>${n.label}</span></a></li>`).join('')}</ul>
  <div class="mm-meta"><a href="mailto:${site.email}">${site.email}</a><a href="tel:${offices[0].tel}">${offices[0].phone}</a></div>
</div>`;

const loader = () => `
<div class="loader" data-loader aria-hidden="true">
  <div class="loader-half loader-top"></div>
  <div class="loader-half loader-bottom"></div>
  <div class="loader-inner">
    <svg class="loader-mark" viewBox="-1 -1 54 54"><path class="loader-stroke" d="${MONO}"/><path class="mark-path loader-fill" fill-rule="evenodd" d="${MONO}"/></svg>
    <p class="loader-name">${site.firm}</p>
    <p class="loader-year"><span>Est.</span> <b data-loader-year>${site.founded}</b></p>
  </div>
  <span class="loader-line" data-loader-line></span>
</div>`;

const transition = () => `
<div class="ledger" data-ledger aria-hidden="true">
  <div class="ledger-half ledger-top"></div>
  <div class="ledger-half ledger-bottom"></div>
  <div class="ledger-mark">${mark()}</div>
</div>`;

const cta = () => `
<section class="cta" data-cta>
  <div class="cta-marquee" aria-hidden="true"><div class="cta-track" data-skew-marquee>${Array(4).fill(`<span>Your issue is <em>our responsibility</em></span>${mark('cta-dot')}`).join('')}</div></div>
  <div class="container cta-inner">
    <p class="cta-lead" data-reveal>Tell us what has happened. We will listen, explain where you stand and set out the options, plainly.</p>
    <div class="cta-actions" data-reveal>
      ${btn('/contact/', 'Book a consultation')}
      <a class="cta-link" href="tel:${offices[0].tel}">${ico.phone}<span>${offices[0].phone}</span></a>
      <a class="cta-link" href="mailto:${site.email}">${ico.mail}<span>${site.email}</span></a>
    </div>
  </div>
</section>`;

const footer = () => `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        ${logo()}
        <p>A full-service law firm established in ${site.founded}, led by ${site.lead}. Representing individuals and businesses before district courts, High Courts and the Supreme Court of India.</p>
      </div>
      <div class="footer-col"><h3>Firm</h3><ul>
        <li><a href="/">Home</a></li><li><a href="/about/">About</a></li><li><a href="/practice-areas/">Practice areas</a></li><li><a href="/contact/">Contact</a></li><li><a href="/disclaimer/">Disclaimer</a></li><li><a href="/privacy-policy/">Privacy</a></li>
      </ul></div>
      <div class="footer-col"><h3>Practice</h3><ul>${practices.slice(0, 6).map((p) => `<li><a href="/practice-areas/${p.slug}/">${p.title}</a></li>`).join('')}</ul></div>
      <div class="footer-col"><h3>Offices</h3><ul>${offices.map((o) => `<li><strong>${o.city}</strong><span>${o.address.join(', ')}</span></li>`).join('')}</ul></div>
    </div>
    <div class="footer-giant" aria-hidden="true" data-footer-giant>${[...'Diligent'].map((c) => `<span>${c}</span>`).join('')}</div>
    <div class="footer-bottom">
      <p>© ${new Date().getFullYear()} ${site.legal}. All rights reserved.</p>
      <p>As per the rules of the Bar Council of India, this website is for information only. It is not an advertisement or solicitation, and nothing on it is legal advice.</p>
      <p class="credits">${credits.join(' ')}</p>
      <a class="to-top magnetic" href="#top" aria-label="Back to top">${arrowUp}</a>
    </div>
  </div>
</footer>`;

const disclaimerModal = () => `
<div class="disclaimer" data-disclaimer hidden role="dialog" aria-modal="true" aria-labelledby="dc-title">
  <div class="disclaimer-card">
    ${mark('dc-mark')}
    <h2 id="dc-title">Before you continue</h2>
    <p>${disclaimer}</p>
    <div class="dc-actions">
      <button class="btn btn-copper" data-disclaimer-agree><span class="btn-label" data-text="I agree">I agree</span></button>
      <a class="dc-more" href="/disclaimer/">Read the full disclaimer</a>
    </div>
  </div>
</div>`;

const page = ({ path, title, description, body, home = false }) => `<!doctype html>
<html lang="en-IN" class="${home ? 'first-visit ' : ''}js-pending">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="theme-color" content="#12261f">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<script>
  (function(d){var h=d.documentElement;h.classList.remove('js-pending');h.classList.add('js');
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.remove('first-visit');return}
  try{if(sessionStorage.getItem('dl-loaded'))h.classList.remove('first-visit');
  if(sessionStorage.getItem('dl-transition'))h.classList.add('transitioning')}catch(e){}})(document);
</script>
<script type="module" src="/src/main.js"></script>
</head>
<body id="top">
<a class="skip" href="#main">Skip to content</a>
${home ? loader() : ''}
${transition()}
<div class="cursor" data-cursor aria-hidden="true"><span></span></div>
${header(path)}
<main id="main">
${body}
</main>
${footer()}
${disclaimerModal()}
</body>
</html>
`;

const pageHero = ({ label, title, lead, image, crumbs = [] }) => `
<section class="page-hero" data-spotlight>
  ${image ? `<div class="ph-bg">${img(image, '', { sizes: '100vw', eager: true })}</div><div class="ph-bg ph-lit">${img(image, '', { sizes: '100vw', eager: true })}</div>` : ''}
  <div class="container">
    <nav class="crumbs" aria-label="Breadcrumb" data-hero-item><a href="/">Home</a>${crumbs.map((c) => `<span>/</span>${c.href ? `<a href="${c.href}">${c.label}</a>` : `<span aria-current="page">${c.label}</span>`}`).join('')}</nav>
    <p class="kicker kicker-light" data-hero-item><span class="kicker-dot"></span>${label}</p>
    <h1 class="page-title" data-hero-title>${title}</h1>
    ${lead ? `<p class="page-lead" data-hero-item>${lead}</p>` : ''}
  </div>
  <svg class="ph-mark" viewBox="-1 -1 54 54" aria-hidden="true"><path d="${MONO}" fill-rule="evenodd"/></svg>
</section>`;

const accordion = (items) => `<div class="accordion" data-accordion>${items
  .map(
    (it, i) => `<div class="acc-item" data-reveal>
      <h3><button class="acc-head" aria-expanded="false" aria-controls="acc-${i}"><span class="acc-no">${pad(i + 1)}</span><span class="acc-q">${it.title}</span><span class="acc-ico">${ico.plus}</span></button></h3>
      <div class="acc-body" id="acc-${i}"><div class="acc-inner"><p>${it.body}</p></div></div>
    </div>`
  )
  .join('')}</div>`;

const odometer = (n, suffix = '') =>
  `<span class="odo" data-odo="${n}" aria-label="${n}${suffix}">${[...String(n)].map(() => `<span class="odo-col"><span class="odo-strip">${[...Array(10).keys()].map((d) => `<span>${d}</span>`).join('')}</span></span>`).join('')}${suffix ? `<span class="odo-suffix">${suffix}</span>` : ''}</span>`;

const officeCards = () => `
<div class="offices-grid">
  ${offices
    .map(
      (o, i) => `
  <article class="office" data-flip tabindex="0">
    <div class="office-inner">
      <div class="office-face office-front">
        <span class="office-no">${pad(i + 1)}</span>
        <p class="office-role">${o.role}</p>
        <h3>${o.city}</h3>
        <p class="office-coords">${o.coords}</p>
        <span class="office-hint">Address &amp; phone ${arrow}</span>
      </div>
      <div class="office-face office-back">
        <p class="office-role">${o.role} · ${o.city}</p>
        <address>${o.address.join('<br>')}</address>
        <a href="tel:${o.tel}">${ico.phone}${o.phone || `${offices[0].phone} (Delhi)`}</a>
        <a href="mailto:${site.email}">${ico.mail}${site.email}</a>
        <a href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(o.address.join(', '))}" target="_blank" rel="noopener">${ico.pin}Get directions</a>
      </div>
    </div>
  </article>`
    )
    .join('')}
</div>`;

/* ---------------- Home ---------------- */
const home = page({
  path: '/',
  home: true,
  title: `${site.firm} | Law Firm in Delhi, Gurugram & Bengaluru since ${site.founded}`,
  description: `Established in ${site.founded} and led by ${site.lead}, Diligent Lawyers advises and represents clients in criminal, civil, family, corporate, IP, cyber, tax and property matters.`,
  body: `
<section class="hero" data-hero data-spotlight>
  <div class="hero-bg">${img('preamble', '', { sizes: '100vw', eager: true })}</div>
  <div class="hero-bg hero-lit" aria-hidden="true">${img('preamble', '', { sizes: '100vw', eager: true })}</div>
  <div class="hero-vignette"></div>
  <div class="container hero-inner">
    <p class="kicker kicker-light" data-hero-item><span class="kicker-dot"></span>Advocates &amp; legal consultants · Since ${site.founded}</p>
    <h1 class="hero-title" data-hero-title>Your issue is <em>our responsibility.</em></h1>
    <div class="hero-foot">
      <p class="hero-lead" data-hero-item>Established in ${site.founded} and led by ${site.lead}, we represent individuals and businesses before district courts, High Courts and the Supreme Court of India.</p>
      <div class="hero-actions" data-hero-item>
        ${btn('/contact/', 'Book a consultation')}
        <a class="text-link light" href="/practice-areas/"><span>Our practice</span>${arrow}</a>
      </div>
    </div>
  </div>
  <div class="hero-badge" data-hero-badge aria-hidden="true">
    <svg class="badge-ring" viewBox="0 0 200 200"><defs><path id="bp" d="M100 100 m-80 0 a80 80 0 1 1 160 0 a80 80 0 1 1 -160 0"/></defs><text><textPath href="#bp">Delhi · Gurugram · Bengaluru · Est. ${site.founded} · </textPath></text></svg>
    <span class="badge-mark" data-logo>${mark()}</span>
  </div>
  <p class="hero-hint" aria-hidden="true">Move to read the Preamble</p>
</section>

<section class="ticker" aria-label="Forums">
  <div class="ticker-track" data-ticker>${Array(3).fill(forums.map((f) => `<span>${f}</span><i></i>`).join('')).join('')}</div>
</section>

<section class="intro">
  <div class="container intro-grid">
    <div class="intro-year" aria-hidden="true">
      <span class="iy-label">Since</span>
      ${odometer(site.founded)}
    </div>
    <div class="intro-copy">
      ${kicker('The firm')}
      <p class="statement" data-words>A full-service law firm committed to dependable legal solutions for individuals, businesses and organisations: experienced lawyers, a wide range of expertise, and an approach that starts with the client.</p>
      <div class="intro-cols">
        <p data-reveal>Our lawyers appear in district courts, High Courts and the Supreme Court of India, and in Tribunal, Arbitration and Mediation proceedings.</p>
        <p data-reveal>We aim for quick, effective relief, and we keep you informed at every stage.</p>
      </div>
      <div data-reveal>${btn('/about/', 'About the firm', 'btn-line')}</div>
    </div>
  </div>
</section>

<section class="panels-section">
  <div class="container">
    <div class="section-head">
      <div>${kicker('Practice areas', true)}<h2 class="section-title light" data-split>One firm.<br><em>Ten disciplines.</em></h2></div>
      <p class="section-note light" data-reveal>From a Criminal Trial to a Trademark Filing. Hover to open each area.</p>
    </div>
  </div>
  <div class="panels" data-panels>
    ${practices
      .map(
        (p, i) => `
    <a class="panel${i === 0 ? ' is-active' : ''}" href="/practice-areas/${p.slug}/" data-panel>
      <span class="panel-img">${img(p.image, '', { sizes: '40vw' })}</span>
      <span class="panel-no">${pad(i + 1)}</span>
      <span class="panel-label">${p.title}</span>
      <span class="panel-body">
        <span class="panel-title">${p.title}</span>
        <span class="panel-text">${p.short}</span>
        <span class="text-link light"><span>Explore</span>${arrow}</span>
      </span>
    </a>`
      )
      .join('')}
  </div>
</section>

<section class="pillars">
  <div class="container">
    <div class="section-head">
      <div>${kicker('Why Diligent Lawyers')}<h2 class="section-title" data-split>Three promises<br><em>we keep.</em></h2></div>
    </div>
    <div class="pillars-grid" data-pillars>
      <svg class="pillars-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path data-pillars-path d="M0 60 C150 0 250 120 400 60 S650 0 800 60 S1050 120 1200 60"/></svg>
      ${pillars.map((p, i) => `<article class="pillar" data-reveal><span class="pillar-no">${pad(i + 1)}</span><h3>${p.title}</h3><p>${p.body}</p></article>`).join('')}
    </div>
  </div>
</section>

<section class="numbers">
  <div class="container numbers-grid">
    ${numbers.map((n) => `<div class="number" data-reveal><p class="number-n">${odometer(n.n, n.suffix)}</p><p class="number-l">${n.label}</p></div>`).join('')}
  </div>
</section>

<section class="voices">
  <div class="container">
    <div class="section-head">
      <div>${kicker('Client voices')}<h2 class="section-title" data-split>In their<br><em>words.</em></h2></div>
      <div class="voices-nav" data-reveal><button class="vn-btn" data-voices-prev aria-label="Previous">${arrow}</button><button class="vn-btn" data-voices-next aria-label="Next">${arrow}</button></div>
    </div>
  </div>
  <div class="voices-viewport" data-voices>
    <div class="voices-track" data-voices-track>
      ${testimonials.map((t, i) => `<figure class="voice" data-voice>${ico.quote}<blockquote>${t.quote}</blockquote><figcaption><span class="voice-initial">${t.name[0]}</span>${t.name}<small>${pad(i + 1)} / ${pad(testimonials.length)}</small></figcaption></figure>`).join('')}
    </div>
  </div>
  <p class="container voices-note">Drag to read more. Testimonials reflect individual experiences; every matter is different.</p>
</section>

<section class="offices-section" id="offices">
  <div class="container">
    <div class="section-head">
      <div>${kicker('Offices', true)}<h2 class="section-title light" data-split>Three cities.<br><em>One standard.</em></h2></div>
      <p class="section-note light" data-reveal>Hover or tap a card for the address and phone number.</p>
    </div>
    ${officeCards()}
  </div>
</section>

${cta()}`,
});

/* ---------------- About ---------------- */
const about = page({
  path: '/about/',
  title: `About | ${site.firm}`,
  description: `Diligent Lawyers was established in ${site.founded} and is led by ${site.lead}. A full-service law firm with offices in Delhi, Gurugram and Bengaluru.`,
  body: `
${pageHero({ label: 'About the firm', title: 'Your trusted <em>legal partner</em> since ' + site.founded + '.', lead: `Diligent Lawyers is a full-service law firm based in India, led by ${site.lead}, serving individuals, businesses and organisations.`, image: 'supreme-court', crumbs: [{ label: 'About' }] })}

<section class="story">
  <div class="container story-grid">
    <div class="story-year" aria-hidden="true">${odometer(site.founded)}<span>Established</span></div>
    <div>
      ${kicker('Our story')}
      <p class="statement" data-words>Since ${site.founded}, Diligent Lawyers has handled legal matters in lower courts, High Courts and the Supreme Court, with one aim: quick, effective relief and remedy for every client.</p>
      <p data-reveal>Our team brings together wide-ranging knowledge, diverse expertise and an approach that starts with the client. Together our lawyers have over 50 years of combined experience in family law, taxation, criminal and civil matters, intellectual property and more.</p>
      <p data-reveal>We have built the firm to reflect the society it serves, and we promote people into leadership regardless of race, religion or orientation.</p>
    </div>
  </div>
</section>

<section class="lead-section">
  <div class="container lead-grid">
    <div class="lead-card" data-reveal data-tilt>
      ${mark('lead-mark')}
      <p class="lead-role">Leading the firm</p>
      <h2>${site.lead.replace('Advocate ', '')}</h2>
      <p>Advocate</p>
    </div>
    <div>
      ${kicker('Leadership', true)}
      <h2 class="section-title light" data-split>Led by<br><em>experience.</em></h2>
      <p class="light-p" data-reveal>The team is led by ${site.lead}, and works to secure quick and effective relief and remedy in every matter it takes on. Clients work directly with the advocates handling their case.</p>
    </div>
  </div>
</section>

<section class="value-section">
  <div class="container value-grid">
    <div>
      ${kicker('What value means')}
      <h2 class="section-title" data-split>Value is not an<br><em>hourly rate.</em></h2>
      <p data-reveal>We focus on what clients actually need from a legal service: real value, measured in results.</p>
    </div>
    <ol class="value-list">${value.map((v, i) => `<li data-reveal><span>${pad(i + 1)}</span>${v}</li>`).join('')}<li data-reveal><span>04</span>And above all, results.</li></ol>
  </div>
</section>

<section class="why">
  <div class="container">
    <div class="section-head"><div>${kicker('Why choose us')}<h2 class="section-title" data-split>What you can<br><em>expect.</em></h2></div></div>
    ${accordion(whyUs)}
  </div>
</section>

<section class="numbers">
  <div class="container numbers-grid">
    ${numbers.map((n) => `<div class="number" data-reveal><p class="number-n">${odometer(n.n, n.suffix)}</p><p class="number-l">${n.label}</p></div>`).join('')}
  </div>
</section>

<section class="pillars">
  <div class="container">
    <div class="section-head"><div>${kicker('Our principles')}<h2 class="section-title" data-split>Transparent. Responsive.<br><em>Accessible.</em></h2></div></div>
    <div class="pillars-grid" data-pillars>
      <svg class="pillars-line" viewBox="0 0 1200 120" preserveAspectRatio="none" aria-hidden="true"><path data-pillars-path d="M0 60 C150 0 250 120 400 60 S650 0 800 60 S1050 120 1200 60"/></svg>
      ${pillars.map((p, i) => `<article class="pillar" data-reveal><span class="pillar-no">${pad(i + 1)}</span><h3>${p.title}</h3><p>${p.body}</p></article>`).join('')}
    </div>
  </div>
</section>
${cta()}`,
});

/* ---------------- Practice index ---------------- */
const practiceIndex = page({
  path: '/practice-areas/',
  title: `Practice Areas | ${site.firm}`,
  description: 'Criminal, civil, family, corporate, dispute resolution, intellectual property, cyber, tax, real estate and employment law.',
  body: `
${pageHero({ label: 'Practice areas', title: 'Ten areas.<br><em>One team.</em>', lead: 'From Advice and Documentation through to Representation in Court: end-to-end support across the matters our clients face most.', image: 'courtroom', crumbs: [{ label: 'Practice areas' }] })}
<section class="pcards-section">
  <div class="container pcards">
    ${practices
      .map(
        (p, i) => `
    <a class="pcard" href="/practice-areas/${p.slug}/" data-reveal data-tilt>
      <span class="pcard-img">${img(p.image, '', { sizes: '(min-width: 900px) 30vw, 100vw' })}</span>
      <span class="pcard-no">${pad(i + 1)}</span>
      <span class="pcard-body"><span class="pcard-title">${p.title}</span><span class="pcard-text">${p.short}</span><span class="text-link"><span>Explore</span>${arrow}</span></span>
    </a>`
      )
      .join('')}
  </div>
</section>
${cta()}`,
});

const practicePages = practices.map((p, i) => {
  const next = practices[(i + 1) % practices.length];
  const others = practices.filter((o) => o.slug !== p.slug);
  return {
    file: `practice-areas/${p.slug}/index.html`,
    html: page({
      path: '/practice-areas/',
      title: `${p.title} | ${site.firm}`,
      description: p.short,
      body: `
${pageHero({ label: `Practice area ${pad(i + 1)}`, title: p.title.replace(/ (\S+)$/, ' <em>$1</em>').replace(' &amp; ', ' &amp; '), lead: p.short, image: p.image, crumbs: [{ label: 'Practice areas', href: '/practice-areas/' }, { label: p.title }] })}
<section class="detail">
  <div class="container detail-grid">
    <div class="detail-main">
      ${kicker('How we help')}
      <p class="statement" data-words>${p.intro}</p>
      <ul class="scope">${p.points.map((pt, k) => `<li data-reveal><span>${pad(k + 1)}</span>${pt}</li>`).join('')}</ul>
    </div>
    <aside class="detail-aside">
      <div class="aside-card" data-reveal>
        ${mark('aside-mark')}
        <p class="aside-title">Discuss your matter</p>
        <p>Speak to the team about where you stand and what can be done.</p>
        ${btn('/contact/', 'Book a consultation')}
        <a class="aside-link" href="tel:${offices[0].tel}">${ico.phone}${offices[0].phone}</a>
      </div>
      <nav class="aside-list" aria-label="Other practice areas" data-reveal>
        <p class="aside-title">Other areas</p>
        <ul>${others.map((o) => `<li><a href="/practice-areas/${o.slug}/">${o.title}${arrow}</a></li>`).join('')}</ul>
      </nav>
    </aside>
  </div>
</section>
<a class="next-area" href="/practice-areas/${next.slug}/" data-next>
  <span class="na-label">Next area</span>
  <span class="na-title">${next.title}</span>
  <span class="na-img">${img(next.image, '', { sizes: '30vw' })}</span>
</a>
${cta()}`,
    }),
  };
});

/* ---------------- Contact ---------------- */
const contact = page({
  path: '/contact/',
  title: `Contact | ${site.firm}`,
  description: 'Offices in New Delhi (Malviya Nagar), Gurugram and Bengaluru. Call, email or send a consultation request.',
  body: `
${pageHero({ label: 'Contact', title: 'Let’s talk about <em>your matter.</em>', lead: 'Call, email or send a short request below. Consultations are by appointment at any of our three offices.', crumbs: [{ label: 'Contact' }] })}
<section class="contact">
  <div class="container contact-grid">
    <div class="contact-info">
      ${kicker('Reach us')}
      <a class="big-link" href="mailto:${site.email}" data-reveal>${site.email}</a>
      <a class="big-link" href="tel:${offices[0].tel}" data-reveal>${offices[0].phone} <small>Delhi</small></a>
      <a class="big-link" href="tel:${offices[2].tel}" data-reveal>${offices[2].phone} <small>Bengaluru</small></a>
      <p class="contact-note" data-reveal>Head office: ${offices[0].address.join(', ')}</p>
    </div>
    <form class="enquiry" data-enquiry novalidate data-reveal>
      <p class="form-title">Consultation request</p>
      <div class="field-row">
        <label class="field"><input name="name" required autocomplete="name" placeholder=" "><span>Full name *</span></label>
        <label class="field"><input name="phone" type="tel" required autocomplete="tel" placeholder=" "><span>Phone *</span></label>
      </div>
      <label class="field"><input name="email" type="email" autocomplete="email" placeholder=" "><span>Email</span></label>
      <div class="field-row">
        <label class="field field-select"><select name="area"><option value="">Practice area</option>${practices.map((p) => `<option>${p.title}</option>`).join('')}<option>Other</option></select></label>
        <label class="field field-select"><select name="office">${offices.map((o) => `<option>${o.city}</option>`).join('')}</select></label>
      </div>
      <label class="field"><textarea name="message" rows="4" placeholder=" "></textarea><span>Briefly, what happened?</span></label>
      <p class="form-note">Please don’t include confidential details or documents. Submitting this form does not create an advocate–client relationship.</p>
      <button class="btn btn-copper magnetic" type="submit"><span class="btn-label" data-text="Send request">Send request</span><span class="btn-ico">${arrow}</span></button>
      <p class="form-status" data-form-status role="status" aria-live="polite"></p>
    </form>
  </div>
</section>
<section class="offices-section" id="offices">
  <div class="container">
    <div class="section-head"><div>${kicker('Offices', true)}<h2 class="section-title light" data-split>Delhi, Gurugram<br><em>&amp; Bengaluru.</em></h2></div></div>
    ${officeCards()}
  </div>
</section>`,
});

/* ---------------- Legal pages ---------------- */
const legalPage = (slug, title, html, lead) =>
  page({
    path: `/${slug}/`,
    title: `${title} | ${site.firm}`,
    description: `${title} of ${site.firm}.`,
    body: `
${pageHero({ label: 'Legal', title, lead, crumbs: [{ label: title }] })}
<section class="legal"><div class="container narrow prose" data-reveal>${html}</div></section>`,
  });

const privacyHtml = `
<p>This website is an information site for ${site.legal}. It does not use advertising, analytics or tracking cookies, and it does not create user accounts.</p>
<h2>Information you send us</h2>
<p>When you call, email or use the consultation form, we receive only what you choose to share: typically your name, phone number, email address and a short description of your matter. The form does not store anything on this website; it opens your own email app with the request ready to send to <a href="mailto:${site.email}">${site.email}</a>.</p>
<h2>How we use it</h2>
<p>We use your details only to respond to your enquiry and, if you engage us, to act on your matter. We do not sell or share your information for marketing.</p>
<h2>Confidentiality</h2>
<p>Email is not a fully secure medium. Please do not send confidential documents until you have spoken with us and an advocate–client relationship is in place.</p>
<h2>Contact</h2>
<p>For any question about your information, write to <a href="mailto:${site.email}">${site.email}</a>.</p>`;

const disclaimerPage = legalPage('disclaimer', 'Disclaimer', readFileSync(resolve(root, 'src/legal/disclaimer.html'), 'utf-8'), 'Please read this before using the website.');
const privacyPage = legalPage('privacy-policy', 'Privacy', privacyHtml, 'What we collect, and what we do not.');

const notFound = page({
  path: '/404',
  title: `Page not found | ${site.firm}`,
  description: 'Page not found.',
  body: `${pageHero({ label: '404', title: 'This page could not be <em>found.</em>', lead: 'It may have moved when the website was redesigned.' })}
<section class="legal"><div class="container narrow" data-reveal>${btn('/', 'Return home')}</div></section>`,
});

/* ---------------- Write ---------------- */
const out = [
  { file: 'index.html', html: home },
  { file: 'about/index.html', html: about },
  { file: 'practice-areas/index.html', html: practiceIndex },
  ...practicePages,
  { file: 'contact/index.html', html: contact },
  { file: 'disclaimer/index.html', html: disclaimerPage },
  { file: 'privacy-policy/index.html', html: privacyPage },
  { file: '404.html', html: notFound },
];
for (const dir of ['about', 'practice-areas', 'contact', 'disclaimer', 'privacy-policy']) {
  const p = resolve(root, dir);
  if (existsSync(p)) rmSync(p, { recursive: true });
}
for (const { file, html } of out) {
  const p = resolve(root, file);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, html);
}
writeFileSync(resolve(root, 'pages.json'), JSON.stringify(out.map((o) => o.file), null, 2));
console.log(`Generated ${out.length} pages.`);
