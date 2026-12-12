<?php
require __DIR__ . '/../inc/bootstrap.php';
function project_out(array $p, bool $full = false): array {
    $o = ['slug' => $p['slug'], 'title' => $p['title'], 'client' => $p['client'], 'category' => $p['category'], 'summary' => $p['summary'],
          'tech' => array_values(array_filter(array_map('trim', explode(',', $p['tech'])))), 'cover' => media_url($p['cover_id'])];
    if ($full) $o['body'] = $p['description'];
    return $o;
}
if (basename($_SERVER['SCRIPT_FILENAME']) !== 'projects.php') return;
try {
    $rows = q("SELECT p.*, c.name AS category FROM projects p LEFT JOIN categories c ON c.id = p.category_id
               WHERE p.published = 1 ORDER BY p.sort ASC, p.created_at DESC LIMIT 60")->fetchAll();
    json_out(array_map('project_out', $rows), 200, 60);
} catch (Throwable $ex) { error_log('[api/projects] ' . $ex->getMessage()); json_out([], 503); }
