<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
$id = (int)($_GET['id'] ?? 0);
$p = $id ? q('SELECT * FROM posts WHERE id = ?', [$id])->fetch() : null;
if ($id && !$p) redirect('/admin/posts.php', 'That post no longer exists.');
$p = $p ?: ['title' => '', 'slug' => '', 'excerpt' => '', 'body' => '', 'category_id' => null, 'cover_id' => null, 'seo_title' => '', 'seo_description' => '', 'published' => 0, 'published_at' => null];
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    foreach (['title' => 255, 'excerpt' => 600, 'body' => 200000, 'seo_title' => 255, 'seo_description' => 320] as $k => $max) $p[$k] = post($k, $max);
    $p['slug'] = slugify(post('slug', 190) ?: $p['title']);
    $p['category_id'] = (int)post('category_id') ?: null;
    $p['published'] = isset($_POST['published']) ? 1 : 0;
    if (mb_strlen($p['title']) < 3) $error = 'Add a title of at least 3 characters.';
    elseif ($p['excerpt'] === '') $error = 'Add a short summary. It appears on the blog card and in Google results.';
    else {
        try {
            $p['cover_id'] = cover_from_form($p['cover_id'] ? (int)$p['cover_id'] : null);
            $p['slug'] = unique_slug('posts', $p['slug'], $id);
            $pubAt = $p['published'] ? ($p['published_at'] ?: date('Y-m-d H:i:s')) : $p['published_at'];
            $args = [$p['slug'], $p['title'], $p['excerpt'], $p['body'], $p['category_id'], $p['cover_id'], $p['seo_title'], $p['seo_description'], $p['published'], $pubAt];
            if ($id) q('UPDATE posts SET slug=?, title=?, excerpt=?, body=?, category_id=?, cover_id=?, seo_title=?, seo_description=?, published=?, published_at=? WHERE id=?', [...$args, $id]);
            else { q('INSERT INTO posts (slug, title, excerpt, body, category_id, cover_id, seo_title, seo_description, published, published_at) VALUES (?,?,?,?,?,?,?,?,?,?)', $args); $id = (int)db()->lastInsertId(); }
            redirect("/admin/post-edit.php?id=$id", $p['published'] ? 'Saved and published.' : 'Saved as draft.');
        } catch (RuntimeException $ex) { $error = $ex->getMessage(); }
    }
}
head($id ? 'Edit post' : 'New post', 'posts'); ?>
<div class="page-head"><h1><?= $id ? 'Edit post' : 'New blog post' ?></h1><a href="/admin/posts.php">Back to all posts</a></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post" enctype="multipart/form-data" class="editor"><?= csrf_field() ?>
<div class="editor__main card">
<label>Title<input name="title" required maxlength="255" value="<?= e($p['title']) ?>" data-slug-source></label>
<label>Web address <span class="hint">/insights/article/?slug=<b data-slug-preview><?= e($p['slug']) ?></b> &middot; leave empty to create it from the title</span><input name="slug" maxlength="190" value="<?= e($p['slug']) ?>" data-slug></label>
<label>Summary <span class="hint">1–2 sentences shown on the blog card</span><textarea name="excerpt" rows="3" maxlength="600" required><?= e($p['excerpt']) ?></textarea></label>
<div class="md">
<div class="md__tabs" role="tablist"><button type="button" role="tab" aria-selected="true" data-tab="write">Write</button><button type="button" role="tab" aria-selected="false" data-tab="preview">Preview</button></div>
<label class="md__write">Article <span class="hint">Markdown: ## Heading, **bold**, - list item, [link](https://…), ![image](/uploads/…)</span><textarea name="body" rows="20" data-md><?= e($p['body']) ?></textarea></label>
<div class="md__preview prose" hidden></div></div>
</div>
<aside class="editor__side">
<div class="card"><label class="check big"><input type="checkbox" name="published" value="1" <?= $p['published'] ? 'checked' : '' ?>> Published on the website</label>
<button class="btn btn--block">Save post</button></div>
<div class="card"><label>Category<select name="category_id"><option value="">No category</option>
<?php foreach (categories('blog') as $c): ?><option value="<?= $c['id'] ?>" <?= (int)$p['category_id'] === (int)$c['id'] ? 'selected' : '' ?>><?= e($c['name']) ?></option><?php endforeach ?></select></label>
<?php cover_field($p['cover_id'] ? (int)$p['cover_id'] : null) ?></div>
<div class="card"><h2>Google search</h2>
<label>SEO title <span class="hint" data-count="seo_title" data-max="60"></span><input name="seo_title" maxlength="255" value="<?= e($p['seo_title']) ?>"></label>
<label>SEO description <span class="hint" data-count="seo_description" data-max="160"></span><textarea name="seo_description" rows="3" maxlength="320"><?= e($p['seo_description']) ?></textarea></label>
<div class="serp"><span class="serp__url">ujjaindia.in › insights</span><span class="serp__title" data-serp-title></span><span class="serp__desc" data-serp-desc></span></div></div>
</aside></form>
<script src="/admin/assets/marked.umd.js"></script><script src="/admin/assets/purify.min.js"></script>
<?php foot();
