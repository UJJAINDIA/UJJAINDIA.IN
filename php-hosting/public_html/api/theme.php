<?php
/* Returns a tiny script that tells every page which colour theme and banner to show.
   Loaded in <head> before the page paints, so there is no flash of the wrong colours. */
require __DIR__ . '/../inc/bootstrap.php';
require __DIR__ . '/../inc/themes.php';
$theme = setting('theme', 'red');
if (!isset(THEMES[$theme])) $theme = 'red';
$out = [
    'theme' => $theme,
    'banner' => setting('banner_on', '0') === '1' ? ['text' => setting('banner_text'), 'link' => setting('banner_link'), 'label' => setting('banner_label')] : null,
];
$js = 'window.__UJJ_THEME=' . json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) . ';';
$etag = '"' . substr(sha1($js), 0, 16) . '"';
header('Content-Type: application/javascript; charset=utf-8');
header('X-Content-Type-Options: nosniff');
// Browsers re-check on every page view (a tiny 304 when nothing changed), so a new theme shows immediately.
header('Cache-Control: no-cache');
header("ETag: $etag");
if (trim($_SERVER['HTTP_IF_NONE_MATCH'] ?? '') === $etag) { http_response_code(304); exit; }
echo $js;
