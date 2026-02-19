<?php
require_once 'config.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    // Get form data
    $userId = $_POST['userId'] ?? '';
    $investments = json_decode($_POST['investments'] ?? '[]', true);
    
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
    
    if (empty($investments) || !is_array($investments)) {
        $errors[] = 'Invalid investment data';
    }
    
    // If no errors, save investments
    if (empty($errors)) {
        try {
            // Start transaction
            $conn->beginTransaction();
            
            foreach ($investments as $investment) {
                $category = $investment['category'] ?? '';
                $amount = $investment['amount'] ?? 0;
                
                if (empty($category) || !is_numeric($amount) || $amount < 0) {
                    continue; // Skip invalid investment data
                }
                
                // Update or insert investment
                $stmt = $conn->prepare("INSERT INTO investments (user_id, category, amount) VALUES (?, ?, ?) 
                                      ON DUPLICATE KEY UPDATE amount = ?, updated_at = CURRENT_TIMESTAMP");
                $stmt->execute([$userId, $category, $amount, $amount]);
            }
            
            // Commit transaction
            $conn->commit();
            
            // Get updated investments
            $stmt = $conn->prepare("SELECT * FROM investments WHERE user_id = ?");
            $stmt->execute([$userId]);
            $updatedInvestments = $stmt->fetchAll();
            
            // Success response
            echo json_encode([
                'success' => true,
                'message' => 'Investments saved successfully!',
                'investments' => $updatedInvestments
            ]);
            exit;
            
        } catch(PDOException $e) {
            // Rollback transaction on error
            $conn->rollBack();
            $errors[] = 'Failed to save investments: ' . $e->getMessage();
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
