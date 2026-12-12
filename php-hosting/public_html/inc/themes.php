<?php
/* Site colour themes. Keys must match html[data-theme] rules in the site CSS. */
if (!defined('UJJ')) exit;

const THEMES = [
    'red'         => ['name' => 'White and Red',  'note' => 'The standard UJJAINDIA look.', 'sw' => ['#ffffff', '#d7151f', '#16181d'], 'banner' => ''],
    'green'       => ['name' => 'White and Green', 'note' => 'Fresh and calm.', 'sw' => ['#ffffff', '#12925a', '#16181d'], 'banner' => ''],
    'pink'        => ['name' => 'White and Pink',  'note' => 'Bold and friendly.', 'sw' => ['#ffffff', '#d61f72', '#16181d'], 'banner' => ''],
    'orange'      => ['name' => 'White and Orange', 'note' => 'Warm and energetic.', 'sw' => ['#ffffff', '#e8650c', '#16181d'], 'banner' => ''],
    'newyear'     => ['name' => 'New Year',        'note' => 'Gold and midnight blue with confetti.', 'sw' => ['#0f1733', '#c99a2e', '#ffffff'], 'banner' => 'Happy New Year from UJJAINDIA. Plan your 2027 software roadmap with a free consultation.'],
    'holi'        => ['name' => 'Holi',            'note' => 'Festival colours with soft colour splashes.', 'sw' => ['#c8197f', '#ffb300', '#1fa463'], 'banner' => 'Happy Holi from team UJJAINDIA. May your business grow in every colour.'],
    'blackfriday' => ['name' => 'Black Friday',    'note' => 'Black and yellow sale look.', 'sw' => ['#0f1012', '#ffd400', '#ffffff'], 'banner' => 'Black Friday offer: get a free project estimate and priority start for new projects booked this week.'],
];

function setting(string $k, string $default = ''): string {
    try {
        $v = q('SELECT v FROM settings WHERE k = ?', [$k])->fetchColumn();
        return $v === false ? $default : (string)$v;
    } catch (Throwable $ex) { return $default; }
}

function set_setting(string $k, string $v): void {
    q('INSERT INTO settings (k, v) VALUES (?, ?) ON DUPLICATE KEY UPDATE v = VALUES(v)', [$k, $v]);
}

function ensure_settings_table(): void {
    db()->exec("CREATE TABLE IF NOT EXISTS settings (k VARCHAR(64) NOT NULL PRIMARY KEY, v TEXT NOT NULL, updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci");
}
