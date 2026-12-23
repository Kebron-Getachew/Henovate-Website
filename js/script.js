// ==========================================================
// HENOVATE PROPERTY SERVICE LLC — SCRIPT
// ==========================================================

document.addEventListener('DOMContentLoaded', () => {

  // ---------- Mobile nav toggle ----------
  const header = document.getElementById('header');
  const navToggle = document.getElementById('navToggle');

  if (navToggle && header) {
    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      navToggle.classList.toggle('active', isOpen);
      navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    });

    document.querySelectorAll('.main-nav a').forEach((link) => {
      link.addEventListener('click', () => {
        header.classList.remove('nav-open');
        navToggle.classList.remove('active');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // ---------- Sticky header shadow on scroll ----------
  const onScroll = () => {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  window.addEventListener('scroll', onScroll);
  onScroll();

  // ---------- Active nav link highlighting ----------
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.main-nav a');

  const highlightNav = () => {
    let current = '';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 120;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active-link');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active-link');
      }
    });
  };
  window.addEventListener('scroll', highlightNav);
  highlightNav();

  // ---------- Scroll-reveal animation ----------
  const revealTargets = document.querySelectorAll('.service-card, .contact-card');

  revealTargets.forEach((el) => el.classList.add('reveal'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('reveal-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  revealTargets.forEach((el) => observer.observe(el));

  // ---------- Floating WhatsApp: hide while the hero buttons are visible (mobile CSS) ----------
  const heroActions = document.querySelector('.hero-actions');
  const whatsappFloat = document.querySelector('.whatsapp-float');

  if (heroActions && whatsappFloat) {
    new IntersectionObserver(([entry]) => {
      whatsappFloat.classList.toggle('is-hidden', entry.isIntersecting);
    }).observe(heroActions);
  }

  // ---------- About: card fan reveal ----------
  const fan = document.getElementById('aboutFan');

  if (fan) {
    const fanObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            fan.classList.add('is-fanned');
            obs.unobserve(fan); // deal once, don't replay
          }
        });
      },
      { threshold: 0.4 }
    );
    fanObserver.observe(fan);
  }
});