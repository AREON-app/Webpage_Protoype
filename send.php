<?php
/*
 * AREON early-access sign-up.
 * The form on index.html posts here. Each valid sign-up is emailed to TO_ADDRESS
 * and also added to signups/signups.csv (that folder is closed to the web by its .htaccess),
 * so no sign-up is lost if an email goes missing.
 * Answers with JSON: {"ok": true} or {"ok": false, "error": "..."}.
 */
declare(strict_types=1);

const TO_ADDRESS   = 'hello@areon.app';   // where sign-ups are sent
const FROM_ADDRESS = 'hello@areon.app';   // must be an address on your own domain at Infomaniak

const ROLES  = ['Horse owner', 'Stable or yard manager', 'Vet', 'Farrier', 'Other specialist', 'Nutrition company'];
const HORSES = ['', '1', '2–3', '4–5', '6+'];
const HEARD  = ['', 'Instagram', 'Friend or stable', 'Vet or specialist', 'Event', 'Other'];

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply(int $status, bool $ok, string $error = ''): void {
    http_response_code($status);
    echo json_encode($error === '' ? ['ok' => $ok] : ['ok' => $ok, 'error' => $error]);
    exit;
}

// One line of plain text: no line breaks (so nothing can be added to the email headers), limited length.
function field(string $key, int $max = 200): string {
    $value = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    $value = preg_replace('/[\r\n\t\x00-\x1F\x7F]+/u', ' ', $value) ?? '';
    return trim(mb_substr($value, 0, $max));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    reply(405, false, 'Method not allowed');
}

// Spam trap: people never see this field, bots fill it in. Pretend it worked and send nothing.
if (field('website') !== '') {
    reply(200, true);
}

$email   = field('email', 254);
$role    = field('role');
$horses  = field('horses');
$heard   = field('heard');
$consent = field('consent');

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) reply(422, false, 'Please check your email address.');
if (!in_array($role, ROLES, true))               reply(422, false, 'Please choose what describes you best.');
if (!in_array($horses, HORSES, true))            $horses = '';
if (!in_array($heard, HEARD, true))              $heard = '';
if ($consent !== 'yes')                          reply(422, false, 'Please tick the consent box.');

$when = (new DateTimeImmutable('now', new DateTimeZone('Europe/Zurich')))->format('Y-m-d H:i');

// 1. Keep a copy on the server
$dir = __DIR__ . '/signups';
$saved = false;
if (is_dir($dir) || @mkdir($dir, 0750, true)) {
    $file = $dir . '/signups.csv';
    $isNew = !file_exists($file);
    $fh = @fopen($file, 'ab');
    if ($fh) {
        if (flock($fh, LOCK_EX)) {
            if ($isNew) fputcsv($fh, ['time', 'email', 'role', 'horses', 'heard_from', 'consent'], ',', '"', '');
            // a leading = + - @ would make spreadsheets run it as a formula
            $safe = array_map(fn($v) => preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v, [$when, $email, $role, $horses, $heard, 'yes']);
            $saved = fputcsv($fh, $safe, ',', '"', '') !== false;
            flock($fh, LOCK_UN);
        }
        fclose($fh);
    }
}

// 2. Email the team
$subject = 'New early-access sign-up: ' . $role;
$body = "Someone joined the AREON early-access list.\n\n"
      . "Email:      $email\n"
      . "I am a:     $role\n"
      . "Horses:     " . ($horses !== '' ? $horses : '–') . "\n"
      . "Heard from: " . ($heard !== '' ? $heard : '–') . "\n"
      . "Consent:    yes, email them when the first demo is ready, plus a few updates\n"
      . "Time:       $when (Zurich)\n\n"
      . "Reply to this email to write to them directly.\n";
$headers = [
    'From: AREON website <' . FROM_ADDRESS . '>',
    'Reply-To: ' . $email,
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: 8bit',
];
$mailed = mail(
    TO_ADDRESS,
    '=?UTF-8?B?' . base64_encode($subject) . '?=',
    $body,
    implode("\r\n", $headers),
    '-f' . FROM_ADDRESS
);

// The visitor sees success only if the sign-up was really kept somewhere
if ($mailed || $saved) {
    reply(200, true);
}
reply(500, false, 'Could not save the sign-up.');
