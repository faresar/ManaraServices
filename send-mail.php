<?php
header('Content-Type: application/json; charset=utf-8');

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['ok' => false, 'error' => 'Method not allowed']);
    exit;
}

// Honeypot spam trap
if (!empty($_POST['website'] ?? '')) {
    echo json_encode(['ok' => true]);
    exit;
}

$name     = trim(strip_tags($_POST['fullName'] ?? ''));
$contact  = trim(strip_tags($_POST['contactValue'] ?? ''));
$language = trim(strip_tags($_POST['language'] ?? 'Arabic'));
$service  = trim(strip_tags($_POST['serviceInterest'] ?? 'General'));
$message  = trim(strip_tags($_POST['message'] ?? ''));

if ($name === '' || $contact === '') {
    http_response_code(400);
    echo json_encode(['ok' => false, 'error' => 'Name and contact info are required.']);
    exit;
}

$to      = 'info@manaracommunityservices.com';
$subject = "New Manara Inquiry: $service";
$body    = "Name: $name\n"
         . "Contact: $contact\n"
         . "Preferred Language: $language\n"
         . "Service: $service\n\n"
         . "Message:\n$message\n";

$headers = [
    'From: Manara Website <info@manaracommunityservices.com>',
    'Content-Type: text/plain; charset=UTF-8',
];

if (filter_var($contact, FILTER_VALIDATE_EMAIL)) {
    $headers[] = "Reply-To: $contact";
}

$sent = mail($to, '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, implode("\r\n", $headers));

if ($sent) {
    echo json_encode(['ok' => true]);
} else {
    http_response_code(500);
    echo json_encode(['ok' => false, 'error' => 'Unable to send email right now.']);
}
