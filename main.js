
'use strict';

/* ---------- Editable content ---------- */
// Only claim numbers you can stand behind. Edit freely.
const STATS = [
  { icon: 'fa-layer-group', value: 5,   prefix: '',  suffix: '',   label: 'Core Services' },
  { icon: 'fa-clock',       value: 24,  prefix: '',  suffix: 'h',  label: 'Reply Time' },
  { icon: 'fa-earth-asia',  value: 12,  prefix: '',  suffix: 'h',  label: 'Daily Availability, Mon–Fri' },
  { icon: 'fa-tag',         value: 199, prefix: '$', suffix: '',   label: 'Projects Start From' }
];

// Customer reviews from reviews.docx
const REVIEWS = [
  {
    name: 'Michael Anderson',
    role: 'Real Estate Agency · United States',
    rating: 5,
    quote: 'Digital Divine Agency completely transformed our online presence. From website improvements to digital marketing, their team understood our business goals and delivered outstanding results. Their professionalism, creativity, and attention to detail made the entire experience seamless.'
  },
  {
    name: 'Sophie Schneider',
    role: 'E-Commerce Store Owner · Germany',
    rating: 5,
    quote: 'Working with Digital Divine was an excellent experience. They helped us create a more engaging online shopping experience with a professional website and thoughtful design. Their communication was clear, deadlines were respected, and the quality of work exceeded our expectations.'
  },
  {
    name: 'Khalid Al Mansoori',
    role: 'Restaurant Owner · Dubai, UAE',
    rating: 5,
    quote: 'The team at Digital Divine Agency did a marvelous job bringing our restaurant brand to life online. Our website looks modern, attractive, and easy to navigate. They understood the importance of presenting our food and atmosphere in the right way. Highly professional and creative team!'
  },
  {
    name: 'Dr. Ayesha Rahman',
    role: 'Medical Practitioner · Pakistan',
    rating: 5,
    quote: 'I am extremely pleased with the services provided by Digital Divine Agency. They created a professional digital presence that reflects the credibility and trust essential in healthcare. The team was patient, responsive, and genuinely interested in understanding my requirements. Excellent work!'
  },
  {
    name: 'Antoine Laurent',
    role: 'Dental Clinic Owner · France',
    rating: 5,
    quote: 'Digital Divine Agency delivered exactly what we needed: a polished, professional, and user-friendly digital presence for our dental practice. They paid attention to every detail and made the process straightforward. I particularly appreciated their ability to turn our ideas into a beautiful final product.'
  },
  {
    name: 'Faisal Al Harbi',
    role: 'Gym & Fitness Studio Owner · Saudi Arabia',
    rating: 5,
    quote: 'Our experience with Digital Divine has been fantastic. They brought fresh ideas to our digital marketing and helped us present our fitness brand in a much more engaging way. Their creative approach, professionalism, and commitment to quality really stand out.'
  },
  {
    name: 'Olivia Bennett',
    role: 'Spa & Beauty Salon Owner · United Kingdom',
    rating: 5,
    quote: 'Digital Divine Agency understood the luxury and elegance we wanted our salon brand to communicate. They delivered a beautiful online experience and helped us present our services professionally. The team was incredibly supportive, creative, and easy to work with. I would happily recommend their services.'
  },
  {
    name: 'Lukas Weber',
    role: 'Law Firm Partner · Germany',
    rating: 5,
    quote: 'We wanted a digital presence that communicated professionalism, reliability, and trust. Digital Divine Agency understood these priorities from the beginning. Their work was structured, their communication was excellent, and the final outcome was impressive. A dependable digital partner.'
  },
  {
    name: 'Hamza Siddiqui',
    role: 'Digital Retail Business Owner · Pakistan',
    rating: 5,
    quote: 'What impressed me most was their ability to understand our business rather than simply offering generic digital services. From website development to social media presentation, everything was handled professionally. They were responsive, creative, and committed to delivering quality. Great experience overall!'
  },
  {
    name: 'Camille Moreau',
    role: 'Consulting Business Owner · France',
    rating: 5,
    quote: 'I highly appreciate the professionalism and dedication of the Digital Divine team. They brought our vision to life with a thoughtful design and a strong digital strategy. The entire process was well-managed, transparent, and collaborative. Their work truly exceeded my expectations.'
  }
];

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

  if (!item) {
    toastBusy = false;
    return;
  }

  toastBusy = true;

  Toastify({
    node: item.build(),
    duration: item.duration,
    gravity: 'bottom',
    position: 'right',
    close: true,
    className: 'rv-toast',
    stopOnFocus: true,
    callback: () => setTimeout(nextToast, 1200)
  }).showToast();
}

function textToast(msg) {
  queueToast(() => {
    const d = document.createElement('div');
    d.textContent = msg;
    return d;
  }, 5000);
}

function reviewNode(r) {
  const d = document.createElement('div');

  const snip = r.quote.length > 110
    ? r.quote.slice(0, 107).trim() + '…'
    : r.quote;

  const stars = document.createElement('div');
  stars.className = 'stars';
  stars.textContent = '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating);
  stars.setAttribute('aria-label', r.rating + ' out of 5 stars');

  const q = document.createElement('div');
  q.textContent = '“' + snip + '”';

  const n = document.createElement('b');
  n.textContent = r.name;

  const s = document.createElement('small');
  s.textContent = r.role || 'Client of Digital Divine Agency';

  d.append(stars, q, n, s);
  return d;
}

function startReviewToasts() {
  if (!REVIEWS.length) return;

  let i = 0;

  const show = () => {
    queueToast(() => reviewNode(REVIEWS[i++ % REVIEWS.length]));
  };

  setTimeout(() => {
    show();
    setInterval(show, 20000);
  }, 8000);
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

  gsap.from('.hero h1, .hero .lead, .hero .btn-call, .hero .btn-glass', {
    y: 30,
    opacity: 0,
    duration: .9,
    stagger: .12,
    ease: 'power3.out'
  });

  gsap.from('.hero-art .main', {
    scale: .92,
    opacity: 0,
    duration: 1.2,
    ease: 'power3.out'
  });

  gsap.to('.hero-art .main', {
    yPercent: -6,
    ease: 'none',
    scrollTrigger: {
      trigger: '.hero',
      scrub: true
    }
  });

  gsap.utils.toArray('.rv').forEach((el, i) => gsap.from(el, {
    y: 50,
    opacity: 0,
    duration: .9,
    delay: (i % 4) * .08,
    ease: 'power3.out',
    scrollTrigger: {
      trigger: el,
      start: 'top 88%',
      once: true
    }
  }));

  gsap.utils.toArray('.gi').forEach(el => gsap.from(el, {
    scale: .9,
    opacity: 0,
    duration: .8,
    scrollTrigger: {
      trigger: el,
      start: 'top 90%',
      once: true
    }
  }));

  document.querySelectorAll('.stat b').forEach(el => {
    const o = { n: 0 };
    const v = +el.dataset.v;

    ScrollTrigger.create({
      trigger: el,
      start: 'top 90%',
      once: true,
      onEnter: () =>
        gsap.to(o, {
          n: v,
          duration: 2,
          ease: 'power2.out',
          onUpdate: () =>
            el.textContent = el.dataset.p + Math.round(o.n) + el.dataset.s
        })
    });
  });
}

/* ---------- Fancybox ---------- */
if (window.Fancybox) Fancybox.bind('[data-fancybox="g"]', {});

// Hide any image that fails to load, so no broken icons show
document.querySelectorAll('img').forEach(i =>
  i.addEventListener('error', () => {
    i.style.visibility = 'hidden';
  })
);

/* ---------- WhatsApp chat box ---------- */
$('#wf').onclick = () => $('#wbox').classList.toggle('open');

$('#wsnd').onclick = () => {
  const t = $('#wm').value.trim() || 'Hi, I found your website and would like to talk.';

  window.open(
    'https://wa.me/' + WHATSAPP + '?text=' + encodeURIComponent(t),
    '_blank',
    'noopener'
  );
};

/* ---------- Contact form (Formspree) ---------- */
$('#qf').addEventListener('submit', async e => {
  e.preventDefault();

  const f = e.target;

  if (!$('#nm').value.trim() || !$('#em').value || !$('#em').checkValidity()) {
    textToast('Please enter your name and a valid email.');
    return;
  }

  const b = $('#sb');
  b.disabled = true;

  try {
    const r = await fetch(FORMSPREE, {
      method: 'POST',
      body: new FormData(f),
      headers: {
        Accept: 'application/json'
      }
    });

    if (!r.ok) throw new Error();

    f.reset();
    textToast('Thank you! We will reply within 24 hours.');

  } catch (err) {
    textToast('Something went wrong. Please email digitaldivine@trelmontgroup.com or use WhatsApp.');
  }

  b.disabled = false;
});

startReviewToasts();
