<?php
// Test signup database storage
require_once 'config.php';

header('Content-Type: text/html');

echo "<h2>🧪 Testing Signup Database Storage</h2>";

// Test 1: Check database connection
echo "<h3>Test 1: Database Connection</h3>";
try {
    $stmt = $conn->query("SELECT 1");
    echo "<p style='color: green;'>✅ Database connected successfully</p>";
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Database connection failed: " . $e->getMessage() . "</p>";
    exit;
}

// Test 2: Check if users table exists
echo "<h3>Test 2: Users Table</h3>";
try {
    $stmt = $conn->query("SHOW TABLES LIKE 'users'");
    if ($stmt->rowCount() > 0) {
        echo "<p style='color: green;'>✅ Users table exists</p>";
    } else {
        echo "<p style='color: red;'>❌ Users table missing</p>";
        exit;
    }
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Error checking users table: " . $e->getMessage() . "</p>";
}

// Test 3: Create a test user
echo "<h3>Test 3: Creating Test User</h3>";
$testEmail = 'test_' . time() . '@example.com';
$testName = 'Test User ' . time();
$testPassword = 'password123';

try {
    // Hash password
    $hashedPassword = password_hash($testPassword, PASSWORD_DEFAULT);
    
    // Insert user
    $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
    $result = $stmt->execute([$testName, $testEmail, $hashedPassword]);
    
    if ($result) {
        $userId = $conn->lastInsertId();
        echo "<p style='color: green;'>✅ Test user created successfully (ID: $userId)</p>";
        echo "<p><strong>Name:</strong> $testName</p>";
        echo "<p><strong>Email:</strong> $testEmail</p>";
        echo "<p><strong>Password:</strong> $testPassword</p>";
        
        // Test 4: Verify user was stored
        echo "<h3>Test 4: Verifying User Storage</h3>";
        $stmt = $conn->prepare("SELECT id, name, email, created_at FROM users WHERE id = ?");
        $stmt->execute([$userId]);
        $storedUser = $stmt->fetch();
        
        if ($storedUser) {
            echo "<p style='color: green;'>✅ User successfully stored in database</p>";
            echo "<table border='1' style='border-collapse: collapse; margin: 10px 0;'>";
            echo "<tr><th>ID</th><th>Name</th><th>Email</th><th>Created At</th></tr>";
            echo "<tr>";
            echo "<td>{$storedUser['id']}</td>";
            echo "<td>{$storedUser['name']}</td>";
            echo "<td>{$storedUser['email']}</td>";
            echo "<td>{$storedUser['created_at']}</td>";
            echo "</tr>";
            echo "</table>";
            
            // Test 5: Initialize budget data
            echo "<h3>Test 5: Creating Budget Data</h3>";
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, 0, 0, 0)");
            $budgetResult = $stmt->execute([$userId]);
            
            if ($budgetResult) {
                echo "<p style='color: green;'>✅ Budget data initialized for user</p>";
            } else {
                echo "<p style='color: red;'>❌ Failed to initialize budget data</p>";
            }
            
        } else {
            echo "<p style='color: red;'>❌ User not found in database after insertion</p>";
        }
        
    } else {
        echo "<p style='color: red;'>❌ Failed to create test user</p>";
    }
    
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Error creating test user: " . $e->getMessage() . "</p>";
}

// Test 6: Show all users in database
echo "<h3>Test 6: All Users in Database</h3>";
try {
    $stmt = $conn->query("SELECT id, name, email, created_at FROM users ORDER BY created_at DESC LIMIT 10");
    $users = $stmt->fetchAll();
    
    if (count($users) > 0) {
        echo "<table border='1' style='border-collapse: collapse; margin: 10px 0;'>";
        echo "<tr><th>ID</th><th>Name</th><th>Email</th><th>Created At</th></tr>";
        
        foreach ($users as $user) {
            echo "<tr>";
            echo "<td>{$user['id']}</td>";
            echo "<td>{$user['name']}</td>";
            echo "<td>{$user['email']}</td>";
            echo "<td>{$user['created_at']}</td>";
            echo "</tr>";
        }
        echo "</table>";
        echo "<p><strong>Total users:</strong> " . count($users) . "</p>";
    } else {
        echo "<p style='color: orange;'>⚠️ No users found in database</p>";
    }
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Error fetching users: " . $e->getMessage() . "</p>";
}

echo "<h2>🎯 Test Complete!</h2>";
echo "<p><a href='budget-tracker.html'>🚀 Go to Application</a></p>";
echo "<p><strong>Note:</strong> Use the test credentials above to verify signup works in the application.</p>";
?>
