<?php
require __DIR__ . '/../inc/admin.php';
$aid = require_admin();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $a = q('SELECT password_hash FROM admins WHERE id = ?', [$aid])->fetch();
    $new = (string)($_POST['new'] ?? '');
    $email = strtolower(post('email', 190));
    if (!$a || !password_verify((string)($_POST['current'] ?? ''), $a['password_hash'])) $error = 'Your current password is wrong.';
    elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) $error = 'Enter a valid email address.';
    elseif ($new !== '' && mb_strlen($new) < 10) $error = 'Use a new password of at least 10 characters.';
    elseif ($new !== (string)($_POST['new2'] ?? '')) $error = 'The two new passwords do not match.';
    else {
        q('UPDATE admins SET email = ? WHERE id = ?', [$email, $aid]);
        if ($new !== '') q('UPDATE admins SET password_hash = ? WHERE id = ?', [password_hash($new, PASSWORD_DEFAULT), $aid]);
        session_regenerate_id(true);
        redirect('/admin/account.php', 'Account updated.');
    }
}
$me = q('SELECT email, last_login_at FROM admins WHERE id = ?', [$aid])->fetch();
head('Account', 'account'); ?>
<div class="page-head"><h1>Account</h1></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post" class="card narrow"><?= csrf_field() ?>
<label>Admin email<input type="email" name="email" required value="<?= e($me['email']) ?>" autocomplete="username"></label>
<label>New password <span class="hint">leave empty to keep your current one</span><input type="password" name="new" minlength="10" autocomplete="new-password"></label>
<label>Repeat new password<input type="password" name="new2" minlength="10" autocomplete="new-password"></label>
<label>Current password <span class="hint">needed to save changes</span><input type="password" name="current" required autocomplete="current-password"></label>
<button class="btn">Save changes</button></form>
<p class="hint">Forgot your password? See “Reset the admin password” in INSTALL.txt.</p>
<?php foot();
