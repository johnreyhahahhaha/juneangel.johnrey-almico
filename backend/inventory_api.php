<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET, POST, DELETE");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "api.php";

$method = $_SERVER['REQUEST_METHOD'];

try {
    $conn = getConnection();

    switch($method) {
        case 'GET':
            // Get all inventory items
            $stmt = $conn->prepare("
                SELECT * FROM inventory_items 
                ORDER BY item_name ASC
            ");
            $stmt->execute();
            $items = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'items' => $items
            ]);
            break;

        case 'POST':
            // Add new inventory item
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("
                INSERT INTO inventory_items (
                    item_name, description, unit_of_measure,
                    current_stock, reorder_level, supplier,
                    expiry_date
                ) VALUES (?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $data['item_name'],
                $data['description'],
                $data['unit_of_measure'],
                $data['current_stock'],
                $data['reorder_level'],
                $data['supplier'],
                $data['expiry_date']
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Inventory item added successfully'
            ]);
            break;

        case 'DELETE':
            // Delete inventory item
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("DELETE FROM inventory_items WHERE item_id = ?");
            $stmt->execute([$data['item_id']]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Inventory item deleted successfully'
            ]);
            break;
    }

} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => "Database error: " . $e->getMessage()
    ]);
}
?>