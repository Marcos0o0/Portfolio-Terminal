-- Script de Creación de Base de Datos para Portafolio Terminal
-- NOTA: Ejecutar estando seleccionada la BD mgodoy2025_db2 en phpMyAdmin

-- --------------------------------------------------------
-- Estructura de tabla para la tabla `usuarios` (Admin)
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `usuarios` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `username` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  PRIMARY KEY (`id`),
  UNIQUE KEY `username` (`username`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

-- Contraseña por defecto: 'admin123'
INSERT INTO `usuarios` (`id`, `username`, `password_hash`) VALUES
(1, 'admin', '$2y$10$w/yG/q.R9m0/D.7YV.bXF.V3R7pUeWc9/H/7lG6R0X8e6q8u9t7Ym');

-- --------------------------------------------------------
-- Estructura de tabla para la tabla `perfil`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `perfil` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `presentacion` varchar(255) NOT NULL,
  `descripcion` text NOT NULL,
  `foto_url` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `perfil` (`id`, `nombre`, `presentacion`, `descripcion`, `foto_url`) VALUES
(1, 'Marcos Godoy', 'Desarrollador Full Stack & Diseñador UI/UX', 'Desarrollo aplicaciones web con diseño fuera de lo típico. Me meto en cada detalle, la interfaz, la lógica, la experiencia completa. Lo que me mueve es encontrar cómo hacer las cosas mejor de lo que se han hecho antes.', 'img/avatar.png');

-- --------------------------------------------------------
-- Estructura de tabla para la tabla `habilidades`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `habilidades` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(50) NOT NULL,
  `nivel` int(11) NOT NULL COMMENT 'Porcentaje 1-100',
  `icono` varchar(100) NOT NULL COMMENT 'Clase de FontAwesome o URL',
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `habilidades` (`id`, `nombre`, `nivel`, `icono`) VALUES
(1, 'HTML5', 95, 'fa-brands fa-html5 text-orange-500'),
(2, 'CSS3 / Bootstrap', 90, 'fa-brands fa-css3-alt text-blue-500'),
(3, 'JavaScript', 85, 'fa-brands fa-js text-yellow-400'),
(4, 'PHP', 70, 'fa-brands fa-php text-indigo-400'),
(5, 'MySQL', 75, 'fa-solid fa-database text-gray-500'),
(6, 'React', 80, 'fa-brands fa-react text-cyan-400'),
(7, 'Figma / UI', 90, 'fa-brands fa-figma text-pink-500');

-- --------------------------------------------------------
-- Estructura de tabla para la tabla `proyectos`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `proyectos` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `titulo` varchar(150) NOT NULL,
  `descripcion` text NOT NULL,
  `tecnologias` varchar(255) NOT NULL,
  `imagen` varchar(255) DEFAULT NULL,
  `url_demo` varchar(255) DEFAULT NULL,
  `url_github` varchar(255) DEFAULT NULL,
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO `proyectos` (`id`, `titulo`, `descripcion`, `tecnologias`, `imagen`, `url_demo`, `url_github`) VALUES
(1, 'Proyecto Uno', 'Proyecto web desarrollado con el stack moderno de frontend.', 'React, Tailwind, TypeScript', 'img/icons/folder.png', 'https://marcos.is-a-good.dev/', '#'),
(2, 'Portfolio v2', 'Portafolio personal con diseño UI/UX personalizado y moderno.', 'Astro, Tailwind', 'img/icons/folder.png', 'https://marcos.is-a-good.dev/', '#'),
(3, 'Portfolio Terminal', '¡Este mismo sitio! Simulador de escritorio Linux Mint integrado con PHP/MySQL.', 'HTML, CSS, JS, PHP, MySQL', 'img/icons/terminal.png', '#', 'https://github.com/marcos/portfolio-terminal');

-- --------------------------------------------------------
-- Estructura de tabla para la tabla `mensajes`
-- --------------------------------------------------------
CREATE TABLE IF NOT EXISTS `mensajes` (
  `id` int(11) NOT NULL AUTO_INCREMENT,
  `nombre` varchar(100) NOT NULL,
  `correo` varchar(100) NOT NULL,
  `asunto` varchar(150) NOT NULL,
  `mensaje` text NOT NULL,
  `fecha` timestamp NOT NULL DEFAULT current_timestamp(),
  PRIMARY KEY (`id`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;