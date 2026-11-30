/* Homepage behaviour: theme toggle, reading progress, scroll reveal.
   Everything here degrades to a plain, fully readable page without JS --
   the reveal styles only arm themselves once <html> carries the `js` class,
   which the inline head script adds. */
(function () {
  'use strict';

  var root = document.documentElement;

  /* tells the head script's safety timer that the reveal styles have an owner */
  window.__siteReady = true;

  /* ----- theme: follow the system until the visitor picks a side ----- */

  var media = window.matchMedia('(prefers-color-scheme: dark)');
  var toggle = document.getElementById('themeToggle');

  function currentTheme() {
    var set = root.getAttribute('data-theme');
    if (set === 'dark' || set === 'light') return set;
    return media.matches ? 'dark' : 'light';
  }

  function describe() {
    if (!toggle) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    toggle.setAttribute('aria-label', 'Switch to ' + next + ' mode');
    toggle.setAttribute('title', 'Switch to ' + next + ' mode');
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try {
        localStorage.setItem('theme', next);
      } catch (e) {
        /* private mode: the choice simply does not outlive the page */
      }
      describe();
    });
    describe();
    if (media.addEventListener) media.addEventListener('change', describe);
  }

  /* ----- reading progress in the header rule ----- */

  var bar = document.getElementById('scrollBar');
  if (bar) {
    var queued = false;

    var paint = function () {
      var span = document.documentElement.scrollHeight - window.innerHeight;
      var done = span > 0 ? Math.min(1, Math.max(0, window.scrollY / span)) : 0;
      bar.style.transform = 'scaleX(' + done + ')';
      queued = false;
    };

    window.addEventListener('scroll', function () {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(paint);
      }
    }, { passive: true });
    window.addEventListener('resize', paint, { passive: true });
    paint();
  }

  /* ----- reveal sections as they arrive ----- */

  var targets = document.querySelectorAll('[data-reveal]');

  if (!('IntersectionObserver' in window)) {
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('is-in');
    });
    return;
  }

  var watcher = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-in');
        watcher.unobserve(entry.target);
      }
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.05 });

  Array.prototype.forEach.call(targets, function (el) {
    el.classList.add('armed');
    watcher.observe(el);
  });

  /* Last resort: anything the observer has not reported on by now is shown
     anyway, so a section can never be left invisible. */
  window.setTimeout(function () {
    Array.prototype.forEach.call(targets, function (el) {
      el.classList.add('is-in');
    });
  }, 2500);
})();
