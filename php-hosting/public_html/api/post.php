<?php
require __DIR__ . '/../inc/bootstrap.php';
try {
    $p = q("SELECT p.*, c.name AS category, COALESCE(p.published_at, p.updated_at) AS date
            FROM posts p LEFT JOIN categories c ON c.id = p.category_id
            WHERE p.published = 1 AND p.slug = ?", [(string)($_GET['slug'] ?? '')])->fetch();
    if (!$p) json_out(['error' => 'Not found'], 404);
    json_out([
        'slug' => $p['slug'], 'title' => $p['title'], 'excerpt' => $p['excerpt'], 'category' => $p['category'], 'body' => $p['body'],
        'date' => date('c', strtotime($p['date'])), 'read_minutes' => read_minutes($p['body']), 'cover' => media_url($p['cover_id']),
        'seo_title' => $p['seo_title'], 'seo_description' => $p['seo_description'],
    ], 200, 60);
} catch (Throwable $ex) { error_log('[api/post] ' . $ex->getMessage()); json_out(['error' => 'Unavailable'], 503); }
