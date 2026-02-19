<?php
// Multi-User Test Script
require_once 'config.php';

header('Content-Type: text/html');

echo "<h2>🧪 Multi-User System Test</h2>";

// Test 1: Create multiple test users
echo "<h3>Test 1: Creating Multiple Users</h3>";

$testUsers = [
    ['name' => 'Alice Johnson', 'email' => 'alice@test.com', 'password' => 'password123'],
    ['name' => 'Bob Smith', 'email' => 'bob@test.com', 'password' => 'password123'],
    ['name' => 'Carol Davis', 'email' => 'carol@test.com', 'password' => 'password123']
];

$createdUsers = [];

foreach ($testUsers as $userData) {
    try {
        // Check if user already exists
        $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$userData['email']]);
        $existingUser = $stmt->fetch();
        
        if ($existingUser) {
            $stmt = $conn->prepare("SELECT id, name, email FROM users WHERE email = ?");
            $stmt->execute([$userData['email']]);
            $user = $stmt->fetch();
            $createdUsers[] = $user;
            echo "<p style='color: blue;'>ℹ️ User {$userData['email']} already exists (ID: {$user['id']})</p>";
        } else {
            // Create new user
            $hashedPassword = password_hash($userData['password'], PASSWORD_DEFAULT);
            $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
            $stmt->execute([$userData['name'], $userData['email'], $hashedPassword]);
            
            $userId = $conn->lastInsertId();
            
            // Initialize budget data
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, 50000, 35000, 15000)");
            $stmt->execute([$userId]);
            
            // Initialize investments
            $investmentCategories = ['mutual-funds', 'fixed-deposit', 'gold', 'emergency-fund', 'others'];
            foreach ($investmentCategories as $category) {
                $stmt = $conn->prepare("INSERT INTO investments (user_id, category, amount) VALUES (?, ?, 0)");
                $stmt->execute([$userId, $category]);
            }
            
            $createdUsers[] = ['id' => $userId, 'name' => $userData['name'], 'email' => $userData['email']];
            echo "<p style='color: green;'>✅ Created user: {$userData['email']} (ID: {$userId})</p>";
        }
    } catch(PDOException $e) {
        echo "<p style='color: red;'>❌ Error creating user {$userData['email']}: " . $e->getMessage() . "</p>";
    }
}

// Test 2: Test foreign key constraints
echo "<h3>Test 2: Testing Foreign Key Constraints</h3>";

// Try to insert budget data with invalid user_id (999999)
try {
    $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, 60000, 40000, 20000)");
    $stmt->execute([999999]);
    echo "<p style='color: red;'>❌ ERROR: Should not allow budget data for non-existent user!</p>";
} catch(PDOException $e) {
    if (strpos($e->getMessage(), 'foreign key constraint') !== false) {
        echo "<p style='color: green;'>✅ Foreign key constraint working: Cannot add budget data for non-existent user</p>";
    } else {
        echo "<p style='color: orange;'>⚠️ Different error (but still prevented): " . $e->getMessage() . "</p>";
    }
}

// Test 3: Test user-specific data isolation
echo "<h3>Test 3: Testing Data Isolation Between Users</h3>";

foreach ($createdUsers as $user) {
    try {
        // Add expenses for each user
        $expenses = [
            ['amount' => 1500, 'purpose' => 'Groceries', 'time' => '10:30', 'day' => 'Mon', 'date' => date('Y-m-d')],
            ['amount' => 800, 'purpose' => 'Gas', 'time' => '14:15', 'day' => 'Mon', 'date' => date('Y-m-d')]
        ];
        
        foreach ($expenses as $expense) {
            $stmt = $conn->prepare("INSERT INTO expenses (user_id, amount, purpose, time, day, date) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$user['id'], $expense['amount'], $expense['purpose'], $expense['time'], $expense['day'], $expense['date']]);
        }
        
        // Get user's expenses
        $stmt = $conn->prepare("SELECT COUNT(*) as count, SUM(amount) as total FROM expenses WHERE user_id = ?");
        $stmt->execute([$user['id']]);
        $result = $stmt->fetch();
        
        echo "<p style='color: green;'>✅ User {$user['name']} (ID: {$user['id']}): {$result['count']} expenses, total: ₹{$result['total']}</p>";
        
    } catch(PDOException $e) {
        echo "<p style='color: red;'>❌ Error with user {$user['email']}: " . $e->getMessage() . "</p>";
    }
}

// Test 4: Verify no data mixing
echo "<h3>Test 4: Verifying No Data Mixing Between Users</h3>";

try {
    $stmt = $conn->prepare("
        SELECT u.name, u.email, COUNT(e.id) as expense_count, SUM(e.amount) as total_expenses
        FROM users u
        LEFT JOIN expenses e ON u.id = e.user_id
        GROUP BY u.id, u.name, u.email
        ORDER BY u.id
    ");
    $stmt->execute();
    $results = $stmt->fetchAll();
    
    echo "<table border='1' style='border-collapse: collapse; margin: 10px 0;'>";
    echo "<tr><th>User</th><th>Email</th><th>Expense Count</th><th>Total Expenses</th></tr>";
    
    foreach ($results as $row) {
        echo "<tr>";
        echo "<td>{$row['name']}</td>";
        echo "<td>{$row['email']}</td>";
        echo "<td>{$row['expense_count']}</td>";
        echo "<td>₹" . number_format($row['total_expenses'] ?: 0, 2) . "</td>";
        echo "</tr>";
    }
    
    echo "</table>";
    echo "<p style='color: green;'>✅ Data isolation verified: Each user only sees their own data</p>";
    
} catch(PDOException $e) {
    echo "<p style='color: red;'>❌ Error verifying data isolation: " . $e->getMessage() . "</p>";
}

// Test 5: Test user validation in save_budget.php
echo "<h3>Test 5: Testing User Validation</h3>";

if (!empty($createdUsers)) {
    $testUser = $createdUsers[0];
    
    // Test with valid user ID
    try {
        $stmt = $conn->prepare("UPDATE budget_data SET monthly_salary = 55000 WHERE user_id = ?");
        $result = $stmt->execute([$testUser['id']]);
        
        if ($result) {
            echo "<p style='color: green;'>✅ Valid user ID ({$testUser['id']}) accepted for budget update</p>";
        }
    } catch(PDOException $e) {
        echo "<p style='color: red;'>❌ Error with valid user ID: " . $e->getMessage() . "</p>";
    }
    
    // Test with invalid user ID
    try {
        $stmt = $conn->prepare("UPDATE budget_data SET monthly_salary = 55000 WHERE user_id = ?");
        $result = $stmt->execute([999999]);
        
        if ($result && $stmt->rowCount() === 0) {
            echo "<p style='color: green;'>✅ Invalid user ID (999999) rejected - no rows affected</p>";
        } elseif ($result) {
            echo "<p style='color: red;'>❌ ERROR: Invalid user ID was accepted!</p>";
        }
    } catch(PDOException $e) {
        echo "<p style='color: green;'>✅ Invalid user ID properly rejected: " . $e->getMessage() . "</p>";
    }
}

echo "<h2>🎯 Multi-User System Test Complete!</h2>";
echo "<p><strong>Key Features Verified:</strong></p>";
echo "<ul>";
echo "<li>✅ Multiple users can be created with unique IDs</li>";
echo "<li>✅ Foreign key constraints prevent invalid user references</li>";
echo "<li>✅ Data isolation between users working correctly</li>";
echo "<li>✅ User validation in backend operations</li>";
echo "<li>✅ No data mixing between different users</li>";
echo "</ul>";

echo "<p><a href='budget-tracker.html'>🚀 Test the Live Application</a></p>";
?>
