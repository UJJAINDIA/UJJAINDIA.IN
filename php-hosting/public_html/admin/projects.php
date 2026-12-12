<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    if (($_POST['do'] ?? '') === 'delete') { q('DELETE FROM projects WHERE id = ?', [$id]); redirect('/admin/projects.php', 'Project deleted.'); }
    if (($_POST['do'] ?? '') === 'toggle') { q('UPDATE projects SET published = 1 - published WHERE id = ?', [$id]); redirect('/admin/projects.php', 'Project updated.'); }
}
$rows = q('SELECT p.id, p.title, p.slug, p.client, p.published, p.sort, c.name AS category FROM projects p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.sort, p.created_at DESC')->fetchAll();
head('Portfolio', 'projects'); ?>
<div class="page-head"><h1>Portfolio projects</h1><a class="btn" href="/admin/project-edit.php">New project</a></div>
<?php if (!$rows): ?><div class="card empty"><p>No projects yet. Published projects appear first on the Portfolio page and the homepage, above the demo case studies.</p><a class="btn" href="/admin/project-edit.php">Add a project</a></div>
<?php else: ?><div class="card"><table><thead><tr><th>Project</th><th>Client</th><th>Category</th><th>Order</th><th>Status</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr>
<td><a href="/admin/project-edit.php?id=<?= $r['id'] ?>"><?= e($r['title']) ?></a></td><td><?= e($r['client'] ?: '–') ?></td><td><?= e($r['category'] ?? '–') ?></td><td><?= (int)$r['sort'] ?></td>
<td><span class="pill <?= $r['published'] ? 'pill--on' : '' ?>"><?= $r['published'] ? 'Published' : 'Draft' ?></span></td>
<td class="row-actions">
<?php if ($r['published']): ?><a href="/portfolio/project/?slug=<?= e(urlencode($r['slug'])) ?>" target="_blank" rel="noopener">View</a><?php endif ?>
<form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="toggle"><button class="link"><?= $r['published'] ? 'Unpublish' : 'Publish' ?></button></form>
<form method="post" data-confirm="Delete “<?= e($r['title']) ?>”? This cannot be undone."><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="delete"><button class="link danger">Delete</button></form>
</td></tr><?php endforeach ?></tbody></table></div><?php endif;
foot();
