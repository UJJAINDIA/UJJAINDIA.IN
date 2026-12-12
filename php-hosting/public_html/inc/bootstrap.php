<?php
/* Shared setup for the PHP API and admin panel. */
define('UJJ', 1);

/* PHP 7.4 hosting: small stand-ins for PHP 8 string helpers used by the admin and cards. */
if (!function_exists('str_starts_with')) { function str_starts_with(string $h, string $n): bool { return $n === '' || strncmp($h, $n, strlen($n)) === 0; } }
if (!function_exists('str_ends_with')) { function str_ends_with(string $h, string $n): bool { return $n === '' || substr($h, -strlen($n)) === $n; } }
if (!function_exists('str_contains')) { function str_contains(string $h, string $n): bool { return $n === '' || strpos($h, $n) !== false; } }
error_reporting(E_ALL);
ini_set('display_errors', '0');
date_default_timezone_set('Asia/Kolkata');

$CONFIG = require __DIR__ . '/../config.php';
define('UPLOAD_DIR', realpath(__DIR__ . '/../uploads'));
define('UPLOAD_URL', '/uploads');
define('MAX_UPLOAD', 4 * 1024 * 1024);

function cfg(string $k): string { global $CONFIG; return (string)($CONFIG[$k] ?? ''); }

function db(): PDO {
    static $pdo = null;
    if ($pdo) return $pdo;
    $dsn = 'mysql:host=' . cfg('db_host') . ';dbname=' . cfg('db_name') . ';charset=utf8mb4';
    $pdo = new PDO($dsn, cfg('db_user'), cfg('db_pass'), [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        PDO::ATTR_EMULATE_PREPARES => false,
    ]);
    $pdo->exec("SET time_zone = '+05:30'");
    return $pdo;
}

function q(string $sql, array $args = []): PDOStatement { $s = db()->prepare($sql); $s->execute($args); return $s; }
function e($s): string { return htmlspecialchars((string)$s, ENT_QUOTES, 'UTF-8'); }
function client_ip(): string { return substr($_SERVER['REMOTE_ADDR'] ?? '0.0.0.0', 0, 45); }

function slugify(string $s): string {
    $s = strtolower(trim($s));
    $s = preg_replace('/[^a-z0-9]+/', '-', $s);
    return trim(substr($s, 0, 120), '-') ?: 'item-' . bin2hex(random_bytes(3));
}

function media_url($id): ?string {
    if (!$id) return null;
    $f = q('SELECT file FROM media WHERE id = ?', [$id])->fetchColumn();
    return $f ? UPLOAD_URL . '/' . $f : null;
}

function read_minutes(string $md): int { return max(1, (int)ceil(str_word_count(strip_tags($md)) / 200)); }

function json_out($data, int $status = 200, int $maxAge = 0): void {
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('X-Content-Type-Options: nosniff');
    header($maxAge ? "Cache-Control: public, max-age=$maxAge" : 'Cache-Control: no-store');
    echo json_encode($data, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

/** Saves an uploaded image after checking its real type and size. Returns the media id. */
function save_upload(array $f, string $alt = ''): int {
    if (($f['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) throw new RuntimeException('The image did not upload. Try again.');
    if ($f['size'] > MAX_UPLOAD) throw new RuntimeException('Images must be 4 MB or smaller.');
    $info = @getimagesize($f['tmp_name']);
    $types = ['image/jpeg' => 'jpg', 'image/png' => 'png', 'image/gif' => 'gif', 'image/webp' => 'webp', 'image/avif' => 'avif'];
    $mime = $info['mime'] ?? (new finfo(FILEINFO_MIME_TYPE))->file($f['tmp_name']);
    if (!isset($types[$mime])) throw new RuntimeException('Use a JPG, PNG, GIF, WebP or AVIF image.');
    $dir = date('Y/m');
    if (!is_dir(UPLOAD_DIR . "/$dir") && !mkdir(UPLOAD_DIR . "/$dir", 0755, true)) throw new RuntimeException('The uploads folder is not writable. Set its permission to 755.');
    $name = "$dir/" . bin2hex(random_bytes(10)) . '.' . $types[$mime];
    if (!move_uploaded_file($f['tmp_name'], UPLOAD_DIR . "/$name")) throw new RuntimeException('The image could not be saved. Check the uploads folder permission.');
    q('INSERT INTO media (file, mime, bytes, width, height, alt) VALUES (?,?,?,?,?,?)', [$name, $mime, $f['size'], $info[0] ?? 0, $info[1] ?? 0, mb_substr($alt, 0, 255)]);
    return (int)db()->lastInsertId();
}
