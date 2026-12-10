import { corePoints, extendedPoints } from './content.js';

/* ============================================================ ICONS */
const ICONS = {
  sun: `<circle cx="32" cy="32" r="12" fill="#f2b134"/><g stroke="#f2b134" stroke-width="4" stroke-linecap="round"><path d="M32 6v8M32 50v8M6 32h8M50 32h8M13.6 13.6l5.7 5.7M44.7 44.7l5.7 5.7M50.4 13.6l-5.7 5.7M19.3 44.7l-5.7 5.7"/></g>`,
  oak: `<rect x="28" y="38" width="8" height="20" rx="3" fill="#8a5a35"/><circle cx="32" cy="24" r="14" fill="#3f7d3a"/><circle cx="20" cy="31" r="9" fill="#4f9445"/><circle cx="44" cy="31" r="9" fill="#4f9445"/><circle cx="26" cy="18" r="8" fill="#5aa64d"/>`,
  grass: `<g stroke="#4f9445" stroke-width="5" stroke-linecap="round" fill="none"><path d="M14 56c2-12 6-22 10-28"/><path d="M24 56c1-16 3-26 6-32"/><path d="M34 56c0-14 2-24 6-30"/><path d="M44 56c2-12 6-20 10-26"/></g><path d="M10 56h44" stroke="#7a5a35" stroke-width="4" stroke-linecap="round"/>`,
  caterpillar: `<g fill="#6fbf4a"><circle cx="16" cy="38" r="9"/><circle cx="27" cy="34" r="9"/><circle cx="38" cy="34" r="9"/><circle cx="49" cy="38" r="8"/></g><circle cx="53" cy="28" r="9" fill="#8fd15f"/><circle cx="56" cy="26" r="1.8" fill="#172f27"/><path d="M52 19l-4-6M56 19l3-6" stroke="#4f9445" stroke-width="2" stroke-linecap="round"/>`,
  bluetit: `<ellipse cx="32" cy="36" rx="16" ry="13" fill="#f2d06b"/><circle cx="22" cy="24" r="10" fill="#6fa8dc"/><path d="M12 24l-7 4 7 4z" fill="#f0a04b"/><circle cx="20" cy="23" r="2" fill="#172f27"/><path d="M36 30c8 2 12 8 10 16-6-1-10-6-10-16z" fill="#4a7fb5"/><path d="M30 48l-4 8M38 48l4 8" stroke="#b98a3c" stroke-width="2.5" stroke-linecap="round"/>`,
  sparrowhawk: `<path d="M8 34c10-12 28-14 40-6l8-4-4 10 4 8-9-2c-8 10-26 12-39 4z" fill="#8a6a4f"/><path d="M14 36c8-6 20-7 28-3-8 8-18 10-28 3z" fill="#b08a63"/><circle cx="48" cy="30" r="2.2" fill="#172f27"/><path d="M52 32l7 3-7 3z" fill="#f0c05a"/><path d="M18 42c4 6 10 8 16 8" stroke="#6b4f38" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  mushroom: `<rect x="26" y="30" width="12" height="24" rx="5" fill="#f0e0c0"/><path d="M8 32c0-14 10-22 24-22s24 8 24 22z" fill="#b9563f"/><circle cx="22" cy="22" r="3" fill="#f6e7d0"/><circle cx="38" cy="18" r="2.5" fill="#f6e7d0"/><circle cx="46" cy="26" r="2" fill="#f6e7d0"/>`,
  rabbit: `<ellipse cx="34" cy="40" rx="16" ry="12" fill="#c9b8a6"/><circle cx="20" cy="30" r="9" fill="#d6c6b4"/><ellipse cx="15" cy="16" rx="4" ry="10" fill="#d6c6b4"/><ellipse cx="24" cy="14" rx="4" ry="10" fill="#d6c6b4"/><circle cx="17" cy="29" r="1.8" fill="#172f27"/><circle cx="50" cy="40" r="5" fill="#f4ece0"/><path d="M28 50l-4 8M40 50l4 8" stroke="#a8988a" stroke-width="3" stroke-linecap="round"/>`,
  fox: `<path d="M10 40c2-12 12-18 24-18 10 0 16 6 18 14l8 10-10 2-4 8H20l-2-8-10-2z" fill="#d9772f"/><path d="M12 24l4-12 10 8zM46 20l8-8 2 14z" fill="#d9772f"/><path d="M16 24l2-6 5 4zM48 22l4-4 1 7z" fill="#3d2a1c"/><circle cx="22" cy="34" r="2" fill="#172f27"/><path d="M8 44c-6 2-6 8 0 8 4 0 6-4 4-8z" fill="#f4ece0"/>`,
  phytoplankton: `<circle cx="32" cy="32" r="18" fill="#6fbf73"/><circle cx="26" cy="26" r="4" fill="#a8e08a"/><circle cx="38" cy="28" r="3" fill="#a8e08a"/><circle cx="34" cy="40" r="4" fill="#4f9445"/><circle cx="22" cy="38" r="2.5" fill="#4f9445"/>`,
  zooplankton: `<path d="M20 26c8-10 22-8 26 4 4 12-6 20-16 18-10-2-16-12-10-22z" fill="#b7d9a8"/><path d="M20 26l-8-10M24 22l-4-12M44 30l10-8" stroke="#7aa86a" stroke-width="2.5" stroke-linecap="round"/><circle cx="30" cy="32" r="2" fill="#172f27"/>`,
  limpet: `<path d="M8 44c0-16 10-26 24-26s24 10 24 26z" fill="#c9a06a"/><path d="M14 42c2-10 8-16 18-16s16 6 18 16" fill="none" stroke="#a87f4f" stroke-width="3"/><rect x="6" y="44" width="52" height="8" rx="4" fill="#8a6a45"/><circle cx="32" cy="22" r="2" fill="#7a5a35"/>`,
  seaweed: `<g fill="none" stroke="#3f7d3a" stroke-width="6" stroke-linecap="round"><path d="M20 56c-8-10 6-16 0-26s6-14 2-20"/><path d="M34 56c8-12-6-18 0-28s-4-12 0-18"/><path d="M46 56c-6-10 6-16 2-24"/></g>`,
  crab: `<ellipse cx="32" cy="36" rx="16" ry="12" fill="#d9603b"/><path d="M16 28c-8-6-12 2-8 8M48 28c8-6 12 2 8 8" stroke="#d9603b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M12 24l-6-4M52 24l6-4" stroke="#d9603b" stroke-width="4" stroke-linecap="round"/><circle cx="26" cy="30" r="2" fill="#172f27"/><circle cx="38" cy="30" r="2" fill="#172f27"/><path d="M18 44l-8 6M24 46l-6 8M46 44l8 6M40 46l6 8" stroke="#b9563f" stroke-width="3" stroke-linecap="round"/>`,
  herring: `<path d="M10 32c8-12 28-14 38-2l8-8-2 12 2 12-8-8c-10 12-30 10-38-2z" fill="#9fb7c9"/><path d="M18 32c6-6 16-6 22 0-6 6-16 6-22 0z" fill="#c9d9e2"/><circle cx="44" cy="29" r="2" fill="#172f27"/><path d="M30 38c4 2 8 2 12 0" stroke="#6f8a9a" stroke-width="2" fill="none"/>`,
  gull: `<ellipse cx="32" cy="38" rx="16" ry="10" fill="#f4efe2"/><circle cx="18" cy="28" r="8" fill="#fffdf6"/><path d="M10 28l-7 3 7 3z" fill="#f0a04b"/><circle cx="16" cy="26" r="1.8" fill="#172f27"/><path d="M34 32c10-2 16-8 20-16-2 12-8 18-18 20z" fill="#b9c3c9"/><path d="M22 46l-2 8M40 46l2 8" stroke="#d98a2b" stroke-width="2.5" stroke-linecap="round"/>`,
  seal: `<ellipse cx="34" cy="38" rx="20" ry="12" fill="#8a9aa5"/><circle cx="16" cy="30" r="9" fill="#9fb0ba"/><circle cx="13" cy="28" r="1.8" fill="#172f27"/><path d="M10 36l-6 3 6 3" fill="#6f7f8a"/><path d="M26 48c4-4 10-4 14 0M46 36c6 0 10 2 10 6" stroke="#6f7f8a" stroke-width="3" fill="none" stroke-linecap="round"/>`,
  algae: `<g fill="none" stroke="#5aa64d" stroke-width="5" stroke-linecap="round"><path d="M16 54c-6-8 4-12 0-20s4-10 2-16"/><path d="M30 54c6-10-4-14 0-22s-2-10 0-14"/><path d="M44 54c-4-8 4-12 2-18"/></g><circle cx="18" cy="18" r="3" fill="#a8e08a"/><circle cx="46" cy="34" r="2.5" fill="#a8e08a"/>`,
  waterflea: `<ellipse cx="32" cy="34" rx="14" ry="16" fill="#a8c98a"/><path d="M22 22l-8-8M42 22l8-8" stroke="#7aa86a" stroke-width="2.5" stroke-linecap="round"/><circle cx="27" cy="30" r="2" fill="#172f27"/><path d="M26 46l-4 10M38 46l4 10" stroke="#7aa86a" stroke-width="3" stroke-linecap="round"/>`,
  tadpole: `<circle cx="30" cy="32" r="14" fill="#4a6b3a"/><path d="M42 32c8-6 12 6 14 0-2 8-6 10-14 6z" fill="#5f7f4a"/><circle cx="26" cy="29" r="2" fill="#172f27"/>`,
  dragonfly: `<ellipse cx="32" cy="36" rx="5" ry="16" fill="#4a7fb5"/><circle cx="32" cy="18" r="6" fill="#6fa8dc"/><ellipse cx="18" cy="30" rx="14" ry="6" fill="#cfe3f0" opacity="0.85" transform="rotate(-20 18 30)"/><ellipse cx="46" cy="30" rx="14" ry="6" fill="#cfe3f0" opacity="0.85" transform="rotate(20 46 30)"/><ellipse cx="18" cy="42" rx="12" ry="5" fill="#cfe3f0" opacity="0.7" transform="rotate(15 18 42)"/><ellipse cx="46" cy="42" rx="12" ry="5" fill="#cfe3f0" opacity="0.7" transform="rotate(-15 46 42)"/>`,
  smallfish: `<path d="M10 32c8-12 28-14 38-2l8-8-2 12 2 12-8-8c-10 12-30 10-38-2z" fill="#e8a04a"/><circle cx="44" cy="29" r="2" fill="#172f27"/><path d="M20 32c6-5 14-5 20 0-6 5-14 5-20 0z" fill="#f6c98a"/>`,
  heron: `<ellipse cx="36" cy="40" rx="14" ry="9" fill="#8a9aa5"/><path d="M26 34c-6-6-4-16 2-20" stroke="#9fb0ba" stroke-width="6" fill="none" stroke-linecap="round"/><circle cx="28" cy="14" r="6" fill="#9fb0ba"/><path d="M22 14l-9 2 9 3z" fill="#f0c05a"/><circle cx="26" cy="12" r="1.6" fill="#172f27"/><path d="M32 48l-2 12M42 48l2 12" stroke="#6f7f8a" stroke-width="3" stroke-linecap="round"/>`,
  duck: `<ellipse cx="34" cy="40" rx="18" ry="11" fill="#b98a5a"/><circle cx="20" cy="26" r="9" fill="#3f7d3a"/><path d="M11 26l-7 3 7 3z" fill="#f0a04b"/><circle cx="18" cy="24" r="1.8" fill="#172f27"/><path d="M30 36c6-2 12 0 14 4-6 3-12 2-14-4z" fill="#8a6a45"/>`,
  wheat: `<path d="M32 56V16" stroke="#b98a3c" stroke-width="4" stroke-linecap="round"/><g fill="#e8b64a"><ellipse cx="26" cy="20" rx="5" ry="8" transform="rotate(-25 26 20)"/><ellipse cx="38" cy="20" rx="5" ry="8" transform="rotate(25 38 20)"/><ellipse cx="26" cy="32" rx="5" ry="8" transform="rotate(-25 26 32)"/><ellipse cx="38" cy="32" rx="5" ry="8" transform="rotate(25 38 32)"/><ellipse cx="32" cy="12" rx="5" ry="8"/></g>`,
  cow: `<rect x="14" y="26" width="36" height="22" rx="10" fill="#f4ece0"/><circle cx="52" cy="26" r="9" fill="#f4ece0"/><path d="M46 18l-3-6M58 18l3-6" stroke="#8a6a45" stroke-width="3" stroke-linecap="round"/><circle cx="54" cy="24" r="1.8" fill="#172f27"/><circle cx="30" cy="34" r="5" fill="#8a6a45"/><circle cx="42" cy="42" r="4" fill="#8a6a45"/><path d="M20 48v8M44 48v8" stroke="#8a6a45" stroke-width="4" stroke-linecap="round"/>`,
  human: `<circle cx="32" cy="20" r="9" fill="#e0b08a"/><path d="M22 34c0-6 4-10 10-10s10 4 10 10v14H22z" fill="#2d7f83"/><path d="M26 48v10M38 48v10" stroke="#4a5d50" stroke-width="5" stroke-linecap="round"/>`
};

function icon(name) {
  return `<svg viewBox="0 0 64 64" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.sun}</svg>`;
}

/* ============================================================ HELPERS */
const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmt = (n) => Number(n).toLocaleString('en-GB');
const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ============================================================ POINT CARDS */
const coreGroups = {
  'core-group-1': corePoints.filter((p) => p.n <= 2),
  'core-group-2': corePoints.filter((p) => p.n >= 3 && p.n <= 10),
  'core-group-3': corePoints.filter((p) => p.n >= 11 && p.n <= 12),
  'core-group-4': corePoints.filter((p) => p.n >= 13)
};
const extendedGroups = {
  'extended-group-1': extendedPoints.filter((p) => p.n <= 16),
  'extended-group-2': extendedPoints.filter((p) => p.n === 17),
  'extended-group-3': extendedPoints.filter((p) => p.n === 18),
  'extended-group-4': extendedPoints.filter((p) => p.n === 19)
};

function renderPoint(point, extended) {
  const scope = extended ? 'Extended (Supplement)' : 'Core';
  const tagClass = extended ? 'tag-extended' : 'tag-core';
  const images = point.images || [];
  const creditLine = (im) => im.credit
    ? `<span class="photo-credit">Photo: ${im.creditUrl ? `<a href="${im.creditUrl}" target="_blank" rel="noopener">${esc(im.credit)}</a>` : esc(im.credit)}</span>`
    : '';
  const focusStyle = (im) => (im.focus ? ` style="object-position:${im.focus}"` : '');
  const imageBlock = images.length === 1
    ? `<figure class="photo-card card-photo"><img src="${images[0].src}" alt="${esc(images[0].alt)}" loading="lazy"${focusStyle(images[0])} /><figcaption>${esc(images[0].caption)}${creditLine(images[0])}</figcaption></figure>`
    : images.length > 1
      ? `<div class="photo-gallery${images.length === 2 ? ' gallery-2' : ''}">${images.map((im) => `<figure class="photo-card"><img src="${im.src}" alt="${esc(im.alt)}" loading="lazy"${focusStyle(im)} /><figcaption>${esc(im.caption)}${creditLine(im)}</figcaption></figure>`).join('')}</div>`
      : '';
  const tip = point.tip ? `<p class="tip-line"><strong>Exam tip:</strong> ${esc(point.tip.replace(/^Exam tip:\s*/, ''))}</p>` : '';
  const checks = point.questions.map(([q, a], i) =>
    `<details><summary>Q${i + 1} · ${esc(q)}</summary><p>${esc(a)}</p></details>`
  ).join('');

  return `<article class="point-card${extended ? ' extended-card' : ''} is-hidden" id="point-${point.n}" data-point="${point.n}" data-scope="${extended ? 'extended' : 'core'}" aria-labelledby="point-${point.n}-title">
    <header class="point-head">
      <span class="point-num">${String(point.n).padStart(2, '0')}</span>
      <div>
        <div class="point-tags"><span class="tag ${tagClass}">${scope}</span><span class="tag tag-syl">${point.syllabus}</span></div>
        <h3 id="point-${point.n}-title">${esc(point.title)}</h3>
      </div>
    </header>
    <p class="syllabus-line"><strong>SYLLABUS ${point.syllabus}</strong> · ${esc(point.statement)}</p>
    <p class="point-text">${esc(point.text)}</p>
    <p class="example"><strong>Field note:</strong> ${esc(point.example)}</p>
    ${imageBlock}
    ${tip}
    <div class="checks">
      <p class="checks-title">Quick checks <span>Tap a question to reveal the answer</span></p>
      <div class="check-list">${checks}</div>
    </div>
  </article>`;
}

Object.entries(coreGroups).forEach(([id, points]) => {
  const node = document.getElementById(id);
  if (node) node.innerHTML = points.map((p) => renderPoint(p, false)).join('');
});
Object.entries(extendedGroups).forEach(([id, points]) => {
  const node = document.getElementById(id);
  if (node) node.innerHTML = points.map((p) => renderPoint(p, true)).join('');
});

// Reveal cards as they enter the viewport.
const cards = document.querySelectorAll('.point-card');
if ('IntersectionObserver' in window && !reduceMotion()) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove('is-hidden');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -30px' }
  );
  cards.forEach((card) => observer.observe(card));
} else {
  cards.forEach((card) => card.classList.remove('is-hidden'));
}

// Deep links are followed before the syllabus cards are injected, so the page is
// shorter at that moment. Re-run the jump once everything has rendered.
function jumpToHash() {
  if (!location.hash) return;
  const target = document.querySelector(location.hash);
  if (!target) return;
  setTimeout(() => {
    const html = document.documentElement;
    const previous = html.style.scrollBehavior;
    html.style.scrollBehavior = 'auto';
    target.scrollIntoView({ block: 'start' });
    html.style.scrollBehavior = previous;
  }, 80);
}
window.addEventListener('hashchange', jumpToHash);
if (document.readyState === 'complete') jumpToHash();
else window.addEventListener('load', jumpToHash);

/* ============================================================ CONFETTI */
const confettiCanvas = document.getElementById('confetti');
let confettiTimer = null;

function confetti() {
  if (reduceMotion() || !confettiCanvas) return;
  const ctx = confettiCanvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;
  confettiCanvas.width = window.innerWidth * dpr;
  confettiCanvas.height = window.innerHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  const colors = ['#f0c05a', '#7fbf6a', '#d9603b', '#2d7f83', '#fff3cf', '#d98a2b'];
  const parts = Array.from({ length: 90 }, () => ({
    x: window.innerWidth / 2 + (Math.random() - 0.5) * 220,
    y: window.innerHeight * 0.32,
    vx: (Math.random() - 0.5) * 9,
    vy: -Math.random() * 9 - 2,
    size: 4 + Math.random() * 7,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1,
    spin: Math.random() * 6
  }));
  cancelAnimationFrame(confettiTimer);
  const start = performance.now();
  const draw = (now) => {
    const t = now - start;
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    parts.forEach((p) => {
      p.vy += 0.28;
      p.x += p.vx;
      p.y += p.vy;
      p.life = Math.max(0, 1 - t / 2600);
      ctx.save();
      ctx.globalAlpha = p.life;
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin + t / 240);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size * 0.6);
      ctx.restore();
    });
    if (t < 2600) {
      confettiTimer = requestAnimationFrame(draw);
    } else {
      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    }
  };
  confettiTimer = requestAnimationFrame(draw);
}

/* ============================================================ STARTER 1 */
const starterRounds = [
  { a: 'Herring', ai: 'herring', b: 'Harbour seal', bi: 'seal', correct: 'ab' },
  { a: 'Caterpillar', ai: 'caterpillar', b: 'Oak', bi: 'oak', correct: 'ba' },
  { a: 'Grass', ai: 'grass', b: 'Rabbit', bi: 'rabbit', correct: 'ab' }
];

function initStarter() {
  const host = document.getElementById('starter-game');
  if (!host) return;
  let done = 0;
  host.innerHTML = starterRounds
    .map(
      (r, i) => `<div class="round" data-round="${i}">
        <div class="round-head">
          <span class="round-count">ROUND ${i + 1} OF 3</span>
          <span class="round-dots">${[0, 1, 2].map((d) => `<i class="${d < i ? 'on' : ''}"></i>`).join('')}</span>
        </div>
        <div class="round-pair">
          <span class="round-org">${icon(r.ai)}${esc(r.a)}</span>
          <span class="round-arrows">
            <button type="button" class="arrow-choice" data-answer="ab">${esc(r.a)} → ${esc(r.b)}</button>
            <button type="button" class="arrow-choice" data-answer="ba">${esc(r.b)} → ${esc(r.a)}</button>
          </span>
          <span class="round-org">${icon(r.bi)}${esc(r.b)}</span>
        </div>
        <p class="round-msg" aria-live="polite"></p>
      </div>`
    )
    .join('');

  host.querySelectorAll('.round').forEach((round) => {
    const msg = round.querySelector('.round-msg');
    round.querySelectorAll('.arrow-choice').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (round.classList.contains('is-done')) return;
        const expected = starterRounds[Number(round.dataset.round)].correct;
        const ok = btn.dataset.answer === expected;
        btn.classList.add(ok ? 'is-correct' : 'is-wrong');
        round.classList.add('is-done');
        if (ok) {
          done += 1;
          msg.textContent = 'Correct. The arrow starts at the food and points to the consumer.';
          msg.className = 'round-msg good';
          if (done === 3) {
            confetti();
            msg.textContent = 'All three! The arrow always points from the food to the consumer — the direction energy travels.';
          }
        } else {
          msg.textContent = 'Not this time. Energy moves from the organism that is eaten to the one that eats it.';
          msg.className = 'round-msg bad';
          round.querySelectorAll('.arrow-choice').forEach((b) => {
            if (b.dataset.answer === expected) b.classList.add('is-correct');
          });
        }
        const dots = round.querySelectorAll('.round-dots i');
        dots.forEach((dot, idx) => dot.classList.toggle('on', idx <= Number(round.dataset.round)));
      });
    });
  });
}

/* ============================================================ GLOSSARY */
function initGlossary() {
  const table = document.querySelector('#key-terms table');
  if (!table) return;
  const cells = [...table.querySelectorAll('tbody td')];
  const buttons = document.querySelectorAll('.glossary-tools [data-mask]');
  const apply = (mode) => {
    cells.forEach((cell) => cell.classList.remove('is-masked'));
    if (mode === 'zh') cells.forEach((c, i) => { if (i % 2 === 1) c.classList.add('is-masked'); });
    if (mode === 'en') cells.forEach((c, i) => { if (i % 2 === 0) c.classList.add('is-masked'); });
    buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mask === mode)));
  };
  buttons.forEach((btn) => {
    btn.addEventListener('click', () => apply(btn.dataset.mask === 'reset' ? 'none' : btn.dataset.mask));
  });
  cells.forEach((cell) => {
    cell.addEventListener('click', () => cell.classList.remove('is-masked'));
  });
}

/* ============================================================ CHAIN BUILDER */
const habitats = {
  woodland: {
    label: 'Woodland',
    organisms: [
      { id: 'oak', name: 'Oak', icon: 'oak', producer: true },
      { id: 'grass', name: 'Grass', icon: 'grass', producer: true },
      { id: 'caterpillar', name: 'Caterpillar', icon: 'caterpillar', eats: ['oak', 'grass'] },
      { id: 'rabbit', name: 'Rabbit', icon: 'rabbit', eats: ['grass'] },
      { id: 'bluetit', name: 'Blue tit', icon: 'bluetit', eats: ['caterpillar'] },
      { id: 'fox', name: 'Fox', icon: 'fox', eats: ['rabbit', 'bluetit'] },
      { id: 'sparrowhawk', name: 'Sparrowhawk', icon: 'sparrowhawk', eats: ['bluetit'] },
      { id: 'mushroom', name: 'Mushroom', icon: 'mushroom', decomposer: true }
    ],
    suggestions: [
      ['oak', 'caterpillar', 'bluetit', 'sparrowhawk'],
      ['grass', 'rabbit', 'fox']
    ]
  },
  shore: {
    label: 'Rocky shore',
    organisms: [
      { id: 'phytoplankton', name: 'Phytoplankton', icon: 'phytoplankton', producer: true },
      { id: 'seaweed', name: 'Seaweed', icon: 'seaweed', producer: true },
      { id: 'limpet', name: 'Limpet', icon: 'limpet', eats: ['phytoplankton', 'seaweed'] },
      { id: 'zooplankton', name: 'Zooplankton', icon: 'zooplankton', eats: ['phytoplankton'] },
      { id: 'crab', name: 'Crab', icon: 'crab', eats: ['limpet', 'seaweed'] },
      { id: 'herring', name: 'Herring', icon: 'herring', eats: ['zooplankton'] },
      { id: 'gull', name: 'Gull', icon: 'gull', eats: ['crab', 'herring'] }
    ],
    suggestions: [
      ['phytoplankton', 'limpet', 'crab', 'gull'],
      ['phytoplankton', 'zooplankton', 'herring', 'gull']
    ]
  },
  pond: {
    label: 'Pond',
    organisms: [
      { id: 'algae', name: 'Algae', icon: 'algae', producer: true },
      { id: 'waterflea', name: 'Water flea', icon: 'waterflea', eats: ['algae'] },
      { id: 'tadpole', name: 'Tadpole', icon: 'tadpole', eats: ['algae'] },
      { id: 'dragonfly', name: 'Dragonfly larva', icon: 'dragonfly', eats: ['waterflea', 'tadpole'] },
      { id: 'smallfish', name: 'Small fish', icon: 'smallfish', eats: ['waterflea', 'dragonfly'] },
      { id: 'heron', name: 'Heron', icon: 'heron', eats: ['smallfish'] },
      { id: 'duck', name: 'Duck', icon: 'duck', eats: ['tadpole', 'algae'] }
    ],
    suggestions: [
      ['algae', 'waterflea', 'smallfish', 'heron'],
      ['algae', 'tadpole', 'duck']
    ]
  }
};

function initChainLab() {
  const board = document.getElementById('chain-lab-board');
  const pool = document.getElementById('chain-lab-pool');
  const feedback = document.getElementById('chain-feedback');
  const badge = document.getElementById('chain-lab-badge');
  if (!board || !pool) return;

  let habitatKey = 'woodland';
  let chain = [];
  let busy = false;
  const levelNames = ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer', 'Quaternary consumer'];

  const getHabitat = () => habitats[habitatKey];
  const byId = (id) => getHabitat().organisms.find((o) => o.id === id);

  function setFeedback(text, tone = '') {
    feedback.textContent = text;
    feedback.className = `lab-feedback${tone ? ` ${tone}` : ''}`;
  }

  function render() {
    const slots = 5;
    const slotHtml = Array.from({ length: slots }, (_, i) => {
      const org = chain[i] ? byId(chain[i]) : null;
      const cell = org
        ? `<div class="chain-slot is-filled">${icon(org.icon)}<span class="slot-name">${esc(org.name)}</span><span class="slot-level">LEVEL ${i + 1} · ${levelNames[i]}</span></div>`
        : `<div class="chain-slot"><span class="slot-placeholder">${i === 0 ? 'Start here: a producer' : `Level ${i + 1}`}</span></div>`;
      return i === 0 ? cell : `<span class="chain-arrow" aria-hidden="true"><span></span></span>${cell}`;
    }).join('');
    board.innerHTML = slotHtml;

    pool.innerHTML = getHabitat().organisms
      .map(
        (o) => `<button type="button" class="organism-card${chain.includes(o.id) ? ' is-used' : ''}${o.decomposer ? ' is-decomposer' : ''}" data-org="${o.id}" ${chain.includes(o.id) ? 'disabled' : ''}>${icon(o.icon)}${esc(o.name)}</button>`
      )
      .join('');
    badge.textContent = `${chain.length} / 4 trophic levels`;
  }

  function add(id) {
    const org = byId(id);
    if (!org) return;
    if (chain.includes(id)) {
      setFeedback(`${org.name} is already in the chain.`, 'bad');
      return;
    }
    if (org.decomposer) {
      setFeedback('A mushroom is a decomposer. It feeds on dead material, not on the living organism before it, so it is not part of this grazing chain.', 'bad');
      return;
    }
    if (chain.length === 0) {
      if (!org.producer) {
        setFeedback(`${org.name} cannot start the chain. Every food chain begins with a producer.`, 'bad');
        return;
      }
      chain.push(id);
      setFeedback(`${org.name} is the producer — trophic level 1. It captures energy from sunlight.`, 'good');
      render();
      return;
    }
    const previous = byId(chain[chain.length - 1]);
    if (!org.eats || !org.eats.includes(previous.id)) {
      setFeedback(`${org.name} cannot eat ${previous.name}. Each consumer must be able to eat the organism before it.`, 'bad');
      return;
    }
    if (chain.length >= 5) {
      setFeedback('This chain already has five trophic levels — the usual maximum.', 'bad');
      return;
    }
    chain.push(id);
    const level = chain.length;
    if (level === 4) {
      confetti();
      setFeedback(`Four trophic levels! ${previous.name} passes energy to ${org.name}. This is a complete grazing chain — and the energy left at the top is tiny.`, 'good');
    } else {
      setFeedback(`${org.name} eats ${previous.name}, so it is the ${levelNames[level - 1].toLowerCase()} at trophic level ${level}.`, 'good');
    }
    render();
  }

  document.querySelectorAll('.lab-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.lab-tab').forEach((t) => {
        t.classList.remove('is-active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('is-active');
      tab.setAttribute('aria-selected', 'true');
      habitatKey = tab.dataset.habitat;
      chain = [];
      setFeedback(`New habitat: ${getHabitat().label}. Start with a producer.`);
      render();
    });
  });

  pool.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-org]');
    if (btn) add(btn.dataset.org);
  });

  document.getElementById('chain-undo').addEventListener('click', () => {
    chain.pop();
    setFeedback('Last link removed. Try another organism.');
    render();
  });
  document.getElementById('chain-clear').addEventListener('click', () => {
    chain = [];
    setFeedback('Clear board. Start with a producer.');
    render();
  });
  document.getElementById('chain-suggest').addEventListener('click', () => {
    if (busy) return;
    const suggestion = getHabitat().suggestions[Math.floor(Math.random() * getHabitat().suggestions.length)];
    chain = [];
    render();
    busy = true;
    setFeedback('Watch how the energy passes along a valid chain.');
    suggestion.forEach((id, i) => {
      setTimeout(() => {
        chain.push(id);
        render();
        if (i === suggestion.length - 1) {
          busy = false;
          setFeedback(`Here is one valid chain: ${suggestion.map((x) => byId(x).name).join(' → ')}. Now build a different one.`, 'good');
        }
      }, 520 * (i + 1));
    });
  });

  render();
}

/* ============================================================ FOOD WEB */
const webSpecies = [
  { id: 'seaweed', name: 'Seaweed', short: 'Seaweed', icon: 'seaweed', x: 95, y: 320, eats: [], color: '#7fbf6a' },
  { id: 'phytoplankton', name: 'Phytoplankton', short: 'Phyto.', icon: 'phytoplankton', x: 195, y: 475, eats: [], color: '#6fbf73' },
  { id: 'limpet', name: 'Limpet', short: 'Limpet', icon: 'limpet', x: 345, y: 320, eats: ['seaweed', 'phytoplankton'], color: '#c9a06a' },
  { id: 'zooplankton', name: 'Zooplankton', short: 'Zoo.', icon: 'zooplankton', x: 415, y: 475, eats: ['phytoplankton'], color: '#b7d9a8' },
  { id: 'crab', name: 'Crab', short: 'Crab', icon: 'crab', x: 575, y: 410, eats: ['seaweed', 'limpet'], color: '#d9603b' },
  { id: 'herring', name: 'Herring', short: 'Herring', icon: 'herring', x: 700, y: 285, eats: ['zooplankton'], color: '#9fb7c9' },
  { id: 'gull', name: 'Gull', short: 'Gull', icon: 'gull', x: 865, y: 165, eats: ['crab', 'herring'], color: '#f4efe2' }
];

const webEdges = [
  { from: 'phytoplankton', to: 'zooplankton', d: 'M235 475 Q325 475 370 475' },
  { from: 'phytoplankton', to: 'limpet', d: 'M215 440 Q260 380 310 350' },
  { from: 'seaweed', to: 'limpet', d: 'M140 320 Q240 320 300 320' },
  { from: 'seaweed', to: 'crab', d: 'M115 355 Q290 590 540 445' },
  { from: 'limpet', to: 'crab', d: 'M390 330 Q480 360 530 390' },
  { from: 'zooplankton', to: 'herring', d: 'M455 470 Q575 430 665 320' },
  { from: 'crab', to: 'gull', d: 'M615 390 Q755 330 830 205' },
  { from: 'herring', to: 'gull', d: 'M745 285 Q805 240 835 205' }
];

const webScenarios = {
  herring: {
    label: 'Overfish herring',
    targets: { herring: 0, zooplankton: 158, phytoplankton: 74, gull: 54, limpet: 104, crab: 100, seaweed: 100 },
    ripple: [
      ['Herring', 'down', '100 → 0', 'removed by overfishing'],
      ['Zooplankton', 'up', '100 → 158', 'less predation by herring'],
      ['Phytoplankton', 'down', '100 → 74', 'grazed more heavily by more zooplankton'],
      ['Gull', 'down', '100 → 54', 'loses one of its main prey species'],
      ['Crab, limpet, seaweed', 'flat', 'about 100', 'little direct change in this simplified model']
    ]
  },
  limpet: {
    label: 'Harvest limpets',
    targets: { limpet: 0, seaweed: 142, crab: 46, gull: 82, herring: 100, zooplankton: 100, phytoplankton: 92 },
    ripple: [
      ['Limpet', 'down', '100 → 0', 'removed from the shore'],
      ['Seaweed', 'up', '100 → 142', 'less grazing by limpets'],
      ['Crab', 'down', '100 → 46', 'loses a major food source'],
      ['Gull', 'down', '100 → 82', 'fewer crabs to eat'],
      ['Phytoplankton', 'down', '100 → 92', 'slight rise in grazing as limpets switch food']
    ]
  },
  mussel: {
    label: 'Introduce invasive mussels',
    targets: { limpet: 34, seaweed: 138, crab: 56, gull: 84, herring: 100, zooplankton: 100, phytoplankton: 96 },
    ripple: [
      ['Invasive mussels', 'up', 'new species', 'compete with limpets for space and food'],
      ['Limpet', 'down', '100 → 34', 'outcompeted on the rock surface'],
      ['Seaweed', 'up', '100 → 138', 'less grazing by limpets'],
      ['Crab', 'down', '100 → 56', 'fewer limpets to eat'],
      ['Gull', 'down', '100 → 84', 'fewer crabs to eat']
    ]
  }
};

function initFoodWeb() {
  const canvas = document.getElementById('web-canvas');
  const info = document.getElementById('web-info');
  const bars = document.getElementById('web-bars');
  const status = document.getElementById('web-status');
  const ripple = document.getElementById('web-ripple');
  const toggle = document.getElementById('web-level-toggle');
  if (!canvas) return;

  let populations = Object.fromEntries(webSpecies.map((s) => [s.id, 100]));
  let selected = null;
  let showLevels = false;
  let running = null;

  function levelsFor(id, memo = {}) {
    if (memo[id]) return memo[id];
    const species = webSpecies.find((s) => s.id === id);
    if (!species || species.eats.length === 0) return (memo[id] = [1]);
    const set = new Set();
    species.eats.forEach((food) => levelsFor(food, memo).forEach((l) => set.add(l + 1)));
    return (memo[id] = [...set].sort((a, b) => a - b));
  }

  function levelText(id) {
    const l = levelsFor(id);
    return l.length === 1 ? `Level ${l[0]}` : `Levels ${l.join(' or ')}`;
  }

  function radius(pop) {
    return 30 + Math.min(20, (pop / 100) * 20);
  }

  function renderWeb() {
    const memo = {};
    const edges = webEdges
      .map((e) => `<path class="web-edge${populations[e.from] < 8 || populations[e.to] < 8 ? ' is-cut' : ''}" d="${e.d}" marker-end="url(#arrow)" />`)
      .join('');
    const nodes = webSpecies
      .map((s) => {
        const pop = populations[s.id];
        const r = radius(pop);
        const l = levelsFor(s.id, memo);
        return `<g class="web-node${selected === s.id ? ' is-selected' : ''}${pop < 8 ? ' is-gone' : ''}" data-id="${s.id}" tabindex="0" role="button" aria-label="${esc(s.name)}. ${levelText(s.id)}. Population ${Math.round(pop)}." transform="translate(${s.x} ${s.y})">
          <circle class="node-disc" r="${r}" fill="${s.color}22" stroke="${s.color}" stroke-width="4"/>
          <g transform="translate(-24 -24) scale(0.75)" opacity="${pop < 8 ? 0.35 : 1}">${ICONS[s.icon]}</g>
          <text class="node-label" y="${r + 28}">${esc(s.name)}</text>
          <text class="node-level" y="${r + 50}" ${showLevels ? '' : 'display="none"'}>${l.map((x) => `L${x}`).join(' · ')}</text>
          ${pop < 8 ? `<text y="12" text-anchor="middle" font-size="34" fill="#ffab91" font-weight="700">×</text>` : ''}
        </g>`;
      })
      .join('');
    canvas.innerHTML = `<svg viewBox="0 0 1000 600" role="img" aria-label="Rocky shore food web with seven organisms">
      <defs><marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#5f9279"/></marker></defs>
      ${edges}${nodes}
    </svg>`;
  }

  function renderBars() {
    bars.innerHTML = webSpecies
      .map(
        (s) => `<div class="web-bar"><div class="web-bar-track"><div class="web-bar-fill" style="height:${Math.max(2, (populations[s.id] / 180) * 100)}%"></div></div><span class="web-bar-value">${Math.round(populations[s.id])}</span><span class="web-bar-label">${esc(s.short)}</span></div>`
      )
      .join('');
  }

  function showInfo(id) {
    const s = webSpecies.find((x) => x.id === id);
    if (!s) return;
    selected = id;
    const eats = s.eats.length ? s.eats.map((f) => webSpecies.find((x) => x.id === f).name).join(', ') : 'Makes its own food by photosynthesis';
    const eatenBy = webSpecies.filter((x) => x.eats.includes(id)).map((x) => x.name).join(', ') || 'Nothing in this web';
    info.innerHTML = `<p class="web-info-kicker">FEEDING LINKS</p><h4>${esc(s.name)}</h4>
      <div class="info-line"><strong>Eats</strong><span>${esc(eats)}</span></div>
      <div class="info-line"><strong>Eaten by</strong><span>${esc(eatenBy)}</span></div>
      <div class="info-line"><strong>Level</strong><span>${levelText(id)}</span></div>
      <div class="info-line"><strong>Role</strong><span>${s.eats.length === 0 ? 'Producer' : levelsFor(id).map((l) => ({ 1: 'producer', 2: 'primary consumer', 3: 'secondary consumer', 4: 'tertiary consumer', 5: 'quaternary consumer' }[l])).join(' or ')}</span></div>`;
    renderWeb();
    bindNodes();
  }

  function bindNodes() {
    canvas.querySelectorAll('.web-node').forEach((node) => {
      node.addEventListener('click', () => showInfo(node.dataset.id));
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          showInfo(node.dataset.id);
        }
      });
    });
  }

  function renderAll() {
    renderWeb();
    bindNodes();
    renderBars();
  }

  function resetWeb(announce = true) {
    if (running) clearInterval(running);
    running = null;
    const start = { ...populations };
    let step = 0;
    const target = Object.fromEntries(webSpecies.map((s) => [s.id, 100]));
    const timer = setInterval(() => {
      step += 1;
      Object.keys(populations).forEach((k) => {
        populations[k] = start[k] + (target[k] - start[k]) * (step / 5);
      });
      renderAll();
      status.querySelector('.web-year').textContent = `Year ${step}`;
      if (step >= 5) {
        clearInterval(timer);
        running = null;
        ripple.innerHTML = '';
        if (announce) status.querySelector('p').textContent = 'All populations are back at their starting level.';
      }
    }, 380);
    running = timer;
  }

  function runScenario(key) {
    if (running) return;
    if (key === 'reset') {
      resetWeb();
      return;
    }
    const scenario = webScenarios[key];
    if (!scenario) return;
    const start = { ...populations };
    let step = 0;
    ripple.innerHTML = '';
    status.querySelector('p').textContent = `${scenario.label}: the web is responding…`;
    const timer = setInterval(() => {
      step += 1;
      Object.keys(populations).forEach((k) => {
        populations[k] = start[k] + (scenario.targets[k] - start[k]) * (step / 5);
      });
      renderAll();
      status.querySelector('.web-year').textContent = `Year ${step}`;
      if (step >= 5) {
        clearInterval(timer);
        running = null;
        status.querySelector('p').textContent = `${scenario.label} — after five years. Trace each change back to its cause.`;
        ripple.innerHTML = scenario.ripple
          .map(([name, dir, change, why]) => `<div class="ripple-step"><strong>${esc(name)}</strong> <span class="${dir}">${dir === 'up' ? '↑' : dir === 'down' ? '↓' : '→'} ${esc(change)}</span> — ${esc(why)}</div>`)
          .join('');
        confetti();
      }
    }, 420);
    running = timer;
  }

  canvas.addEventListener('click', (e) => {
    const node = e.target.closest('.web-node');
    if (node) showInfo(node.dataset.id);
  });
  canvas.addEventListener('keydown', (e) => {
    const node = e.target.closest('.web-node');
    if (node && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      showInfo(node.dataset.id);
    }
  });

  toggle.addEventListener('click', () => {
    showLevels = !showLevels;
    toggle.setAttribute('aria-pressed', String(showLevels));
    renderAll();
  });

  document.querySelectorAll('[data-scenario]').forEach((btn) => {
    btn.addEventListener('click', () => runScenario(btn.dataset.scenario));
  });

  renderAll();
  showInfo('gull');
  selected = null;
  renderWeb();
  bindNodes();
}

/* ============================================================ PYRAMID LAB */
const pyramidSets = {
  numbers: {
    woodland: {
      title: 'Oak woodland · numbers',
      rows: [
        ['Producers (oak trees)', 1, '1 tree'],
        ['Primary consumers (caterpillars)', 300, '300'],
        ['Secondary consumers (blue tits)', 30, '30'],
        ['Tertiary consumers (sparrowhawks)', 3, '3']
      ],
      note: 'A single oak tree supports hundreds of caterpillars, so the bottom bar is the narrowest. This is why a pyramid of numbers can look inverted: it counts individuals, not their size.'
    },
    grassland: {
      title: 'Grassland · numbers',
      rows: [
        ['Producers (grass plants)', 10000, '10,000'],
        ['Primary consumers (grasshoppers)', 1000, '1,000'],
        ['Secondary consumers (frogs)', 100, '100'],
        ['Tertiary consumers (snakes)', 10, '10'],
        ['Quaternary consumers (hawks)', 1, '1']
      ],
      note: 'Many small producers support fewer, larger consumers at each step. This is the familiar upright shape — but it still ignores the size of each organism.'
    }
  },
  biomass: {
    woodland: {
      title: 'Oak woodland · biomass',
      rows: [
        ['Producers (oak trees)', 800, '800 g/m²'],
        ['Primary consumers (insects)', 120, '120 g/m²'],
        ['Secondary consumers (blue tits)', 15, '15 g/m²'],
        ['Tertiary consumers (sparrowhawks)', 1.5, '1.5 g/m²']
      ],
      note: 'Biomass accounts for the size of the oak tree. The pyramid is upright: 800 → 120 → 15 → 1.5 g/m² of dry mass.'
    },
    grassland: {
      title: 'Grassland · biomass',
      rows: [
        ['Producers (grass)', 500, '500 g/m²'],
        ['Primary consumers (grasshoppers)', 60, '60 g/m²'],
        ['Secondary consumers (frogs)', 8, '8 g/m²'],
        ['Tertiary consumers (snakes)', 0.8, '0.8 g/m²']
      ],
      note: 'Each level holds less dry mass than the one below. The width is drawn to scale; the smallest bar is shown at a minimum width so it stays visible.'
    }
  }
};

function initPyramidLab() {
  const stage = document.getElementById('pyramid-stage');
  const note = document.getElementById('pyramid-note');
  const select = document.getElementById('pyramid-example');
  if (!stage) return;
  let type = 'numbers';

  function optionsFor(t) {
    return t === 'numbers'
      ? [['woodland', 'Oak woodland · 1 tree, 300 caterpillars, 30 blue tits, 3 hawks'], ['grassland', 'Grassland · 10,000 grass, 1,000 grasshoppers, 100 frogs, 10 snakes, 1 hawk']]
      : [['woodland', 'Oak woodland · 800, 120, 15, 1.5 g/m²'], ['grassland', 'Grassland · 500, 60, 8, 0.8 g/m²']];
  }

  function draw() {
    const set = pyramidSets[type][select.value] || pyramidSets[type].woodland;
    const max = Math.max(...set.rows.map((r) => r[1]));
    const minWidth = type === 'numbers' ? 4 : 3;
    const rows = [...set.rows].reverse();
    stage.innerHTML = rows
      .map(([label, value, display], i) => {
        const width = Math.max(minWidth, (value / max) * 100);
        const level = rows.length - i;
        return `<div class="pyramid-row"><span class="pyramid-row-label">${esc(label)}</span><span class="pyramid-bar-wrap"><span class="pyramid-bar level-${level}" style="width:${width}%"></span></span><span class="pyramid-value">${esc(display)}</span></div>`;
      })
      .join('');
    note.innerHTML = `<strong>${esc(set.title)}.</strong> ${esc(set.note)}`;
  }

  function refreshOptions() {
    select.innerHTML = optionsFor(type).map(([v, label]) => `<option value="${v}">${esc(label)}</option>`).join('');
    draw();
  }

  document.querySelectorAll('[data-pyramid]').forEach((btn) => {
    btn.addEventListener('click', () => {
      type = btn.dataset.pyramid;
      document.querySelectorAll('[data-pyramid]').forEach((b) => b.classList.toggle('is-active', b === btn));
      refreshOptions();
    });
  });
  select.addEventListener('change', draw);
  refreshOptions();
}

/* ============================================================ TROPHIC SORTER */
const sorterChain = [
  { id: 'grass', name: 'Grass', icon: 'grass', level: 1 },
  { id: 'grasshopper', name: 'Grasshopper', icon: 'caterpillar', level: 2 },
  { id: 'frog', name: 'Frog', icon: 'tadpole', level: 3 },
  { id: 'snake', name: 'Snake', icon: 'seal', level: 4 },
  { id: 'hawk', name: 'Hawk', icon: 'sparrowhawk', level: 5 }
];
const levelNamesFull = ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer', 'Quaternary consumer'];

function initSorter() {
  const chips = document.getElementById('sorter-chips');
  const ladder = document.getElementById('sorter-ladder');
  const badge = document.getElementById('trophic-badge');
  const feedback = document.getElementById('sorter-feedback');
  if (!chips || !ladder) return;
  let selectedChip = null;
  let placed = 0;
  const order = ['frog', 'grass', 'hawk', 'grasshopper', 'snake'];

  function renderChips() {
    chips.innerHTML = order
      .map((id) => {
        const c = sorterChain.find((x) => x.id === id);
        const done = document.querySelector(`.level-slot[data-level="${c.level}"]`)?.classList.contains('is-correct');
        return `<button type="button" class="sorter-chip${done ? ' is-placed' : ''}${selectedChip === id ? ' is-selected' : ''}" data-chip="${id}">${icon(c.icon)}${esc(c.name)}</button>`;
      })
      .join('');
  }

  function renderLadder() {
    ladder.innerHTML = [5, 4, 3, 2, 1]
      .map((level) => {
        const correct = sorterChain.find((c) => c.level === level);
        const isDone = document.querySelector(`.level-slot[data-level="${level}"]`)?.classList.contains('is-correct');
        return `<div class="level-slot level-${level}${isDone ? ' is-correct' : ''}" data-level="${level}" role="button" tabindex="0" aria-label="Trophic level ${level}, ${levelNamesFull[level - 1]}">
          <span class="level-number">${level}</span>
          <span><span class="level-name">${levelNamesFull[level - 1]}</span><br /><span class="level-desc">${level === 1 ? 'Captures energy first' : level === 5 ? 'Top consumer' : 'Eats level ' + (level - 1)}</span></span>
          <span class="level-placed">${isDone ? `${icon(correct.icon)}${esc(correct.name)}` : 'Tap to place'}</span>
        </div>`;
      })
      .join('');
  }

  function refresh() {
    renderChips();
    renderLadder();
    badge.textContent = `${placed} / 5 placed`;
  }

  function attempt(level) {
    if (!selectedChip) {
      feedback.textContent = 'Choose an organism chip first, then choose a level.';
      feedback.className = 'lab-feedback';
      return;
    }
    const chip = sorterChain.find((c) => c.id === selectedChip);
    const slot = ladder.querySelector(`.level-slot[data-level="${level}"]`);
    if (chip.level === level) {
      slot.classList.add('is-correct');
      placed += 1;
      feedback.textContent = `${chip.name} belongs at level ${level} — ${levelNamesFull[level - 1].toLowerCase()}.`;
      feedback.className = 'lab-feedback good';
      selectedChip = null;
      refresh();
      if (placed === 5) {
        confetti();
        feedback.textContent = 'All five placed! Grass is level 1, the grasshopper level 2, the frog level 3, the snake level 4 and the hawk level 5 — a quaternary consumer.';
      }
    } else {
      slot.classList.add('is-wrong');
      setTimeout(() => slot.classList.remove('is-wrong'), 450);
      feedback.textContent = `Not level ${level}. Count the links from the grass: each arrow adds one trophic level.`;
      feedback.className = 'lab-feedback bad';
    }
  }

  chips.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chip]');
    if (!btn) return;
    selectedChip = btn.dataset.chip;
    feedback.textContent = `Selected ${sorterChain.find((c) => c.id === selectedChip).name}. Now choose its trophic level.`;
    feedback.className = 'lab-feedback';
    refresh();
  });
  ladder.addEventListener('click', (e) => {
    const slot = e.target.closest('.level-slot');
    if (slot) attempt(Number(slot.dataset.level));
  });
  ladder.addEventListener('keydown', (e) => {
    const slot = e.target.closest('.level-slot');
    if (slot && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      attempt(Number(slot.dataset.level));
    }
  });
  refresh();
}

/* ============================================================ MATCH GAME */
function initMatchGame() {
  const host = document.getElementById('starter-two-game');
  if (!host) return;
  const clues = [
    { id: 'biomass', text: 'Measured in g/m² and uses dry mass.', label: 'Biomass' },
    { id: 'numbers', text: 'Counts individuals and ignores their size.', label: 'Numbers' },
    { id: 'energy', text: 'Measured in kJ/m²/yr and never inverted.', label: 'Energy' }
  ];
  const targets = [
    { id: 'numbers', label: 'Pyramid of numbers', hint: 'A count of individuals' },
    { id: 'biomass', label: 'Pyramid of biomass', hint: 'Dry mass at one moment' },
    { id: 'energy', label: 'Pyramid of energy', hint: 'A rate over time' }
  ];
  let selected = null;
  const matched = new Set(['biomass']);

  function render() {
    host.innerHTML = `<div class="match-clues">${clues
      .map(
        (c, i) => `<button type="button" class="match-clue${matched.has(c.id) ? ' is-matched' : ''}${selected === c.id ? ' is-selected' : ''}" data-clue="${c.id}">
          <span class="clue-mark">${matched.has(c.id) ? '✓' : i + 1}</span>${esc(c.text)}
        </button>`
      )
      .join('')}</div>
      <div class="match-targets">${targets
        .map((t) => `<button type="button" class="match-target${matched.has(t.id) ? ' is-done' : ''}" data-target="${t.id}"><strong>${esc(t.label)}</strong><span>${esc(t.hint)}</span></button>`)
        .join('')}</div>
      <p class="match-msg" aria-live="polite">${matched.size === 3 ? 'All three matched. Numbers count; biomass weighs dry mass; energy measures a rate.' : 'One is already matched as an example. Choose a clue, then its pyramid.'}</p>`;
  }

  host.addEventListener('click', (e) => {
    const clue = e.target.closest('[data-clue]');
    if (clue && !clue.classList.contains('is-matched')) {
      selected = clue.dataset.clue;
      render();
      return;
    }
    const target = e.target.closest('[data-target]');
    if (target && selected && !target.classList.contains('is-done')) {
      if (target.dataset.target === selected) {
        matched.add(selected);
        selected = null;
        render();
        if (matched.size === 3) confetti();
      } else {
        const msg = host.querySelector('.match-msg');
        msg.textContent = 'Not that one. Check the unit: g/m² is biomass, kJ/m²/yr is energy, and a plain count is numbers.';
      }
    }
  });
  render();
}

/* ============================================================ ENERGY PYRAMID LAB */
function initEnergyLab() {
  const stage = document.getElementById('energy-stage');
  const note = document.getElementById('energy-note');
  const input = document.getElementById('energy-input');
  const eff = document.getElementById('efficiency-input');
  const outEnergy = document.getElementById('energy-output');
  const outEff = document.getElementById('efficiency-output');
  const badge = document.getElementById('energy-badge');
  if (!stage) return;

  function draw() {
    const producer = Math.pow(10, Number(input.value));
    const efficiency = Number(eff.value);
    outEnergy.textContent = `${fmt(Math.round(producer))} kJ/m²/yr`;
    outEff.textContent = `${efficiency}%`;
    badge.textContent = `${efficiency}% transfer`;
    const rows = [1, 2, 3, 4].map((level) => {
      const value = producer * Math.pow(efficiency / 100, level - 1);
      return { level, value, share: Math.pow(efficiency / 100, level - 1) * 100 };
    });
    const max = rows[0].value;
    stage.innerHTML = rows
      .slice()
      .reverse()
      .map((r) => {
        const label = ['Producers', 'Primary consumers', 'Secondary consumers', 'Tertiary consumers'][r.level - 1];
        const width = Math.max(3, (r.value / max) * 100);
        return `<div class="pyramid-row"><span class="pyramid-row-label">${label}</span><span class="pyramid-bar-wrap"><span class="pyramid-bar level-${r.level}" style="width:${width}%"></span></span><span class="pyramid-value">${fmt(Math.round(r.value))} <small>(${r.share < 0.1 ? r.share.toFixed(3) : r.share.toFixed(1)}%)</small></span></div>`;
      })
      .join('');
    const top = rows[3];
    note.innerHTML = `At <strong>${efficiency}%</strong> transfer, the tertiary consumers receive <strong>${fmt(Math.round(top.value))} kJ/m²/yr</strong> — just ${top.share < 0.1 ? top.share.toFixed(3) : top.share.toFixed(1)}% of the producer's energy. The bars are drawn to a linear scale, so the upper bars are almost invisible: that is the point of an energy pyramid.`;
  }
  input.addEventListener('input', draw);
  eff.addEventListener('input', draw);
  draw();
}

/* ============================================================ BUDGET LAB */
const budgetStreams = [
  { id: 'faeces', name: 'Faeces & waste', value: 50, text: 'About half of the food may be indigestible or pass through the gut unabsorbed. This energy leaves in faeces and excretory waste and is not available to the next trophic level.' },
  { id: 'heat', name: 'Heat from respiration', value: 40, text: 'Cells respire to release energy for movement, warmth and maintenance. Most of this energy is released as heat to the environment — it cannot be passed on to a predator.' },
  { id: 'growth', name: 'New biomass', value: 10, text: 'Only this fraction is built into new cells, muscle and blood. It is the only part of the 100 kJ that a predator can eat and use.' }
];

const challenges = [
  { eaten: 12500, stored: 1500, answer: 12, animal: 'foxes eating rabbits' },
  { eaten: 8000, stored: 640, answer: 8, animal: 'a heron eating fish' },
  { eaten: 15000, stored: 1200, answer: 8, animal: 'a seal eating herring' },
  { eaten: 20000, stored: 2500, answer: 12.5, animal: 'a sparrowhawk eating blue tits' },
  { eaten: 6000, stored: 900, answer: 15, animal: 'a crab eating limpets' }
];

function initBudgetLab() {
  const stage = document.getElementById('budget-stage');
  const detail = document.getElementById('budget-detail');
  const challenge = document.getElementById('efficiency-challenge');
  if (!stage) return;

  stage.innerHTML = `<div class="budget-input"><span class="budget-amount">100 kJ</span> eaten by a consumer</div>
    <div class="budget-stack" aria-label="Energy budget: 50 kilojoules faeces, 40 kilojoules heat, 10 kilojoules new biomass">
      ${budgetStreams.map((s) => `<button type="button" class="budget-seg" data-stream="${s.id}" style="width:${s.value}%"><span>${s.value} kJ</span></button>`).join('')}
    </div>
    <div class="budget-streams">
      ${budgetStreams.map((s) => `<button type="button" class="budget-stream" data-stream="${s.id}">
        <span class="stream-name">${s.name}</span>
        <span class="stream-bar"><span class="stream-fill" style="width:${s.value}%"></span></span>
        <span class="stream-value">${s.value} kJ · ${s.value}%</span>
      </button>`).join('')}
    </div>`;

  function showStream(id) {
    const s = budgetStreams.find((x) => x.id === id);
    document.querySelectorAll('[data-stream]').forEach((el) => el.classList.toggle('is-active', el.dataset.stream === id));
    detail.innerHTML = `<p><strong>${esc(s.name)} — ${s.value} kJ.</strong> ${esc(s.text)}</p>`;
  }
  stage.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-stream]');
    if (btn) showStream(btn.dataset.stream);
  });

  let current = 0;
  function renderChallenge() {
    const c = challenges[current];
    challenge.innerHTML = `<h4>Fox challenge</h4>
      <p>${esc(c.animal[0].toUpperCase() + c.animal.slice(1))} contain <strong>${fmt(c.eaten)} kJ</strong> of energy. The animal stores <strong>${fmt(c.stored)} kJ</strong> as new biomass. Calculate the percentage transfer efficiency.</p>
      <div class="challenge-form">
        <label for="challenge-answer">Efficiency</label>
        <input id="challenge-answer" type="number" inputmode="decimal" step="0.1" placeholder="%" />
        <button type="button" class="button button-coral" id="challenge-check">Check</button>
        <button type="button" class="button button-quiet" id="challenge-new">New question</button>
      </div>
      <p class="challenge-feedback" id="challenge-feedback" aria-live="polite"></p>`;
    challenge.querySelector('#challenge-check').addEventListener('click', () => {
      const val = Number(challenge.querySelector('#challenge-answer').value);
      const fb = challenge.querySelector('#challenge-feedback');
      if (!challenge.querySelector('#challenge-answer').value) {
        fb.textContent = 'Enter a value first.';
        fb.className = 'challenge-feedback bad';
        return;
      }
      if (Math.abs(val - c.answer) < 0.01) {
        fb.textContent = `Correct: ${fmt(c.stored)} ÷ ${fmt(c.eaten)} × 100 = ${c.answer}%. Only ${c.answer}% of the food energy becomes new biomass.`;
        fb.className = 'challenge-feedback good';
        confetti();
      } else {
        fb.textContent = 'Not quite. Divide the energy stored as biomass by the energy eaten, then multiply by 100.';
        fb.className = 'challenge-feedback bad';
      }
    });
    challenge.querySelector('#challenge-new').addEventListener('click', () => {
      current = (current + 1) % challenges.length;
      renderChallenge();
    });
  }
  renderChallenge();
  showStream('growth');
}

/* ============================================================ LENGTH LAB */
function initLengthLab() {
  const stage = document.getElementById('length-stage');
  const feedback = document.getElementById('length-feedback');
  const badge = document.getElementById('length-badge');
  const eff = document.getElementById('length-efficiency');
  const out = document.getElementById('length-output');
  if (!stage) return;
  const base = 1000000;
  let levels = 1;

  function draw() {
    const efficiency = Number(eff.value);
    out.textContent = `${efficiency}%`;
    badge.textContent = `${levels} level${levels > 1 ? 's' : ''}`;
    const rows = Array.from({ length: levels }, (_, i) => {
      const value = base * Math.pow(efficiency / 100, i);
      return { level: i + 1, value, viable: value >= 1000 };
    });
    stage.innerHTML = rows
      .map((r) => {
        const name = ['Producer', 'Primary consumer', 'Secondary consumer', 'Tertiary consumer', 'Quaternary consumer', 'Quinary consumer'][r.level - 1];
        const width = Math.max(1.2, (r.value / base) * 100);
        return `<div class="length-row${r.viable ? '' : ' is-dead'}"><span class="length-label">${name}</span><span class="length-track"><span class="length-fill" style="width:${width}%"></span></span><span class="length-value">${fmt(Math.round(r.value))} kJ</span></div>`;
      })
      .join('');
    const last = rows[rows.length - 1];
    const addBtn = document.getElementById('length-add');
    if (last.value < 1000) {
      addBtn.disabled = true;
      feedback.textContent = `Only ${fmt(Math.round(last.value))} kJ/m²/yr reaches this level — below the 1,000 kJ threshold. Too little energy remains to support another population, so the chain stops here.`;
      feedback.className = 'lab-feedback bad';
    } else if (levels >= 6) {
      addBtn.disabled = true;
      feedback.textContent = 'Six levels is the maximum in this model. Even at 20% transfer, a sixth level would receive only a tiny fraction of the original energy.';
      feedback.className = 'lab-feedback';
    } else {
      addBtn.disabled = false;
      feedback.textContent = `The top level still holds ${fmt(Math.round(last.value))} kJ/m²/yr — enough to add another trophic level.`;
      feedback.className = 'lab-feedback good';
    }
  }

  document.getElementById('length-add').addEventListener('click', () => {
    levels += 1;
    draw();
  });
  document.getElementById('length-reset').addEventListener('click', () => {
    levels = 1;
    draw();
  });
  eff.addEventListener('input', () => {
    levels = 1;
    draw();
  });
  draw();
}

/* ============================================================ CROPS LAB */
function initCropsLab() {
  const stage = document.getElementById('crops-stage');
  const verdict = document.getElementById('crops-verdict');
  if (!stage) return;
  const base = 100000;
  let efficiency = 10;

  stage.innerHTML = `<div id="crops-paths"></div>
    <div class="crops-controls">
      <label for="crops-efficiency">Transfer efficiency: <output id="crops-output" for="crops-efficiency">10%</output></label>
      <input id="crops-efficiency" type="range" min="5" max="20" step="1" value="10" />
    </div>`;
  const paths = stage.querySelector('#crops-paths');
  const slider = stage.querySelector('#crops-efficiency');
  const output = stage.querySelector('#crops-output');

  function draw() {
    const direct = base * (efficiency / 100);
    const cattle = direct;
    const human = cattle * (efficiency / 100);
    output.textContent = `${efficiency}%`;
    paths.innerHTML = `
      <div class="crops-path is-winner">
        <h4>Route 1 · Crop → human</h4>
        <div class="crops-flow"><span class="flow-node">${icon('wheat')} Wheat ${fmt(base)} kJ</span><span class="flow-arrow">→</span><span class="flow-node">${icon('human')} Human</span></div>
        <div class="crops-bar"><div class="crops-fill" style="width:${(direct / base) * 100}%"></div></div>
        <p class="crops-value">${fmt(Math.round(direct))} kJ reaches the human · ${efficiency}% of the crop energy · one transfer</p>
      </div>
      <div class="crops-path">
        <h4>Route 2 · Crop → cattle → human</h4>
        <div class="crops-flow"><span class="flow-node">${icon('wheat')} Wheat ${fmt(base)} kJ</span><span class="flow-arrow">→</span><span class="flow-node">${icon('cow')} Cattle ${fmt(Math.round(cattle))} kJ</span><span class="flow-arrow">→</span><span class="flow-node">${icon('human')} Human</span></div>
        <div class="crops-bar"><div class="crops-fill" style="width:${(human / base) * 100}%"></div></div>
        <p class="crops-value">${fmt(Math.round(human))} kJ reaches the human · ${(efficiency * efficiency / 100).toFixed(1)}% of the crop energy · two transfers</p>
      </div>`;
    const ratio = Math.round(direct / human);
    verdict.innerHTML = `The direct route delivers <strong>${ratio}×</strong> more energy to people from the same harvest. That is why eating crops directly can feed more people from the same area of land.`;
  }
  slider.addEventListener('input', (e) => {
    efficiency = Number(e.target.value);
    draw();
  });
  draw();
}

/* ============================================================ QUIZZES */
const coreQuiz = [
  {
    q: 'A food chain arrow points from…',
    options: ['the food organism to the consumer', 'the consumer to the food organism', 'the Sun to every consumer', 'the predator to its prey'],
    answer: 0,
    why: 'The arrow shows the transfer of energy from the organism that is eaten to the one that eats it.'
  },
  {
    q: 'Which organism is a producer?',
    options: ['Oak tree', 'Caterpillar', 'Blue tit', 'Mushroom'],
    answer: 0,
    why: 'An oak tree makes its own organic nutrients by photosynthesis. A mushroom is a decomposer.'
  },
  {
    q: 'In “grass → grasshopper → frog → snake”, the frog is a…',
    options: ['secondary consumer', 'primary consumer', 'tertiary consumer', 'producer'],
    answer: 0,
    why: 'Grass is the producer, the grasshopper is the primary consumer, and the frog is the secondary consumer.'
  },
  {
    q: 'Why is a pyramid of biomass more useful than a pyramid of numbers for oak woodland?',
    options: ['It accounts for the size of the trees', 'It measures the sunlight captured', 'It never needs sampling', 'It is always upright'],
    answer: 0,
    why: 'A count of one oak tree hides its huge mass. Biomass shows how much living material — and stored energy — each level holds.'
  },
  {
    q: 'Overfishing herring in a rocky-shore web most directly…',
    options: ['reduces food for gulls and increases zooplankton', 'increases phytoplankton and gulls', 'removes limpets from the shore', 'has no effect on the web'],
    answer: 0,
    why: 'Herring eat zooplankton, so fewer herring means more zooplankton. Gulls eat herring, so they lose a food source.'
  }
];

const extendedQuiz = [
  {
    q: 'An energy pyramid is always upright because…',
    options: ['energy is lost at each transfer', 'animals are larger at the top', 'biomass increases at each level', 'the number of individuals rises'],
    answer: 0,
    why: 'Only part of the energy becomes new biomass at the next level; the rest is lost as heat, waste and uneaten material.'
  },
  {
    q: 'Producers hold 10,000 kJ/m²/yr. At 8% transfer, primary consumers hold…',
    options: ['800 kJ/m²/yr', '1,000 kJ/m²/yr', '80 kJ/m²/yr', '8,000 kJ/m²/yr'],
    answer: 0,
    why: '10,000 × 8 ÷ 100 = 800 kJ/m²/yr.'
  },
  {
    q: 'Why do food chains usually have fewer than five trophic levels?',
    options: ['Too little energy remains after repeated losses', 'There are not enough species in a habitat', 'Predators are always larger than their prey', 'Decomposers eat the top predators'],
    answer: 0,
    why: 'At about 10% transfer, the fifth level receives only 0.01% of the producer’s energy — too little to support a population.'
  },
  {
    q: 'Eating crops directly is more energy efficient than eating livestock because…',
    options: ['there is one fewer energy transfer', 'crops contain more water', 'livestock respire more slowly', 'crops are consumers'],
    answer: 0,
    why: 'Each extra transfer loses energy. Crop → human loses energy once; crop → cattle → human loses it twice.'
  },
  {
    q: 'Which pyramid is measured in kJ/m²/year?',
    options: ['Pyramid of energy', 'Pyramid of numbers', 'Pyramid of biomass', 'All three pyramids'],
    answer: 0,
    why: 'Energy is a rate per unit area per unit time. Numbers are counts and biomass is dry mass per area.'
  }
];


function initQuiz(containerId, scoreId, questions) {
  const host = document.getElementById(containerId);
  const scoreHost = document.getElementById(scoreId);
  if (!host) return;
  let index = 0;
  let score = 0;
  let answered = false;

  function updateScore() {
    if (scoreHost) scoreHost.querySelector('span').textContent = String(score);
  }

  function render() {
    if (index >= questions.length) {
      host.innerHTML = `<div class="quiz-result"><h4>${score} / ${questions.length}</h4>
        <p>${score >= 4 ? 'Excellent — you can read this web like a field ecologist.' : 'Good effort. Revisit the stage headings above and try again.'}</p>
        <div class="quiz-progress">${questions.map((_, i) => `<i class="${i < score ? 'is-done' : ''}"></i>`).join('')}</div>
        <button type="button" class="button button-sun" id="${containerId}-restart">Play again</button></div>`;
      host.querySelector(`#${containerId}-restart`).addEventListener('click', () => {
        index = 0;
        score = 0;
        answered = false;
        updateScore();
        render();
      });
      if (score >= 4) confetti();
      return;
    }
    const q = questions[index];
    const order = q.options.map((text, i) => ({ text, correct: i === q.answer }));
    for (let i = order.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    answered = false;
    host.innerHTML = `<div class="quiz-top"><span class="quiz-count">QUESTION ${index + 1} OF ${questions.length}</span><span class="quiz-progress">${questions
      .map((_, i) => `<i class="${i < index ? 'is-done' : i === index ? 'is-now' : ''}"></i>`)
      .join('')}</span></div>
      <p class="quiz-question">${esc(q.q)}</p>
      <div class="quiz-options">${order
        .map((o, i) => `<button type="button" class="quiz-option" data-correct="${o.correct}"><span class="opt-letter">${String.fromCharCode(65 + i)}</span>${esc(o.text)}</button>`)
        .join('')}</div>
      <p class="quiz-feedback" hidden></p>
      <div class="quiz-next"></div>`;

    host.querySelectorAll('.quiz-option').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        const correct = btn.dataset.correct === 'true';
        if (correct) score += 1;
        updateScore();
        host.querySelectorAll('.quiz-option').forEach((b) => {
          b.disabled = true;
          if (b.dataset.correct === 'true') b.classList.add('is-correct');
        });
        if (!correct) btn.classList.add('is-wrong');
        const fb = host.querySelector('.quiz-feedback');
        fb.hidden = false;
        fb.innerHTML = `<strong>${correct ? 'Correct.' : 'Not quite.'}</strong> ${esc(q.why)}`;
        const next = host.querySelector('.quiz-next');
        next.innerHTML = `<button type="button" class="button button-sun quiz-next-button">${index === questions.length - 1 ? 'See my score' : 'Next question'}</button>`;
        next.querySelector('button').addEventListener('click', () => {
          index += 1;
          render();
        });
      });
    });
  }
  render();
}

/* ============================================================ ENERGY WATERFALL */
function initWaterfall() {
  const canvas = document.getElementById('waterfall-canvas');
  const badge = document.getElementById('waterfall-badge');
  const energy = document.getElementById('waterfall-energy');
  const efficiency = document.getElementById('waterfall-efficiency');
  const energyOut = document.getElementById('waterfall-energy-out');
  const effOut = document.getElementById('waterfall-efficiency-out');
  const readout = document.getElementById('waterfall-readout');
  const releaseBtn = document.getElementById('waterfall-release');
  const resetBtn = document.getElementById('waterfall-reset');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  const labels = ['Producers', 'Primary', 'Secondary', 'Tertiary'];
  const colors = ['#7fbf6a', '#f0c05a', '#e08a4a', '#d9603b'];
  let W = 1000;
  let H = 380;
  let particles = [];
  let running = false;
  let visible = true;
  let started = false;
  let values = [100000, 10000, 1000, 100];

  const shelfY = () => [H * 0.22, H * 0.42, H * 0.62, H * 0.82];

  function resize() {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width) return;
    W = rect.width;
    H = rect.height;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function update() {
    const start = Math.pow(10, Number(energy.value));
    const share = Number(efficiency.value) / 100;
    values = [start, start * share, start * share * share, start * share * share * share];
    energyOut.textContent = `${fmt(Math.round(start))} kJ`;
    effOut.textContent = `${Math.round(share * 100)}%`;
    badge.textContent = `${Math.round(share * 100)}% transfer`;
    readout.innerHTML = `Producers hold <strong>${fmt(Math.round(values[0]))} kJ</strong>. At ${Math.round(
      share * 100
    )}% transfer, primary consumers receive <strong>${fmt(Math.round(values[1]))} kJ</strong>, secondary consumers <strong>${fmt(
      Math.round(values[2])
    )} kJ</strong>, and tertiary consumers <strong>${fmt(
      Math.round(values[3])
    )} kJ</strong>. The rest leaves each level as heat, faeces or uneaten material.`;
  }

  function spawnBurst(count = 70) {
    const share = Number(efficiency.value) / 100;
    for (let i = 0; i < count; i += 1) {
      particles.push({
        x: W * (0.12 + Math.random() * 0.84),
        y: -Math.random() * H * 0.1,
        vy: 2.2 + Math.random() * 1.6,
        vx: 0,
        level: 0,
        mode: 'fall',
        pause: 0,
        life: 1,
        size: 1.6 + Math.random() * 2.2,
        hero: false,
        share
      });
    }
    // One guaranteed packet keeps the full cascade visible even at low efficiency.
    particles.push({
      x: W * 0.5,
      y: -10,
      vy: 2.6,
      vx: 0,
      level: 0,
      mode: 'fall',
      pause: 0,
      life: 1,
      size: 4.2,
      hero: true,
      share: 1
    });
  }

  function step() {
    const ys = shelfY();
    particles.forEach((p) => {
      if (p.mode === 'heat') {
        p.x += p.vx;
        p.y += p.vy;
        p.life -= 0.012;
        return;
      }
      if (p.mode === 'settled') {
        p.life -= 0.008;
        return;
      }
      if (p.pause > 0) {
        p.pause -= 1;
        return;
      }
      p.y += p.vy;
      if (p.level < 4 && p.y >= ys[p.level]) {
        p.y = ys[p.level];
        if (p.level === 3) {
          p.mode = 'settled';
          p.life = 1.2;
        } else if (p.hero || Math.random() < p.share) {
          p.level += 1;
          p.pause = 6;
        } else {
          p.mode = 'heat';
          p.vy = -(0.35 + Math.random() * 0.7);
          p.vx = (Math.random() - 0.5) * 1.4;
          p.life = 1;
        }
      }
    });
    particles = particles.filter(
      (p) =>
        (p.mode === 'heat' && p.life > 0 && p.y > 0) ||
        (p.mode === 'settled' && p.life > 0) ||
        (p.mode === 'fall' && p.y < H + 20)
    );
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0c241c');
    bg.addColorStop(1, '#173f30');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const sunX = W * 0.06;
    const sunY = H * 0.07;
    const sunR = Math.max(12, H * 0.05);
    const glow = ctx.createRadialGradient(sunX, sunY, sunR * 0.2, sunX, sunY, sunR * 2.2);
    glow.addColorStop(0, 'rgba(240,192,90,0.5)');
    glow.addColorStop(1, 'rgba(240,192,90,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR * 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f0c05a';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunR, 0, Math.PI * 2);
    ctx.fill();

    const ys = shelfY();
    const fontSize = Math.max(11, Math.min(15, W * 0.015));
    ys.forEach((y, i) => {
      const line = ctx.createLinearGradient(0, 0, W, 0);
      line.addColorStop(0, `${colors[i]}99`);
      line.addColorStop(0.7, `${colors[i]}33`);
      line.addColorStop(1, 'transparent');
      ctx.strokeStyle = line;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(W * 0.04, y);
      ctx.lineTo(W * 0.96, y);
      ctx.stroke();
    });

    particles.forEach((p) => {
      const alpha = p.mode === 'fall' ? 1 : Math.max(0, p.life);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = p.mode === 'heat' ? '#e07a4a' : p.mode === 'settled' ? colors[p.level] : p.hero ? '#fff3cf' : '#f0c05a';
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size * (p.hero ? 1.3 : 1), 0, Math.PI * 2);
      ctx.fill();
      if (p.hero) {
        ctx.globalAlpha = 0.35 * alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * 3, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    ctx.globalAlpha = 1;
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(12, 36, 28, 0.95)';
    ctx.shadowBlur = 5;
    ys.forEach((y, i) => {
      ctx.font = `600 ${fontSize}px "DM Sans", sans-serif`;
      ctx.fillStyle = colors[i];
      ctx.textAlign = 'left';
      ctx.fillText(labels[i], i === 0 ? W * 0.12 : W * 0.045, y - 14);
      ctx.textAlign = 'right';
      ctx.fillStyle = '#e8f1df';
      ctx.fillText(`${fmt(Math.round(values[i]))} kJ`, W * 0.955, y - 14);
    });
    ctx.shadowBlur = 0;
  }

  function loop() {
    if (!visible) {
      running = false;
      return;
    }
    step();
    draw();
    requestAnimationFrame(loop);
  }

  function start() {
    if (running || reduceMotion()) {
      draw();
      return;
    }
    running = true;
    requestAnimationFrame(loop);
  }

  function burst() {
    spawnBurst();
    update();
    start();
  }

  energy.addEventListener('input', () => {
    update();
    if (reduceMotion()) draw();
  });
  efficiency.addEventListener('input', () => {
    update();
    if (reduceMotion()) draw();
  });
  releaseBtn.addEventListener('click', burst);
  resetBtn.addEventListener('click', () => {
    energy.value = '5';
    efficiency.value = '10';
    particles = [];
    update();
    draw();
    if (!reduceMotion()) burst();
  });

  if ('ResizeObserver' in window) new ResizeObserver(resize).observe(canvas);
  else window.addEventListener('resize', resize);

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(
      (entries) => {
        visible = entries[0].isIntersecting;
        if (visible && !started) {
          started = true;
          setTimeout(burst, 350);
        } else if (visible) {
          start();
        }
      },
      { threshold: 0.15 }
    ).observe(canvas);
  } else {
    started = true;
    setTimeout(burst, 350);
  }

  update();
  resize();
}

/* ============================================================ INIT */
initStarter();
initGlossary();
initChainLab();
initFoodWeb();
initPyramidLab();
initSorter();
initMatchGame();
initEnergyLab();
initBudgetLab();
initLengthLab();
initWaterfall();
initCropsLab();
initQuiz('quiz-core', 'quiz-core-score', coreQuiz);
initQuiz('quiz-extended', 'quiz-extended-score', extendedQuiz);
