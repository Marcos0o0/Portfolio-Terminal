<?php
session_start();
require_once 'db.php';

header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    
    // Check if checking session status
    if (isset($data['action']) && $data['action'] === 'check_session') {
        if (isset($_SESSION['user_id'])) {
            echo json_encode(['success' => true, 'username' => $_SESSION['username']]);
        } else {
            echo json_encode(['success' => false]);
        }
        exit;
    }

    // Check if logging out
    if (isset($data['action']) && $data['action'] === 'logout') {
        session_destroy();
        echo json_encode(['success' => true, 'message' => 'Sesión cerrada']);
        exit;
    }

    // Normal login
    $username = $data['username'] ?? '';
    $password = $data['password'] ?? '';

    if (empty($username) || empty($password)) {
        echo json_encode(['success' => false, 'message' => 'Faltan credenciales']);
        exit;
    }

    try {
        $stmt = $pdo->prepare("SELECT id, username, password_hash FROM usuarios WHERE username = ?");
        $stmt->execute([$username]);
        $user = $stmt->fetch();

        if ($user && password_verify($password, $user['password_hash'])) {
            $_SESSION['user_id'] = $user['id'];
            $_SESSION['username'] = $user['username'];
            echo json_encode(['success' => true, 'message' => 'Login correcto']);
        } else {
            echo json_encode(['success' => false, 'message' => 'Credenciales inválidas']);
        }
    } catch(Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Error del servidor']);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
