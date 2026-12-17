'use strict';
/* ---------- Editable content ---------- */
// Only claim numbers you can stand behind. Edit freely.
const STATS = [
  { icon: 'fa-layer-group', value: 5,   prefix: '',  suffix: '',   label: 'Core Services' },
  { icon: 'fa-clock',       value: 24,  prefix: '',  suffix: 'h',  label: 'Reply Time' },
  { icon: 'fa-earth-asia',  value: 12,  prefix: '',  suffix: 'h',  label: 'Daily Availability, Mon–Fri' },
  { icon: 'fa-tag',         value: 199, prefix: '$', suffix: '',   label: 'Projects Start From' }
];

// Add REAL reviews only, with written permission from each client.
// Example: { name:'Jane Doe', rating:5, quote:'Short real quote...' }
const REVIEWS = [];

const WHATSAPP = '923165176695';
const FORMSPREE = 'https://formspree.io/f/xbgygykw';
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const $ = s => document.querySelector(s);

/* ---------- Shared toast queue (one at a time) ---------- */
const toastQueue = [];
let toastBusy = false;
function queueToast(build, duration = 6000) {
  toastQueue.push({ build, duration });
  if (!toastBusy) nextToast();
}
function nextToast() {
  const item = toastQueue.shift();
  if (!item) { toastBusy = false; return; }
  toastBusy = true;
  Toastify({
    node: item.build(), duration: item.duration, gravity: 'bottom', position: 'center',
    close: true, className: 'rv-toast', stopOnFocus: true,
    callback: () => setTimeout(nextToast, 1200)
  }).showToast();
}
function textToast(msg) {
  queueToast(() => { const d = document.createElement('div'); d.textContent = msg; return d; }, 5000);
}
function reviewNode(r) {
  const d = document.createElement('div');
  const snip = r.quote.length > 110 ? r.quote.slice(0, 107).trim() + '…' : r.quote;
  const stars = document.createElement('div');
  stars.className = 'stars'; stars.textContent = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  stars.setAttribute('aria-label', r.rating + ' out of 5 stars');
  const q = document.createElement('div'); q.textContent = '“' + snip + '”';
  const n = document.createElement('b'); n.textContent = r.name;
  const s = document.createElement('small'); s.textContent = 'Client of Digital Divine Agency';
  d.append(stars, q, n, s);
  return d;
}
function startReviewToasts() {
  if (!REVIEWS.length) return;
  let i = 0;
  const show = () => { queueToast(() => reviewNode(REVIEWS[i++ % REVIEWS.length])); };
  setTimeout(() => { show(); setInterval(show, 20000); }, 8000);
}

/* ---------- Stats cards ---------- */
$('#stats').innerHTML = STATS.map(s => `
  <div class="col-6 col-lg-3"><div class="stat glass rv">
    <i class="fa-solid ${s.icon} tile"></i>
    <b data-v="${s.value}" data-p="${s.prefix}" data-s="${s.suffix}">${s.prefix}${s.value}${s.suffix}</b>
    <span>${s.label}</span></div></div>`).join('');

$('#yr').textContent = new Date().getFullYear();

/* ---------- GSAP animations ---------- */
if (window.gsap && window.ScrollTrigger && !reduce) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.from('.hero h1, .hero .lead, .hero .btn-call, .hero .btn-glass', { y: 30, opacity: 0, duration: .9, stagger: .12, ease: 'power3.out' });
  gsap.from('.hero-art .main', { scale: .92, opacity: 0, duration: 1.2, ease: 'power3.out' });
  gsap.to('.hero-art .main', { yPercent: -6, ease: 'none', scrollTrigger: { trigger: '.hero', scrub: true } });
  gsap.utils.toArray('.rv').forEach((el, i) => gsap.from(el, { y: 50, opacity: 0, duration: .9, delay: (i % 4) * .08, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }));
  gsap.utils.toArray('.gi').forEach(el => gsap.from(el, { scale: .9, opacity: 0, duration: .8, scrollTrigger: { trigger: el, start: 'top 90%', once: true } }));
  document.querySelectorAll('.stat b').forEach(el => {
    const o = { n: 0 }, v = +el.dataset.v;
    ScrollTrigger.create({ trigger: el, start: 'top 90%', once: true, onEnter: () =>
      gsap.to(o, { n: v, duration: 2, ease: 'power2.out', onUpdate: () => el.textContent = el.dataset.p + Math.round(o.n) + el.dataset.s }) });
  });
}

/* ---------- Fancybox ---------- */
if (window.Fancybox) Fancybox.bind('[data-fancybox="g"]', {});
// Hide any image that fails to load, so no broken icons show
document.querySelectorAll('img').forEach(i => i.addEventListener('error', () => { i.style.visibility = 'hidden'; }));

/* ---------- WhatsApp chat box ---------- */
$('#wf').onclick = () => $('#wbox').classList.toggle('open');
$('#wsnd').onclick = () => {
  const t = $('#wm').value.trim() || 'Hi, I found your website and would like to talk.';
  window.open('https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t), '_blank', 'noopener');
};

/* ---------- Contact form (Formspree) ---------- */
$('#qf').addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.target;
  if (!$('#nm').value.trim() || !$('#em').value || !$('#em').checkValidity()) { textToast('Please enter your name and a valid email.'); return; }
  const b = $('#sb'); b.disabled = true;
  try {
    const r = await fetch(FORMSPREE, { method: 'POST', body: new FormData(f), headers: { Accept: 'application/json' } });
    if (!r.ok) throw new Error();
    f.reset(); textToast('Thank you! We will reply within 24 hours.');
  } catch (err) { textToast('Something went wrong. Please email digitaldivine@trelmontgroup.com or use WhatsApp.'); }
  b.disabled = false;
});

startReviewToasts();
