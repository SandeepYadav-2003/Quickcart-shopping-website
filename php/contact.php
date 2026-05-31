<?php
// Basic PHP contact handler for local server/XAMPP deployment.
// GitHub Pages does not run PHP, so use this only on a PHP-supported server.

if ($_SERVER["REQUEST_METHOD"] !== "POST") {
    http_response_code(405);
    echo "Method not allowed";
    exit;
}

$name = htmlspecialchars(trim($_POST["name"] ?? ""));
$email = filter_var(trim($_POST["email"] ?? ""), FILTER_VALIDATE_EMAIL);
$subject = htmlspecialchars(trim($_POST["subject"] ?? ""));
$message = htmlspecialchars(trim($_POST["message"] ?? ""));

if (!$name || !$email || !$subject || !$message) {
    http_response_code(400);
    echo "Please fill all fields correctly.";
    exit;
}

// Demo response. For production, configure mail() or save to database.
echo "Thank you, " . $name . ". Your message has been received.";
?>
