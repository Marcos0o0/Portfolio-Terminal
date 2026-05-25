<?php
require_once 'db.php';

header('Content-Type: application/json');

$response = [];

try {
    // Obtener perfil
    $stmt = $pdo->query("SELECT * FROM perfil LIMIT 1");
    $response['perfil'] = $stmt->fetch();

    // Obtener habilidades
    $stmt = $pdo->query("SELECT * FROM habilidades ORDER BY nivel DESC");
    $response['habilidades'] = $stmt->fetchAll();

    // Obtener proyectos
    $stmt = $pdo->query("SELECT * FROM proyectos ORDER BY id DESC");
    $response['proyectos'] = $stmt->fetchAll();

    echo json_encode($response);
} catch(Exception $e) {
    http_response_code(500);
    echo json_encode(['error' => 'Error al obtener datos: ' . $e->getMessage()]);
}
?>
