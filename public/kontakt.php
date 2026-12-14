<?php
/**
 * Formularz kontaktowy – wysyłka przez SMTP skrzynki na hostingu (Hostido).
 *
 * Dane logowania NIE są w tym pliku. Leżą w pliku kontakt-config.php
 * POZA folderem public_html (jeden poziom wyżej), więc nikt ich nie pobierze z sieci.
 * Wzór: kontakt-config.example.php w repozytorium.
 */

declare(strict_types=1);

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $code, array $data): void
{
    http_response_code($code);
    echo json_encode($data, JSON_UNESCAPED_UNICODE);
    exit;
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    respond(405, ['ok' => false, 'error' => 'Niedozwolona metoda.']);
}

// Tylko żądania z tej samej domeny
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
$host = $_SERVER['HTTP_HOST'] ?? '';
if ($origin !== '' && $host !== '' && parse_url($origin, PHP_URL_HOST) !== preg_replace('/:\d+$/', '', $host)) {
    respond(403, ['ok' => false, 'error' => 'Niedozwolone źródło żądania.']);
}

$configPath = dirname(__DIR__) . '/kontakt-config.php';
if (!is_file($configPath)) {
    error_log('[kontakt] Brak pliku kontakt-config.php poza public_html');
    respond(503, ['ok' => false, 'error' => 'Formularz chwilowo nie działa. Zadzwoń lub napisz na Instagramie.']);
}
$cfg = require $configPath;

$raw = file_get_contents('php://input', false, null, 0, 20000);
$body = json_decode($raw ?: '', true);
if (!is_array($body)) {
    respond(400, ['ok' => false, 'error' => 'Nieprawidłowe dane formularza.']);
}

$clean = static function ($v, int $max): string {
    if (!is_string($v)) return '';
    $v = trim(str_replace("\0", '', $v));
    return mb_substr($v, 0, $max, 'UTF-8');
};

// Pułapki na boty: ukryte pole "company" i zbyt szybkie wysłanie
$startedAt = (int)($body['startedAt'] ?? 0);
if ($clean($body['company'] ?? '', 200) !== '' || ($startedAt > 0 && (int)round(microtime(true) * 1000) - $startedAt < 2500)) {
    respond(200, ['ok' => true]);
}

// Limit: 5 wiadomości / 10 minut z jednego IP
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rlFile = sys_get_temp_dir() . '/kc_kontakt_' . hash('sha256', $ip);
$now = time();
$hits = array_filter(
    is_file($rlFile) ? (array)json_decode((string)@file_get_contents($rlFile), true) : [],
    static fn($t) => is_int($t) && $now - $t < 600
);
$hits[] = $now;
@file_put_contents($rlFile, json_encode(array_values($hits)), LOCK_EX);
if (count($hits) > 5) {
    respond(429, ['ok' => false, 'error' => 'Zbyt wiele wiadomości w krótkim czasie. Spróbuj za kilka minut.']);
}

$name    = $clean($body['name'] ?? '', 80);
$email   = $clean($body['email'] ?? '', 120);
$phone   = $clean($body['phone'] ?? '', 20);
$goal    = $clean($body['goal'] ?? '', 80);
$form    = $clean($body['form'] ?? '', 80);
$message = $clean($body['message'] ?? '', 3000);
$consent = $clean($body['consent'] ?? '', 10);

if (
    mb_strlen($name) < 2 ||
    !filter_var($email, FILTER_VALIDATE_EMAIL) ||
    $goal === '' || $form === '' ||
    mb_strlen($message) < 10 ||
    $consent === '' ||
    ($phone !== '' && !preg_match('/^[+\d\s()-]{6,20}$/', $phone))
) {
    respond(422, ['ok' => false, 'error' => 'Sprawdź poprawność pól formularza.']);
}

$oneLine = static fn(string $s): string => preg_replace('/[\r\n]+/', ' ', $s);

$text = "Nowa wiadomość ze strony kacpercholodowski.pl\n\n"
    . "Imię: {$name}\n"
    . "E-mail: {$email}\n"
    . 'Telefon: ' . ($phone !== '' ? $phone : '—') . "\n"
    . "Cel: {$goal}\n"
    . "Forma współpracy: {$form}\n\n"
    . "Wiadomość:\n{$message}\n";

$subject = 'Nowe zgłoszenie: ' . $oneLine($name) . ' – ' . $oneLine($form);

try {
    smtp_send($cfg, 'trener@kacpercholodowski.pl', $subject, $text, $oneLine($email), $oneLine($name));
} catch (Throwable $e) {
    error_log('[kontakt] ' . $e->getMessage());
    respond(502, ['ok' => false, 'error' => 'Nie udało się wysłać wiadomości. Spróbuj ponownie albo zadzwoń.']);
}

respond(200, ['ok' => true]);

/* ---------- Minimalny klient SMTP (SSL, port 465, AUTH LOGIN) ---------- */

function smtp_send(array $cfg, string $to, string $subject, string $text, string $replyTo, string $replyName): void
{
    $enc = static fn(string $s): string => '=?UTF-8?B?' . base64_encode($s) . '?=';
    $port = (int)($cfg['port'] ?? 465);
    $fp = @stream_socket_client(
        'ssl://' . $cfg['host'] . ':' . $port,
        $errno,
        $errstr,
        15,
        STREAM_CLIENT_CONNECT,
        stream_context_create(['ssl' => ['verify_peer' => true, 'verify_peer_name' => true]])
    );
    if (!$fp) throw new RuntimeException("Połączenie SMTP: $errstr ($errno)");
    stream_set_timeout($fp, 15);

    $read = static function () use ($fp): string {
        $out = '';
        while (($line = fgets($fp, 515)) !== false) {
            $out .= $line;
            if (strlen($line) < 4 || $line[3] === ' ') break;
        }
        return $out;
    };
    $cmd = static function (?string $c, array $okCodes) use ($fp, $read): void {
        if ($c !== null) fwrite($fp, $c . "\r\n");
        $res = $read();
        if (!in_array((int)substr($res, 0, 3), $okCodes, true)) {
            throw new RuntimeException('SMTP: ' . trim($res));
        }
    };

    $cmd(null, [220]);
    $cmd('EHLO ' . ($cfg['ehlo'] ?? 'kacpercholodowski.pl'), [250]);
    $cmd('AUTH LOGIN', [334]);
    $cmd(base64_encode($cfg['user']), [334]);
    $cmd(base64_encode($cfg['pass']), [235]);
    $cmd('MAIL FROM:<' . $cfg['from'] . '>', [250]);
    $cmd('RCPT TO:<' . $to . '>', [250, 251]);
    $cmd('DATA', [354]);

    $headers = [
        'Date: ' . date('r'),
        'From: ' . $enc($cfg['fromName'] ?? 'Formularz strony') . ' <' . $cfg['from'] . '>',
        'To: <' . $to . '>',
        'Reply-To: ' . $enc($replyName) . ' <' . $replyTo . '>',
        'Subject: ' . $enc($subject),
        'Message-ID: <' . bin2hex(random_bytes(12)) . '@' . substr(strrchr($cfg['from'], '@'), 1) . '>',
        'MIME-Version: 1.0',
        'Content-Type: text/plain; charset=UTF-8',
        'Content-Transfer-Encoding: base64',
    ];
    $data = implode("\r\n", $headers) . "\r\n\r\n" . chunk_split(base64_encode($text), 76, "\r\n");
    $cmd($data . "\r\n.", [250]);
    fwrite($fp, "QUIT\r\n");
    fclose($fp);
}
