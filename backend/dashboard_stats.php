<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: GET");
header("Content-Type: application/json");

// Database connection
$host = "localhost";
$db_name = "admins";
$username = "root";
$password = "";

try {
    $conn = new PDO("mysql:host=$host;dbname=$db_name", $username, $password);
    $conn->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);

    // Get total patients
    $stmt = $conn->prepare("SELECT COUNT(*) as total_patients FROM patients");
    $stmt->execute();
    $totalPatients = $stmt->fetch(PDO::FETCH_ASSOC)['total_patients'];

    // Get today's appointments
    $stmt = $conn->prepare("SELECT COUNT(*) as today_appointments FROM appointments WHERE DATE(appointment_date) = CURDATE()");
    $stmt->execute();
    $todayAppointments = $stmt->fetch(PDO::FETCH_ASSOC)['today_appointments'];

    // Get total staff
    $stmt = $conn->prepare("SELECT COUNT(*) as total_staff FROM staff WHERE status = 'active'");
    $stmt->execute();
    $totalStaff = $stmt->fetch(PDO::FETCH_ASSOC)['total_staff'];

    // Get low stock items
    $stmt = $conn->prepare("SELECT COUNT(*) as low_stock FROM inventory_items WHERE current_stock <= reorder_level");
    $stmt->execute();
    $lowStock = $stmt->fetch(PDO::FETCH_ASSOC)['low_stock'];

    // Get total vitals records
    $stmt = $conn->prepare("SELECT COUNT(*) as total_vitals FROM vitals");
    $stmt->execute();
    $totalVitals = $stmt->fetch(PDO::FETCH_ASSOC)['total_vitals'];

    // Recent appointments
    $stmt = $conn->prepare("
        SELECT a.*, p.first_name, p.last_name, s.full_name as doctor_name 
        FROM appointments a 
        LEFT JOIN patients p ON a.patient_id = p.patient_id
        LEFT JOIN staff s ON a.doctor_id = s.id
        WHERE a.appointment_date >= CURDATE()
        ORDER BY a.appointment_date ASC, a.appointment_time ASC
        LIMIT 5
    ");
    $stmt->execute();
    $recentAppointments = $stmt->fetchAll(PDO::FETCH_ASSOC);

    // Recent vitals (last 5) with patient and nurse name
    $stmt = $conn->prepare("SELECT v.*, a.appointment_id, p.first_name, p.last_name, s.full_name as nurse_name, a.appointment_date, a.appointment_time FROM vitals v LEFT JOIN appointments a ON v.appointment_id = a.appointment_id LEFT JOIN patients p ON a.patient_id = p.patient_id LEFT JOIN staff s ON v.nurse_id = s.id ORDER BY v.updated_at DESC LIMIT 5");
    $stmt->execute();
    $recentVitals = $stmt->fetchAll(PDO::FETCH_ASSOC);

    echo json_encode([
        'success' => true,
        'stats' => [
            'totalPatients' => $totalPatients,
            'todayAppointments' => $todayAppointments,
            'totalStaff' => $totalStaff,
            'lowStock' => $lowStock,
            'recentAppointments' => $recentAppointments,
            'totalVitals' => $totalVitals,
            'recentVitals' => $recentVitals
        ]
    ]);

} catch(PDOException $e) {
    echo json_encode([
        'success' => false,
        'message' => "Database error: " . $e->getMessage()
    ]);
}
?>