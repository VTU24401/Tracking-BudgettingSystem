<?php
// Debug version of signup.php to see exactly what's happening
error_reporting(E_ALL);
ini_set('display_errors', 1);

require_once 'config.php';

// Set content type FIRST
header('Content-Type: application/json');

// Log what we're doing
error_log("Debug: signup.php called with method: " . $_SERVER['REQUEST_METHOD']);

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    error_log("Debug: Processing POST request");
    
    // Get form data
    $name = trim($_POST['name'] ?? '');
    $email = trim($_POST['email'] ?? '');
    $password = $_POST['password'] ?? '';
    $confirmPassword = $_POST['confirmPassword'] ?? '';
    
    error_log("Debug: Received data - name: $name, email: $email");
    
    // Validation
    $errors = [];
    
    if (empty($name)) {
        $errors[] = 'Name is required';
    }
    
    if (empty($email)) {
        $errors[] = 'Email is required';
    } elseif (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
        $errors[] = 'Please enter a valid email';
    }
    
    if (empty($password)) {
        $errors[] = 'Password is required';
    } elseif (strlen($password) < 6) {
        $errors[] = 'Password must be at least 6 characters';
    }
    
    if ($password !== $confirmPassword) {
        $errors[] = 'Passwords do not match';
    }
    
    error_log("Debug: Validation errors: " . implode(', ', $errors));
    
    // Check if email already exists
    if (empty($errors)) {
        try {
            error_log("Debug: Checking if email exists: $email");
            $stmt = $conn->prepare("SELECT id FROM users WHERE email = ?");
            $stmt->execute([$email]);
            if ($stmt->fetch()) {
                $errors[] = 'Email already exists';
            }
        } catch(PDOException $e) {
            $errors[] = 'Database error: ' . $e->getMessage();
            error_log("Debug: Database error checking email: " . $e->getMessage());
        }
    }
    
    // If no errors, create user
    if (empty($errors)) {
        try {
            error_log("Debug: Creating new user");
            
            // Hash password
            $hashedPassword = password_hash($password, PASSWORD_DEFAULT);
            
            // Insert user
            $stmt = $conn->prepare("INSERT INTO users (name, email, password) VALUES (?, ?, ?)");
            $stmt->execute([$name, $email, $hashedPassword]);
            
            $userId = $conn->lastInsertId();
            error_log("Debug: User created with ID: $userId");
            
            // Initialize budget data for new user
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, 0, 0, 0)");
            $stmt->execute([$userId]);
            
            // Initialize investment data for new user
            $investmentCategories = ['mutual-funds', 'fixed-deposit', 'gold', 'emergency-fund', 'others'];
            foreach ($investmentCategories as $category) {
                $stmt = $conn->prepare("INSERT INTO investments (user_id, category, amount) VALUES (?, ?, 0)");
                $stmt->execute([$userId, $category]);
            }
            
            // Create response array
            $response = [
                'success' => true,
                'message' => 'Account created successfully!',
                'user' => [
                    'id' => (int)$userId,
                    'name' => $name,
                    'email' => $email
                ]
            ];
            
            error_log("Debug: Response created: " . json_encode($response));
            
            // Send response
            echo json_encode($response);
            exit;
            
        } catch(PDOException $e) {
            $errors[] = 'Registration failed: ' . $e->getMessage();
            error_log("Debug: PDOException: " . $e->getMessage());
        }
    }
    
    // Error response
    $errorResponse = [
        'success' => false,
        'message' => implode(', ', $errors)
    ];
    
    error_log("Debug: Error response: " . json_encode($errorResponse));
    echo json_encode($errorResponse);
    exit;
} else {
    // Not a POST request
    error_log("Debug: Not a POST request");
    echo json_encode([
        'success' => false,
        'message' => 'POST method required'
    ]);
}
?>
