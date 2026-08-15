document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('siteHeader');
  const menuToggle = document.getElementById('menuToggle');
  const primaryNav = document.getElementById('primaryNav');
  const navScrim = document.getElementById('navScrim');
  const body = document.body;

  /* ---------- header scroll state ---------- */
  const onScroll = () => {
    header.classList.toggle('scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile menu ---------- */
  const openMenu = () => {
    primaryNav.classList.add('open');
    navScrim.classList.add('show');
    menuToggle.classList.add('open');
    menuToggle.setAttribute('aria-expanded', 'true');
    body.classList.add('menu-open');
  };
  const closeMenu = () => {
    primaryNav.classList.remove('open');
    navScrim.classList.remove('show');
    menuToggle.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
    body.classList.remove('menu-open');
  };
  const toggleMenu = () => {
    primaryNav.classList.contains('open') ? closeMenu() : openMenu();
  };

  menuToggle.addEventListener('click', toggleMenu);
  navScrim.addEventListener('click', closeMenu);
  primaryNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeMenu();
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900) closeMenu();
  });

  /* ---------- scroll reveal ---------- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* ---------- contact form ---------- */
  const ctaForm = document.getElementById('ctaForm');
  const formNote = document.getElementById('formNote');
  if (ctaForm) {
    ctaForm.addEventListener('submit', (e) => {
      e.preventDefault();
      formNote.classList.add('show');
      ctaForm.reset();
    });
  }
});