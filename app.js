// app.js - reveal-on-load (gentle stagger), no page transition
document.addEventListener('DOMContentLoaded', () => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const els = document.querySelectorAll('.reveal');
  els.forEach((el, i) => {
    if (prefersReduced) {
      el.classList.add('active');
    } else {
      setTimeout(() => el.classList.add('active'), 80 * i);
    }
  });
});
