<?php
session_start();
require_once 'db.php';

header('Content-Type: application/json');

// Proteger endpoint
if (!isset($_SESSION['user_id'])) {
    http_response_code(401);
    echo json_encode(['success' => false, 'message' => 'No autorizado']);
    exit;
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    $action = $data['action'] ?? '';
    
    try {
        if ($action === 'create_project') {
            $stmt = $pdo->prepare("INSERT INTO proyectos (titulo, descripcion, tecnologias, imagen, url_demo, url_github) VALUES (?, ?, ?, ?, ?, ?)");
            $stmt->execute([
                $data['titulo'], 
                $data['descripcion'], 
                $data['tecnologias'], 
                $data['imagen'], 
                $data['url_demo'], 
                $data['url_github']
            ]);
            echo json_encode(['success' => true, 'message' => 'Proyecto creado']);
        }
        else if ($action === 'delete_project') {
            $stmt = $pdo->prepare("DELETE FROM proyectos WHERE id = ?");
            $stmt->execute([$data['id']]);
            echo json_encode(['success' => true, 'message' => 'Proyecto eliminado']);
        }
        else if ($action === 'update_bio') {
            $stmt = $pdo->prepare("UPDATE perfil SET nombre = ?, presentacion = ?, descripcion = ? WHERE id = 1");
            $stmt->execute([$data['nombre'], $data['presentacion'], $data['descripcion']]);
            echo json_encode(['success' => true, 'message' => 'Biografía actualizada']);
        }
        // Agrega más acciones CRUD aquí según sea necesario (create_skill, delete_skill)
        else {
            echo json_encode(['success' => false, 'message' => 'Acción no reconocida']);
        }
    } catch(Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'message' => 'Error BD: ' . $e->getMessage()]);
    }
} else {
    echo json_encode(['success' => false, 'message' => 'Método no permitido']);
}
?>
