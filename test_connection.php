<?php
// Test database connection and basic functionality
require_once 'config.php';

header('Content-Type: text/html');

echo "<h1>Budget Tracker - Database Test</h1>";

try {
    // Test database connection
    echo "<h2>✅ Database Connection: SUCCESS</h2>";
    echo "<p>Connected to database: $dbname</p>";
    
    // Test if tables exist
    $tables = ['users', 'budget_data', 'expenses', 'investments'];
    
    echo "<h2>Checking Tables:</h2>";
    foreach ($tables as $table) {
        $stmt = $conn->prepare("SHOW TABLES LIKE ?");
        $stmt->execute([$table]);
        $exists = $stmt->fetch();
        
        if ($exists) {
            echo "<p>✅ Table '$table' exists</p>";
            
            // Count records
            $stmt = $conn->prepare("SELECT COUNT(*) as count FROM $table");
            $stmt->execute();
            $count = $stmt->fetch()['count'];
            echo "<p>   Records: $count</p>";
        } else {
            echo "<p>❌ Table '$table' missing</p>";
        }
    }
    
    // Test user registration
    echo "<h2>Testing User Registration:</h2>";
    $testEmail = 'test@example.com';
    
    // Clean up test user if exists
    $stmt = $conn->prepare("DELETE FROM users WHERE email = ?");
    $stmt->execute([$testEmail]);
    
    // Insert test user
    $hashedPassword = password_hash('test123', PASSWORD_DEFAULT);
    $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $result = $stmt->execute(['Test User', $testEmail, $hashedPassword]);
    
    if ($result) {
        echo "<p>✅ Test user created successfully</p>";
        
        // Test login
        $stmt = $conn->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
        $stmt->execute([$testEmail]);
        $user = $stmt->fetch();
        
        if ($user && password_verify('test123', $user['password'])) {
            echo "<p>✅ User authentication working</p>";
            
            // Test budget data
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, ?, ?, ?)");
            $result = $stmt->execute([$user['id'], 50000, 35000, 15000]);
            
            if ($result) {
                echo "<p>✅ Budget data insertion working</p>";
            } else {
                echo "<p>❌ Budget data insertion failed</p>";
            }
            
            // Test expense
            $stmt = $conn->prepare("INSERT INTO expenses (user_id, amount, purpose, time, day, date) VALUES (?, ?, ?, ?, ?, ?)");
            $result = $stmt->execute([$user['id'], 1000, 'Test Expense', '10:30', 'Mon', '2024-01-15']);
            
            if ($result) {
                echo "<p>✅ Expense insertion working</p>";
            } else {
                echo "<p>❌ Expense insertion failed</p>";
            }
            
            // Test investment
            $stmt = $conn->prepare("INSERT INTO investments (user_id, category, amount) VALUES (?, ?, ?)");
            $result = $stmt->execute([$user['id'], 'mutual-funds', 5000]);
            
            if ($result) {
                echo "<p>✅ Investment insertion working</p>";
            } else {
                echo "<p>❌ Investment insertion failed</p>";
            }
            
        } else {
            echo "<p>❌ User authentication failed</p>";
        }
        
        // Clean up test data
        $stmt = $conn->prepare("DELETE FROM users WHERE email = ?");
        $stmt->execute([$testEmail]);
        
    } else {
        echo "<p>❌ Test user creation failed</p>";
    }
    
    echo "<h2>🎉 Test Complete!</h2>";
    echo "<p>If all tests pass, your database setup is working correctly.</p>";
    echo "<p>You can now use the Budget Tracker application.</p>";
    
} catch(PDOException $e) {
    echo "<h2>❌ Database Connection: FAILED</h2>";
    echo "<p>Error: " . $e->getMessage() . "</p>";
    echo "<h3>Troubleshooting:</h3>";
    echo "<ul>";
    echo "<li>Check MySQL server is running</li>";
    echo "<li>Verify database credentials in config.php</li>";
    echo "<li>Ensure database 'budget_tracker' exists</li>";
    echo "<li>Check PHP MySQL extension is installed</li>";
    echo "</ul>";
}
?>
