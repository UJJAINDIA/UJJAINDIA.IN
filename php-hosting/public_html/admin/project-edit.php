<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
$id = (int)($_GET['id'] ?? 0);
$p = $id ? q('SELECT * FROM projects WHERE id = ?', [$id])->fetch() : null;
if ($id && !$p) redirect('/admin/projects.php', 'That project no longer exists.');
$p = $p ?: ['title' => '', 'slug' => '', 'client' => '', 'summary' => '', 'description' => '', 'tech' => '', 'category_id' => null, 'cover_id' => null, 'sort' => 0, 'published' => 0];
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach (['title' => 255, 'client' => 190, 'summary' => 1000, 'description' => 200000, 'tech' => 500] as $k => $max) $p[$k] = post($k, $max);
    $p['slug'] = slugify(post('slug', 190) ?: $p['title']);
    $p['category_id'] = (int)post('category_id') ?: null;
    $p['sort'] = (int)post('sort');
    $p['published'] = isset($_POST['published']) ? 1 : 0;
    if (mb_strlen($p['title']) < 3) $error = 'Add a project name of at least 3 characters.';
    elseif ($p['summary'] === '') $error = 'Add a short summary. It appears on the project card.';
    else {
        try {
            $p['cover_id'] = cover_from_form($p['cover_id'] ? (int)$p['cover_id'] : null);
            $p['slug'] = unique_slug('projects', $p['slug'], $id);
            $args = [$p['slug'], $p['title'], $p['client'], $p['summary'], $p['description'], $p['tech'], $p['category_id'], $p['cover_id'], $p['sort'], $p['published']];
            if ($id) q('UPDATE projects SET slug=?, title=?, client=?, summary=?, description=?, tech=?, category_id=?, cover_id=?, sort=?, published=? WHERE id=?', [...$args, $id]);
            else { q('INSERT INTO projects (slug, title, client, summary, description, tech, category_id, cover_id, sort, published) VALUES (?,?,?,?,?,?,?,?,?,?)', $args); $id = (int)db()->lastInsertId(); }
            redirect("/admin/project-edit.php?id=$id", $p['published'] ? 'Saved and published.' : 'Saved as draft.');
        } catch (RuntimeException $ex) { $error = $ex->getMessage(); }
    }
}
head($id ? 'Edit project' : 'New project', 'projects'); ?>
<div class="page-head"><h1><?= $id ? 'Edit project' : 'New portfolio project' ?></h1><a href="/admin/projects.php">Back to all projects</a></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post" enctype="multipart/form-data" class="editor"><?= csrf_field() ?>
<div class="editor__main card">
<label>Project name<input name="title" required maxlength="255" value="<?= e($p['title']) ?>" data-slug-source></label>
<label>Web address <span class="hint">/portfolio/project/?slug=<b data-slug-preview><?= e($p['slug']) ?></b> &middot; leave empty to create it from the name</span><input name="slug" maxlength="190" value="<?= e($p['slug']) ?>" data-slug></label>
<label>Client <span class="hint">optional</span><input name="client" maxlength="190" value="<?= e($p['client']) ?>"></label>
<label>Summary <span class="hint">shown on the project card</span><textarea name="summary" rows="3" maxlength="1000" required><?= e($p['summary']) ?></textarea></label>
<label>Technology <span class="hint">separate with commas, e.g. React, Node.js, MySQL</span><input name="tech" maxlength="500" value="<?= e($p['tech']) ?>"></label>
<div class="md">
<div class="md__tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-tab="write">Write</button><button type="button" role="tab" aria-selected="false" data-tab="preview">Preview</button></div>
<label class="md__write">Case study <span class="hint">the challenge, what you built and the result. Markdown supported.</span><textarea name="description" rows="16" data-md><?= e($p['description']) ?></textarea></label>
<div class="md__preview prose" hidden></div></div>
</div>
<aside class="editor__side">
<div class="card"><label class="check big"><input type="checkbox" name="published" value="1" <?= $p['published'] ? 'checked' : '' ?>> Published on the website</label>
<button class="btn btn--block">Save project</button></div>
<div class="card"><label>Category<select name="category_id"><option value="">No category</option>
<?php foreach (categories('portfolio') as $c): ?><option value="<?= $c['id'] ?>" <?= (int)$p['category_id'] === (int)$c['id'] ? 'selected' : '' ?>><?= e($c['name']) ?></option><?php endforeach ?></select></label>
<label>Display order <span class="hint">lower numbers show first</span><input type="number" name="sort" value="<?= (int)$p['sort'] ?>"></label>
<?php cover_field($p['cover_id'] ? (int)$p['cover_id'] : null) ?></div>
</aside></form>
<script src="/admin/assets/marked.umd.js"></script><script src="/admin/assets/purify.min.js"></script>
<?php foot();
