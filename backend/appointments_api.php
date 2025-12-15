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
            // Get all appointments with patient and doctor info
            $stmt = $conn->prepare("
                SELECT 
                    a.*, 
                    p.first_name as patient_first_name,
                    p.last_name as patient_last_name,
                    s.full_name as doctor_name,
                    v.blood_pressure, v.temperature, v.weight, v.height, v.nurse_notes
                FROM appointments a
                LEFT JOIN patients p ON a.patient_id = p.patient_id
                LEFT JOIN staff s ON a.doctor_id = s.id
                LEFT JOIN vitals v ON a.appointment_id = v.appointment_id
                ORDER BY a.appointment_date DESC, a.appointment_time ASC
            ");
            $stmt->execute();
            $appointments = $stmt->fetchAll(PDO::FETCH_ASSOC);
            
            echo json_encode([
                'success' => true,
                'appointments' => $appointments
            ]);
            break;

        case 'POST':
            // Add new appointment
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("
                INSERT INTO appointments (
                    patient_id, doctor_id, appointment_date,
                    appointment_time, reason_for_visit, status
                ) VALUES (?, ?, ?, ?, ?, 'Scheduled')
            ");
            
            $stmt->execute([
                $data['patient_id'],
                $data['doctor_id'],
                $data['appointment_date'],
                $data['appointment_time'],
                $data['reason_for_visit']
            ]);
            
            // Log the appointment creation (use user_id from payload or X-User-Id header; fallback to 1)
            $appointmentId = $conn->lastInsertId();
            $user_id = $data['user_id'] ?? null;
            if (empty($user_id) && isset($_SERVER['HTTP_X_USER_ID'])) {
                $user_id = (int)$_SERVER['HTTP_X_USER_ID'];
            }
            if (empty($user_id)) $user_id = 1;

            $stmt = $conn->prepare("INSERT INTO audit_log (user_id, action, details) VALUES (?, 'appointment_schedule', ?)");
            $stmt->execute([
                $user_id,
                json_encode([
                    'patient_id' => $data['patient_id'],
                    'doctor_id' => $data['doctor_id'],
                    'date' => $data['appointment_date'],
                    'time' => $data['appointment_time']
                ])
            ]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Appointment scheduled successfully'
            ]);
            break;

        case 'DELETE':
            // Cancel appointment
            $data = json_decode(file_get_contents('php://input'), true);
            
            $stmt = $conn->prepare("
                UPDATE appointments 
                SET status = 'Cancelled'
                WHERE appointment_id = ?
            ");
            $stmt->execute([$data['appointment_id']]);
            
            echo json_encode([
                'success' => true,
                'message' => 'Appointment cancelled successfully'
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