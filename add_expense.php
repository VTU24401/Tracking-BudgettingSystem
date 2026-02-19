<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $userId = $_POST['userId'] ?? '';
    $amount = $_POST['amount'] ?? 0;
    $purpose = trim($_POST['purpose'] ?? '');
    $time = $_POST['time'] ?? '';
    $day = $_POST['day'] ?? '';
    $date = $_POST['date'] ?? '';
    
    // Validation
    $errors = [];
    
    if (empty($userId)) {
        $errors[] = 'User ID is required';
    } else {
        // Validate that user exists in users table
        try {
            $stmt = $conn->prepare("SELECT id FROM users WHERE id = ?");
            $stmt->execute([$userId]);
            $userExists = $stmt->fetch();
            
            if (!$userExists) {
                $errors[] = 'Invalid user: User does not exist in database';
            }
        } catch(PDOException $e) {
            $errors[] = 'Database error while validating user: ' . $e->getMessage();
        }
    }
    
    if (!is_numeric($amount) || $amount <= 0) {
        $errors[] = 'Invalid expense amount';
    }
    
    if (empty($purpose)) {
        $errors[] = 'Expense purpose is required';
    }
    
    if (empty($time)) {
        $errors[] = 'Time is required';
    }
    
    if (empty($day)) {
        $errors[] = 'Day is required';
    }
    
    if (empty($date)) {
        $errors[] = 'Date is required';
    }
    
    // If no errors, add expense
    if (empty($errors)) {
        try {
            // Insert expense
            $stmt = $conn->prepare("INSERT INTO expenses (user_id, amount, purpose, time, day, date) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([$userId, $amount, $purpose, $time, $day, $date]);
            
            // Get updated expenses list
            $stmt = $conn->prepare("SELECT * FROM expenses WHERE user_id = ? ORDER BY created_at DESC");
            $stmt->execute([$userId]);
            $expenses = $stmt->fetchAll();
            
            // Calculate total expenses
            $stmt = $conn->prepare("SELECT SUM(amount) as total FROM expenses WHERE user_id = ?");
            $stmt->execute([$userId]);
            $totalExpenses = $stmt->fetch()['total'];
            
            // Success response
            echo json_encode([
                'success' => true,
                'message' => 'Expense added successfully!',
                'expense' => [
                    'id' => $conn->lastInsertId(),
                    'amount' => $amount,
                    'purpose' => $purpose,
                    'time' => $time,
                    'day' => $day,
                    'date' => $date
                ],
                'totalExpenses' => $totalExpenses,
                'expenses' => $expenses
            ]);
            exit;
            
        } catch(PDOException $e) {
            $errors[] = 'Failed to add expense: ' . $e->getMessage();
        }
    }
    
    // Error response
    echo json_encode([
        'success' => false,
        'message' => implode(', ', $errors)
    ]);
    exit;
}
?>
