<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $do = $_POST['do'] ?? '';
    if ($do === 'add' || $do === 'rename') {
        $name = post('name', 120); $type = ($_POST['type'] ?? '') === 'portfolio' ? 'portfolio' : 'blog';
        if (mb_strlen($name) < 2) $error = 'Enter a category name.';
        else {
            try {
                if ($do === 'add') q('INSERT INTO categories (type, name, slug) VALUES (?,?,?)', [$type, $name, slugify($name)]);
                else q('UPDATE categories SET name = ?, slug = ? WHERE id = ?', [$name, slugify($name), (int)$_POST['id']]);
                redirect('/admin/categories.php', $do === 'add' ? 'Category added.' : 'Category renamed.');
            } catch (PDOException $ex) { $error = 'A category with that name already exists.'; }
        }
    }
    if ($do === 'delete') { q('DELETE FROM categories WHERE id = ?', [(int)$_POST['id']]); redirect('/admin/categories.php', 'Category deleted. Its posts and projects now have no category.'); }
}
head('Categories', 'categories'); ?>
<div class="page-head"><h1>Categories</h1></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<div class="two-col"><?php foreach (['blog' => 'Blog categories', 'portfolio' => 'Portfolio categories'] as $type => $label):
$rows = q("SELECT c.id, c.name, (SELECT COUNT(*) FROM " . ($type === 'blog' ? 'posts' : 'projects') . " x WHERE x.category_id = c.id) AS n FROM categories c WHERE c.type = ? ORDER BY c.name", [$type])->fetchAll(); ?>
<section class="card"><h2><?= $label ?></h2>
<ul class="cat-list"><?php foreach ($rows as $r): ?><li>
<form method="post" class="inline"><?= csrf_field() ?><input type="hidden" name="do" value="rename"><input type="hidden" name="type" value="<?= $type ?>"><input type="hidden" name="id" value="<?= $r['id'] ?>">
<input name="name" value="<?= e($r['name']) ?>" aria-label="Category name" maxlength="120"><button class="link">Rename</button></form>
<span class="hint"><?= (int)$r['n'] ?> item<?= $r['n'] == 1 ? '' : 's' ?></span>
<form method="post" data-confirm="Delete the category “<?= e($r['name']) ?>”?"><?= csrf_field() ?><input type="hidden" name="do" value="delete"><input type="hidden" name="id" value="<?= $r['id'] ?>"><button class="link danger">Delete</button></form>
</li><?php endforeach ?></ul>
<form method="post" class="inline add"><?= csrf_field() ?><input type="hidden" name="do" value="add"><input type="hidden" name="type" value="<?= $type ?>">
<input name="name" placeholder="New category name" aria-label="New category name" maxlength="120" required><button class="btn btn--sm">Add</button></form>
</section><?php endforeach ?></div>
<?php foot();
