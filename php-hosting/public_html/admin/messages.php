<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    if (($_POST['do'] ?? '') === 'delete') { q('DELETE FROM messages WHERE id = ?', [$id]); redirect('/admin/messages.php', 'Message deleted.'); }
    if (($_POST['do'] ?? '') === 'unread') { q('UPDATE messages SET is_read = 0 WHERE id = ?', [$id]); redirect('/admin/messages.php', 'Marked as unread.'); }
}
$id = (int)($_GET['id'] ?? 0);
if ($id) {
    $m = q('SELECT * FROM messages WHERE id = ?', [$id])->fetch();
    if (!$m) redirect('/admin/messages.php', 'That message no longer exists.');
    q('UPDATE messages SET is_read = 1 WHERE id = ?', [$id]);
    head('Message from ' . $m['name'], 'messages'); ?>
<div class="page-head"><h1>Message from <?= e($m['name']) ?></h1><a href="/admin/messages.php">Back to messages</a></div>
<div class="card"><dl class="facts">
<?php foreach (['Email' => 'email', 'Phone' => 'phone', 'Company' => 'company', 'Service' => 'service', 'Budget' => 'budget', 'Type' => 'intent'] as $label => $k): if ($m[$k] === '') continue; ?>
<div><dt><?= $label ?></dt><dd><?php if ($k === 'email'): ?><a href="mailto:<?= e($m['email']) ?>"><?= e($m['email']) ?></a><?php elseif ($k === 'phone'): ?><a href="tel:<?= e(preg_replace('/[^\d+]/', '', $m['phone'])) ?>"><?= e($m['phone']) ?></a><?php else: ?><?= e($m[$k]) ?><?php endif ?></dd></div>
<?php endforeach ?><div><dt>Received</dt><dd><?= e(date('j M Y, g:i a', strtotime($m['created_at']))) ?></dd></div></dl>
<h2>Project details</h2><p class="pre"><?= e($m['details']) ?></p>
<div class="actions"><a class="btn" href="mailto:<?= e($m['email']) ?>?subject=<?= rawurlencode('Re: your enquiry to UJJAINDIA') ?>">Reply by email</a>
<form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $m['id'] ?>"><input type="hidden" name="do" value="unread"><button class="btn btn--ghost">Mark as unread</button></form>
<form method="post" data-confirm="Delete this message? This cannot be undone."><?= csrf_field() ?><input type="hidden" name="id" value="<?= $m['id'] ?>"><input type="hidden" name="do" value="delete"><button class="btn btn--danger">Delete</button></form></div></div>
<?php foot(); exit;
}
$rows = q('SELECT id, name, email, service, created_at, is_read FROM messages ORDER BY created_at DESC LIMIT 300')->fetchAll();
head('Messages', 'messages'); ?>
<div class="page-head"><h1>Messages</h1></div>
<?php if (!$rows): ?><div class="card empty"><p>No messages yet. Enquiries from the website contact form are saved here, and also emailed to <?= e(cfg('notify_emails')) ?>.</p></div>
<?php else: ?><div class="card"><table><thead><tr><th>From</th><th>Email</th><th>Service</th><th>Received</th></tr></thead><tbody>
<?php foreach ($rows as $m): ?><tr class="<?= $m['is_read'] ? '' : 'unread' ?>"><td><a href="?id=<?= $m['id'] ?>"><?= e($m['name']) ?></a><?= $m['is_read'] ? '' : ' <span class="pill pill--on">New</span>' ?></td><td><?= e($m['email']) ?></td><td><?= e($m['service']) ?></td><td><?= e(date('j M Y, g:i a', strtotime($m['created_at']))) ?></td></tr><?php endforeach ?>
</tbody></table></div><?php endif;
foot();
