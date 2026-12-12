<?php
require __DIR__ . '/projects.php';
try {
    $p = q("SELECT p.*, c.name AS category FROM projects p LEFT JOIN categories c ON c.id = p.category_id
            WHERE p.published = 1 AND p.slug = ?", [(string)($_GET['slug'] ?? '')])->fetch();
    if (!$p) json_out(['error' => 'Not found'], 404);
    json_out(project_out($p, true), 200, 60);
} catch (Throwable $ex) { error_log('[api/project] ' . $ex->getMessage()); json_out(['error' => 'Unavailable'], 503); }
