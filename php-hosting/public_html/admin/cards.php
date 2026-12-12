<?php
require __DIR__ . '/../inc/admin.php';
require __DIR__ . '/../inc/cards.php';
require_admin();
ensure_cards_table();

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    $do = $_POST['do'] ?? '';
    if ($do === 'delete') { q('DELETE FROM cards WHERE id = ?', [$id]); redirect('/admin/cards.php', 'Card deleted. Its link now shows “not available”.'); }
    if ($do === 'toggle') { q('UPDATE cards SET published = 1 - published WHERE id = ?', [$id]); redirect('/admin/cards.php', 'Card updated.'); }
    if ($do === 'duplicate') {
        $c = q('SELECT * FROM cards WHERE id = ?', [$id])->fetch();
        if ($c) {
            q('INSERT INTO cards (slug, name, role, company, photo_id, phone, phone2, whatsapp, email, website, address, bio, social, theme, published) VALUES (?,?,?,?,NULL,?,?,?,?,?,?,?,?,?,0)',
              [unique_slug('cards', $c['slug'] . '-copy'), $c['name'] . ' (copy)', $c['role'], $c['company'], '', $c['phone2'], '', '', $c['website'], $c['address'], '', '', $c['theme']]);
            redirect('/admin/card-edit.php?id=' . db()->lastInsertId(), 'Copy created as hidden. Change the name and contact details, then make it live.');
        }
    }
}
$rows = q('SELECT * FROM cards ORDER BY published DESC, name')->fetchAll();
$totals = ['views' => array_sum(array_column($rows, 'views')), 'saves' => array_sum(array_column($rows, 'saves'))];
head('Visiting cards', 'cards', true, ['/card/assets/card.css?v=2']); ?>
<div class="page-head"><div><h1>Digital visiting cards</h1><p class="hint">Each person gets a card page with a QR code, a Save contact button and WhatsApp.</p></div><a class="btn" href="/admin/card-edit.php"><?= icon('plus', 16) ?> New card</a></div>
<?php if (!$rows): ?>
<div class="card empty"><p>No cards yet. Create a card for each team member, then share its link or print its QR code on paper cards.</p><a class="btn" href="/admin/card-edit.php">Create the first card</a></div>
<?php else: ?>
<p class="hint vc-totals"><?= count($rows) ?> card<?= count($rows) === 1 ? '' : 's' ?> · <?= number_format($totals['views']) ?> views · <?= number_format($totals['saves']) ?> contacts saved</p>
<ul class="vc-list">
<?php foreach ($rows as $r): $url = card_url($r['slug']); ?>
  <li class="card vc-item<?= $r['published'] ? '' : ' is-hidden' ?>">
    <a href="/admin/card-edit.php?id=<?= $r['id'] ?>" class="vc-item__card" aria-label="Edit <?= e($r['name']) ?>"><?= card_markup($r, $url, true) ?></a>
    <div class="vc-item__meta">
      <div><a href="/admin/card-edit.php?id=<?= $r['id'] ?>" class="vc-item__name"><?= e($r['name']) ?></a><span class="hint"><?= e($r['role'] ?: 'No job title') ?> · <?= e(CARD_THEMES[$r['theme']]['name'] ?? 'Classic Red') ?></span></div>
      <span class="pill <?= $r['published'] ? 'pill--on' : '' ?>"><?= $r['published'] ? 'Live' : 'Hidden' ?></span>
    </div>
    <p class="vc-item__stats"><span><b><?= number_format((int)$r['views']) ?></b> views</span><span><b><?= number_format((int)$r['saves']) ?></b> saved</span></p>
    <div class="row-actions vc-item__actions">
      <a href="/admin/card-edit.php?id=<?= $r['id'] ?>">Edit</a>
      <?php if ($r['published']): ?><a href="<?= e($url) ?>" target="_blank" rel="noopener">Open</a>
      <button type="button" class="link" data-copy-link="<?= e($url) ?>">Copy link</button>
      <button type="button" class="link" data-qr-download="<?= e($url) ?>" data-qr-name="<?= e($r['slug']) ?>">QR code</button><?php endif ?>
      <form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="toggle"><button class="link"><?= $r['published'] ? 'Hide' : 'Make live' ?></button></form>
      <form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="duplicate"><button class="link">Duplicate</button></form>
      <form method="post" data-confirm="Delete the card for “<?= e($r['name']) ?>”? Its link and printed QR codes will stop working."><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="delete"><button class="link danger">Delete</button></form>
    </div>
  </li>
<?php endforeach ?>
</ul>
<?php endif;
foot(['/card/assets/qrcode.js', '/card/assets/card.js?v=1', '/admin/assets/cards.js?v=2']);
