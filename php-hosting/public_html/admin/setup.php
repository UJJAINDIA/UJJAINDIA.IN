<?php
/* First-time setup: creates the admin account. Works only while no admin exists. */
require __DIR__ . '/../inc/admin.php';
$error = '';
try { $has = (int)q('SELECT COUNT(*) FROM admins')->fetchColumn(); }
catch (Throwable $ex) { error_log('[setup] ' . $ex->getMessage()); $has = -1; }

if ($has === 0 && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $key = post('install_key'); $email = strtolower(post('email', 190)); $pw = (string)($_POST['password'] ?? '');
    if (cfg('install_key') === '' || cfg('install_key') === 'change-this-install-key') $error = 'Set your own install_key in config.php first.';
    elseif (!hash_equals(cfg('install_key'), $key)) $error = 'The install key does not match the one in config.php.';
    elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) $error = 'Enter a valid email address.';
    elseif (mb_strlen($pw) < 10) $error = 'Use a password of at least 10 characters.';
    elseif ($pw !== (string)($_POST['password2'] ?? '')) $error = 'The two passwords do not match.';
    else {
        q('INSERT INTO admins (email, password_hash) VALUES (?, ?)', [$email, password_hash($pw, PASSWORD_DEFAULT)]);
        redirect('/admin/login.php', 'Admin account created. Sign in below.');
    }
}
head('Set up admin', '', false); ?>
<div class="auth-split">
<section class="auth-hero" aria-hidden="true">
  <img src="/brand/logo-light.png" alt="" height="40">
  <div class="auth-hero__art"><span class="c1"></span><span class="c2"></span><span class="c3"></span><span class="ring"></span></div>
  <p class="auth-hero__title">Manage your website content in one place.</p>
  <p class="auth-hero__sub">Blog posts, portfolio projects, images and enquiries from your visitors.</p>
</section>
<div class="auth card">
<h1>Set up the admin panel</h1>
<?php if ($has === -1): ?>
<p class="error">The database connection failed. Check db_host, db_name, db_user and db_pass in config.php, and that you imported database.sql.</p>
<?php elseif ($has > 0): ?>
<p>The admin account already exists. <a href="/admin/login.php">Sign in</a>.</p>
<?php else: ?>
<p>Create the account you will use to manage blog posts, portfolio projects and messages.</p>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post"><?= csrf_field() ?>
<label>Install key <span class="hint">the install_key you wrote in config.php</span><input name="install_key" required autocomplete="off"></label>
<label>Admin email<input type="email" name="email" required value="<?= e($_POST['email'] ?? '') ?>" autocomplete="username"></label>
<label>Password <span class="hint">at least 10 characters</span><input type="password" name="password" required minlength="10" autocomplete="new-password"></label>
<label>Repeat password<input type="password" name="password2" required minlength="10" autocomplete="new-password"></label>
<button class="btn">Create admin account</button></form>
<?php endif ?></div></div>
<?php foot();
