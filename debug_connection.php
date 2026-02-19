<?php
// Debug script to test signup and login responses
require_once 'config.php';

header('Content-Type: application/json');

// Test database connection
try {
    $stmt = $conn->query("SELECT 1");
    echo json_encode([
        'success' => true,
        'message' => 'Database connection successful',
        'database_info' => [
            'host' => $host,
            'database' => $dbname,
            'tables_exist' => []
        ]
    ]);
    
    // Check if required tables exist
    $tables = ['users', 'budget_data', 'expenses', 'investments'];
    foreach ($tables as $table) {
        $stmt = $conn->query("SHOW TABLES LIKE '$table'");
        $exists = $stmt->rowCount() > 0;
        $response['database_info']['tables_exist'][$table] = $exists;
    }
    
    echo json_encode($response);
    
} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => 'Database connection failed: ' . $e->getMessage(),
        'config_check' => [
            'host' => $host ?? 'not set',
            'dbname' => $dbname ?? 'not set',
            'username' => $username ?? 'not set'
        ]
    ]);
}
?>
