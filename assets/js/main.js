/* =============================================================================
   main.js — progressive enhancement only.  The page is fully readable with
   JavaScript disabled: navigation is plain anchors and all content is in the
   HTML.  This file adds the mobile menu, the scroll-reveal animation, the
   current year in the footer and a small "active section" marker in the nav.
   ========================================================================== */

(() => {
  'use strict';

  /* ---------------------------------------------------------- mobile menu */
  const toggle = document.querySelector('.nav-toggle');
  const menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    toggle.addEventListener('click', () => {
      const open = menu.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    // close after choosing a destination (important on small screens)
    menu.addEventListener('click', (e) => {
      if (e.target.tagName === 'A' && menu.classList.contains('open')) {
        menu.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* --------------------------------------------------------- scroll reveal */
  const reveals = document.querySelectorAll('.reveal');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    reveals.forEach((el) => io.observe(el));
  }

  /* ------------------------------------------------------------ footer year */
  const year = document.getElementById('year');
  if (year) year.textContent = String(new Date().getFullYear());

  /* ------------------------------------------------- highlight active link */
  const sections = [...document.querySelectorAll('main section[id]')];
  const links = [...document.querySelectorAll('.nav-menu a[href^="#"]')];

  if (sections.length && links.length && 'IntersectionObserver' in window) {
    const byId = new Map(links.map((a) => [a.getAttribute('href').slice(1), a]));
    const spy = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const link = byId.get(entry.target.id);
        if (!link) return;
        if (entry.isIntersecting) {
          links.forEach((a) => a.removeAttribute('aria-current'));
          link.setAttribute('aria-current', 'true');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => spy.observe(s));
  }

  /* --------------------------------------------- copy-to-clipboard on email */
  const mail = document.querySelector('a[href^="mailto:"]');
  if (mail && navigator.clipboard) {
    mail.addEventListener('click', (e) => {
      // never block the normal mailto behaviour, just offer the address
      const address = mail.getAttribute('href').replace('mailto:', '');
      navigator.clipboard.writeText(address).catch(() => {});
    });
  }
})();