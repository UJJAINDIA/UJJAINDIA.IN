/* UJJAINDIA digital visiting card: QR code, 3D tilt and flip, share. Used by the public card page and the admin preview. */
(function () {
  var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** Draws a QR code for `text` into `el` as SVG. Returns the qrcode object or null. */
  function qr(el, text) {
    if (!el || !window.qrcode || !text) return null;
    var q = window.qrcode(0, 'M'); q.addData(text, 'Byte'); q.make();
    var n = q.getModuleCount(), d = '';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) d += 'M' + c + ' ' + r + 'h1v1h-1z';
    el.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + n + ' ' + n + '" shape-rendering="crispEdges" role="img" aria-label="QR code"><path fill="#111" d="' + d + '"/></svg>';
    return q;
  }

  /** A printable PNG of the QR code with a white margin, as a data URL. */
  function qrPng(text, px) {
    var q = window.qrcode(0, 'M'); q.addData(text, 'Byte'); q.make();
    var n = q.getModuleCount(), m = 4, s = Math.max(4, Math.floor((px || 1024) / (n + m * 2)));
    var cv = document.createElement('canvas'); cv.width = cv.height = (n + m * 2) * s;
    var x = cv.getContext('2d'); x.fillStyle = '#fff'; x.fillRect(0, 0, cv.width, cv.height); x.fillStyle = '#111';
    for (var r = 0; r < n; r++) for (var c = 0; c < n; c++) if (q.isDark(r, c)) x.fillRect((c + m) * s, (r + m) * s, s, s);
    return cv.toDataURL('image/png');
  }

  function tilt(card) {
    if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    card.addEventListener('pointermove', function (e) {
      var b = card.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      card.classList.add('is-tilting');
      card.style.setProperty('--ry', ((x - .5) * 18).toFixed(2) + 'deg');
      card.style.setProperty('--rx', ((.5 - y) * 14).toFixed(2) + 'deg');
      card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
      card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    });
    card.addEventListener('pointerleave', function () {
      card.classList.remove('is-tilting');
      ['--rx', '--ry'].forEach(function (p) { card.style.setProperty(p, '0deg'); });
    });
  }

  function flip(card, btn) {
    function set(on) {
      card.classList.toggle('is-flipped', on);
      if (btn) { btn.setAttribute('aria-pressed', String(on)); var s = btn.querySelector('span'); if (s) s.textContent = on ? 'Show card front' : 'Show QR code'; }
      card.querySelector('.vc__back').setAttribute('aria-hidden', String(!on));
      card.querySelector('.vc__front').setAttribute('aria-hidden', String(on));
    }
    if (btn) btn.addEventListener('click', function () { set(!card.classList.contains('is-flipped')); });
    card.addEventListener('click', function (e) { if (!card.hasAttribute('data-preview') || e.target.closest('a')) return; set(!card.classList.contains('is-flipped')); });
    return set;
  }

  function toast(msg) {
    var t = document.querySelector('[data-toast]'); if (!t) return;
    t.textContent = msg; t.classList.add('show');
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove('show'); }, 2600);
  }

  function copy(text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise(function (ok, fail) {
      var a = document.createElement('textarea'); a.value = text; a.setAttribute('readonly', ''); a.style.position = 'fixed'; a.style.opacity = '0';
      document.body.appendChild(a); a.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); } finally { a.remove(); }
    });
  }

  window.UJJCard = { qr: qr, qrPng: qrPng, tilt: tilt, flip: flip, copy: copy, toast: toast };

  // Public page wiring
  document.querySelectorAll('[data-vc]').forEach(function (card) {
    qr(card.querySelector('[data-qr]'), card.querySelector('[data-qr]').dataset.qr);
    tilt(card);
    if (!card.hasAttribute('data-preview')) flip(card, document.querySelector('[data-flip]'));
  });

  var share = document.querySelector('[data-share]');
  if (share) share.addEventListener('click', function () {
    var url = share.dataset.url, title = share.dataset.title;
    if (navigator.share) { navigator.share({ title: title, text: title + ' – digital visiting card', url: url }).catch(function () {}); return; }
    copy(url).then(function () { toast('Card link copied. Paste it anywhere to share.'); }, function () { toast(url); });
  });
  var save = document.querySelector('[data-save]');
  if (save) save.addEventListener('click', function () { setTimeout(function () { toast('Contact file downloaded. Open it to add to your phone.'); }, 400); });
})();
