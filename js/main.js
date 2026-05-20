/* ─── Navigation ─────────────────────────────────────────────────────────── */
const hamburger = document.querySelector('.nav-hamburger');
const navLinks  = document.querySelector('.nav-links');

if (hamburger && navLinks) {
  hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');
    const expanded = navLinks.classList.contains('open');
    hamburger.setAttribute('aria-expanded', expanded);
  });

  // Close menu when a link is clicked
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
  });
}

// Mark active nav link based on current page
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === currentPage || (currentPage === '' && href === 'index.html')) {
    link.classList.add('active');
  }
});

/* ─── Scroll effects ─────────────────────────────────────────────────────── */
const nav = document.querySelector('.nav');
if (nav) {
  const onScroll = () => {
    nav.style.boxShadow = window.scrollY > 10
      ? '0 2px 24px rgba(27,45,107,.18)'
      : '0 2px 16px rgba(27,45,107,.10)';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ─── Sermon audio player ────────────────────────────────────────────────── */
document.querySelectorAll('.sermon-play-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    const card     = btn.closest('.sermon-card, .sermon-featured');
    const player   = card?.querySelector('.audio-player');
    if (!player) return;

    const isOpen = player.style.display === 'block';
    player.style.display = isOpen ? 'none' : 'block';
    btn.setAttribute('aria-pressed', !isOpen);

    if (!isOpen) {
      player.querySelector('audio')?.focus();
    }
  });
});

/* ─── Contact form ───────────────────────────────────────────────────────── */
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', e => {
    e.preventDefault();

    const btn = contactForm.querySelector('[type="submit"]');
    const original = btn.textContent;
    btn.textContent = 'Sending…';
    btn.disabled = true;

    // Simulate a short delay (replace with real fetch when backend is ready)
    setTimeout(() => {
      contactForm.innerHTML = `
        <div style="text-align:center; padding:2rem;">
          <div style="font-size:2.5rem; margin-bottom:1rem;">✅</div>
          <h3 style="color:var(--navy); margin-bottom:.5rem;">Message Received!</h3>
          <p style="color:var(--gray-dark);">Thank you for reaching out. We'll be in touch within 24 hours.</p>
        </div>
      `;
    }, 1000);
  });
}

/* ─── Sermon filter buttons ──────────────────────────────────────────────── */
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    document.querySelectorAll('.sermon-card').forEach(card => {
      if (filter === 'all' || card.dataset.series === filter) {
        card.style.display = '';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

/* ─── Intersection Observer — fade-in on scroll ──────────────────────────── */
const fadeEls = document.querySelectorAll('.time-card, .event-card, .sermon-card, .pillar-card');
if ('IntersectionObserver' in window && fadeEls.length) {
  const style = document.createElement('style');
  style.textContent = `
    .fade-target { opacity: 0; transform: translateY(20px); transition: opacity .5s ease, transform .5s ease; }
    .fade-target.visible { opacity: 1; transform: none; }
  `;
  document.head.appendChild(style);

  fadeEls.forEach(el => el.classList.add('fade-target'));

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });

  fadeEls.forEach(el => observer.observe(el));
}
