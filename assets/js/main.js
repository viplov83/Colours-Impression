(function () {
  'use strict';

  /* ============================================================
     Web3Forms access keys
     ============================================================ */
  var WEB3FORMS_KEYS = {
    'enquiry-form': 'c772a0c1-a7ea-4b14-96f9-b74ca1292ab1',
    'quote-form': 'be711407-8962-4d2b-97a3-d9a60f83467c'
  };

  var WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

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
  var getErrorBox = function (form) {
    var box = form.querySelector('.form-error');
    if (!box) {
      box = document.createElement('div');
      box.className = 'form-error';
      box.setAttribute('role', 'alert');
      box.style.cssText = 'display:none;background:#FDF2F2;border:1px solid #F3C2C2;' +
        'border-radius:14px;padding:16px 18px;color:#9B1C1C;font-size:.92rem;margin-bottom:16px;';
      form.insertBefore(box, form.firstChild);
    }
    return box;
  };

  var showError = function (form, message) {
    var box = getErrorBox(form);
    box.textContent = message;
    box.style.display = 'block';
    box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  var clearError = function (form) {
    var box = form.querySelector('.form-error');
    if (box) { box.style.display = 'none'; box.textContent = ''; }
  };

  var buildSummary = function (form) {
    var val = function (name) {
      var el = form.elements[name];
      return el && el.value ? el.value.trim() : '';
    };
    var products = Array.prototype.slice
      .call(form.querySelectorAll('input[name="product"]:checked'))
      .map(function (c) { return c.value; });

    if (form.id === 'quote-form') {
      return [
        'New quote request - Colours Impression',
        '',
        'Products: ' + (products.length ? products.join(', ') : '-'),
        'Quantity: ' + (val('quantity') || '-') + ' pcs',
        'Matter: ' + (val('matter') || '-'),
        'State: ' + (val('state') || '-'),
        'City: ' + (val('city') || '-'),
        'Address: ' + (val('address') || '-'),
        'Phone: ' + val('phone'),
        'Email: ' + val('email')
      ].join('\n');
    }

    return [
      'New enquiry - Colours Impression',
      '',
      'Name: ' + val('name'),
      'Email: ' + val('email'),
      'Phone: ' + val('phone'),
      'Products: ' + (products.length ? products.join(', ') : '-'),
      '',
      'Message:',
      val('message') || '-'
    ].join('\n');
  };

  var handleForm = function (form, subject) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearError(form);

      if (!form.checkValidity()) { form.reportValidity(); return; }

      var key = WEB3FORMS_KEYS[form.id];
      if (!key) {
        showError(form, 'This form is not configured yet. Please call 9711450039 or WhatsApp 9560725999.');
        return;
      }

      var data = new FormData(form);

      var products = data.getAll('product');
      data.delete('product');
      if (products.length) { data.append('Products', products.join(', ')); }

      data.append('access_key', key);
      data.append('subject', subject);
      data.append('from_name', 'Colours Impression Website');
      data.append('replyto', (form.elements.email && form.elements.email.value) || '');

      var button = form.querySelector('button[type="submit"]');
      var label = button ? button.textContent : '';
      if (button) { button.disabled = true; button.textContent = 'Sending...'; }

      fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: data
      })
        .then(function (res) { return res.json(); })
        .then(function (res) {
          if (!res.success) {
            throw new Error(res.message || 'The message could not be sent.');
          }

          var success = document.getElementById('form-success');
          if (success) {
            success.classList.add('show');
            success.scrollIntoView({ behavior: 'smooth', block: 'center' });
          }

          form.reset();
          Array.prototype.forEach.call(form.querySelectorAll('input[type="checkbox"]'), function (b) {
            b.dispatchEvent(new Event('change'));
          });
        })
        .catch(function (err) {
          showError(form, 'Sorry, your message could not be sent (' + err.message +
            '). Please call 9711450039 or WhatsApp 9560725999.');
        })
        .then(function () {
          if (button) { button.disabled = false; button.textContent = label; }
        });
    });
  };

  var enquiry = document.getElementById('enquiry-form');
  if (enquiry) { handleForm(enquiry, 'New website enquiry - Colours Impression'); }

  var quote = document.getElementById('quote-form');
  if (quote) { handleForm(quote, 'New quote request - Colours Impression'); }
})();
