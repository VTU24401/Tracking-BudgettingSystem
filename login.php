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
        $email = trim($_POST['email'] ?? '');
        $password = $_POST['password'] ?? '';
        $rememberMe = isset($_POST['rememberMe']) ? $_POST['rememberMe'] : 'false';
        
        // Basic validation
        if (empty($email) || empty($password)) {
            echo json_encode([
                'success' => false,
                'message' => 'Email and password are required'
            ]);
            exit;
        }
        
        // Check user credentials
        $stmt = $conn->prepare("SELECT id, name, email, password FROM users WHERE email = ?");
        $stmt->execute([$email]);
        $user = $stmt->fetch();
        
        if (!$user || !password_verify($password, $user['password'])) {
            echo json_encode([
                'success' => false,
                'message' => 'Invalid email or password'
            ]);
            exit;
        }
        
        // Get user data
        $userId = $user['id'];
        
        // Get budget data
        $stmt = $conn->prepare("SELECT * FROM budget_data WHERE user_id = ?");
        $stmt->execute([$userId]);
        $budgetData = $stmt->fetch();
        
        // Get expenses
        $stmt = $conn->prepare("SELECT * FROM expenses WHERE user_id = ? ORDER BY created_at DESC");
        $stmt->execute([$userId]);
        $expenses = $stmt->fetchAll();
        
        // Get investments
        $stmt = $conn->prepare("SELECT * FROM investments WHERE user_id = ?");
        $stmt->execute([$userId]);
        $investments = $stmt->fetchAll();
        
        // CRITICAL: Ensure user ID is returned as integer
        $userIdInt = (int)$userId;
        
        // Return success response with proper format
        $response = [
            'success' => true,
            'message' => 'Login successful!',
            'user' => [
                'id' => $userIdInt,  // Force integer type
                'name' => $user['name'],
                'email' => $user['email']
            ],
            'budgetData' => $budgetData,
            'expenses' => $expenses,
            'investments' => $investments
        ];
        
        // Clean output buffer and send JSON
        if (ob_get_length()) ob_clean();
        echo json_encode($response);
        exit;
        
    } catch (Exception $e) {
        // Clean any previous output
        if (ob_get_length()) ob_clean();
        
        echo json_encode([
            'success' => false,
            'message' => 'Login failed: ' . $e->getMessage()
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
