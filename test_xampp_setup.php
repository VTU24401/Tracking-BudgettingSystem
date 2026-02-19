<?php
// Test database connection
require_once 'config.php';

header('Content-Type: text/html');

echo "<h2>Database Connection Test</h2>";

try {
    // Test basic connection
    $stmt = $conn->query("SELECT 1");
    echo "<p style='color: green;'>✅ Database connection successful!</p>";
    
    // Test database exists
    $stmt = $conn->query("SHOW TABLES");
    $tables = $stmt->fetchAll(PDO::FETCH_COLUMN);
    
    echo "<h3>Tables in budget_tracker database:</h3>";
    echo "<ul>";
    foreach ($tables as $table) {
        echo "<li style='color: green;'>✅ $table</li>";
    }
    echo "</ul>";
    
    // Test if all required tables exist
    $requiredTables = ['users', 'budget_data', 'expenses', 'investments'];
    $missingTables = array_diff($requiredTables, $tables);
    
    if (empty($missingTables)) {
        echo "<p style='color: green;'>✅ All required tables exist!</p>";
    } else {
        echo "<p style='color: red;'>❌ Missing tables: " . implode(', ', $missingTables) . "</p>";
        echo "<p>Please import database_setup.sql in phpMyAdmin</p>";
    }
    
    // Test users table structure
    if (in_array('users', $tables)) {
        $stmt = $conn->query("DESCRIBE users");
        $columns = $stmt->fetchAll(PDO::FETCH_COLUMN);
        echo "<h3>Users table columns:</h3>";
        echo "<ul>";
        foreach ($columns as $column) {
            echo "<li>$column</li>";
        }
        echo "</ul>";
    }
    
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Database connection failed: " . $e->getMessage() . "</p>";
    echo "<p>Please check:</p>";
    echo "<ul>";
    echo "<li>MySQL service is running in XAMPP</li>";
    echo "<li>Database 'budget_tracker' exists</li>";
    echo "<li>config.php has correct credentials</li>";
    echo "</ul>";
}

echo "<h2>PHP Configuration</h2>";
echo "<p>PHP Version: " . phpversion() . "</p>";
echo "<p>PDO MySQL Support: " . (extension_loaded('pdo_mysql') ? '✅ Enabled' : '❌ Disabled') . "</p>";
echo "<p>Error Reporting: " . (ini_get('display_errors') ? '✅ Enabled' : '❌ Disabled') . "</p>";

echo "<h2>Test POST Request</h2>";
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    echo "<p style='color: green;'>✅ POST requests are working!</p>";
} else {
    echo "<form method='post'><button type='submit'>Test POST Request</button></form>";
}
?>
