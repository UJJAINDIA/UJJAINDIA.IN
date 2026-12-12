<?php
/* Contact form: saves every enquiry in the database (Admin > Messages) and emails it to notify_emails. */
require __DIR__ . '/../inc/bootstrap.php';
if ($_SERVER['REQUEST_METHOD'] !== 'POST') json_out(['error' => 'Use POST.'], 405);

$body = json_decode(file_get_contents('php://input') ?: '', true);
if (!is_array($body)) json_out(['error' => 'The request was not valid. Refresh the page and try again.'], 400);
$str = fn($k, $max = 5000) => is_string($body[$k] ?? null) ? mb_substr(trim($body[$k]), 0, $max) : '';

if ($str('website') !== '') json_out(['ok' => true]); // honeypot: bots fill the hidden field

$d = ['name' => $str('name', 120), 'email' => $str('email', 200), 'phone' => $str('phone', 40), 'company' => $str('company', 200),
      'service' => $str('service', 120), 'budget' => $str('budget', 60), 'details' => $str('details'), 'intent' => $str('intent', 20)];

$fields = [];
if (mb_strlen($d['name']) < 2) $fields['name'] = 'Enter your full name.';
if (!filter_var($d['email'], FILTER_VALIDATE_EMAIL)) $fields['email'] = 'Enter a valid email address.';
if ($d['phone'] !== '' && !preg_match('/^[+()\d\s-]{7,20}$/', $d['phone'])) $fields['phone'] = 'Enter a valid phone number.';
if ($d['service'] === '') $fields['service'] = 'Choose the service you need.';
if (mb_strlen($d['details']) < 20) $fields['details'] = 'Tell us a little more about the project.';
if ($fields) json_out(['error' => 'Some fields need attention.', 'fields' => $fields], 422);

try {
    $ip = client_ip();
    $recent = (int)q('SELECT COUNT(*) FROM messages WHERE ip = ? AND created_at > (NOW() - INTERVAL 10 MINUTE)', [$ip])->fetchColumn();
    if ($recent >= 5) json_out(['error' => 'Too many enquiries from this connection. Wait a few minutes and try again.'], 429);
    q('INSERT INTO messages (name, email, phone, company, service, budget, intent, details, ip) VALUES (?,?,?,?,?,?,?,?,?)',
      [$d['name'], $d['email'], $d['phone'], $d['company'], $d['service'], $d['budget'], $d['intent'], $d['details'], $ip]);
} catch (Throwable $ex) {
    error_log('[contact] ' . $ex->getMessage());
    json_out(['error' => 'Online enquiries are temporarily unavailable. Please call or email us directly.'], 503);
}

$to = cfg('notify_emails');
if ($to !== '' && function_exists('mail')) {
    $clean = fn($s) => str_replace(["\r", "\n"], ' ', $s);
    $lines = [];
    foreach (['Name' => 'name', 'Email' => 'email', 'Phone' => 'phone', 'Company' => 'company', 'Service' => 'service', 'Budget' => 'budget', 'Type' => 'intent'] as $label => $k) {
        if ($d[$k] !== '') $lines[] = "$label: " . $clean($d[$k]);
    }
    $text = implode("\n", $lines) . "\n\nProject details:\n" . $d['details'] . "\n\nAlso saved in Admin > Messages.";
    $headers = 'From: UJJAINDIA Website <' . $clean(cfg('mail_from')) . ">\r\nReply-To: " . $clean($d['email']) . "\r\nContent-Type: text/plain; charset=UTF-8";
    if (!@mail($to, '=?UTF-8?B?' . base64_encode('New enquiry from ' . $clean($d['name'])) . '?=', $text, $headers)) error_log('[contact] mail() failed; enquiry is saved in the database');
}
json_out(['ok' => true]);
