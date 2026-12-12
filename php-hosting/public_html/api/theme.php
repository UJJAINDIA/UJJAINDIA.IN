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
header('Content-Type: application/javascript; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: public, max-age=60');
echo 'window.__UJJ_THEME=' . json_encode($out, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) . ';';
