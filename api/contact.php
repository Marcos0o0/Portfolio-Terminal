<?php
require_once 'db.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    $nombre = htmlspecialchars($data['nombre'] ?? '');
    $correo = filter_var($data['correo'] ?? '', FILTER_SANITIZE_EMAIL);
    $asunto = htmlspecialchars($data['asunto'] ?? '');
    $mensaje = htmlspecialchars($data['mensaje'] ?? '');

    if (empty($nombre) || empty($correo) || empty($mensaje)) {
        echo json_encode(['success' => false, 'message' => 'Por favor completa todos los campos requeridos.']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("INSERT INTO mensajes (nombre, correo, asunto, mensaje) VALUES (?, ?, ?, ?)");
        $stmt->execute([$nombre, $correo, $asunto, $mensaje]);
        
        echo json_encode(['success' => true, 'message' => 'Mensaje enviado correctamente.']);
    } catch(Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Error al guardar el mensaje.']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
