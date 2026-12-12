<?php
/* Downloads a card as a contact file (vCard 3.0) that phones can save directly. */
require __DIR__ . '/../inc/bootstrap.php';
require __DIR__ . '/../inc/cards.php';

$slug = strtolower((string)($_GET['u'] ?? ''));
$c = null;
if (preg_match('/^[a-z0-9-]{1,120}$/', $slug)) {
    try { $c = q('SELECT * FROM cards WHERE slug = ? AND published = 1', [$slug])->fetch() ?: null; } catch (Throwable $ex) {}
}
if (!$c) { http_response_code(404); header('Content-Type: text/plain; charset=utf-8'); exit('This card is not available.'); }
try { q('UPDATE cards SET saves = saves + 1 WHERE id = ?', [$c['id']]); } catch (Throwable $ex) {}

function vc_esc(string $s): string { return str_replace(["\\", "\r\n", "\n", ',', ';'], ["\\\\", '\n', '\n', '\,', '\;'], $s); }
/* Lines longer than 75 bytes are folded with CRLF + space, as the vCard format requires. */
function vc_line(string $l): string {
    $out = ''; $len = strlen($l); $first = true;
    for ($i = 0; $i < $len;) {
        $take = $first ? 75 : 74;
        $chunk = mb_strcut($l, $i, $take, 'UTF-8');
        if ($chunk === '') break;
        $out .= ($first ? '' : "\r\n ") . $chunk;
        $i += strlen($chunk); $first = false;
    }
    return $out . "\r\n";
}

$parts = preg_split('/\s+/', trim($c['name'])) ?: [$c['name']];
$last = count($parts) > 1 ? array_pop($parts) : '';
$first = implode(' ', $parts);
$v = "BEGIN:VCARD\r\nVERSION:3.0\r\n";
$v .= vc_line('N:' . vc_esc($last) . ';' . vc_esc($first) . ';;;');
$v .= vc_line('FN:' . vc_esc($c['name']));
if ($c['company']) $v .= vc_line('ORG:' . vc_esc($c['company']));
if ($c['role']) $v .= vc_line('TITLE:' . vc_esc($c['role']));
if ($c['phone']) $v .= vc_line('TEL;TYPE=CELL,VOICE:' . $c['phone']);
if ($c['phone2']) $v .= vc_line('TEL;TYPE=WORK,VOICE:' . $c['phone2']);
if ($c['whatsapp'] && $c['whatsapp'] !== $c['phone']) $v .= vc_line('TEL;TYPE=CELL:' . $c['whatsapp']);
if ($c['email']) $v .= vc_line('EMAIL;TYPE=INTERNET,WORK:' . vc_esc($c['email']));
if ($c['website']) $v .= vc_line('URL:' . vc_esc($c['website']));
$v .= vc_line('URL;TYPE=CARD:' . vc_esc(card_url($c['slug'])));
if ($c['address']) $v .= vc_line('ADR;TYPE=WORK:;;' . vc_esc($c['address']) . ';;;;');
foreach (card_social($c) as $k => $href) $v .= vc_line('X-SOCIALPROFILE;TYPE=' . $k . ':' . vc_esc($href));
if ($c['bio']) $v .= vc_line('NOTE:' . vc_esc($c['bio']));
/* Embed the photo when it is a small JPG or PNG, so it shows in the phone's contacts. */
if ($c['photo_id']) {
    $m = q('SELECT file, mime, bytes FROM media WHERE id = ?', [$c['photo_id']])->fetch();
    if ($m && in_array($m['mime'], ['image/jpeg', 'image/png'], true) && $m['bytes'] <= 400 * 1024) {
        $path = realpath(UPLOAD_DIR . '/' . $m['file']);
        if ($path && str_starts_with($path, UPLOAD_DIR . DIRECTORY_SEPARATOR)) {
            $v .= vc_line('PHOTO;ENCODING=b;TYPE=' . ($m['mime'] === 'image/png' ? 'PNG' : 'JPEG') . ':' . base64_encode((string)file_get_contents($path)));
        }
    }
}
$v .= vc_line('REV:' . gmdate('Ymd\THis\Z', strtotime($c['updated_at'])));
$v .= "END:VCARD\r\n";

$file = preg_replace('/[^A-Za-z0-9-]+/', '-', $c['name']) ?: 'contact';
header('Content-Type: text/vcard; charset=utf-8');
header('Content-Disposition: attachment; filename="' . trim($file, '-') . '.vcf"');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');
echo $v;
