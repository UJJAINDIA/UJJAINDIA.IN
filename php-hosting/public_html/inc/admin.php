<?php
/* Admin session, CSRF protection and page layout. */
require __DIR__ . '/bootstrap.php';

$https = (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off') || ($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https';
session_name('ujj_admin');
session_set_cookie_params(['lifetime' => 0, 'path' => '/admin', 'secure' => $https, 'httponly' => true, 'samesite' => 'Strict']);
ini_set('session.use_strict_mode', '1');
session_start();
header('X-Frame-Options: DENY');
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('Cache-Control: no-store');
header("Content-Security-Policy: default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; frame-ancestors 'none'; form-action 'self'");

const SESSION_HOURS = 8;

function csrf_token(): string { return $_SESSION['csrf'] ??= bin2hex(random_bytes(32)); }
function csrf_field(): string { return '<input type="hidden" name="csrf" value="' . e(csrf_token()) . '">'; }
function check_csrf(): void {
    if ($_SERVER['REQUEST_METHOD'] === 'POST' && !hash_equals(csrf_token(), (string)($_POST['csrf'] ?? ''))) {
        http_response_code(400); exit('Your session expired. Go back, refresh the page and try again.');
    }
}
check_csrf();

function admin_id(): ?int {
    if (empty($_SESSION['admin_id']) || ($_SESSION['at'] ?? 0) < time() - SESSION_HOURS * 3600) return null;
    return (int)$_SESSION['admin_id'];
}
function require_admin(): int {
    $id = admin_id();
    if (!$id) { header('Location: /admin/login.php'); exit; }
    return $id;
}
function redirect(string $to, string $flash = ''): void { if ($flash) $_SESSION['flash'] = $flash; header("Location: $to"); exit; }
function post(string $k, int $max = 100000): string { return mb_substr(trim((string)($_POST[$k] ?? '')), 0, $max); }

function categories(string $type): array { return q('SELECT id, name FROM categories WHERE type = ? ORDER BY name', [$type])->fetchAll(); }

function unique_slug(string $table, string $slug, int $id = 0): string {
    $base = $slug; $n = 2;
    while (q("SELECT id FROM $table WHERE slug = ? AND id <> ?", [$slug, $id])->fetchColumn()) $slug = $base . '-' . $n++;
    return $slug;
}

/** Inline icons (Lucide, ISC licence) so the admin needs no external files. */
function icon(string $n, int $size = 18): string {
    $p = [
        'index' => '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
        'posts' => '<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M10 13h4M10 17h6M8 9h2"/>',
        'projects' => '<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>',
        'categories' => '<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z"/><circle cx="7.5" cy="7.5" r="1.5"/>',
        'media' => '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
        'messages' => '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
        'appearance' => '<circle cx="13.5" cy="6.5" r=".5" fill="currentColor"/><circle cx="17.5" cy="10.5" r=".5" fill="currentColor"/><circle cx="8.5" cy="7.5" r=".5" fill="currentColor"/><circle cx="6.5" cy="12.5" r=".5" fill="currentColor"/><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.93 0 1.65-.75 1.65-1.69 0-.44-.18-.84-.44-1.13-.29-.29-.44-.65-.44-1.13a1.64 1.64 0 0 1 1.67-1.67h2c3.05 0 5.55-2.5 5.55-5.55C21.97 6.01 17.46 2 12 2z"/>',
        'cards' => '<rect x="2" y="5" width="20" height="14" rx="2"/><circle cx="8" cy="11" r="2"/><path d="M5 16c.6-1.4 1.8-2 3-2s2.4.6 3 2M14 10h5M14 14h3"/>',
        'qr' => '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 20h4v-3"/>',
        'copy' => '<rect x="8" y="8" width="14" height="14" rx="2"/><path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"/>',
        'account' => '<circle cx="12" cy="8" r="5"/><path d="M20 21a8 8 0 0 0-16 0"/>',
        'logout' => '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><path d="m16 17 5-5-5-5M21 12H9"/>',
        'external' => '<path d="M15 3h6v6M10 14 21 3M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/>',
        'menu' => '<path d="M4 6h16M4 12h16M4 18h16"/>',
        'plus' => '<path d="M5 12h14M12 5v14"/>',
    ][$n] ?? '';
    return '<svg class="i" width="' . $size . '" height="' . $size . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $p . '</svg>';
}

function head(string $title, string $active = '', bool $nav = true, array $css = []): void {
    $flash = $_SESSION['flash'] ?? ''; unset($_SESSION['flash']);
    $unread = 0; $email = '';
    if ($nav) {
        try {
            $unread = (int)q('SELECT COUNT(*) FROM messages WHERE is_read = 0')->fetchColumn();
            $email = (string)q('SELECT email FROM admins WHERE id = ?', [admin_id() ?? 0])->fetchColumn();
        } catch (Throwable $e) {}
    }
    $groups = ['Overview' => ['index' => 'Dashboard'], 'Content' => ['posts' => 'Blog posts', 'projects' => 'Portfolio', 'categories' => 'Categories', 'media' => 'Images', 'cards' => 'Visiting cards'], 'Inbox' => ['messages' => 'Messages'], 'Settings' => ['appearance' => 'Appearance', 'account' => 'Account']];
    $h = (int)date('G'); $greet = $h < 12 ? 'Good morning' : ($h < 17 ? 'Good afternoon' : 'Good evening');
    ?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><meta name="theme-color" content="#0f1013">
<title><?= e($title) ?> | UJJAINDIA Admin</title><link rel="icon" href="/icon.png"><link rel="stylesheet" href="/admin/assets/admin.css?v=6"><?php foreach ($css as $href): ?><link rel="stylesheet" href="<?= e($href) ?>"><?php endforeach ?></head>
<body class="<?= $nav ? 'has-nav' : 'bare' ?>">
<?php if ($nav): ?>
<aside id="side" class="side" aria-label="Admin">
  <a class="side__brand" href="/admin/"><img src="/brand/logo-light.png" alt="UJJAINDIA" height="34"></a>
  <nav>
  <?php foreach ($groups as $g => $items): ?>
    <p class="side__group"><?= e($g) ?></p>
    <ul><?php foreach ($items as $k => $label): ?><li><a href="/admin/<?= $k === 'index' ? '' : "$k.php" ?>"<?= $active === $k ? ' aria-current="page"' : '' ?>><?= icon($k) ?><span><?= e($label) ?></span><?php if ($k === 'messages' && $unread): ?><b class="badge"><?= $unread ?></b><?php endif ?></a></li><?php endforeach ?></ul>
  <?php endforeach ?>
  </nav>
  <div class="side__foot">
    <a class="side__site" href="/" target="_blank" rel="noopener"><?= icon('external', 16) ?> View website</a>
    <form method="post" action="/admin/logout.php"><?= csrf_field() ?><button class="side__out"><?= icon('logout', 16) ?> Sign out</button></form>
  </div>
</aside>
<div class="scrim" data-scrim></div>
<header class="top">
  <button class="menu-btn" type="button" aria-expanded="false" aria-controls="side" aria-label="Open menu"><?= icon('menu', 20) ?></button>
  <div class="top__hello"><small><?= e($greet) ?></small><span><?= e($title) ?></span></div>
  <a class="top__new" href="/admin/post-edit.php"><?= icon('plus', 16) ?><span>New post</span></a>
  <a class="top__me" href="/admin/account.php" title="<?= e($email) ?>"><?= e(strtoupper(substr($email ?: 'A', 0, 1))) ?></a>
</header>
<?php endif ?>
<main class="main"><?php if ($flash): ?><p class="flash" role="status"><?= e($flash) ?></p><?php endif;
}
function foot(array $js = []): void {
    echo '</main><script src="/admin/assets/admin.js?v=3"></script>';
    foreach ($js as $src) echo '<script src="' . e($src) . '"></script>';
    echo '</body></html>';
}

/** Upload/remove cover for a form; returns the cover id to store. */
function cover_from_form(?int $current): ?int {
    if (!empty($_POST['remove_cover'])) $current = null;
    if (!empty($_FILES['cover']['name'])) $current = save_upload($_FILES['cover'], post('title', 255));
    return $current;
}
function cover_field(?int $id): void {
    $url = media_url($id); ?>
<fieldset class="cover"><legend>Cover image</legend>
<?php if ($url): ?><img src="<?= e($url) ?>" alt="" class="thumb"><label class="check"><input type="checkbox" name="remove_cover" value="1"> Remove this image</label><?php endif ?>
<label>Upload <?= $url ? 'a new' : 'an' ?> image <span class="hint">JPG, PNG, GIF, WebP or AVIF, up to 4 MB</span><input type="file" name="cover" accept="image/jpeg,image/png,image/gif,image/webp,image/avif"></label></fieldset>
<?php }
