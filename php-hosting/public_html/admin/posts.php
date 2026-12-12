<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = (int)($_POST['id'] ?? 0);
    if (($_POST['do'] ?? '') === 'delete') { q('DELETE FROM posts WHERE id = ?', [$id]); redirect('/admin/posts.php', 'Post deleted.'); }
    if (($_POST['do'] ?? '') === 'toggle') {
        q('UPDATE posts SET published = 1 - published, published_at = COALESCE(published_at, NOW()) WHERE id = ?', [$id]);
        redirect('/admin/posts.php', 'Post updated.');
    }
}
$rows = q('SELECT p.id, p.title, p.slug, p.published, p.updated_at, c.name AS category FROM posts p LEFT JOIN categories c ON c.id = p.category_id ORDER BY p.updated_at DESC')->fetchAll();
head('Blog posts', 'posts'); ?>
<div class="page-head"><h1>Blog posts</h1><a class="btn" href="/admin/post-edit.php">New blog post</a></div>
<?php if (!$rows): ?><div class="card empty"><p>No posts yet. Write your first article and publish it to the Insights page.</p><a class="btn" href="/admin/post-edit.php">Write a post</a></div>
<?php else: ?><div class="card"><table><thead><tr><th>Title</th><th>Category</th><th>Status</th><th>Updated</th><th><span class="sr-only">Actions</span></th></tr></thead><tbody>
<?php foreach ($rows as $r): ?><tr>
<td><a href="/admin/post-edit.php?id=<?= $r['id'] ?>"><?= e($r['title']) ?></a></td><td><?= e($r['category'] ?? '–') ?></td>
<td><span class="pill <?= $r['published'] ? 'pill--on' : '' ?>"><?= $r['published'] ? 'Published' : 'Draft' ?></span></td>
<td><?= e(date('j M Y', strtotime($r['updated_at']))) ?></td>
<td class="row-actions">
<?php if ($r['published']): ?><a href="/insights/article/?slug=<?= e(urlencode($r['slug'])) ?>" target="_blank" rel="noopener">View</a><?php endif ?>
<form method="post"><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="toggle"><button class="link"><?= $r['published'] ? 'Unpublish' : 'Publish' ?></button></form>
<form method="post" data-confirm="Delete “<?= e($r['title']) ?>”? This cannot be undone."><?= csrf_field() ?><input type="hidden" name="id" value="<?= $r['id'] ?>"><input type="hidden" name="do" value="delete"><button class="link danger">Delete</button></form>
</td></tr><?php endforeach ?></tbody></table></div><?php endif;
foot();
