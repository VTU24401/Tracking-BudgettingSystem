<?php
// Simple test to check if PHP is working
header('Content-Type: application/json');

try {
    // Test basic PHP functionality
    $response = [
        'success' => true,
        'message' => 'PHP is working!',
        'server_info' => [
            'php_version' => phpversion(),
            'server_software' => $_SERVER['SERVER_SOFTWARE'] ?? 'Unknown',
            'request_method' => $_SERVER['REQUEST_METHOD'] ?? 'Unknown',
            'request_uri' => $_SERVER['REQUEST_URI'] ?? 'Unknown',
            'timestamp' => date('Y-m-d H:i:s')
        ]
    ];
    
    // Test POST data reception
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $response['post_data'] = $_POST;
        $response['raw_input'] = file_get_contents('php://input');
    }
    
    echo json_encode($response, JSON_PRETTY_PRINT);
    
} catch (Exception $e) {
    echo json_encode([
        'success' => false,
        'message' => 'PHP Error: ' . $e->getMessage(),
        'error_details' => [
            'file' => $e->getFile(),
            'line' => $e->getLine(),
            'trace' => $e->getTraceAsString()
        ]
    ]);
}
?>
