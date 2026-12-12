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

function head(string $title, string $active = '', bool $nav = true): void {
    $flash = $_SESSION['flash'] ?? ''; unset($_SESSION['flash']);
    $unread = 0;
    if ($nav) { try { $unread = (int)q('SELECT COUNT(*) FROM messages WHERE is_read = 0')->fetchColumn(); } catch (Throwable $e) {} }
    $items = ['index' => 'Dashboard', 'posts' => 'Blog posts', 'projects' => 'Portfolio', 'categories' => 'Categories', 'media' => 'Images', 'messages' => 'Messages', 'account' => 'Account'];
    ?><!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">
<title><?= e($title) ?> | UJJAINDIA Admin</title><link rel="icon" href="/icon.png"><link rel="stylesheet" href="/admin/assets/admin.css"></head>
<body class="<?= $nav ? 'has-nav' : 'bare' ?>">
<?php if ($nav): ?>
<header class="top"><a class="brand" href="/admin/"><img src="/brand/logo.png" alt="UJJAINDIA" height="34"></a>
<button class="menu-btn" type="button" aria-expanded="false" aria-controls="side">Menu</button>
<a class="view-site" href="/" target="_blank" rel="noopener">View website</a></header>
<nav id="side" class="side" aria-label="Admin"><ul>
<?php foreach ($items as $k => $label): ?><li><a href="/admin/<?= $k === 'index' ? '' : "$k.php" ?>"<?= $active === $k ? ' aria-current="page"' : '' ?>><?= e($label) ?><?php if ($k === 'messages' && $unread): ?> <span class="badge"><?= $unread ?></span><?php endif ?></a></li><?php endforeach ?>
</ul><form method="post" action="/admin/logout.php"><?= csrf_field() ?><button class="link">Sign out</button></form></nav>
<?php endif ?>
<main class="main"><?php if ($flash): ?><p class="flash" role="status"><?= e($flash) ?></p><?php endif;
}
function foot(): void { echo '</main><script src="/admin/assets/admin.js"></script></body></html>'; }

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
