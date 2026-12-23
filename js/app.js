/* Sancheti Jewels — Interactive 3D Experience & Luxury Motion Engine */

document.addEventListener('DOMContentLoaded', () => {
  initGemCurtain();
  initHeaderAndDrawer();
  initScrollProgress();
  initHero3DParallax();
  initScroll3DParallax();
  initRevealObserver();
  initScrubQuote();
  initArchCardTilt();
  initSparkleCanvas();
  initJewelModal();
  initLoupeStage();
  initLiveStoreStatus();
  initFaqAccordion();
  initAppointmentForm();
  initCollectionFilters();
});

/* 1. 70x Diamond Iris Page Transition */
function initGemCurtain() {
  const curtain = document.getElementById('gem-curtain');
  if (!curtain) return;

  window.addEventListener('pageshow', () => {
    curtain.classList.remove('active');
  });

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      href.startsWith('http') ||
      link.hasAttribute('target')
    ) {
      return;
    }

    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      curtain.classList.add('active');
      setTimeout(() => {
        window.location.href = href;
      }, 480);
    });
  });
}

/* 2. Header Scroll & Mobile/Tablet Fullscreen Drawer */
function initHeaderAndDrawer() {
  const header = document.querySelector('.site-header');
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');

  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 36);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (toggle && navLinks) {
    const closeMenu = () => {
      toggle.classList.remove('open');
      navLinks.classList.remove('open');
      document.body.classList.remove('menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      toggle.classList.toggle('open', isOpen);
      document.body.classList.toggle('menu-open', isOpen);
      toggle.setAttribute('aria-expanded', String(isOpen));
    });

    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) {
        closeMenu();
      }
    });
  }
}

/* 3. Scroll Progress Bar */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;

  const updateBar = () => {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, pct))}%`;
  };

  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
}

/* 4. Subtle Ambient Depth on Hero Orbital Rings (No wobbly card tilt) */
function initHero3DParallax() {
  const hero = document.querySelector('.hero-orbital');
  const orbitStage = document.querySelector('.orbit-stage');
  if (!hero || !orbitStage || window.matchMedia('(pointer: coarse)').matches) return;

  hero.addEventListener('mousemove', (e) => {
    const rect = hero.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    orbitStage.style.transform = `translate3d(${(nx * 18).toFixed(1)}px, ${(ny * 14).toFixed(1)}px, 0)`;
  });

  hero.addEventListener('mouseleave', () => {
    orbitStage.style.transform = 'translate3d(0, 0, 0)';
  });
}

/* 5. Scroll-Driven 3D Depth Parallax on .parallax-3d & .scroll-3d Elements */
function initScroll3DParallax() {
  const els = document.querySelectorAll('.parallax-3d, .scroll-3d');
  if (!els.length) return;

  const updateParallax = () => {
    const vh = window.innerHeight;
    els.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const offset = (center - vh / 2) / vh; // -0.5 to 0.5 around viewport center
      const speed = parseFloat(el.dataset.depth || '18');
      const tilt = parseFloat(el.dataset.tilt || '6');
      const yMove = offset * speed;
      const rx = Math.max(-8, Math.min(8, offset * tilt));
      const scale = el.classList.contains('scroll-3d')
        ? Math.max(0.94, 1 - Math.abs(offset) * 0.06)
        : 1;
      el.style.transform = `perspective(1100px) translateY(${yMove.toFixed(1)}px) rotateX(${rx.toFixed(2)}deg) scale(${scale.toFixed(3)})`;
    });
  };

  window.addEventListener('scroll', updateParallax, { passive: true });
  updateParallax();
}

/* 6. Reveal Observer + Scroll Fallback (Nothing stays invisible) */
function initRevealObserver() {
  const targets = document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-clip');
  if (!targets.length) return;

  const revealVisible = () => {
    const vh = window.innerHeight;
    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < vh * 0.94) {
        el.classList.add('visible');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: '0px 0px -25px 0px' }
    );
    targets.forEach((el) => obs.observe(el));
  }

  window.addEventListener('scroll', revealVisible, { passive: true });
  revealVisible();
}

/* 7. Scrub Quote Word Illumination */
function initScrubQuote() {
  const quote = document.querySelector('.scrub-quote');
  if (!quote) return;

  const text = quote.textContent.trim();
  const words = text.split(/\s+/);
  quote.innerHTML = words.map((w) => `<span>${w}</span>`).join(' ');
  const spans = quote.querySelectorAll('span');

  const updateQuote = () => {
    const rect = quote.getBoundingClientRect();
    const vh = window.innerHeight;
    const progress = Math.min(1, Math.max(0, (vh * 0.82 - rect.top) / (vh * 0.55)));
    const litCount = Math.floor(progress * spans.length);
    spans.forEach((span, idx) => {
      span.classList.toggle('lit', idx <= litCount);
    });
  };

  window.addEventListener('scroll', updateQuote, { passive: true });
  updateQuote();
}

/* 8. Radial Gold Spotlight on Cards (Rock-solid, no 3D hover wobble) */
function initArchCardTilt() {
  const cards = document.querySelectorAll('.arch-card, .moment-card');
  if (!cards.length || window.matchMedia('(pointer: coarse)').matches) return;

  cards.forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      card.style.setProperty('--x', `${px}%`);
      card.style.setProperty('--y', `${py}%`);
    });
  });
}

/* 9. Gold Dust & 4-Point Star Sparkle Canvas (No custom cursor) */
function initSparkleCanvas() {
  const canvas = document.getElementById('sparkle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let w = (canvas.width = window.innerWidth);
  let h = (canvas.height = window.innerHeight);

  window.addEventListener('resize', () => {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  });

  const count = window.innerWidth < 768 ? 24 : 46;
  const particles = Array.from({ length: count }, () => ({
    x: Math.random() * w,
    y: Math.random() * h,
    r: Math.random() * 1.9 + 0.6,
    vy: -(Math.random() * 0.28 + 0.08),
    vx: (Math.random() - 0.5) * 0.16,
    alpha: Math.random() * 0.65 + 0.2,
    phase: Math.random() * Math.PI * 2,
    star: Math.random() > 0.72
  }));

  function drawStar(cx, cy, radius, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.fillStyle = `rgba(229, 185, 104, ${alpha})`;
    ctx.beginPath();
    for (let i = 0; i < 4; i++) {
      ctx.rotate(Math.PI / 2);
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(radius * 0.22, radius * 0.22, 0, radius * 2.6);
      ctx.quadraticCurveTo(-radius * 0.22, radius * 0.22, 0, 0);
    }
    ctx.fill();
    ctx.restore();
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.phase += 0.025;

      if (p.y < -12) p.y = h + 12;
      if (p.x < -12) p.x = w + 12;
      if (p.x > w + 12) p.x = -12;

      const twinkle = p.alpha * (0.55 + 0.45 * Math.sin(p.phase));
      if (p.star) {
        drawStar(p.x, p.y, p.r, twinkle);
      } else {
        ctx.fillStyle = `rgba(229, 185, 104, ${twinkle})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    });
    requestAnimationFrame(loop);
  }
  loop();
}

/* 10. Lightbox Detail Modal */
function initJewelModal() {
  const modal = document.getElementById('jewel-modal');
  if (!modal) return;

  const imgEl = modal.querySelector('#modal-img');
  const tagEl = modal.querySelector('#modal-tag');
  const titleEl = modal.querySelector('#modal-title');
  const descEl = modal.querySelector('#modal-desc');
  const specsEl = modal.querySelector('#modal-specs');
  const waBtn = modal.querySelector('#modal-wa-btn');
  const closeBtn = modal.querySelector('.modal-close');

  const closeModal = () => modal.classList.remove('open');

  document.querySelectorAll('[data-jewel-title]').forEach((card) => {
    card.addEventListener('click', (e) => {
      if (e.target.closest('a[href^="http"]')) return;
      const title = card.dataset.jewelTitle || '';
      const tag = card.dataset.jewelTag || 'Sancheti Archive';
      const desc = card.dataset.jewelDesc || '';
      const img = card.dataset.jewelImg || '';
      const specs = (card.dataset.jewelSpecs || 'BIS 916 Hallmarked|Handcrafted in Bengaluru|Private Showroom Viewing').split('|');

      if (imgEl && img) imgEl.src = img;
      if (tagEl) tagEl.textContent = tag;
      if (titleEl) titleEl.textContent = title;
      if (descEl) descEl.textContent = desc;
      if (specsEl) {
        specsEl.innerHTML = specs.map((s) => `<span class="spec-pill">${s}</span>`).join('');
      }
      if (waBtn) {
        const msg = encodeURIComponent(`Namaste Sancheti Jewels, I would like to inquire about a private viewing for "${title}" (${tag}).`);
        waBtn.href = `https://wa.me/919844031802?text=${msg}`;
      }
      modal.classList.add('open');
    });
  });

  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });
}

/* 11. Interactive Jeweller's Loupe Magnification (Desktop Hover + Mobile Touch Drag) */
function initLoupeStage() {
  const stages = document.querySelectorAll('.loupe-stage, .arch-card-media, .luxury-modal-img');
  if (!stages.length) return;

  stages.forEach((stage) => {
    const img = stage.querySelector('img');
    if (!img) return;

    let lens = stage.querySelector('.loupe-lens');
    if (!lens) {
      lens = document.createElement('div');
      lens.className = 'loupe-lens';
      lens.setAttribute('aria-hidden', 'true');
      stage.appendChild(lens);
    }

    const updateLens = (clientX, clientY, isTouch) => {
      const rect = stage.getBoundingClientRect();
      const rawX = clientX - rect.left;
      const rawY = clientY - rect.top;
      const x = Math.max(0, Math.min(rect.width, rawX));
      const y = Math.max(0, Math.min(rect.height, rawY));
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;

      // Offset upward on touch so finger doesn't cover the magnified detail
      const lensY = isTouch ? Math.max(48, y - 72) : y;

      lens.style.opacity = '1';
      lens.style.left = `${x}px`;
      lens.style.top = `${lensY}px`;
      lens.style.backgroundImage = `url('${img.src}')`;
      lens.style.backgroundSize = `${rect.width * 2.2}px ${rect.height * 2.2}px`;
      lens.style.backgroundPosition = `${px}% ${py}%`;
    };

    const hideLens = () => {
      lens.style.opacity = '0';
    };

    // Desktop hover
    stage.addEventListener('mousemove', (e) => updateLens(e.clientX, e.clientY, false));
    stage.addEventListener('mouseleave', hideLens);

    // Mobile touch (immediate on loupe-stage / modal; hold-and-drag on collection cards)
    const isDedicatedStage = stage.classList.contains('loupe-stage') || stage.classList.contains('luxury-modal-img');
    let touchTimer = null;
    let touchActive = false;

    stage.addEventListener('touchstart', (e) => {
      if (e.touches.length !== 1) return;
      const t = e.touches[0];
      if (isDedicatedStage) {
        touchActive = true;
        updateLens(t.clientX, t.clientY, true);
      } else {
        touchTimer = setTimeout(() => {
          touchActive = true;
          updateLens(t.clientX, t.clientY, true);
        }, 160);
      }
    }, { passive: true });

    stage.addEventListener('touchmove', (e) => {
      if (!touchActive || e.touches.length !== 1) return;
      e.preventDefault();
      const t = e.touches[0];
      updateLens(t.clientX, t.clientY, true);
    }, { passive: false });

    const endTouch = () => {
      if (touchTimer) {
        clearTimeout(touchTimer);
        touchTimer = null;
      }
      touchActive = false;
      hideLens();
    };

    stage.addEventListener('touchend', endTouch, { passive: true });
    stage.addEventListener('touchcancel', endTouch, { passive: true });
  });
}

/* 12. Live Bengaluru Showroom Status (IST) */
function initLiveStoreStatus() {
  const badge = document.getElementById('live-store-status');
  if (!badge) return;

  const now = new Date();
  const istString = now.toLocaleString('en-US', { timeZone: 'Asia/Kolkata' });
  const ist = new Date(istString);
  const day = ist.getDay(); // 0 = Sun
  const hour = ist.getHours() + ist.getMinutes() / 60;

  let isOpen = false;
  if (day === 0) {
    isOpen = hour >= 10 && hour < 14;
  } else {
    isOpen = hour >= 10 && hour < 20;
  }

  badge.textContent = isOpen
    ? '● Showroom Open Now · Madiwala, Bengaluru'
    : '○ Showroom Closed · Opens 10:00 AM IST';
  badge.style.color = isOpen ? '#8CE09A' : '#E5B968';
}

/* 13. FAQ Accordion */
function initFaqAccordion() {
  document.querySelectorAll('.faq-q').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      if (item) item.classList.toggle('open');
    });
  });
}

/* 14. Appointment Form -> WhatsApp Concierge (+91 98440 31802) */
function initAppointmentForm() {
  const form = document.getElementById('appointment-form');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = (form.querySelector('#appt-name, #guest-name')?.value || '').trim() || 'Guest';
    const phone = (form.querySelector('#appt-phone, #guest-phone')?.value || '').trim() || 'Not provided';
    const collection = form.querySelector('#appt-collection, #guest-interest')?.value || 'General Vault Viewing';
    const date = form.querySelector('#appt-date, #guest-date')?.value || 'Flexible';
    const notes = (form.querySelector('#appt-notes, #guest-notes')?.value || '').trim() || 'None';

    const message = [
      '*Sancheti Jewels — Private Viewing Request*',
      `*Name:* ${name}`,
      `*Phone:* ${phone}`,
      `*Collection of Interest:* ${collection}`,
      `*Preferred Date:* ${date}`,
      `*Notes:* ${notes}`
    ].join('\n');

    const waUrl = `https://wa.me/919844031802?text=${encodeURIComponent(message)}`;
    window.open(waUrl, '_blank', 'noopener');
  });
}

/* 15. Collections Category Filters */
function initCollectionFilters() {
  const buttons = document.querySelectorAll('.filter-btn');
  const cards = document.querySelectorAll('[data-category]');
  if (!buttons.length || !cards.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      cards.forEach((card) => {
        const match = filter === 'all' || card.dataset.category === filter;
        card.style.display = match ? 'flex' : 'none';
      });
    });
  });
}
