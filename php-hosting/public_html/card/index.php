<?php
/* Public digital visiting card: /card/<name>/ (or /card/?u=<name> where URL rewriting is off). */
require __DIR__ . '/../inc/bootstrap.php';
require __DIR__ . '/../inc/cards.php';

header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: strict-origin-when-cross-origin');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self'; script-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'");

$slug = strtolower((string)($_GET['u'] ?? ''));
$c = null;
if (preg_match('/^[a-z0-9-]{1,120}$/', $slug)) {
    try {
        ensure_cards_table();
        $c = q('SELECT * FROM cards WHERE slug = ? AND published = 1', [$slug])->fetch() ?: null;
    } catch (Throwable $ex) { $c = null; }
}

if (!$c) {
    http_response_code(404);
    header('Cache-Control: no-store'); ?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Card not found | UJJAINDIA</title><link rel="stylesheet" href="/card/assets/card.css?v=2"></head>
<body class="cp ct-classic"><main class="cp__wrap cp__missing"><img src="/brand/logo.png" alt="UJJAINDIA" width="180"><h1>This card is not available</h1><p>The link may be mistyped, or the card was removed.</p><a class="cp__btn cp__btn--primary" href="/">Go to the UJJAINDIA website</a></main></body></html>
<?php exit;
}

/* Count a view (not for link-preview bots). */
if (!preg_match('/bot|crawl|spider|preview|facebookexternalhit|whatsapp|slack|telegram/i', $_SERVER['HTTP_USER_AGENT'] ?? '')) {
    try { q('UPDATE cards SET views = views + 1 WHERE id = ?', [$c['id']]); } catch (Throwable $ex) {}
}
header('Cache-Control: no-cache');

$url = card_url($c['slug']);
$photo = media_url($c['photo_id']);
$social = card_social($c);
$headline = trim($c['role'] . ($c['role'] && $c['company'] ? ' at ' : '') . $c['company']);
$desc = $c['bio'] ?: ($headline ? "$headline. Save my contact, call or message me on WhatsApp." : 'Save my contact, call or message me on WhatsApp.');
$vcf = '/card/vcf.php?u=' . rawurlencode($c['slug']);
$waText = rawurlencode("Hello {$c['name']}, I found your digital card.");

$ic = [
  'phone' => '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
  'whatsapp' => '<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/><path d="M9.5 9.5c0 2.8 2.2 5 5 5l1-1.2-1.8-.9-.8.8a3.6 3.6 0 0 1-2.1-2.1l.8-.8-.9-1.8z"/>',
  'mail' => '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
  'globe' => '<circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20M2 12h20"/>',
  'pin' => '<path d="M20 10c0 4.99-5.54 10.19-7.4 11.8a1 1 0 0 1-1.2 0C9.54 20.19 4 14.99 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>',
  'save' => '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M19 8v6M22 11h-6"/>',
  'share' => '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.59 13.51 6.83 3.98M15.41 6.51l-6.82 3.98"/>',
  'flip' => '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
  'qr' => '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
  'linkedin' => '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z"/><circle cx="4" cy="4" r="2"/>',
  'instagram' => '<rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37zM17.5 6.5h.01"/>',
  'facebook' => '<path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>',
  'x' => '<path d="M4 4l16 16M20 4 4 20"/>',
  'youtube' => '<path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17"/><path d="m10 15 5-3-5-3z"/>',
  'github' => '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/>',
];
$svg = fn(string $n, int $s = 20) => '<svg width="' . $s . '" height="' . $s . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $ic[$n] . '</svg>';

$actions = [];
if ($c['phone']) $actions[] = ['tel:' . $c['phone'], 'phone', 'Call'];
if ($c['whatsapp']) $actions[] = ['https://wa.me/' . wa_number($c['whatsapp']) . '?text=' . $waText, 'whatsapp', 'WhatsApp'];
if ($c['email']) $actions[] = ['mailto:' . $c['email'], 'mail', 'Email'];
if ($c['website']) $actions[] = [$c['website'], 'globe', 'Website'];
$theme = card_theme((string)$c['theme']);
?><!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title><?= e($c['name']) ?><?= $headline ? ' | ' . e($headline) : '' ?></title>
<meta name="description" content="<?= e($desc) ?>">
<link rel="canonical" href="<?= e($url) ?>">
<meta property="og:type" content="profile">
<meta property="og:title" content="<?= e($c['name'] . ($headline ? " | $headline" : '')) ?>">
<meta property="og:description" content="<?= e($desc) ?>">
<meta property="og:url" content="<?= e($url) ?>">
<meta property="og:image" content="<?= e(site_base() . ($photo ?: '/brand/icon-512.png')) ?>">
<meta name="twitter:card" content="summary">
<meta name="theme-color" content="<?= e(CARD_THEMES[$theme]['sw'][0]) ?>">
<link rel="icon" href="/icon.png">
<link rel="preload" href="/card/assets/fonts/sora.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/card/assets/card.css?v=2">
<script type="application/ld+json"><?= json_encode(array_filter([
    '@context' => 'https://schema.org', '@type' => 'Person', 'name' => $c['name'], 'jobTitle' => $c['role'] ?: null,
    'worksFor' => $c['company'] ? ['@type' => 'Organization', 'name' => $c['company']] : null,
    'telephone' => $c['phone'] ?: null, 'email' => $c['email'] ?: null, 'url' => $url,
    'image' => $photo ? site_base() . $photo : null, 'sameAs' => array_values($social) ?: null,
]), JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_HEX_TAG) ?></script>
</head>
<body class="cp ct-<?= e($theme) ?><?= card_dark($theme) ? ' cp--dark' : '' ?>">
<span class="cp__glow" aria-hidden="true"></span>
<main class="cp__wrap">
  <h1 class="sr-only"><?= e($c['name']) ?><?= $headline ? ', ' . e($headline) : '' ?></h1>
  <div class="cp__stage">
    <?= card_markup($c, $url) ?>
    <button type="button" class="cp__flip" data-flip aria-pressed="false"><?= $svg('flip', 16) ?><span>Show QR code</span></button>
  </div>

  <section class="cp__panel" aria-label="Contact">
    <?php if ($actions): ?>
    <ul class="cp__actions">
      <?php foreach ($actions as [$href, $icon, $label]): ?>
      <li><a href="<?= e($href) ?>"<?= str_starts_with($href, 'http') ? ' target="_blank" rel="noopener"' : '' ?> class="cp__act cp__act--<?= $icon ?>"><span class="cp__acti"><?= $svg($icon, 22) ?></span><span><?= e($label) ?></span></a></li>
      <?php endforeach ?>
    </ul>
    <?php endif ?>
    <div class="cp__main-actions">
      <a class="cp__btn cp__btn--primary" href="<?= e($vcf) ?>" data-save><?= $svg('save') ?> Save contact</a>
      <button type="button" class="cp__btn" data-share data-url="<?= e($url) ?>" data-title="<?= e($c['name']) ?>"><?= $svg('share') ?> <span>Share</span></button>
    </div>

    <?php if ($c['bio']): ?><p class="cp__bio"><?= nl2br(e($c['bio'])) ?></p><?php endif ?>

    <dl class="cp__list">
      <?php if ($c['phone']): ?><div><dt><?= $svg('phone', 18) ?><span>Mobile</span></dt><dd><a href="tel:<?= e($c['phone']) ?>"><?= e(pretty_phone($c['phone'])) ?></a></dd></div><?php endif ?>
      <?php if ($c['phone2']): ?><div><dt><?= $svg('phone', 18) ?><span>Office</span></dt><dd><a href="tel:<?= e($c['phone2']) ?>"><?= e(pretty_phone($c['phone2'])) ?></a></dd></div><?php endif ?>
      <?php if ($c['email']): ?><div><dt><?= $svg('mail', 18) ?><span>Email</span></dt><dd><a href="mailto:<?= e($c['email']) ?>"><?= e($c['email']) ?></a></dd></div><?php endif ?>
      <?php if ($c['website']): ?><div><dt><?= $svg('globe', 18) ?><span>Website</span></dt><dd><a href="<?= e($c['website']) ?>" target="_blank" rel="noopener"><?= e(preg_replace('~^https?://(www\.)?~', '', rtrim($c['website'], '/'))) ?></a></dd></div><?php endif ?>
      <?php if ($c['address']): ?><div><dt><?= $svg('pin', 18) ?><span>Address</span></dt><dd><?= e($c['address']) ?></dd></div><?php endif ?>
    </dl>

    <?php if ($social): ?>
    <ul class="cp__social" aria-label="Social profiles">
      <?php foreach ($social as $k => $href): ?><li><a href="<?= e($href) ?>" target="_blank" rel="noopener me" aria-label="<?= e(CARD_SOCIAL[$k][0]) ?>"><?= $svg($k, 20) ?></a></li><?php endforeach ?>
    </ul>
    <?php endif ?>
  </section>

  <footer class="cp__foot">
    <a href="/"><img src="/brand/logo.png" alt="UJJAINDIA" class="cp__flogo cp__flogo--light" height="24"><img src="/brand/logo-light.png" alt="UJJAINDIA" class="cp__flogo cp__flogo--dark" height="24"></a>
    <p>Want a digital card for your team? <a href="/contact/">Talk to UJJAINDIA</a></p>
  </footer>
</main>
<p class="cp__toast" role="status" aria-live="polite" data-toast></p>
<script src="/card/assets/qrcode.js"></script>
<script src="/card/assets/card.js?v=1"></script>
</body>
</html>
