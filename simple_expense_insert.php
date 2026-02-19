<?php
// Simple expense inserter for Add Expense
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    try {
        // Get expense data
        $userId = $_POST['userId'] ?? 1; // Default to user 1 if not provided
        $amount = $_POST['amount'] ?? 0;
        $purpose = $_POST['purpose'] ?? '';
        $time = $_POST['time'] ?? date('H:i');
        $day = $_POST['day'] ?? date('D');
        $date = $_POST['date'] ?? date('Y-m-d');
        
        // Validate data
        $amount = is_numeric($amount) ? floatval($amount) : 0;
        $purpose = trim($purpose);
        
        if (empty($purpose) || $amount <= 0) {
            echo json_encode([
                'success' => false,
                'message' => 'Valid amount and purpose are required'
            ]);
            exit;
        }
        
        // Insert expense data
        $stmt = $conn->prepare("INSERT INTO expenses (user_id, amount, purpose, time, day, date) VALUES (?, ?, ?, ?, ?, ?)");
        $result = $stmt->execute([$userId, $amount, $purpose, $time, $day, $date]);
        
        if ($result) {
            $expenseId = $conn->lastInsertId();
            
            echo json_encode([
                'success' => true,
                'message' => 'Expense added successfully to database!',
                'data' => [
                    'id' => $expenseId,
                    'amount' => $amount,
                    'purpose' => $purpose,
                    'time' => $time,
                    'day' => $day,
                    'date' => $date
                ]
            ]);
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Failed to add expense'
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
