<?php
// Configuración de la base de datos
$host = 'teclab.uct.cl';
$dbname = 'mgodoy2025_db2';
$user = 'mgodoy2025'; // Ajustar según servidor
$pass = 'mgodoy20255mBt3';     // Ajustar según servidor

try {
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8", $user, $pass);
    // Configurar PDO para que lance excepciones en caso de error
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    // Configurar fetch mode por defecto
    $pdo->setAttribute(PDO::ATTR_DEFAULT_FETCH_MODE, PDO::FETCH_ASSOC);
} catch(PDOException $e) {
    // Si falla, devolvemos JSON con error para que el frontend lo maneje
    header('Content-Type: application/json');
    echo json_encode(['error' => 'Error de conexión: ' . $e->getMessage()]);
    exit;
}
?>
