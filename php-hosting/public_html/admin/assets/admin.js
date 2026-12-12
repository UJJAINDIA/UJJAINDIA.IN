/* UJJAINDIA admin: small progressive enhancements. Everything works without JavaScript too. */
(function () {
  // Confirm before destructive actions
  document.querySelectorAll('form[data-confirm]').forEach(function (f) {
    f.addEventListener('submit', function (ev) { if (!window.confirm(f.dataset.confirm)) ev.preventDefault(); });
  });

  // Mobile menu
  var btn = document.querySelector('.menu-btn'), side = document.getElementById('side'), scrim = document.querySelector('[data-scrim]');
  function setMenu(open) { btn.setAttribute('aria-expanded', String(open)); side.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); }
  if (btn && side) {
    btn.addEventListener('click', function () { setMenu(btn.getAttribute('aria-expanded') !== 'true'); });
    if (scrim) scrim.addEventListener('click', function () { setMenu(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });
  }

  // Slug preview
  var src = document.querySelector('[data-slug-source]'), slug = document.querySelector('[data-slug]'), prev = document.querySelector('[data-slug-preview]');
  function slugify(s) { return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120); }
  function updSlug() { if (prev) prev.textContent = slugify(slug.value || src.value) || '…'; }
  if (src && slug) { src.addEventListener('input', updSlug); slug.addEventListener('input', updSlug); updSlug(); }

  // Markdown preview tabs
  var md = document.querySelector('[data-md]');
  if (md) {
    var wrap = md.closest('.md'), write = wrap.querySelector('.md__write'), preview = wrap.querySelector('.md__preview');
    wrap.querySelectorAll('[data-tab]').forEach(function (t) {
      t.addEventListener('click', function () {
        var show = t.dataset.tab === 'preview';
        wrap.querySelectorAll('[data-tab]').forEach(function (x) { x.setAttribute('aria-selected', String(x === t)); });
        write.hidden = show; preview.hidden = !show;
        if (show) {
          var html = window.marked ? window.marked.parse(md.value || '') : md.value;
          preview.innerHTML = window.DOMPurify ? window.DOMPurify.sanitize(html) : '';
          if (!md.value.trim()) preview.innerHTML = '<p class="hint">Nothing to preview yet.</p>';
        }
      });
    });
  }

  // SEO counters and search preview
  function counter(name, max) {
    var input = document.querySelector('[name="' + name + '"]'), out = document.querySelector('[data-count="' + name + '"]');
    if (!input || !out) return;
    function upd() { var n = input.value.length; out.textContent = n + ' / ' + max + ' characters'; out.classList.toggle('over', n > max); }
    input.addEventListener('input', upd); upd();
  }
  counter('seo_title', 60); counter('seo_description', 160);
  var st = document.querySelector('[data-serp-title]'), sd = document.querySelector('[data-serp-desc]');
  if (st && sd) {
    var t = document.querySelector('[name="title"]'), ex = document.querySelector('[name="excerpt"]'), seoT = document.querySelector('[name="seo_title"]'), seoD = document.querySelector('[name="seo_description"]');
    var upd = function () { st.textContent = (seoT.value || t.value || 'Post title') + ' | UJJAINDIA'; sd.textContent = seoD.value || ex.value || 'The summary appears here.'; };
    [t, ex, seoT, seoD].forEach(function (el) { el.addEventListener('input', upd); }); upd();
  }

  // Copy image address
  document.querySelectorAll('[data-copy]').forEach(function (i) {
    i.addEventListener('focus', function () { i.select(); if (navigator.clipboard) navigator.clipboard.writeText(i.value).catch(function () {}); });
  });
})();

/* Appearance: suggest a festival greeting when the banner text is empty */
(function () {
  var f = document.getElementById('themeForm'); if (!f) return;
  var t = document.getElementById('bannerText');
  f.addEventListener('change', function (ev) {
    var r = ev.target; if (r.name !== 'theme' || !r.dataset.banner) return;
    if (!t.value.trim()) { t.value = r.dataset.banner; var on = f.querySelector('[name=banner_on]'); if (on) on.checked = true; }
  });
})();
