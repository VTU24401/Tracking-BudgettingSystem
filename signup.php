<?php
require_once 'config.php';

// Set content type FIRST - before any output
header('Content-Type: application/json');

// Disable any HTML error reporting that might interfere
error_reporting(0);
ini_set('display_errors', 0);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Get form data
        $name = trim($_POST['name'] ?? '');
        $email = trim($_POST['email'] ?? '');
        $password = $_POST['password'] ?? '';
        $confirmPassword = $_POST['confirmPassword'] ?? '';
        
        // Basic validation
        if (empty($name) || empty($email) || empty($password)) {
            echo json_encode([
                'success' => false,
                'message' => 'All fields are required'
            ]);
            exit;
        }
        
        if ($password !== $confirmPassword) {
            echo json_encode([
                'success' => false,
                'message' => 'Passwords do not match'
            ]);
            exit;
        }
        
        // Check if email already exists
        $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
        $stmt->execute([$email]);
        if ($stmt->fetch()) {
            echo json_encode([
                'success' => false,
                'message' => 'Email already exists'
            ]);
            exit;
        }
        
        // Create user
        $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
        $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
        $result = $stmt->execute([$name, $email, $hashedPassword]);
        
        if ($result) {
            $userId = $conn->lastInsertId();
            
            // Initialize budget data
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, 0, 0, 0)");
            $budgetResult = $stmt->execute([$userId]);
            
            // Initialize investments
            $categories = ['mutual-funds', 'fixed-deposit', 'gold', 'emergency-fund', 'others'];
            foreach ($categories as $category) {
                $stmt = $conn->prepare("INSERT INTO investments (user_id, category, amount) VALUES (?, ?, 0)");
                $stmt->execute([$userId, $category]);
            }
            
            // CRITICAL: Ensure user ID is returned as integer
            $userIdInt = (int)$userId;
            
            // Return success response with proper format
            $response = [
                'success' => true,
                'message' => 'Account created successfully and stored in database!',
                'user' => [
                    'id' => $userIdInt,  // Force integer type
                    'name' => $name,
                    'email' => $email
                ],
                'debug' => [
                    'stored_in_db' => true,
                    'user_id' => $userIdInt,
                    'budget_initialized' => $budgetResult,
                    'investments_count' => count($categories)
                ]
            ];
            
            // Clean output buffer and send JSON
            if (ob_get_length()) ob_clean();
            echo json_encode($response);
            exit;
        } else {
            throw new Exception('Failed to insert user into database');
        }
        
    } catch (Exception $e) {
        // Clean any previous output
        if (ob_get_length()) ob_clean();
        
        echo json_encode([
            'success' => false,
            'message' => 'Registration failed: ' . $e->getMessage()
        ]);
        exit;
    }
}

// If not POST
echo json_encode([
    'success' => false,
    'message' => 'POST method required'
]);
?>
