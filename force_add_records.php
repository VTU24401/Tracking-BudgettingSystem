<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $userId = $_POST['userId'] ?? '';
    $monthlySalary = $_POST['monthlySalary'] ?? 0;
    $spendingLimit = $_POST['spendingLimit'] ?? 0;
    $savingsAmount = $_POST['savingsAmount'] ?? 0;
    
    // Optional: Handle expense data if also submitted
    $expenseAmount = $_POST['expenseAmount'] ?? 0;
    $expensePurpose = $_POST['expensePurpose'] ?? '';
    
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
    
    // Validate expense data if provided
    if (!empty($expenseAmount) || !empty($expensePurpose)) {
        if (!is_numeric($expenseAmount) || $expenseAmount <= 0) {
            $errors[] = 'Invalid expense amount';
        }
        
        if (empty($expensePurpose)) {
            $errors[] = 'Expense purpose is required when amount is provided';
        }
    }
    
    // If no errors, save data
    if (empty($errors)) {
        try {
            // Start transaction for data integrity
            $conn->beginTransaction();
            
            // Save/Update budget data
            $stmt = $conn->prepare("SELECT id FROM budget_data WHERE user_id = ?");
            $stmt->execute([$userId]);
            $existingBudget = $stmt->fetch();
            
            if ($existingBudget) {
                // Update existing budget data
                $stmt = $conn->prepare("UPDATE budget_data SET monthly_salary = ?, spending_limit = ?, savings_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?");
                $stmt->execute([$monthlySalary, $spendingLimit, $savingsAmount, $userId]);
                $budgetAction = 'updated';
            } else {
                // Insert new budget data
                $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, ?, ?, ?)");
                $stmt->execute([$userId, $monthlySalary, $spendingLimit, $savingsAmount]);
                $budgetAction = 'inserted';
            }
            
            // Handle expense if provided
            $expenseResult = null;
            if (!empty($expenseAmount) && !empty($expensePurpose)) {
                $now = new Date();
                $time = $now->format('H:i');
                $day = $now->format('D');
                $date = $now->format('Y-m-d');
                
                $stmt = $conn->prepare("INSERT INTO expenses (user_id, amount, purpose, time, day, date) VALUES (?, ?, ?, ?, ?, ?)");
                $stmt->execute([$userId, $expenseAmount, $expensePurpose, $time, $day, $date]);
                
                $expenseResult = [
                    'id' => $conn->lastInsertId(),
                    'amount' => $expenseAmount,
                    'purpose' => $expensePurpose,
                    'time' => $time,
                    'day' => $day,
                    'date' => $date
                ];
            }
            
            // Commit transaction
            $conn->commit();
            
            // Prepare success response
            $response = [
                'success' => true,
                'message' => "Records successfully added! Budget data {$budgetAction}.",
                'budget' => [
                    'action' => $budgetAction,
                    'monthlySalary' => $monthlySalary,
                    'spendingLimit' => $spendingLimit,
                    'savingsAmount' => $savingsAmount
                ]
            ];
            
            if ($expenseResult) {
                $response['message'] .= " Expense added.";
                $response['expense'] = $expenseResult;
            }
            
            echo json_encode($response);
            exit;
            
        } catch(PDOException $e) {
            // Rollback transaction on error
            $conn->rollBack();
            $errors[] = 'Failed to save records: ' . $e->getMessage();
        }
    }
    
    // Error response
    echo json_encode([
        'success' => false,
        'message' => implode(', ', $errors)
    ]);
    exit;
}

// Handle GET requests for testing
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    echo json_encode([
        'success' => false,
        'message' => 'POST method required for this endpoint'
    ]);
}
?>
