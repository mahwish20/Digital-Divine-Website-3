'use strict';

/* =========================================================
   DIGITAL DIVINE AGENCY — MAIN JAVASCRIPT
   Safe, modular interactions for the supplied index.html.
   Optional sections are checked before they are initialized.
========================================================= */

/* ---------- Editable settings ---------- */

const SITE_CONFIG = {
    whatsappNumber: '923165176695',
    formspreeEndpoint: 'https://formspree.io/f/xbgygykw',
    reviewDelay: 8000,
    reviewInterval: 25000,
    toastDuration: 6500
};

/* These statistics are rendered only if the HTML contains #stats.
   Your current uploaded HTML does not contain that container. */
const STATS = [
    { icon: 'fa-layer-group', value: 5, prefix: '', suffix: '', label: 'Core Services' },
    { icon: 'fa-clock', value: 24, prefix: '', suffix: 'h', label: 'Reply Time' },
    { icon: 'fa-earth-asia', value: 12, prefix: '', suffix: 'h', label: 'Daily Availability, Mon–Fri' },
    { icon: 'fa-tag', value: 199, prefix: '$', suffix: '', label: 'Projects Start From' }
];

/* Customer reviews supplied in the existing JavaScript. */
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

/* ---------- Shared helpers ---------- */

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const prefersReducedMotion = window.matchMedia
    ? window.matchMedia('(prefers-reduced-motion: reduce)').matches
    : false;

function safeInit(name, callback) {
    try {
        callback();
    } catch (error) {
        console.error(`[Digital Divine] ${name} could not initialize:`, error);
    }
}

function setCurrentYear() {
    const yearElement = $('#yr');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
}

/* ---------- Mobile navigation ---------- */

function initNavigation() {
    const nav = $('#nav');
    const navLinks = $('#mainNavLinks');

    if (!nav) return;

    // Close the Bootstrap mobile menu after a navigation link is selected.
    if (navLinks && window.bootstrap?.Collapse) {
        $$('.links a[href^="#"]', navLinks).forEach(link => {
            link.addEventListener('click', () => {
                if (window.matchMedia('(max-width: 991.98px)').matches) {
                    const collapse = window.bootstrap.Collapse.getOrCreateInstance(navLinks, {
                        toggle: false
                    });
                    collapse.hide();
                }
            });
        });
    }

    // Keep the mobile toggle's accessible expanded state in sync.
    const toggle = $('.nav-toggle', nav);
    if (toggle && navLinks) {
        navLinks.addEventListener('shown.bs.collapse', () => {
            toggle.setAttribute('aria-expanded', 'true');
        });

        navLinks.addEventListener('hidden.bs.collapse', () => {
            toggle.setAttribute('aria-expanded', 'false');
        });
    }

    // Optional scroll class for future styling; does not alter the navbar layout.
    const updateNavState = () => {
        nav.classList.toggle('is-scrolled', window.scrollY > 20);
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
}

/* ---------- Statistics and animated counters ---------- */

function renderStatsIfContainerExists() {
    const statsContainer = $('#stats');

    // IMPORTANT: The supplied HTML currently has no #stats container.
    // Do nothing instead of throwing an error and stopping the rest of main.js.
    if (!statsContainer) {
        console.info('[Digital Divine] #stats was not found. Statistics cards were skipped.');
        return;
    }

    statsContainer.innerHTML = STATS.map(stat => `
        <div class="col-6 col-lg-3">
            <div class="stat glass rv">
                <i class="fa-solid ${stat.icon} tile" aria-hidden="true"></i>
                <b data-v="${stat.value}" data-p="${stat.prefix}" data-s="${stat.suffix}">
                    ${stat.prefix}${stat.value}${stat.suffix}
                </b>
                <span>${stat.label}</span>
            </div>
        </div>
    `).join('');
}

function animateCounters() {
    const counters = $$('.stat b[data-v]');

    if (!counters.length) return;

    // Use GSAP + ScrollTrigger when both libraries are available.
    if (window.gsap && window.ScrollTrigger && !prefersReducedMotion) {
        window.gsap.registerPlugin(window.ScrollTrigger);

        counters.forEach(element => {
            const target = Number(element.dataset.v);
            if (!Number.isFinite(target)) return;

            const counter = { value: 0 };

            window.ScrollTrigger.create({
                trigger: element,
                start: 'top 90%',
                once: true,
                onEnter: () => {
                    window.gsap.to(counter, {
                        value: target,
                        duration: 1.8,
                        ease: 'power2.out',
                        onUpdate: () => {
                            element.textContent =
                                (element.dataset.p || '') +
                                Math.round(counter.value).toLocaleString() +
                                (element.dataset.s || '');
                        }
                    });
                }
            });
        });

        return;
    }

    // If animation libraries are missing, show the final values.
    counters.forEach(element => {
        element.textContent =
            (element.dataset.p || '') +
            Number(element.dataset.v).toLocaleString() +
            (element.dataset.s || '');
    });
}

/* ---------- GSAP page animations ---------- */

function initScrollAnimations() {
    if (!window.gsap || !window.ScrollTrigger || prefersReducedMotion) {
        return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;

    gsap.registerPlugin(ScrollTrigger);

    const heroIntro = $$('.hero h1, .hero .lead, .hero .btn-call, .hero .btn-glass');
    if (heroIntro.length) {
        gsap.from(heroIntro, {
            y: 28,
            opacity: 0,
            duration: 0.85,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform'
        });
    }

    const heroImage = $('.hero-art .main');
    if (heroImage) {
        gsap.from(heroImage, {
            scale: 0.94,
            opacity: 0,
            duration: 1.1,
            ease: 'power3.out'
        });

        const hero = $('.hero');
        if (hero) {
            gsap.to(heroImage, {
                yPercent: -4,
                ease: 'none',
                scrollTrigger: {
                    trigger: hero,
                    start: 'top top',
                    end: 'bottom top',
                    scrub: true
                }
            });
        }
    }

    $$('.rv').forEach((element, index) => {
        gsap.from(element, {
            y: 35,
            opacity: 0,
            duration: 0.75,
            delay: (index % 4) * 0.06,
            ease: 'power3.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 90%',
                once: true
            }
        });
    });

    $$('.gi').forEach(element => {
        gsap.from(element, {
            scale: 0.96,
            opacity: 0,
            duration: 0.7,
            ease: 'power2.out',
            scrollTrigger: {
                trigger: element,
                start: 'top 92%',
                once: true
            }
        });
    });
}

/* ---------- Fancybox gallery ---------- */

function initGallery() {
    if (!window.Fancybox) {
        console.warn('[Digital Divine] Fancybox is unavailable. Gallery links will open normally.');
        return;
    }

    window.Fancybox.bind('[data-fancybox="g"]', {
        animated: true,
        showClass: 'f-fadeIn',
        hideClass: 'f-fadeOut'
    });
}

/* ---------- Toast notifications and customer reviews ---------- */

let toastQueue = [];
let toastIsShowing = false;
let reviewTimer = null;
let reviewIndex = 0;

function createToastNode(message) {
    const node = document.createElement('div');
    node.textContent = message;
    return node;
}

function showToastFallback(message) {
    // Accessible fallback if Toastify did not load.
    let liveRegion = $('#site-live-region');

    if (!liveRegion) {
        liveRegion = document.createElement('div');
        liveRegion.id = 'site-live-region';
        liveRegion.setAttribute('role', 'status');
        liveRegion.setAttribute('aria-live', 'polite');
        liveRegion.style.cssText =
            'position:fixed;left:-9999px;top:auto;width:1px;height:1px;overflow:hidden;';
        document.body.appendChild(liveRegion);
    }

    liveRegion.textContent = message;
}

function queueToast(nodeBuilder, duration = SITE_CONFIG.toastDuration) {
    if (typeof window.Toastify !== 'function') {
        const fallbackNode = nodeBuilder();
        showToastFallback(fallbackNode.textContent || 'Notification');
        return;
    }

    toastQueue.push({ nodeBuilder, duration });
    processToastQueue();
}

function processToastQueue() {
    if (toastIsShowing || !toastQueue.length || typeof window.Toastify !== 'function') {
        return;
    }

    toastIsShowing = true;
    const item = toastQueue.shift();
    let finished = false;

    const finish = () => {
        if (finished) return;
        finished = true;
        toastIsShowing = false;
        window.setTimeout(processToastQueue, 700);
    };

    try {
        window.Toastify({
            node: item.nodeBuilder(),
            duration: item.duration,
            gravity: 'bottom',
            position: 'right',
            close: true,
            className: 'rv-toast',
            stopOnFocus: true,
            callback: finish,
            onClick: finish
        }).showToast();

        // Safety release in case a Toastify version does not call callback.
        window.setTimeout(finish, item.duration + 1200);
    } catch (error) {
        console.error('[Digital Divine] Toast notification failed:', error);
        finish();
    }
}

function showTextToast(message) {
    queueToast(() => createToastNode(message), 5000);
}

function buildReviewNode(review) {
    const wrapper = document.createElement('div');

    const stars = document.createElement('div');
    stars.className = 'stars';
    stars.textContent = '★'.repeat(review.rating) + '☆'.repeat(5 - review.rating);
    stars.setAttribute('aria-label', `${review.rating} out of 5 stars`);

    const quote = document.createElement('div');
    const shortQuote = review.quote.length > 145
        ? `${review.quote.slice(0, 142).trim()}…`
        : review.quote;
    quote.textContent = `“${shortQuote}”`;

    const name = document.createElement('b');
    name.textContent = review.name;

    const role = document.createElement('small');
    role.textContent = review.role || 'Client of Digital Divine Agency';

    wrapper.append(stars, quote, name, role);
    return wrapper;
}

function showNextReview() {
    if (!REVIEWS.length) return;

    const review = REVIEWS[reviewIndex % REVIEWS.length];
    reviewIndex += 1;

    queueToast(() => buildReviewNode(review), SITE_CONFIG.toastDuration);
}

function initReviewNotifications() {
    if (!REVIEWS.length) return;

    window.setTimeout(() => {
        showNextReview();
        reviewTimer = window.setInterval(
            showNextReview,
            SITE_CONFIG.reviewInterval
        );
    }, SITE_CONFIG.reviewDelay);
}

/* ---------- WhatsApp chat widget ---------- */

function initWhatsAppWidget() {
    const widget = $('#wa');
    const openButton = $('#wf');
    const chatBox = $('#wbox');
    const sendButton = $('#wsnd');
    const messageField = $('#wm');

    if (!widget || !openButton || !chatBox || !sendButton || !messageField) {
        console.info('[Digital Divine] WhatsApp widget elements are incomplete; widget setup skipped.');
        return;
    }

    const setChatOpen = isOpen => {
        chatBox.classList.toggle('open', isOpen);
        openButton.setAttribute('aria-expanded', String(isOpen));
        openButton.setAttribute(
            'aria-label',
            isOpen ? 'Close WhatsApp chat' : 'Chat on WhatsApp'
        );
    };

    openButton.setAttribute('aria-expanded', 'false');
    openButton.addEventListener('click', () => {
        setChatOpen(!chatBox.classList.contains('open'));
    });

    sendButton.addEventListener('click', () => {
        const message = messageField.value.trim() ||
            'Hi, I found your website and would like to talk.';

        const url = `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;
        window.open(url, '_blank', 'noopener,noreferrer');
    });

    messageField.addEventListener('keydown', event => {
        if (event.key === 'Enter' && (event.ctrlKey || event.metaKey)) {
            event.preventDefault();
            sendButton.click();
        }
    });

    document.addEventListener('click', event => {
        if (
            chatBox.classList.contains('open') &&
            !widget.contains(event.target)
        ) {
            setChatOpen(false);
        }
    });

    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && chatBox.classList.contains('open')) {
            setChatOpen(false);
            openButton.focus();
        }
    });
}

/* ---------- Contact form: Formspree ---------- */

function getOrCreateFormStatus(form) {
    let status = $('#form-status', form);

    if (!status) {
        status = document.createElement('p');
        status.id = 'form-status';
        status.className = 'small mt-3 mb-0';
        status.setAttribute('role', 'status');
        status.setAttribute('aria-live', 'polite');

        const submitButton = $('#sb', form);
        if (submitButton) {
            submitButton.insertAdjacentElement('afterend', status);
        } else {
            form.appendChild(status);
        }
    }

    return status;
}

function initContactForm() {
    const form = $('#qf');
    if (!form) return;

    const nameField = $('#nm', form);
    const emailField = $('#em', form);
    const submitButton = $('#sb', form);
    const status = getOrCreateFormStatus(form);

    form.addEventListener('submit', async event => {
        event.preventDefault();

        status.textContent = '';
        status.classList.remove('text-danger', 'text-success');

        if (!nameField || !nameField.value.trim()) {
            status.textContent = 'Please enter your name.';
            status.classList.add('text-danger');
            nameField?.focus();
            return;
        }

        if (!emailField || !emailField.value.trim() || !emailField.checkValidity()) {
            status.textContent = 'Please enter a valid email address.';
            status.classList.add('text-danger');
            emailField?.focus();
            return;
        }

        if (!SITE_CONFIG.formspreeEndpoint) {
            status.textContent = 'The contact form is not configured yet. Please contact us by email or WhatsApp.';
            status.classList.add('text-danger');
            return;
        }

        const originalButtonText = submitButton ? submitButton.textContent : '';

        if (submitButton) {
            submitButton.disabled = true;
            submitButton.setAttribute('aria-busy', 'true');
            submitButton.textContent = 'Sending…';
        }

        try {
            const response = await fetch(SITE_CONFIG.formspreeEndpoint, {
                method: 'POST',
                body: new FormData(form),
                headers: {
                    Accept: 'application/json'
                }
            });

            let result = {};
            try {
                result = await response.json();
            } catch (_) {
                // Formspree may return an empty or non-JSON response.
            }

            if (!response.ok) {
                const detail = Array.isArray(result.errors)
                    ? result.errors.map(error => error.message).join(' ')
                    : '';
                throw new Error(detail || 'The form could not be submitted.');
            }

            form.reset();
            status.textContent = 'Thank you! Your request has been sent. We will reply within 24 hours.';
            status.classList.add('text-success');
            showTextToast('Thank you! Your message has been sent.');
        } catch (error) {
            console.error('[Digital Divine] Contact form error:', error);
            status.textContent =
                'We could not send your request. Please email digitaldivine@trelmontgroup.com or contact us on WhatsApp.';
            status.classList.add('text-danger');
            showTextToast('Your message could not be sent. Please try WhatsApp or email.');
        } finally {
            if (submitButton) {
                submitButton.disabled = false;
                submitButton.removeAttribute('aria-busy');
                submitButton.textContent = originalButtonText || 'Send my request';
            }
        }
    });
}

/* ---------- Announcement ticker accessibility ---------- */

function initAnnouncementTicker() {
    const ticker = $('.announcement-strip');
    const track = $('.announcement-track', ticker || document);

    if (!ticker || !track) return;

    // Pause when keyboard users focus content inside the ticker.
    ticker.addEventListener('focusin', () => {
        track.style.animationPlayState = 'paused';
    });

    ticker.addEventListener('focusout', () => {
        track.style.animationPlayState = '';
    });
}

/* ---------- Image diagnostics ---------- */

function initImageDiagnostics() {
    $$('img').forEach(image => {
        image.addEventListener('error', () => {
            console.warn(
                '[Digital Divine] An image could not be loaded:',
                image.currentSrc || image.src
            );
            // Do not hide the image automatically; this makes missing paths easier to diagnose.
        }, { once: true });
    });
}

/* ---------- Start everything ---------- */

function initDigitalDivineSite() {
    setCurrentYear();

    safeInit('navigation', initNavigation);
    safeInit('statistics', renderStatsIfContainerExists);
    safeInit('counters', animateCounters);
    safeInit('GSAP animations', initScrollAnimations);
    safeInit('Fancybox gallery', initGallery);
    safeInit('WhatsApp widget', initWhatsAppWidget);
    safeInit('contact form', initContactForm);
    safeInit('announcement ticker', initAnnouncementTicker);
    safeInit('image diagnostics', initImageDiagnostics);
    safeInit('review notifications', initReviewNotifications);

    console.info('[Digital Divine] Website interactions initialized.');
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initDigitalDivineSite, { once: true });
} else {
    initDigitalDivineSite();
}
