/* Admin: digital visiting cards. Live preview, theme picker, QR download and copy link. */
(function () {
  var C = window.UJJCard; if (!C) return;

  function toast(msg) {
    var t = document.querySelector('.admin-toast');
    if (!t) { t = document.createElement('p'); t.className = 'admin-toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add('show'); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2400);
  }

  document.querySelectorAll('[data-copy-link]').forEach(function (b) {
    b.addEventListener('click', function () {
      C.copy(b.dataset.copyLink).then(function () { toast('Card link copied.'); }, function () { toast(b.dataset.copyLink); });
    });
  });
  document.querySelectorAll('[data-qr-download]').forEach(function (b) {
    b.addEventListener('click', function () {
      var a = document.createElement('a');
      a.href = C.qrPng(b.dataset.qrDownload, 1200);
      a.download = 'card-qr-' + (b.dataset.qrName || 'ujjaindia') + '.png';
      document.body.appendChild(a); a.click(); a.remove();
      toast('QR code downloaded as a PNG for printing.');
    });
  });

  var form = document.querySelector('[data-card-form]'); if (!form) return;
  var card = form.querySelector('[data-vc]');
  function $(s) { return form.querySelector(s); }
  function val(n) { var el = form.elements[n]; return el ? el.value.trim() : ''; }
  function initials(n) { return n.split(/\s+/).filter(Boolean).slice(0, 2).map(function (p) { return p[0].toUpperCase(); }).join('') || 'U'; }
  function prettyPhone(p) {
    var d = p.replace(/[^\d+]/g, ''); var m = d.match(/^\+91(\d{5})(\d{5})$/);
    return m ? '+91 ' + m[1] + ' ' + m[2] : p;
  }

  var hasPhoto = !!card.querySelector('.vc__avatar img');
  function render() {
    card.querySelector('[data-vc-name]').textContent = val('name') || 'Your name';
    var role = val('role'), co = val('company');
    card.querySelector('[data-vc-role]').textContent = role + (role && co ? ', ' : '') + co;
    card.querySelector('[data-vc-phone]').textContent = prettyPhone(val('phone'));
    card.querySelector('[data-vc-email]').textContent = val('email');
    var av = card.querySelector('[data-vc-avatar]');
    if (!hasPhoto) av.innerHTML = '<b data-vc-initials></b>', av.querySelector('b').textContent = initials(val('name'));
  }
  form.addEventListener('input', function (e) { if (e.target.matches('[data-live], [data-slug], [data-slug-source]')) { render(); qrSoon(); } });

  // Theme
  form.querySelectorAll('[data-theme-pick]').forEach(function (r) {
    r.addEventListener('change', function () { card.className = card.className.replace(/\bct-[a-z]+/, 'ct-' + r.value); card.classList.toggle('vc--dark', r.dataset.dark === '1'); });
  });

  // Photo preview (read locally, nothing is uploaded until Save)
  var file = $('[data-photo]');
  if (file) file.addEventListener('change', function () {
    var f = file.files && file.files[0]; if (!f) return;
    if (f.size > 4 * 1024 * 1024) { toast('Photos must be 4 MB or smaller.'); file.value = ''; return; }
    var rd = new FileReader();
    rd.onload = function () { var av = card.querySelector('[data-vc-avatar]'); av.innerHTML = '<img alt="">'; av.querySelector('img').src = rd.result; hasPhoto = true; };
    rd.readAsDataURL(f);
  });
  var rm = $('[data-remove-photo]');
  if (rm) rm.addEventListener('change', function () { hasPhoto = !rm.checked; if (rm.checked) render(); else location.reload(); });

  // WhatsApp same as mobile
  var same = $('[data-wa-same]'), other = $('[data-wa-other]');
  if (same && other) same.addEventListener('change', function () { other.hidden = same.checked; if (!same.checked) other.querySelector('input').focus(); });

  // QR follows the card address
  var t;
  function slugify(s) { return s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 120); }
  function qrSoon() { clearTimeout(t); t = setTimeout(function () {
    var s = slugify(val('slug') || val('name')) || 'preview';
    C.qr(card.querySelector('[data-qr]'), form.dataset.base + s + '/');
  }, 250); }

  // Flip preview
  var fb = $('[data-preview-flip]');
  if (fb) fb.addEventListener('click', function () {
    var on = !card.classList.contains('is-flipped');
    card.classList.toggle('is-flipped', on);
    fb.querySelector('span').textContent = on ? 'Show front' : 'Show back (QR code)';
  });
  C.tilt(card);
  render();
})();
