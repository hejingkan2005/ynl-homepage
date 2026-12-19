/* 悦妳莱 · 科技美肤空间 — interactions */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Header ---------- */
  var header = document.querySelector('.site-header');
  var solidHeader = header && header.hasAttribute('data-solid');

  function onScroll() {
    if (!header) return;
    if (solidHeader || window.scrollY > 24) {
      header.classList.add('is-scrolled');
    } else {
      header.classList.remove('is-scrolled');
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- Mobile menu ---------- */
  var toggle = document.querySelector('.menu-toggle');
  var mobileMenu = document.getElementById('mobileMenu');

  function setMenu(open) {
    if (!toggle || !mobileMenu) return;
    toggle.setAttribute('aria-expanded', String(open));
    mobileMenu.classList.toggle('is-open', open);
    document.body.classList.toggle('is-locked', open);
    mobileMenu.setAttribute('aria-hidden', String(!open));
    mobileMenu.inert = !open;
  }
  if (mobileMenu) mobileMenu.inert = true;

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', function () {
      setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });
    mobileMenu.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () { setMenu(false); });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
  }

  /* ---------- Reveal on scroll ---------- */
  var revealEls = document.querySelectorAll('.reveal, .reveal-img');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- Hero parallax (subtle) ---------- */
  var heroVisual = document.querySelector('[data-parallax]');
  if (heroVisual && !reduceMotion) {
    var ticking = false;
    window.addEventListener('scroll', function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(function () {
        var y = window.scrollY;
        if (y < window.innerHeight * 1.2) {
          heroVisual.style.transform = 'translate3d(0,' + (y * 0.045) + 'px,0)';
        }
        ticking = false;
      });
    }, { passive: true });
  }

  /* ---------- Quote slider ---------- */
  document.querySelectorAll('[data-slider]').forEach(function (slider) {
    var slides = Array.prototype.slice.call(slider.querySelectorAll('.quote-slide'));
    if (slides.length < 2) return;
    var prev = slider.querySelector('[data-slide-prev]');
    var next = slider.querySelector('[data-slide-next]');
    var current = slider.querySelector('[data-slide-current]');
    var total = slider.querySelector('[data-slide-total]');
    var index = 0;
    var timer = null;

    if (total) total.textContent = String(slides.length).padStart(2, '0');

    function go(n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
      if (current) current.textContent = String(index + 1).padStart(2, '0');
      restart();
    }

    function restart() {
      if (reduceMotion) return;
      clearInterval(timer);
      timer = setInterval(function () { go(index + 1); }, 7000);
    }

    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    slider.addEventListener('mouseenter', function () { clearInterval(timer); });
    slider.addEventListener('mouseleave', restart);
    restart();
  });

  /* ---------- Gallery filter ---------- */
  var filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    var items = Array.prototype.slice.call(document.querySelectorAll('[data-category]'));
    filterBar.addEventListener('click', function (e) {
      var btn = e.target.closest('button[data-filter]');
      if (!btn) return;
      var filter = btn.getAttribute('data-filter');
      filterBar.querySelectorAll('button').forEach(function (b) {
        b.classList.toggle('is-active', b === btn);
      });
      items.forEach(function (item, i) {
        var show = filter === 'all' || item.getAttribute('data-category') === filter;
        item.classList.toggle('is-hide', !show);
        if (show) {
          item.style.animation = 'none';
          void item.offsetWidth;
          item.style.animation = 'fadeUp 0.55s var(--ease-out) ' + (i % 6) * 0.04 + 's both';
        }
      });
    });
  }

  /* ---------- Lightbox ---------- */
  var lb = document.getElementById('lightbox');
  if (lb) {
    lb.inert = true;
    var lbImg = lb.querySelector('img');
    var lbCap = lb.querySelector('.lightbox__cap');
    var lbClose = lb.querySelector('.lightbox__close');
    var lbPrev = lb.querySelector('.lightbox__nav--prev');
    var lbNext = lb.querySelector('.lightbox__nav--next');
    var galleryItems = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox]'));
    var activeIndex = 0;
    var lastFocus = null;

    function visibleItems() {
      return galleryItems.filter(function (item) { return !item.classList.contains('is-hide'); });
    }

    function show(item) {
      var list = visibleItems();
      activeIndex = list.indexOf(item);
      var img = item.querySelector('img');
      lbImg.src = img.getAttribute('src');
      lbImg.alt = img.getAttribute('alt') || '';
      lbCap.textContent = item.getAttribute('data-caption') || '';
      lb.classList.add('is-open');
      lb.setAttribute('aria-hidden', 'false');
      lb.inert = false;
      document.body.classList.add('is-locked');
    }

    function close() {
      lb.classList.remove('is-open');
      lb.setAttribute('aria-hidden', 'true');
      lb.inert = true;
      document.body.classList.remove('is-locked');
      if (lastFocus) lastFocus.focus();
    }

    function step(dir) {
      var list = visibleItems();
      if (!list.length) return;
      activeIndex = (activeIndex + dir + list.length) % list.length;
      show(list[activeIndex]);
    }

    galleryItems.forEach(function (item) {
      item.addEventListener('click', function (e) {
        e.preventDefault();
        lastFocus = item;
        show(item);
      });
    });

    if (lbClose) lbClose.addEventListener('click', close);
    if (lbPrev) lbPrev.addEventListener('click', function () { step(-1); });
    if (lbNext) lbNext.addEventListener('click', function () { step(1); });
    lb.addEventListener('click', function (e) {
      if (e.target === lb) close();
    });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
  }

  /* ---------- Contact form ---------- */
  var form = document.querySelector('[data-contact-form]');
  if (form) {
    var notice = document.querySelector('.form-success');
    var fields = Array.prototype.slice.call(form.querySelectorAll('[required]'));

    function validate(field) {
      var wrap = field.closest('.field') || field.closest('.checkbox');
      if (!wrap) return true;
      var ok = true;
      if (field.type === 'checkbox') {
        ok = field.checked;
      } else if (!field.value.trim()) {
        ok = false;
      } else if (field.type === 'tel' && !/^[0-9+\-\s()]{6,20}$/.test(field.value.trim())) {
        ok = false;
      }
      wrap.classList.toggle('has-error', !ok);
      return ok;
    }

    fields.forEach(function (field) {
      field.addEventListener('blur', function () { validate(field); });
      field.addEventListener('input', function () {
        var wrap = field.closest('.field') || field.closest('.checkbox');
        if (wrap && wrap.classList.contains('has-error')) validate(field);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var allOk = fields.every(validate);
      if (!allOk) {
        if (notice) notice.classList.remove('is-visible');
        var firstBad = form.querySelector('.has-error input, .has-error select, .has-error textarea');
        if (firstBad) firstBad.focus();
        return;
      }
      if (notice) {
        notice.classList.add('is-visible');
        notice.setAttribute('tabindex', '-1');
        notice.focus();
        notice.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
      }
    });
  }

  /* ---------- Open linked article ---------- */
  if (window.location.hash) {
    var target = document.querySelector(window.location.hash);
    if (target && target.tagName === 'DETAILS') target.open = true;
  }

  /* ---------- Footer social: WeChat Channels account popover ---------- */
  document.querySelectorAll('[data-copy-account]').forEach(function (btn) {
    var resetTimer = null;
    var originalLabel = btn.textContent;

    function showCopied() {
      btn.textContent = '已复制';
      btn.classList.add('is-copied');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(function () {
        btn.textContent = originalLabel;
        btn.classList.remove('is-copied');
      }, 1800);
    }

    function legacyCopy(text) {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-9999px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta);
      return ok;
    }

    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy-account') || '';
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(showCopied).catch(function () {
          if (legacyCopy(text)) showCopied();
          else window.prompt('请长按或手动选择复制视频号名称', text);
        });
      } else if (legacyCopy(text)) {
        showCopied();
      } else {
        window.prompt('请长按或手动选择复制视频号名称', text);
      }
    });
  });

  document.querySelectorAll('.footer-social__details').forEach(function (box) {
    box.addEventListener('toggle', function () {
      if (!box.open) return;
      document.querySelectorAll('.footer-social__details').forEach(function (other) {
        if (other !== box) other.open = false;
      });
      var pop = box.querySelector('.footer-social__pop');
      if (pop) {
        window.requestAnimationFrame(function () {
          pop.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'nearest' });
        });
      }
    });

    document.addEventListener('click', function (e) {
      if (box.open && !box.contains(e.target)) box.open = false;
    });

    box.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' || e.keyCode === 27) {
        if (box.open) {
          box.open = false;
          var summary = box.querySelector('summary');
          if (summary) summary.focus();
        }
      }
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
