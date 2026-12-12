<?php
require __DIR__ . '/../inc/admin.php';
require_admin();
$error = '';
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    if (($_POST['do'] ?? '') === 'upload') {
        try { save_upload($_FILES['image'] ?? [], post('alt', 255)); redirect('/admin/media.php', 'Image uploaded.'); }
        catch (RuntimeException $ex) { $error = $ex->getMessage(); }
    }
    if (($_POST['do'] ?? '') === 'delete') {
        $m = q('SELECT file FROM media WHERE id = ?', [(int)$_POST['id']])->fetch();
        if ($m) {
            q('DELETE FROM media WHERE id = ?', [(int)$_POST['id']]);
            $path = realpath(UPLOAD_DIR . '/' . $m['file']);
            if ($path && str_starts_with($path, UPLOAD_DIR . DIRECTORY_SEPARATOR)) @unlink($path);
        }
        redirect('/admin/media.php', 'Image deleted.');
    }
}
$rows = q('SELECT * FROM media ORDER BY created_at DESC LIMIT 200')->fetchAll();
head('Images', 'media'); ?>
<div class="page-head"><h1>Images</h1></div>
<?php if ($error): ?><p class="error" role="alert"><?= e($error) ?></p><?php endif ?>
<form method="post" enctype="multipart/form-data" class="card inline add"><?= csrf_field() ?><input type="hidden" name="do" value="upload">
<label>Image <span class="hint">JPG, PNG, GIF, WebP or AVIF, up to 4 MB</span><input type="file" name="image" required accept="image/jpeg,image/png,image/gif,image/webp,image/avif"></label>
<label>Description <span class="hint">for screen readers and Google</span><input name="alt" maxlength="255"></label><button class="btn">Upload</button></form>
<p class="hint">To show an image inside an article, copy its address and write <code>![description](address)</code> in the article.</p>
<?php if (!$rows): ?><div class="card empty"><p>No images yet. Cover images you add to posts and projects also appear here.</p></div><?php else: ?>
<ul class="media-grid"><?php foreach ($rows as $m): $url = UPLOAD_URL . '/' . $m['file']; ?><li class="card">
<img src="<?= e($url) ?>" alt="<?= e($m['alt']) ?>" loading="lazy"><input readonly value="<?= e($url) ?>" aria-label="Image address" data-copy>
<span class="hint"><?= (int)$m['width'] ?>×<?= (int)$m['height'] ?> · <?= round($m['bytes'] / 1024) ?> KB</span>
<form method="post" data-confirm="Delete this image? Posts or projects using it as a cover will show no image."><?= csrf_field() ?><input type="hidden" name="do" value="delete"><input type="hidden" name="id" value="<?= $m['id'] ?>"><button class="link danger">Delete</button></form>
</li><?php endforeach ?></ul><?php endif;
foot();
