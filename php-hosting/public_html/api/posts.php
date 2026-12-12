<?php
require __DIR__ . '/../inc/bootstrap.php';
try {
    $rows = q("SELECT p.slug, p.title, p.excerpt, p.body, p.cover_id, c.name AS category, COALESCE(p.published_at, p.updated_at) AS date
               FROM posts p LEFT JOIN categories c ON c.id = p.category_id
               WHERE p.published = 1 ORDER BY date DESC LIMIT 60")->fetchAll();
    json_out(array_map(fn($p) => [
        'slug' => $p['slug'], 'title' => $p['title'], 'excerpt' => $p['excerpt'], 'category' => $p['category'],
        'date' => date('c', strtotime($p['date'])), 'read_minutes' => read_minutes($p['body']), 'cover' => media_url($p['cover_id']),
    ], $rows), 200, 60);
} catch (Throwable $ex) { error_log('[api/posts] ' . $ex->getMessage()); json_out([], 503); }
