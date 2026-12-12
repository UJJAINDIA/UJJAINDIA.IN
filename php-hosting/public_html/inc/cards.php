<?php
/* Digital visiting cards: themes, table, helpers and the shared card markup. */
if (!defined('UJJ')) exit;

/* Keys must match .ct-<key> rules in /card/assets/card.css. sw = swatches shown in the admin picker. */
const CARD_THEMES = [
    'classic'  => ['name' => 'Classic Red',   'note' => 'White card with the UJJAINDIA red.',   'sw' => ['#ffffff', '#d7151f', '#16181d']],
    'midnight' => ['name' => 'Midnight',      'note' => 'Black card with red light.',           'sw' => ['#0f1013', '#ff3b45', '#ffffff']],
    'gold'     => ['name' => 'Black Gold',    'note' => 'Luxury black with gold foil.',         'sw' => ['#111111', '#d4a944', '#f6e7c1']],
    'ocean'    => ['name' => 'Ocean Blue',    'note' => 'Deep navy and sky blue.',              'sw' => ['#0c1f3f', '#2f8cff', '#e8f2ff']],
    'emerald'  => ['name' => 'Emerald',       'note' => 'Forest green and mint.',               'sw' => ['#0d3b2e', '#21b77a', '#e6f7ef']],
    'rose'     => ['name' => 'Rose',          'note' => 'Soft blush with berry pink.',          'sw' => ['#fff1f4', '#d61f72', '#3a1424']],
    'mono'     => ['name' => 'Minimal',       'note' => 'Plain white and black, no colour.',    'sw' => ['#ffffff', '#16181d', '#9a9ca5']],
    'aurora'   => ['name' => 'Aurora',        'note' => 'Purple to teal glow.',                 'sw' => ['#2a1458', '#7b5cff', '#22d3c5']],
];

/* Social profiles a card can link to: key => [label, allowed host suffixes]. */
const CARD_SOCIAL = [
    'linkedin'  => ['LinkedIn',  ['linkedin.com']],
    'instagram' => ['Instagram', ['instagram.com']],
    'facebook'  => ['Facebook',  ['facebook.com', 'fb.com']],
    'x'         => ['X',         ['x.com', 'twitter.com']],
    'youtube'   => ['YouTube',   ['youtube.com', 'youtu.be']],
    'github'    => ['GitHub',    ['github.com']],
];

function ensure_cards_table(): void {
    db()->exec("CREATE TABLE IF NOT EXISTS cards (
  id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  name VARCHAR(120) NOT NULL,
  role VARCHAR(120) NOT NULL DEFAULT '',
  company VARCHAR(120) NOT NULL DEFAULT 'UJJAINDIA',
  photo_id INT UNSIGNED NULL,
  phone VARCHAR(30) NOT NULL DEFAULT '',
  phone2 VARCHAR(30) NOT NULL DEFAULT '',
  whatsapp VARCHAR(30) NOT NULL DEFAULT '',
  email VARCHAR(190) NOT NULL DEFAULT '',
  website VARCHAR(255) NOT NULL DEFAULT '',
  address VARCHAR(300) NOT NULL DEFAULT '',
  bio VARCHAR(500) NOT NULL DEFAULT '',
  social TEXT NULL,
  theme VARCHAR(20) NOT NULL DEFAULT 'classic',
  published TINYINT(1) NOT NULL DEFAULT 1,
  views INT UNSIGNED NOT NULL DEFAULT 0,
  saves INT UNSIGNED NOT NULL DEFAULT 0,
  created_at DATETIME NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
}

/** Digits only, keeping a leading +. */
function clean_phone(string $p): string {
    $p = trim($p);
    $plus = str_starts_with($p, '+');
    $d = preg_replace('/\D+/', '', $p);
    return $d === '' ? '' : ($plus ? '+' : '') . $d;
}
/** Readable Indian-style grouping for +91 numbers, otherwise as typed. */
function pretty_phone(string $p): string {
    if (preg_match('/^\+91(\d{5})(\d{5})$/', $p, $m)) return "+91 $m[1] $m[2]";
    return $p;
}
function wa_number(string $p): string { return ltrim($p, '+'); }

function card_social(array $c): array {
    $s = json_decode((string)($c['social'] ?? ''), true);
    return is_array($s) ? array_intersect_key($s, CARD_SOCIAL) : [];
}

/** Absolute site address for links in QR codes and shares. */
function site_base(): string {
    $u = rtrim(cfg('site_url'), '/');
    if ($u !== '' && !str_contains($u, 'example')) return $u;
    $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
    $host = preg_replace('/[^a-z0-9.:\-]/i', '', $_SERVER['HTTP_HOST'] ?? 'localhost');
    return ($https ? 'https://' : 'http://') . $host;
}
/** When the admin and site run on another address than site_url (testing), use the address in use. */
function card_url(string $slug): string {
    $host = $_SERVER['HTTP_HOST'] ?? '';
    $base = site_base();
    if ($host && !str_contains($base, $host)) {
        $https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off');
        $base = ($https ? 'https://' : 'http://') . preg_replace('/[^a-z0-9.:\-]/i', '', $host);
    }
    return $base . '/card/' . rawurlencode($slug) . '/';
}

function initials(string $name): string {
    $parts = preg_split('/\s+/', trim($name)) ?: [];
    $i = '';
    foreach (array_slice($parts, 0, 2) as $p) $i .= mb_strtoupper(mb_substr($p, 0, 1));
    return $i ?: 'U';
}

/**
 * The 3D visiting card itself (front and back). Used on the public page and as the live preview in the admin.
 * $qrUrl is written to data-qr; JavaScript draws the code.
 */
function card_markup(array $c, string $qrUrl, bool $preview = false): string {
    $photo = media_url($c['photo_id'] ?? null);
    $theme = isset(CARD_THEMES[$c['theme'] ?? '']) ? $c['theme'] : 'classic';
    $p = $preview ? ' data-preview' : '';
    ob_start(); ?>
<div class="vc ct-<?= e($theme) ?>"<?= $p ?> data-vc>
  <div class="vc__inner">
    <div class="vc__face vc__front">
      <span class="vc__shine" aria-hidden="true"></span>
      <span class="vc__deco" aria-hidden="true"></span>
      <div class="vc__top">
        <span class="vc__logo"><img src="/brand/logo.png" alt="" class="vc__logo--light"><img src="/brand/logo-light.png" alt="" class="vc__logo--dark"></span>
        <span class="vc__chip" aria-hidden="true"></span>
      </div>
      <div class="vc__who">
        <span class="vc__avatar" data-vc-avatar><?php if ($photo): ?><img src="<?= e($photo) ?>" alt=""><?php else: ?><b data-vc-initials><?= e(initials($c['name'] ?? '')) ?></b><?php endif ?></span>
        <span class="vc__text">
          <strong class="vc__name" data-vc-name><?= e(($c['name'] ?? '') ?: 'Your name') ?></strong>
          <span class="vc__role" data-vc-role><?= e(trim(($c['role'] ?? '') . (($c['role'] ?? '') && ($c['company'] ?? '') ? ', ' : '') . ($c['company'] ?? ''))) ?></span>
        </span>
      </div>
      <div class="vc__lines">
        <span data-vc-phone><?= e(pretty_phone($c['phone'] ?? '')) ?></span>
        <span data-vc-email><?= e($c['email'] ?? '') ?></span>
      </div>
    </div>
    <div class="vc__face vc__back" aria-hidden="true">
      <span class="vc__deco" aria-hidden="true"></span>
      <div class="vc__qr" data-qr="<?= e($qrUrl) ?>"></div>
      <div class="vc__backtext"><strong>Scan to open my digital card</strong><span><?= e(preg_replace('~^https?://~', '', site_base())) ?></span></div>
    </div>
  </div>
</div>
<?php return (string)ob_get_clean();
}
