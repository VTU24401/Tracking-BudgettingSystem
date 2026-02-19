<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $userId = $_POST['userId'] ?? '';
    $monthlySalary = $_POST['monthlySalary'] ?? 0;
    $spendingLimit = $_POST['spendingLimit'] ?? 0;
    $savingsAmount = $_POST['savingsAmount'] ?? 0;
    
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
    
    if (!is_numeric($monthlySalary) || $monthlySalary < 0) {
        $errors[] = 'Invalid monthly salary';
    }
    
    if (!is_numeric($spendingLimit) || $spendingLimit < 0) {
        $errors[] = 'Invalid spending limit';
    }
    
    if (!is_numeric($savingsAmount) || $savingsAmount < 0) {
        $errors[] = 'Invalid savings amount';
    }
    
    // If no errors, save budget data
    if (empty($errors)) {
        try {
            // Check if budget data exists for user
            $stmt = $conn->prepare("SELECT id FROM budget_data WHERE user_id = ?");
            $stmt->execute([$userId]);
            $existingBudget = $stmt->fetch();
            
            if ($existingBudget) {
                // Update existing budget data
                $stmt = $conn->prepare("UPDATE budget_data SET monthly_salary = ?, spending_limit = ?, savings_amount = ? WHERE user_id = ?");
                $stmt->execute([$monthlySalary, $spendingLimit, $savingsAmount, $userId]);
            } else {
                // Insert new budget data
                $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, ?, ?, ?)");
                $stmt->execute([$userId, $monthlySalary, $spendingLimit, $savingsAmount]);
            }
            
            // Success response
            echo json_encode([
                'success' => true,
                'message' => 'Budget data saved successfully!'
            ]);
            exit;
            
        } catch(PDOException $e) {
            $errors[] = 'Failed to save budget data: ' . $e->getMessage();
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
