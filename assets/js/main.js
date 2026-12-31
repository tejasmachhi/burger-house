// Main interactions (vanilla JS)
(() => {
  const nav = document.querySelector('header .navbar');
  const navList = document.querySelector('header .navbar ul');
  const hamburger = document.getElementById('hamburger-menu');
  const header = document.querySelector('header');
  const brandName = document.querySelector('header .brand-name');

  // Guard if elements are missing
  if (!nav || !navList || !hamburger || !header) return;

  // Hamburger menu toggle (mobile)
  hamburger.setAttribute('aria-label', 'Toggle navigation');
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => {
    const isActive = nav.classList.toggle('active');
    hamburger.setAttribute('aria-expanded', String(isActive));
  });

  // Smooth scroll for nav links with header offset
  document.querySelectorAll('header .navbar a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', (e) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const headerOffset = header.offsetHeight || 0;
      const elementPosition = target.getBoundingClientRect().top + window.scrollY;
      const scrollTo = elementPosition - headerOffset + 1; // +1 to avoid overlap
      window.scrollTo({ top: scrollTo, behavior: 'smooth' });
      // Close mobile nav after selection
      nav.classList.remove('active');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  // Header shrink on scroll
  const onScroll = () => {
    const scrolled = window.scrollY > 30;
    header.classList.toggle('is-scrolled', scrolled);
    if (brandName) brandName.style.fontSize = scrolled ? '1.3rem' : '';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

$('.event-slider').slick({
  slidesToShow: 2,
  slidesToScroll: 1,
  dots: true,
  arrows: false,
  autoplay: true,
  autoplaySpeed: 3800,
  speed: 500,
  cssEase: 'ease-out',
  pauseOnHover: true,
  pauseOnFocus: true,
  adaptiveHeight: true,
  responsive: [
    { breakpoint: 1100, settings: { slidesToShow: 2 } },
    { breakpoint: 900,  settings: { slidesToShow: 1 } },
    { breakpoint: 600,  settings: { slidesToShow: 1 } },
  ]
});