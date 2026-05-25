# Documentación del Uso de Inteligencia Artificial

Este documento detalla cómo se integró el uso de herramientas de Inteligencia Artificial durante el desarrollo de este portafolio web interactivo con estilo de escritorio Linux Mint Cinnamon. El archivo se actualiza de forma continua a medida que el proyecto incorpora nuevas funcionalidades.

---

## 1. Herramientas de IA utilizadas

Durante el ciclo de desarrollo se emplearon las siguientes herramientas de asistencia inteligente:

- **Gemini / Claude:** Utilizados en las fases iniciales para la generación de la estructura base (HTML), la conceptualización del diseño visual (CSS) y la lógica inicial de la consola interactiva (JavaScript).
- **Antigravity (Asistente de IA integrado en el IDE):** Empleado para el refinamiento continuo del código, la creación de documentación técnica y la ejecución de ajustes iterativos durante todo el ciclo de desarrollo del proyecto.

---

## 2. Prompts utilizados

A continuación se presentan los prompts reales (o reformulados con mayor formalidad a partir de la intención original) utilizados para guiar a la IA a lo largo del desarrollo:

### Fase 1 — Estructura base y lógica de terminal

- **Prompt para el diseño base:**
  > *"Necesito desarrollar un portafolio web interactivo con la estética visual de una terminal de Linux Mint. El diseño debe basarse en la imagen de referencia adjunta: fondo oscuro, tipografía monoespaciada y paleta de colores característica de una consola real. El objetivo es que el usuario sienta que está interactuando con un sistema operativo genuino."*

- **Prompt para la lógica interactiva de la terminal:**
  > *"Implementa el código JavaScript necesario para simular una terminal de comandos. Se requiere un campo de entrada donde el usuario pueda escribir comandos; al presionar Enter, el comando debe registrarse en el historial visible. El sistema debe reconocer al menos los comandos: `help` (listado de comandos disponibles), `about` (información del desarrollador), `skills` (listado de habilidades técnicas) y `clear` (limpieza de la pantalla), retornando texto predefinido en cada caso."*

- **Prompt para la documentación de IA:**
  > *"Este proyecto se ha desarrollado con asistencia de inteligencia artificial. Necesito que se genere un archivo `ia.md` que documente formalmente el proceso. El documento debe incluir las siguientes secciones: herramientas utilizadas, prompts empleados, resultados obtenidos, ajustes realizados y una reflexión crítica sobre el uso de IA en el desarrollo."*

---

## 3. Resultados generados (Fase 1)

Gracias a los prompts descritos, la IA generó varios componentes clave del proyecto:

- **Estructura HTML (`index.html`):** Maquetado semántico con un escritorio (`#desktop`), íconos funcionales de Linux Mint (`.desktop-icon`), barra de tareas (`#taskbar`) y plantillas reutilizables (`<template>`) para instanciar la Terminal y el Explorador de Proyectos de forma modular.
- **Estilos CSS (`css/`):** Arquitectura CSS desacoplada en tres archivos independientes: `terminal.css`, `desktop.css` y `explorer.css`. Incluye animaciones de apertura de ventanas (`@keyframes windowOpen`), una pantalla de arranque (`Boot Splash Screen`), transiciones para notificaciones tipo toast y media queries para dispositivos móviles.
- **Lógica JavaScript (`js/`):** Diseño de controladores modulares: `terminal.js` gestiona la emulación de bash, el sistema de archivos interno (`FS`), el autocompletado con Tab y comandos avanzados; mientras que `desktop.js` coordina el reloj del sistema, las notificaciones emergentes, la interacción con la barra de tareas global, el menú contextual, el redimensionamiento y arrastre de ventanas, y los atajos de teclado.

---

## 4. Ajustes realizados (Fase 1)

El código generado por la IA constituyó un sólido punto de partida, aunque requirió diversas modificaciones:

- **Refinamiento de la paleta de colores y wallpaper:** Se corrigieron extensiones de imagen y se adaptó la paleta visual para emular fielmente los temas Dracula y Cinnamon de Linux Mint.
- **Mejora en la robustez del código JavaScript:** El código inicial no soportaba argumentos con espacios, era sensible a mayúsculas y carecía de tokenización adecuada. Se implementó un parser de comandos mejorado, junto con funciones avanzadas (`uname -a`, `ping`, `git log`, `history`).
- **Interacciones avanzadas de interfaz:**
  - Doble clic en la barra de título para maximizar o restaurar ventanas.
  - Sistema de notificaciones flotantes (toasts) que informa al usuario en tiempo real al abrir aplicaciones.
  - Reloj del sistema con tooltip de fecha completa al pasar el cursor.
  - Íconos de escritorio enlazados con imágenes PNG reales de Linux Mint.
  - Supresión de notificaciones durante el proceso de arranque, evitando que aparezcan por encima del splash screen inicial.
- **Diseño responsivo (Mobile-first):** En resoluciones móviles, las ventanas se maximizan automáticamente y se ocultan los paneles laterales redundantes.
- **Atajos de teclado personalizados:** Integración de un detector global de eventos para el atajo `Super + T`, que permite lanzar la terminal instantáneamente, emulando la experiencia de un sistema operativo nativo.

---

## 5. Reflexión crítica (Fase 1)

- **Utilidad:** La asistencia de la IA fue fundamental para superar el síndrome de la página en blanco y acelerar la maquetación inicial.
- **Ventajas:** Redujo significativamente el tiempo dedicado a código repetitivo (estructura HTML, grids CSS, mapeo de comandos) y propuso soluciones creativas para la animación del arranque.
- **Limitaciones:** El sistema de arrastre inicial carecía de soporte táctil y no respetaba los límites de pantalla. Los atajos de teclado del sistema (`Super + T`) presentaron conflictos con los atajos nativos del navegador, requiriendo lógica manual robusta con `preventDefault`.
- **Aprendizaje:** La modularización de CSS y JS por ventana demostró ser esencial para mantener la coherencia contextual de la IA entre sesiones. La IA actúa como copiloto: el criterio técnico, la accesibilidad, la optimización responsiva y la validación de accesibilidad siempre requieren supervisión humana.

---

## 6. Segunda Fase de Desarrollo — Características Avanzadas

### Prompts utilizados

- **Prompt para el Menú de Inicio:**
  > *"Implementa un Menú de Inicio con la estética del entorno Cinnamon de Linux Mint. Debe aparecer flotando sobre la barra de tareas al hacer clic en el ícono correspondiente. Debe incluir: una barra de búsqueda reactiva, categorías con efecto hover y accesos directos a todas las aplicaciones del escritorio. Adicionalmente, se requieren acciones de energía (bloquear sesión, cerrar sesión y apagar) con efectos visuales de confirmación."*

- **Prompt para el Panel de Configuración:**
  > *"Desarrolla un Panel de Configuración del Sistema con la estética del Centro de Control de Linux Mint. Debe organizarse en tres secciones independientes: selección de Fondo de Pantalla (grilla de 6 opciones predefinidas), Temas visuales (Dracula versus Classic Mint) y Configuración de Terminal (control deslizante para el tamaño de fuente). Todos los ajustes deben persistir en `localStorage` y aplicarse de forma inmediata sin recargar la página."*

- **Prompt para Drag & Drop de íconos:**
  > *"Los íconos del escritorio deben ser libremente arrastrables mediante mouse y eventos táctiles. Deben respetar los límites de la ventana del navegador y guardar su posición en `localStorage` para que persista entre sesiones."*

- **Prompt para comandos avanzados de terminal:**
  > *"Agrega a la terminal los siguientes comandos: `matrix` (animación de lluvia de caracteres con canvas, que se interrumpe al presionar cualquier tecla), `cowsay <mensaje>` (arte ASCII de vaquita con burbuja de diálogo dinámica), `theme dracula|classic` (cambia el tema visual desde la consola). También se debe poblar el sistema de archivos virtual con archivos reales en el directorio `skills/` para cada tecnología del stack."*

### Resultados obtenidos

- **`js/desktop.js` (reescrito en profundidad):** Se implementaron cinco grandes características:
  - Funciones globales `window.applyWallpaper()`, `window.applyTheme()` y `window.applyTerminalFontSize()`.
  - Panel `openSettings()` con tabs, grilla de wallpapers, selección de temas y slider de fuente.
  - Drag & Drop en íconos con soporte táctil, límites de pantalla y persistencia en `localStorage`.
  - Lógica completa del Menú de Inicio con búsqueda reactiva, categorías y acciones de energía.

- **`js/terminal.js` (reescrito en profundidad):**
  - Comando `matrix`: animación canvas con lluvia de caracteres japoneses y latinos, se detiene con cualquier tecla.
  - Comando `cowsay <texto>`: genera arte ASCII dinámico con burbuja de diálogo proporcional al texto.
  - Comando `theme <dracula|classic>`: invoca `window.applyTheme()` para cambiar el tema desde la terminal.
  - Sistema de archivos virtual (`FS`) completamente poblado con archivos de habilidades individuales.
  - Sincronización de z-index mediante `window.globalZIndex` compartido entre todos los módulos.
  - Autocompletado con Tab actualizado con todos los nuevos comandos.

### Ajustes realizados

- **Notificación de arranque corregida:** La variable `systemBooted` previene que los toasts aparezcan durante el splash screen inicial.
- **Z-Index global unificado:** `window.globalZIndex = 200` se inicializa en `desktop.js` antes de cualquier instancia de terminal, garantizando consistencia en la pila de capas de todas las ventanas.
- **Ventanas auto-maximizadas en móvil:** Al detectar `window.innerWidth < 768`, todas las ventanas nuevas se maximizan automáticamente.
- **Configuración persistente al arrancar:** Al ejecutarse `DOMContentLoaded`, se leen y aplican las preferencias guardadas (wallpaper, tema, tamaño de fuente) antes de cualquier interacción del usuario.

### Reflexión crítica — Segunda Fase

La segunda fase demostró que la IA puede mantener coherencia técnica a lo largo de múltiples sesiones, incluso tras perder el historial completo de conversación, gracias al sistema de resúmenes de contexto. La principal dificultad fue la gestión del z-index global entre módulos JavaScript independientes, que se resolvió exponiendo `window.globalZIndex` como variable compartida. El patrón de clonar `<template>` HTML para instanciar ventanas resultó elegante, escalable y fácil de mantener para este tipo de simulador de escritorio web.

---

## 7. Tercera Fase de Desarrollo — Integración Backend y Pulido Final

### Contexto

En esta fase el proyecto evolucionó de ser una interfaz puramente estática a una aplicación web full-stack con backend en PHP, base de datos MySQL, autenticación de administrador y sincronización dinámica de datos mediante AJAX.

### Prompts utilizados

- **Prompt para la integración con base de datos:**
  > *"El proyecto debe convertirse en un sistema web autoadministrable. Necesito integrar una base de datos MySQL para gestionar la información del portafolio de forma dinámica. Se requiere una API en PHP que exponga un endpoint `api/get_data.php` para retornar el contenido (proyectos, perfil, habilidades) en formato JSON, y otro endpoint `api/admin.php` que permita crear y eliminar proyectos desde un panel de administración protegido con autenticación."*

- **Prompt para el sistema de autenticación:**
  > *"Implementa un sistema de login seguro para el panel de administración. El formulario de inicio de sesión debe estar integrado dentro de una ventana flotante del escritorio (al estilo de las demás aplicaciones del sistema). Las credenciales deben verificarse contra la base de datos mediante una petición AJAX a `api/login.php`, y la sesión debe mantenerse activa durante la navegación."*

- **Prompt para el panel de administración:**
  > *"Desarrolla una ventana de administración con la estética del escritorio Linux Mint, accesible únicamente tras autenticarse. El panel debe permitir: agregar nuevos proyectos mediante un formulario (título, descripción, tecnologías, URL de demo, URL de GitHub, imagen), listar los proyectos existentes y eliminar cualquiera de ellos. Todo debe operar de forma asíncrona sin recargar la página."*

- **Prompt para el Explorador de Proyectos dinámico:**
  > *"El Explorador de Proyectos debe dejar de ser estático y cargar su contenido directamente desde la base de datos. Cada proyecto debe mostrarse como una tarjeta con íconos vectoriales (FontAwesome), etiquetas de tecnologías, descripción y dos botones de acción: 'Demo' (verde Mint) y 'GitHub' (violeta). Los clics en los botones deben abrir el enlace correspondiente en una nueva pestaña. Implementar delegación de eventos para garantizar que el comportamiento funcione correctamente sobre contenido generado dinámicamente."*

- **Prompt para la ventana de Perfil:**
  > *"Crea una ventana de perfil personal integrada al escritorio, con la misma estética del sistema. Debe mostrar: foto de perfil circular, nombre, título profesional, ubicación, enlace al sitio web, una sección de biografía y una grilla de habilidades principales con íconos y porcentajes de dominio. El diseño debe ser coherente con el tema oscuro del escritorio."*

- **Prompt para la ventana de Contacto:**
  > *"Implementa una ventana de contacto con un formulario funcional que envíe mensajes mediante AJAX a un endpoint PHP (`api/contact.php`). El formulario debe incluir campos de nombre, correo electrónico, asunto y mensaje, con validación en el cliente y retroalimentación visual de éxito o error al momento del envío."*

- **Prompt para el comando `proyectos` en terminal:**
  > *"Agrega a la terminal un nuevo comando `proyectos` que consulte en tiempo real la base de datos a través de `api/get_data.php`. La salida debe estar formateada como una caja ASCII con título, y debe listar cada proyecto con su stack tecnológico y las URLs de Demo y GitHub coloreadas en verde Mint. El comando debe ser asíncrono y utilizar la función `printLine` para renderizar cada línea de salida de forma progresiva."*

- **Prompt para corrección de diseño y limpieza:**
  > *"Se requiere realizar las siguientes correcciones de interfaz: eliminar por completo el visor de CV (ventana, íconos, funciones JS y estilos CSS asociados), ya que no aporta valor al proyecto. Reemplazar los emojis en los enlaces de proyectos por íconos vectoriales de FontAwesome. Asegurar que todas las ventanas nuevas (Perfil, Contacto, Admin) tengan el mismo `border-radius` redondeado que la ventana de terminal. Aumentar el tamaño de los íconos de la barra de tareas para mejorar el equilibrio visual."*

### Resultados obtenidos

- **Base de datos MySQL (`bd.sql`):**
  - Tablas: `usuarios` (autenticación), `proyectos` (CRUD completo), `perfil` (datos personales), `habilidades` y `contactos` (registro de mensajes entrantes).
  - Script SQL con datos de ejemplo para inicialización inmediata del sistema.

- **API PHP (`api/`):**
  - `db.php`: clase de conexión PDO centralizada y reutilizable.
  - `get_data.php`: endpoint GET que retorna todos los datos del portafolio en formato JSON (proyectos, perfil, habilidades).
  - `login.php`: endpoint POST que verifica credenciales contra la base de datos y gestiona la sesión PHP.
  - `admin.php`: endpoint POST protegido con verificación de sesión activa; soporta acciones `create_project` y `delete_project`.
  - `contact.php`: endpoint POST que registra mensajes de contacto en la base de datos.

- **Explorador de Proyectos dinámico (`js/desktop.js`):**
  - Carga asíncrona de proyectos mediante `fetch('api/get_data.php')`.
  - Renderizado de tarjetas con botones **Demo** y **GitHub** con íconos FontAwesome.
  - Implementación de delegación de eventos (event delegation) sobre `.project-grid` para capturar correctamente los clics en contenido generado dinámicamente.
  - Spinner de carga visible mientras se espera la respuesta del servidor.

- **Comando `proyectos` en terminal (`js/terminal.js`):**
  - Consulta en tiempo real a la API y renderiza los resultados dentro de un marco ASCII estilizado.
  - Salida coloreada: URLs en verde Mint (`.line-success`), errores en rojo (`.line-error`), metadatos en gris (`.line-muted`).
  - Corrección de orden de inicialización: `makeCommands()` se invoca después de definir `printLine`, resolviendo el problema de hoisting de variable local.

- **Ventanas genéricas (`js/desktop.js` + `css/desktop.css`):**
  - Perfil personal con foto circular, biografía y grilla de habilidades.
  - Formulario de contacto con validación y feedback visual.
  - Panel de administración CRUD completamente funcional.
  - Redondeo de esquinas (`border-radius: 8px 8px 6px 6px`) y tema oscuro coherente con las ventanas de terminal.

### Ajustes realizados

- **Eliminación del visor de PDF/CV:** Se removieron más de 230 líneas de código JavaScript (funciones `downloadCV` y `openPDFViewer`), el template HTML del visor, los íconos del escritorio y del menú de inicio, y todos los estilos CSS asociados. La búsqueda confirmó cero referencias residuales en el proyecto.
- **Corrección de listeners estáticos obsoletos:** El evento de clic en `.project-card` usaba `querySelectorAll` antes de que el contenido AJAX estuviera disponible, por lo que nunca encontraba tarjetas. Se eliminó y reemplazó completamente por delegación de eventos.
- **Clases de color para la terminal:** Se agregaron `.line-success` y `.line-error` a `terminal.css` para permitir la colorización semántica de la salida de comandos asíncronos.
- **Coherencia visual de íconos:** Los íconos de Perfil, Proyectos y Contacto en la barra de tareas se redimensionaron para mantener proporción con los íconos nativos del sistema.
- **Script de usuario de base de datos:** Se generó un script SQL adicional para crear el usuario `marcos` con contraseña segura y otorgarle permisos específicos sobre la base de datos del portafolio, evitando el uso de credenciales root.

### Reflexión crítica — Tercera Fase

La integración del backend representó el salto más significativo del proyecto: pasar de una interfaz puramente decorativa a una aplicación web real y funcional. La IA demostró capacidad para razonar sobre arquitecturas full-stack, generando código PHP coherente con las convenciones de seguridad (PDO con consultas preparadas, verificación de sesión en endpoints protegidos) y JavaScript moderno sin dependencias externas.

El mayor desafío técnico fue la sincronización entre el contenido generado dinámicamente con AJAX y los event listeners de JavaScript, problema que se resolvió aplicando el patrón de delegación de eventos. Otro punto crítico fue el orden de inicialización de funciones en `terminal.js`, donde una variable local (`printLine`) debía estar disponible en el momento de configurar el mapa de comandos, lo que se resolvió reordenando la inicialización.

La experiencia refuerza un principio fundamental: la IA es una herramienta de alta productividad, pero el desarrollador debe comprender en profundidad cada fragmento de código generado para poder depurarlo, adaptarlo y garantizar su correcto funcionamiento en el entorno real de producción.
