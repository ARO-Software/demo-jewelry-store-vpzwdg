/* مجوهرات العروسة — interactions
   Vanilla JS · performant (transform/opacity) · reduced-motion aware */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Sticky condensing header ---------- */
  var header = document.getElementById('siteHeader');
  var lastKnown = 0, ticking = false;
  function onScroll() {
    lastKnown = window.scrollY;
    if (!ticking) {
      window.requestAnimationFrame(function () {
        header.classList.toggle('scrolled', lastKnown > 40);
        ticking = false;
      });
      ticking = true;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- Mobile menu ---------- */
  var toggle = document.getElementById('menuToggle');
  var mobileNav = document.getElementById('mobileNav');

  function setMenu(open) {
    toggle.setAttribute('aria-expanded', String(open));
    mobileNav.classList.toggle('open', open);
    document.body.style.overflow = open ? 'hidden' : '';
  }
  if (toggle && mobileNav) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileNav.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Scroll-reveal ---------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    revealEls.forEach(function (el) { el.classList.add('in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });

    // gentle stagger within shared parents
    revealEls.forEach(function (el, i) {
      el.style.transitionDelay = (Math.min(i % 6, 5) * 60) + 'ms';
      io.observe(el);
    });
  }

  /* ---------- Gentle gallery parallax ---------- */
  if (!reduce && window.matchMedia('(min-width: 640px)').matches) {
    var galImgs = Array.prototype.slice.call(document.querySelectorAll('.gal-item img'));
    var pTick = false;
    function parallax() {
      var vh = window.innerHeight;
      galImgs.forEach(function (img) {
        var r = img.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        var progress = (r.top + r.height / 2 - vh / 2) / vh; // -0.5..0.5
        img.style.transform = 'scale(1.1) translateY(' + (progress * -14).toFixed(2) + 'px)';
      });
      pTick = false;
    }
    window.addEventListener('scroll', function () {
      if (!pTick) { window.requestAnimationFrame(parallax); pTick = true; }
    }, { passive: true });
    // reset transform on hover-out handled by CSS scale; parallax keeps translate subtle
    parallax();
  }
})();
