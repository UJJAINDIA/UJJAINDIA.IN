<?php
require __DIR__ . '/../inc/admin.php';
if (admin_id()) redirect('/admin/');
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $ip = client_ip();
    try {
        q('DELETE FROM login_attempts WHERE attempted_at < (NOW() - INTERVAL 1 DAY)');
        $tries = (int)q('SELECT COUNT(*) FROM login_attempts WHERE ip = ? AND attempted_at > (NOW() - INTERVAL 15 MINUTE)', [$ip])->fetchColumn();
        if ($tries >= 5) {
            $error = 'Too many attempts. Wait 15 minutes and try again.';
        } else {
            $a = q('SELECT id, password_hash FROM admins WHERE email = ?', [strtolower(post('email', 190))])->fetch();
            if ($a && password_verify((string)($_POST['password'] ?? ''), $a['password_hash'])) {
                session_regenerate_id(true);
                $_SESSION['admin_id'] = (int)$a['id']; $_SESSION['at'] = time(); unset($_SESSION['csrf']);
                if (password_needs_rehash($a['password_hash'], PASSWORD_DEFAULT)) q('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash($_POST['password'], PASSWORD_DEFAULT), $a['id']]);
                q('UPDATE admins SET last_login_at = NOW() WHERE id = ?', [$a['id']]);
                q('DELETE FROM login_attempts WHERE ip = ?', [$ip]);
                redirect('/admin/');
            }
            q('INSERT INTO login_attempts (ip) VALUES (?)', [$ip]);
            $error = 'The email or password is wrong.';
        }
    } catch (Throwable $ex) { error_log('[login] ' . $ex->getMessage()); $error = 'The database is not reachable. Check config.php.'; }
}
head('Sign in', '', false); ?>
<div class="auth-split">
<section class="auth-hero" aria-hidden="true">
  <img src="/brand/logo-light.png" alt="" height="40">
  <div class="auth-hero__art"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="ring"></span></div>
  <p class="auth-hero__title">Manage your website content in one place.</p>
  <p class="auth-hero__sub">Blog posts, portfolio projects, images and enquiries from your visitors.</p>
</section>
<div class="auth card">
<h1>Sign in to the admin panel</h1>
<?php if (!empty($_SESSION['flash'])): ?><p class="flash"><?= e($_SESSION['flash']) ?></p><?php unset($_SESSION['flash']); endif ?>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post"><?= csrf_field() ?>
<label>Email<input type="email" name="email" required autofocus value="<?= e($_POST['email'] ?? '') ?>" autocomplete="username"></label>
<label>Password<input type="password" name="password" required autocomplete="current-password"></label>
<button class="btn">Sign in</button></form>
<p class="hint">First time here? Go to <a href="/admin/setup.php">setup</a>.</p></div></div>
<?php foot();
