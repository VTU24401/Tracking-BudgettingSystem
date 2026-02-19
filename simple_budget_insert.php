<?php
// Simple budget inserter for Force Add Records
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Get budget data
        $userId = $_POST['userId'] ?? 1; // Default to user 1 if not provided
        $monthlySalary = $_POST['monthlySalary'] ?? 0;
        $spendingLimit = $_POST['spendingLimit'] ?? 0;
        $savingsAmount = $_POST['savingsAmount'] ?? 0;
        
        // Validate numeric values
        $monthlySalary = is_numeric($monthlySalary) ? floatval($monthlySalary) : 0;
        $spendingLimit = is_numeric($spendingLimit) ? floatval($spendingLimit) : 0;
        $savingsAmount = is_numeric($savingsAmount) ? floatval($savingsAmount) : 0;
        
        // Check if budget data exists for user
        $stmt = $conn->prepare("SELECT id FROM budget_data WHERE user_id = ?");
        $stmt->execute([$userId]);
        $existing = $stmt->fetch();
        
        if ($existing) {
            // Update existing budget data
            $stmt = $conn->prepare("UPDATE budget_data SET monthly_salary = ?, spending_limit = ?, savings_amount = ?, updated_at = CURRENT_TIMESTAMP WHERE user_id = ?");
            $result = $stmt->execute([$monthlySalary, $spendingLimit, $savingsAmount, $userId]);
            $action = 'updated';
        } else {
            // Insert new budget data
            $stmt = $conn->prepare("INSERT INTO budget_data (user_id, monthly_salary, spending_limit, savings_amount) VALUES (?, ?, ?, ?)");
            $result = $stmt->execute([$userId, $monthlySalary, $spendingLimit, $savingsAmount]);
            $action = 'inserted';
        }
        
        if ($result) {
            echo json_encode([
                'success' => true,
                'message' => "Budget data $action successfully in database!",
                'data' => [
                    'monthly_salary' => $monthlySalary,
                    'spending_limit' => $spendingLimit,
                    'savings_amount' => $savingsAmount
                ]
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Failed to save budget data'
            ]);
        }
        
    } catch (Exception $e) {
        echo json_encode([
            'success' => false,
            'message' => 'Database error: ' . $e->getMessage()
        ]);
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'POST method required'
    ]);
}
?>
