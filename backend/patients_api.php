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
            // Get all patients
            $stmt = $conn->prepare("
                SELECT * FROM patients 
                ORDER BY date_registered DESC
            ");
            $stmt->execute();
            $patients = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'patients' => $patients
            ]);
            break;

        case 'POST':
            // Add new patient
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("
                INSERT INTO patients (
                    first_name, last_name, birth_date, gender,
                    contact_number, address, hmo_id, registered_by_staff_id
                ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
            ");
            
            $stmt->execute([
                $data['first_name'],
                $data['last_name'],
                $data['birth_date'],
                $data['gender'],
                $data['contact_number'],
                $data['address'],
                $data['hmo_id'],
                $data['registered_by_staff_id']
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Patient added successfully'
            ]);
            break;

        case 'DELETE':
            // Delete patient
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("DELETE FROM patients WHERE patient_id = ?");
            $stmt->execute([$data['patient_id']]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Patient deleted successfully'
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