(function () {
  'use strict';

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

  /* Real logo image: swap in when assets/img/logo.png is available */
  var brands = document.querySelectorAll('.brand');
  if (brands.length) {
    var probe = new Image();
    probe.onload = function () {
      brands.forEach(function (b) { b.classList.add('has-logo'); });
    };
    probe.src = 'assets/img/logo.png';
  }

  /* Hero banner carousel */
  var slides = Array.prototype.slice.call(document.querySelectorAll('.hero-slide'));
  var dots = Array.prototype.slice.call(document.querySelectorAll('.hero-dot'));
  if (slides.length > 1) {
    var index = 0;
    var timer = null;

    var show = function (n) {
      index = (n + slides.length) % slides.length;
      slides.forEach(function (s, i) { s.classList.toggle('is-active', i === index); });
      dots.forEach(function (d, i) {
        d.classList.toggle('is-active', i === index);
        d.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
    };

    var stop = function () { if (timer) { clearInterval(timer); timer = null; } };
    var start = function () { stop(); timer = setInterval(function () { show(index + 1); }, 5000); };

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

  /* Drop banner images that fail to load so the branded fallback shows */
  Array.prototype.forEach.call(document.querySelectorAll('.hero-slide img'), function (img) {
    img.addEventListener('error', function () { img.remove(); });
    if (img.complete && img.naturalWidth === 0) { img.remove(); }
  });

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

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  var form = document.getElementById('enquiry-form');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }

      var get = function (name) {
        var el = form.elements[name];
        return el && el.value ? el.value.trim() : '';
      };

      var lines = [
        'New enquiry - Colours Impression',
        '',
        'Name: ' + get('name'),
        'Company: ' + (get('company') || '-'),
        'Phone: ' + get('phone'),
        'Email: ' + get('email'),
        'Product: ' + (get('product') || '-'),
        'Quantity: ' + (get('quantity') || '-'),
        '',
        'Requirements:',
        get('message') || '-'
      ];
      var text = lines.join('\n');
      var subject = 'Website enquiry - ' + (get('product') || 'Stamping products');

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
    });
  }
})();
