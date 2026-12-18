// Small progressive enhancements only. The page works without this file.
(function () {
  document.documentElement.classList.add('js');

  // year in footer
  var y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();

  // mobile menu
  var toggle = document.querySelector('.nav__toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) { links.classList.remove('open'); toggle.setAttribute('aria-expanded', 'false'); }
    });
  }

  // reveal on scroll
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var targets = document.querySelectorAll('.head, .pain, .step, .niche, .res, .family, .community, details');
  if (!reduce && 'IntersectionObserver' in window) {
    var revealer = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); revealer.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (t) { t.classList.add('reveal'); revealer.observe(t); });
  }

  // forms via Web3Forms (fall back to a normal POST without JS)
  function wire(form, okText) {
    if (!form || !window.fetch) return;
    var status = form.querySelector('.form__status');
    var btn = form.querySelector('button[type="submit"]');
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (form.botcheck && form.botcheck.checked) return;
      btn.disabled = true; status.className = 'form__status'; status.textContent = 'Sending…';
      fetch(form.action, { method: 'POST', headers: { 'Accept': 'application/json' }, body: new FormData(form) })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (data && data.success) { form.reset(); status.className = 'form__status ok'; status.textContent = okText; }
          else { throw new Error(data && data.message || 'Something went wrong'); }
        })
        .catch(function () {
          status.className = 'form__status err';
          status.textContent = 'Sorry, that did not send. Please email wasifshehzad063@gmail.com instead.';
        })
        .finally(function () { btn.disabled = false; });
    });
  }
  wire(document.getElementById('audit-form'), 'Thanks! Your application is in. I will reply within two working days.');
  wire(document.getElementById('join-form'), 'You are on the list. I will email you when the community opens.');
})();

// phones: show the sticky audit button after the hero, hide it at the form
(function () {
  var bar = document.getElementById('mbar');
  var hero = document.querySelector('.hero');
  var audit = document.getElementById('audit');
  if (!bar || !hero || !audit || !('IntersectionObserver' in window)) return;
  var heroIn = true, auditIn = false;
  function set() {
    var on = !heroIn && !auditIn;
    bar.classList.toggle('show', on);
    bar.setAttribute('aria-hidden', on ? 'false' : 'true');
    bar.tabIndex = on ? 0 : -1;
  }
  var barWatch = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.target === hero) heroIn = e.isIntersecting; else auditIn = e.isIntersecting; });
    set();
  });
  barWatch.observe(hero); barWatch.observe(audit);
})();
