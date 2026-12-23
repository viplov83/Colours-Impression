(function () {
  'use strict';

  /* ---------- Mobile navigation ---------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  /* ---------- Logo: accept png, jpg, jpeg, webp or svg ---------- */
  var brands = document.querySelectorAll('.brand');
  if (brands.length) {
    var logoFiles = [
      'assets/img/logo.png',
      'assets/img/logo.jpg',
      'assets/img/logo.jpeg',
      'assets/img/logo.webp',
      'assets/img/logo.svg'
    ];
    var tryLogo = function (n) {
      if (n >= logoFiles.length) { return; }
      var probe = new Image();
      probe.onload = function () {
        Array.prototype.forEach.call(brands, function (b) {
          b.style.backgroundImage = 'url("' + logoFiles[n] + '")';
          b.classList.add('has-logo');
        });
      };
      probe.onerror = function () { tryLogo(n + 1); };
      probe.src = logoFiles[n];
    };
    tryLogo(0);
  }

  /* ---------- Banner images: accept jpg, jpeg, png or webp ---------- */
  var EXTS = ['.jpg', '.jpeg', '.png', '.webp'];
  Array.prototype.forEach.call(document.querySelectorAll('.hero-slide img'), function (img) {
    var src = img.getAttribute('src') || '';
    var dot = src.lastIndexOf('.');
    var base = dot > -1 ? src.slice(0, dot) : src;
    var current = dot > -1 ? src.slice(dot).toLowerCase() : '';
    var start = EXTS.indexOf(current);
    var i = start > -1 ? start : 0;

    var tryNext = function () {
      i += 1;
      if (i >= EXTS.length) { img.remove(); return; }
      img.src = base + EXTS[i];
    };

    img.addEventListener('error', tryNext);
    if (img.complete && img.naturalWidth === 0) { tryNext(); }
  });

  /* ---------- Hero banner carousel ---------- */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  if (slides.length > 1) {
    var index = 0;
    var timer = null;

    var show = function (n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) {
        var active = i === index;
        s.classList.toggle('is-active', active);
        s.setAttribute('aria-hidden', active ? 'false' : 'true');
      });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === index);
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    };

    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var start = function () { stop(); timer = setInterval(function () { show(index + 1); }, 6000); };

    dots.forEach(function (d, i) {
      d.addEventListener('click', function () { show(i); start(); });
    });

    var hero = document.querySelector('.hero');
    if (hero) {
      hero.addEventListener('mouseenter', stop);
      hero.addEventListener('mouseleave', start);
      hero.addEventListener('focusin', stop);
      hero.addEventListener('focusout', start);
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { stop(); } else { start(); }
    });

    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!reduce) { start(); }
  }

  /* ---------- Multi-select dropdown ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-multiselect]'), function (root) {
    var button = root.querySelector('.multiselect-toggle');
    var panel = root.querySelector('.multiselect-panel');
    var valueEl = root.querySelector('.multiselect-value');
    var boxes = Array.prototype.slice.call(root.querySelectorAll('input[type="checkbox"]'));
    if (!button || !panel || !valueEl) { return; }

    var placeholder = valueEl.textContent;

    var refresh = function () {
      var picked = boxes.filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
      if (!picked.length) {
        valueEl.textContent = placeholder;
        valueEl.classList.add('is-placeholder');
      } else if (picked.length <= 2) {
        valueEl.textContent = picked.join(', ');
        valueEl.classList.remove('is-placeholder');
      } else {
        valueEl.textContent = picked.length + ' products selected';
        valueEl.classList.remove('is-placeholder');
      }
    };

    var close = function () {
      panel.hidden = true;
      button.setAttribute('aria-expanded', 'false');
    };

    button.addEventListener('click', function () {
      var open = panel.hidden;
      panel.hidden = !open;
      button.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    boxes.forEach(function (b) { b.addEventListener('change', refresh); });

    document.addEventListener('click', function (e) {
      if (!root.contains(e.target)) { close(); }
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); }
    });

    refresh();
  });

  /* ---------- Scroll reveal ---------- */
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Forms ---------- */
  var readForm = function (form) {
    var get = function (name) {
      var el = form.elements[name];
      return el && el.value ? el.value.trim() : '';
    };
    var products = Array.prototype.slice
      .call(form.querySelectorAll('input[name="product"]:checked'))
      .map(function (c) { return c.value; });
    return { get: get, products: products };
  };

  var finish = function (form, text, subject) {
    var wa = document.getElementById('success-wa');
    var mail = document.getElementById('success-mail');
    if (wa) wa.href = 'https://wa.me/919560725999?text=' + encodeURIComponent(text);
    if (mail) mail.href = 'mailto:sales@coloursimpression.in?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(text);

    var success = document.getElementById('form-success');
    if (success) {
      success.classList.add('show');
      success.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
    Array.prototype.forEach.call(form.querySelectorAll('input[type="checkbox"]'), function (b) {
      b.dispatchEvent(new Event('change'));
    });
  };

  var enquiry = document.getElementById('enquiry-form');
  if (enquiry) {
    enquiry.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!enquiry.checkValidity()) { enquiry.reportValidity(); return; }
      var f = readForm(enquiry);
      var text = [
        'New enquiry - Colours Impression',
        '',
        'Name: ' + f.get('name'),
        'Email: ' + f.get('email'),
        'Phone: ' + f.get('phone'),
        'Products: ' + (f.products.length ? f.products.join(', ') : '-'),
        '',
        'Message:',
        f.get('message') || '-'
      ].join('\n');
      finish(enquiry, text, 'Website enquiry - ' + (f.products.length ? f.products.join(', ') : 'Stamping products'));
    });
  }

  var quote = document.getElementById('quote-form');
  if (quote) {
    quote.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!quote.checkValidity()) { quote.reportValidity(); return; }
      var f = readForm(quote);
      var text = [
        'New quote request - Colours Impression',
        '',
        'Products: ' + (f.products.length ? f.products.join(', ') : '-'),
        'Quantity: ' + (f.get('quantity') || '-') + ' pcs',
        'Matter: ' + (f.get('matter') || '-'),
        'State: ' + (f.get('state') || '-'),
        'City: ' + (f.get('city') || '-'),
        'Address: ' + (f.get('address') || '-'),
        'Phone: ' + f.get('phone'),
        'Email: ' + f.get('email')
      ].join('\n');
      finish(quote, text, 'Quote request - ' + (f.products.length ? f.products.join(', ') : 'Stamping products'));
    });
  }
})();
