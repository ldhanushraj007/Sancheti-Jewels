/* ==========================================================================
   SANCHETI JEWELS — Interactive Animation & Luxury FX Engine
   ========================================================================== */

(() => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Gemstone Iris Page Transition */
  const gemCurtain = document.getElementById('gem-curtain');
  window.addEventListener('pageshow', () => {
    if (gemCurtain) gemCurtain.classList.remove('expand');
  });

  document.querySelectorAll('a[href]').forEach((link) => {
    const href = link.getAttribute('href');
    if (
      !href ||
      href.startsWith('#') ||
      href.startsWith('http') ||
      href.startsWith('mailto:') ||
      href.startsWith('tel:') ||
      link.target === '_blank'
    ) {
      return;
    }
    link.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || reducedMotion || !gemCurtain) return;
      e.preventDefault();
      gemCurtain.classList.add('expand');
      setTimeout(() => {
        window.location.href = href;
      }, 480);
    });
  });

  /* 3. Header Scroll State & Scroll Progress */
  const header = document.querySelector('.site-header');
  const progressBar = document.getElementById('scroll-progress');
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      document.body.classList.toggle('menu-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.textContent = isOpen ? '✕' : '☰';
    });
    navLinks.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        navLinks.classList.remove('open');
        document.body.classList.remove('menu-open');
        navToggle.setAttribute('aria-expanded', 'false');
        navToggle.textContent = '☰';
      });
    });
  }

  /* 4. Scroll-Scrubbed Storytelling Quote */
  const scrubQuotes = Array.from(document.querySelectorAll('.scrub-quote'));
  scrubQuotes.forEach((el) => {
    const words = el.textContent.trim().split(/\s+/);
    const accentWords = (el.dataset.accents || '').toLowerCase().split(',');
    el.innerHTML = words
      .map((w) => {
        const clean = w.toLowerCase().replace(/[^a-z]/g, '');
        const cls = accentWords.includes(clean) ? ' class="accent"' : '';
        return `<span${cls}>${w}</span>`;
      })
      .join(' ');
  });

  function updateScrubQuotes() {
    const vh = window.innerHeight;
    scrubQuotes.forEach((el) => {
      const rect = el.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (vh * 0.85 - rect.top) / (vh * 0.65 + rect.height)));
      const spans = el.querySelectorAll('span');
      const activeCount = Math.floor(progress * spans.length);
      spans.forEach((sp, i) => {
        sp.classList.toggle('lit', i <= activeCount);
      });
    });
  }

  const updateScroll = () => {
    const y = window.scrollY;
    if (header) header.classList.toggle('scrolled', y > 40);
    if (progressBar) {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0;
      progressBar.style.width = `${pct}%`;
    }
    updateScrubQuotes();
  };

  window.addEventListener('scroll', updateScroll, { passive: true });
  updateScroll();

  /* 5. IntersectionObserver Reveals (with reliable viewport fallback) */
  const reveals = Array.from(document.querySelectorAll('.reveal, .reveal-clip'));
  const checkRevealsInView = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    reveals.forEach((el) => {
      if (el.classList.contains('seen')) return;
      const rect = el.getBoundingClientRect();
      if (rect.top <= vh + 80) {
        el.classList.add('seen');
      }
    });
  };

  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('seen');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.02, rootMargin: '80px 0px' }
    );
    reveals.forEach((el) => io.observe(el));
  }
  window.addEventListener('scroll', checkRevealsInView, { passive: true });
  window.addEventListener('load', checkRevealsInView);
  checkRevealsInView();

  /* 6. 3D Arch Card Tilt + Radial Gold Spotlight */
  if (!reducedMotion) {
    document.querySelectorAll('.arch-card').forEach((card) => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const rx = ((y / rect.height) - 0.5) * -7;
        const ry = ((x / rect.width) - 0.5) * 7;
        card.style.setProperty('--mx', `${(x / rect.width) * 100}%`);
        card.style.setProperty('--my', `${(y / rect.height) * 100}%`);
        card.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => {
        card.style.transform = '';
      });
    });
  }

  /* 7. Subtle Fine Gold-Dust Shimmer Canvas */
  const canvas = document.getElementById('sparkle-canvas');
  if (canvas && !reducedMotion) {
    const ctx = canvas.getContext('2d');
    let w = (canvas.width = window.innerWidth);
    let h = (canvas.height = window.innerHeight);

    window.addEventListener('resize', () => {
      w = canvas.width = window.innerWidth;
      h = canvas.height = window.innerHeight;
    });

    const particles = Array.from({ length: 18 }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.08 - Math.random() * 0.2,
      size: 0.8 + Math.random() * 1.3,
      alpha: 0.15 + Math.random() * 0.3,
      phase: Math.random() * Math.PI * 2,
    }));

    const renderParticles = () => {
      ctx.clearRect(0, 0, w, h);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        p.phase += 0.02;
        if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;

        ctx.save();
        ctx.globalAlpha = p.alpha * (0.6 + 0.4 * Math.sin(p.phase));
        ctx.fillStyle = '#C9943C';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      requestAnimationFrame(renderParticles);
    };
    requestAnimationFrame(renderParticles);
  }

  /* 8. Floating Concierge FAB */
  const fab = document.getElementById('concierge-fab');
  const drawer = document.getElementById('concierge-drawer');
  if (fab && drawer) {
    fab.addEventListener('click', () => {
      drawer.classList.toggle('open');
    });
  }

  /* 9. Collections Vault Filter & Lightbox Modal */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const vaultItems = document.querySelectorAll('.vault-item');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.filter;
      vaultItems.forEach((item) => {
        const match = cat === 'all' || item.dataset.category === cat;
        item.classList.toggle('hidden', !match);
      });
    });
  });

  const modal = document.getElementById('jewel-modal');
  if (modal) {
    const mImg = modal.querySelector('#modal-img');
    const mCat = modal.querySelector('#modal-cat');
    const mTitle = modal.querySelector('#modal-title');
    const mDesc = modal.querySelector('#modal-desc');
    const mMetal = modal.querySelector('#modal-metal');
    const mCraft = modal.querySelector('#modal-craft');
    const mOccasion = modal.querySelector('#modal-occasion');

    document.querySelectorAll('.open-jewel').forEach((trigger) => {
      trigger.addEventListener('click', () => {
        mImg.src = trigger.dataset.img;
        mImg.alt = trigger.dataset.title;
        mCat.textContent = trigger.dataset.cat;
        mTitle.textContent = trigger.dataset.title;
        mDesc.textContent = trigger.dataset.desc;
        mMetal.textContent = trigger.dataset.metal;
        mCraft.textContent = trigger.dataset.craft;
        mOccasion.textContent = trigger.dataset.occasion;
        modal.classList.add('open');
      });
    });

    const closeModal = () => modal.classList.remove('open');
    modal.querySelector('.modal-close')?.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeModal();
    });
  }

  /* 10. Craftsmanship Loupe Magnifier & Tabs */
  const loupeStage = document.querySelector('.loupe-stage');
  const loupeLens = document.querySelector('.loupe-lens');
  const loupeImg = loupeStage?.querySelector('img');
  if (loupeStage && loupeLens && loupeImg) {
    const zoom = 2.2;
    loupeStage.addEventListener('mousemove', (e) => {
      const rect = loupeStage.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      loupeLens.style.opacity = '1';
      loupeLens.style.left = `${x}px`;
      loupeLens.style.top = `${y}px`;
      loupeLens.style.backgroundImage = `url('${loupeImg.src}')`;
      loupeLens.style.backgroundSize = `${rect.width * zoom}px ${rect.height * zoom}px`;
      loupeLens.style.backgroundPosition = `${-(x * zoom - 82)}px ${-(y * zoom - 82)}px`;
    });
    loupeStage.addEventListener('mouseleave', () => {
      loupeLens.style.opacity = '0';
    });
  }

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.tab;
      document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
      document.querySelectorAll('.tab-panel').forEach((p) => p.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById(target)?.classList.add('active');
    });
  });

  /* 11. Live IST Showroom Open/Closed Status */
  const statusEl = document.getElementById('live-store-status');
  if (statusEl) {
    const now = new Date();
    const utc = now.getTime() + now.getTimezoneOffset() * 60000;
    const ist = new Date(utc + 5.5 * 3600000);
    const day = ist.getDay();
    const hour = ist.getHours() + ist.getMinutes() / 60;
    const isOpen = day === 0 ? (hour >= 10 && hour < 14) : (hour >= 10 && hour < 20);
    statusEl.innerHTML = isOpen
      ? '<span class="status-dot"></span> Showroom Open Now (IST)'
      : '<span class="status-dot closed"></span> Currently Closed · Opens 10:00 AM IST';
  }

  /* 12. FAQ Accordion & Appointment Form */
  document.querySelectorAll('.faq-q').forEach((q) => {
    q.addEventListener('click', () => {
      q.parentElement.classList.toggle('open');
    });
  });

  const apptForm = document.getElementById('appointment-form');
  const apptSuccess = document.getElementById('appointment-success');
  if (apptForm && apptSuccess) {
    apptForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = apptForm.querySelector('#guest-name')?.value.trim() || 'Valued Guest';
      const phone = apptForm.querySelector('#guest-phone')?.value.trim() || 'Not provided';
      const interest = apptForm.querySelector('#guest-interest')?.value || 'General Viewing';
      const date = apptForm.querySelector('#guest-date')?.value || 'Flexible';
      const notes = apptForm.querySelector('#guest-notes')?.value.trim() || 'None';

      const msg = [
        '✦ *Sancheti Jewels — Private Viewing Request*',
        `*Name:* ${name}`,
        `*Phone:* ${phone}`,
        `*Collection of Interest:* ${interest}`,
        `*Preferred Date:* ${date}`,
        `*Notes / Occasion:* ${notes}`
      ].join('\n');

      const waUrl = `https://wa.me/919844031802?text=${encodeURIComponent(msg)}`;
      window.open(waUrl, '_blank', 'noopener');

      apptSuccess.hidden = false;
      apptSuccess.innerHTML = `<strong>✦ Redirecting to WhatsApp Concierge</strong><br>Your appointment details for <em>${interest}</em> are ready to send to <strong>+91 98440 31802</strong>.<br><a href="${waUrl}" target="_blank" rel="noopener" style="display:inline-block;margin-top:8px;color:var(--gold);text-decoration:underline;">Click here if WhatsApp did not open automatically</a>`;
      apptForm.reset();
    });
  }
})();
