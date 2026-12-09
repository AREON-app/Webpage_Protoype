<?php
/*
 * AREON early-access sign-up.
 * The form on index.html posts here. Each valid sign-up is emailed to TO_ADDRESS
 * and also added to signups/signups.csv (that folder is closed to the web by its .htaccess),
 * so no sign-up is lost if an email goes missing.
 * Answers with JSON: {"ok": true} or {"ok": false, "error": "..."}.
 *
 * Self-check: open https://areon.app/send.php?check=1 in a browser.
 * It shows whether PHP, email sending and the sign-up list work on this server. It sends nothing.
 * Works with PHP 7.0 and newer.
 */

define('TO_ADDRESS',   'hello@areon.app');   // where sign-ups are sent
define('FROM_ADDRESS', 'hello@areon.app');   // must be a real mailbox on your own domain at Infomaniak

$ROLES  = array('Horse owner', 'Stable or yard manager', 'Vet', 'Farrier', 'Other specialist', 'Nutrition company');
$HORSES = array('', '1', '2–3', '4–5', '6+');
$HEARD  = array('', 'Instagram', 'Friend or stable', 'Vet or specialist', 'Event', 'Other');
$LANGS  = array('en' => 'English', 'de' => 'German', 'fr' => 'French');

header('Content-Type: application/json; charset=utf-8');
header('X-Content-Type-Options: nosniff');
header('Cache-Control: no-store');

function reply($status, $ok, $error = '', $extra = array()) {
    http_response_code($status);
    $out = array('ok' => $ok);
    if ($error !== '') $out['error'] = $error;
    echo json_encode($out + $extra, JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE);
    exit;
}

// Any unexpected PHP problem still answers in JSON, with a short reason
set_exception_handler(function ($e) { reply(500, false, 'Server error: ' . $e->getMessage()); });
register_shutdown_function(function () {
    $e = error_get_last();
    if ($e && in_array($e['type'], array(E_ERROR, E_CORE_ERROR, E_COMPILE_ERROR), true)) {
        echo json_encode(array('ok' => false, 'error' => 'Server error: ' . $e['message']));
    }
});

function cut($s, $max) { return function_exists('mb_substr') ? mb_substr($s, 0, $max, 'UTF-8') : substr($s, 0, $max); }

// One line of plain text: no line breaks (so nothing can be added to the email headers), limited length.
function field($key, $max = 200) {
    $value = isset($_POST[$key]) && is_string($_POST[$key]) ? $_POST[$key] : '';
    $value = preg_replace('/[\x00-\x1F\x7F]+/', ' ', $value);
    return trim(cut((string) $value, $max));
}

$dir  = __DIR__ . '/signups';
$file = $dir . '/signups.csv';

/* ---------- self-check ---------- */
if (isset($_GET['check'])) {
    $writable = (is_dir($dir) || @mkdir($dir, 0750, true)) && is_writable($dir);
    reply(200, true, '', array(
        'php_version'            => PHP_VERSION,
        'mail_function'          => function_exists('mail') ? 'available' : 'MISSING: ask Infomaniak to enable PHP mail()',
        'signup_folder_writable' => $writable ? 'yes' : 'NO: set the "signups" folder permissions to 755 (or 775)',
        'signups_saved_so_far'   => is_file($file) ? max(0, count(file($file)) - 1) : 0,
        'sends_to'               => TO_ADDRESS,
        'sends_from'             => FROM_ADDRESS,
    ));
}

if ((isset($_SERVER['REQUEST_METHOD']) ? $_SERVER['REQUEST_METHOD'] : '') !== 'POST') {
    reply(405, false, 'Method not allowed. To test the server, open send.php?check=1');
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
$lang    = field('lang', 2);

if (!filter_var($email, FILTER_VALIDATE_EMAIL)) reply(422, false, 'Please check your email address.');
if (!in_array($role, $ROLES, true))              reply(422, false, 'Please choose what describes you best.');
if (!in_array($horses, $HORSES, true))           $horses = '';
if (!in_array($heard, $HEARD, true))             $heard = '';
if (!isset($LANGS[$lang]))                       $lang = 'en';
if ($consent !== 'yes')                          reply(422, false, 'Please tick the consent box.');

$when = (new DateTime('now', new DateTimeZone('Europe/Zurich')))->format('Y-m-d H:i');

// 1. Keep a copy on the server
$saved = false;
if (is_dir($dir) || @mkdir($dir, 0750, true)) {
    $isNew = !file_exists($file);
    $fh = @fopen($file, 'ab');
    if ($fh) {
        if (flock($fh, LOCK_EX)) {
            if ($isNew) fputcsv($fh, array('time', 'email', 'role', 'horses', 'heard_from', 'consent', 'language'));
            $row = array($when, $email, $role, $horses, $heard, 'yes', $lang);
            // a leading = + - @ would make spreadsheets run it as a formula
            foreach ($row as $i => $v) { if (preg_match('/^[=+\-@]/', $v)) $row[$i] = "'" . $v; }
            $saved = fputcsv($fh, $row) !== false;
            flock($fh, LOCK_UN);
        }
        fclose($fh);
    }
}

// 2. Email the team
$mailed = false;
if (function_exists('mail')) {
    $subject = 'New early-access sign-up: ' . $role;
    $body = "Someone joined the AREON early-access list.\n\n"
          . "Email:      $email\n"
          . "I am a:     $role\n"
          . "Horses:     " . ($horses !== '' ? $horses : '–') . "\n"
          . "Heard from: " . ($heard !== '' ? $heard : '–') . "\n"
          . "Language:   " . $LANGS[$lang] . " (write to them in this language)\n"
          . "Consent:    yes, email them when the first demo is ready, plus a few updates\n"
          . "Time:       $when (Zurich)\n\n"
          . "Reply to this email to write to them directly.\n";
    $headers = implode("\r\n", array(
        'From: AREON website <' . FROM_ADDRESS . '>',
        'Reply-To: ' . $email,
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: 8bit',
    ));
    $encSubject = '=?UTF-8?B?' . base64_encode($subject) . '?=';
    $mailed = @mail(TO_ADDRESS, $encSubject, $body, $headers, '-f' . FROM_ADDRESS);
    if (!$mailed) $mailed = @mail(TO_ADDRESS, $encSubject, $body, $headers);   // some servers refuse the -f option
}

// The visitor sees success only if the sign-up was really kept somewhere
if ($mailed || $saved) {
    reply(200, true);
}
reply(500, false, 'Could not email or save the sign-up. Open send.php?check=1 to see why.');
