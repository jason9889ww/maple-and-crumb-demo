/* Maple & Crumb — site behaviour
   1. mobile nav      2. sticky header shadow    3. scroll reveal
   4. footer year     5. contact form validation + demo submit
   No dependencies, no build step. */

(function () {
  'use strict';

  /* 1 · Mobile nav ------------------------------------------------------- */
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });

    // close after tapping a link
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });

    // close on Escape
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && nav.classList.contains('is-open')) {
        nav.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.focus();
      }
    });
  }

  /* 2 · Sticky header shadow -------------------------------------------- */
  var header = document.querySelector('.header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* 3 · Scroll reveal ---------------------------------------------------- */
  var revealables = document.querySelectorAll('.reveal');
  if (revealables.length) {
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });

      revealables.forEach(function (el) { io.observe(el); });
    } else {
      revealables.forEach(function (el) { el.classList.add('is-visible'); });
    }
  }

  /* 4 · Footer year ------------------------------------------------------ */
  var year = document.getElementById('year');
  if (year) { year.textContent = new Date().getFullYear(); }

  /* 5 · Contact form ----------------------------------------------------- */
  var form = document.getElementById('order-form');
  if (!form) { return; }

  var card = form.closest('.form-card');

  // orders need at least 5 days' notice — block earlier dates in the picker
  var dateInput = form.querySelector('#date');
  if (dateInput) {
    var min = new Date();
    min.setDate(min.getDate() + 5);
    dateInput.min = min.toISOString().split('T')[0];
  }

  var messages = {
    name:    'Please tell us your name.',
    email:   'Please enter a valid email address.',
    flavour: 'Please choose a cake style.',
    details: 'A sentence or two about your cake helps us quote accurately.'
  };

  function fieldOf(input) { return input.closest('.field') || input.parentNode; }

  function validate(input) {
    var wrap = fieldOf(input);
    var valid = input.checkValidity() && input.value.trim() !== '';
    wrap.classList.toggle('is-invalid', !valid);

    var slot = wrap.querySelector('.error');
    if (slot && !valid) {
      slot.textContent = messages[input.id] || 'This field is required.';
    }
    return valid;
  }

  var required = form.querySelectorAll('[required]');

  required.forEach(function (input) {
    input.addEventListener('blur', function () { validate(input); });
    input.addEventListener('input', function () {
      if (fieldOf(input).classList.contains('is-invalid')) { validate(input); }
    });
  });

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var firstBad = null;
    required.forEach(function (input) {
      if (!validate(input) && !firstBad) { firstBad = input; }
    });

    if (firstBad) {
      firstBad.focus();
      firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    /* ---------------------------------------------------------------------
       DEMO ONLY: this shows the success state without a server.
       To go live, pick one of these — no other code changes needed:

       a) Formspree — set the form's action and method, then delete this
          handler's success block:
            <form action="https://formspree.io/f/YOUR_ID" method="POST">

       b) Netlify Forms — add `netlify` to the <form> tag and deploy to
          Netlify; submissions land in the site dashboard.

       c) Your own endpoint — replace the block below with:
            fetch('/api/order', { method: 'POST', body: new FormData(form) })
       ------------------------------------------------------------------ */
    var name = (form.querySelector('#name') || {}).value || '';
    var who = document.getElementById('sent-name');
    if (who) { who.textContent = name.trim().split(' ')[0] || 'there'; }

    if (card) {
      card.classList.add('is-sent');
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      var heading = card.querySelector('.form-success h2');
      if (heading) { heading.setAttribute('tabindex', '-1'); heading.focus(); }
    }
  });
})();
