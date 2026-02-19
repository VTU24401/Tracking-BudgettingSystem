<?php
// Test signup response format
require_once 'config.php';

header('Content-Type: application/json');

// Simulate a successful signup response
echo json_encode([
    'success' => true,
    'message' => 'Test successful signup response',
    'user' => [
        'id' => 123,
        'name' => 'Test User',
        'email' => 'test@example.com'
    ]
]);
?>
