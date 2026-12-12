<?php
require __DIR__ . '/../inc/admin.php';
require __DIR__ . '/../inc/cards.php';
require_admin();
ensure_cards_table();
$c = fn($sql) => (int)q($sql)->fetchColumn();
$n = fn(int $k, string $one, string $many) => $k . ' ' . ($k === 1 ? $one : $many);
$stats = [
  ['posts', 'Published posts', $c('SELECT COUNT(*) FROM posts WHERE published = 1'), $n($c('SELECT COUNT(*) FROM posts WHERE published = 0'), 'draft', 'drafts'), '/admin/posts.php'],
  ['projects', 'Published projects', $c('SELECT COUNT(*) FROM projects WHERE published = 1'), $n($c('SELECT COUNT(*) FROM projects WHERE published = 0'), 'draft', 'drafts'), '/admin/projects.php'],
  ['messages', 'Unread messages', $c('SELECT COUNT(*) FROM messages WHERE is_read = 0'), $c('SELECT COUNT(*) FROM messages') . ' in total', '/admin/messages.php'],
  ['cards', 'Visiting cards', $c('SELECT COUNT(*) FROM cards WHERE published = 1'), $c('SELECT COALESCE(SUM(views),0) FROM cards') . ' card views', '/admin/cards.php'],
  ['media', 'Images', $c('SELECT COUNT(*) FROM media'), 'in the library', '/admin/media.php'],
];
$msgs = q('SELECT id, name, service, created_at, is_read FROM messages ORDER BY created_at DESC LIMIT 5')->fetchAll();
head('Dashboard', 'index'); ?>
<div class="page-head"><div><h1>Dashboard</h1><p class="hint">Here is what is happening on your website.</p></div><div class="actions"><a class="btn" href="/admin/post-edit.php">New blog post</a><a class="btn btn--ghost" href="/admin/project-edit.php">New project</a></div></div>
<div class="stats"><?php foreach ($stats as [$ic, $label, $n, $sub, $href]): ?>
<a class="card stat stat--<?= $ic ?>" href="<?= $href ?>"><span class="stat__ic"><?= icon($ic, 20) ?></span><span class="stat__n"><?= $n ?></span><span class="stat__l"><?= e($label) ?></span><span class="hint"><?= e($sub) ?></span></a><?php endforeach ?></div>
<section class="card"><h2>Latest enquiries</h2>
<?php if (!$msgs): ?><p class="hint">No enquiries yet. Messages sent from the website contact form appear here.</p><?php else: ?>
<table><thead><tr><th>From</th><th>Service</th><th>Received</th></tr></thead><tbody>
<?php foreach ($msgs as $m): ?><tr class="<?= $m['is_read'] ? '' : 'unread' ?>"><td><a href="/admin/messages.php?id=<?= $m['id'] ?>"><?= e($m['name']) ?></a></td><td><?= e($m['service']) ?></td><td><?= e(date('j M Y, g:i a', strtotime($m['created_at']))) ?></td></tr><?php endforeach ?>
</tbody></table><?php endif ?></section>
<?php foot();
