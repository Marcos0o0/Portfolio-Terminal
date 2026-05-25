<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Marcos Godoy - Portfolio Terminal</title>
    <meta name="description" content="Portfolio de Marcos Godoy, Desarrollador Full Stack y Diseñador UI/UX. Explora mis proyectos desde una terminal interactiva estilo Linux Mint.">
    <link rel="icon" type="image/png" href="img/icons/mint.png">
    
    <!-- Google Fonts -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600&family=Fira+Code:wght@400;500&display=swap" rel="stylesheet">
    
    <!-- Bootstrap 5 CSS -->
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/css/bootstrap.min.css" rel="stylesheet">
    
    <!-- FontAwesome -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    
    <!-- CSS -->
    <link rel="stylesheet" href="css/desktop.css">
    <link rel="stylesheet" href="css/terminal.css">
    <link rel="stylesheet" href="css/explorer.css">
</head>
<body>
    <!-- Boot Splash Screen -->
    <div id="boot-splash">
        <div class="boot-logo">
            <i class="fa-brands fa-linux"></i>
        </div>
        <div class="boot-text">
            <span>Loading Linux Mint Portfolio...</span>
            <div class="boot-progress">
                <div class="boot-progress-bar"></div>
            </div>
            <div class="boot-logs" id="boot-logs">
                <div>[ OK ] Started Kernel Logging Service.</div>
                <div>[ OK ] Started Network Manager.</div>
                <div>[ OK ] Reached target Graphical Interface.</div>
            </div>
        </div>
    </div>

    <!-- Context Menu -->
    <div id="context-menu" class="hidden">
        <ul>
            <li id="cm-open-terminal"><i class="fa-solid fa-terminal"></i> Abrir Terminal</li>
            <li id="cm-open-projects"><i class="fa-solid fa-folder-open"></i> Abrir Proyectos</li>
            <li id="cm-refresh"><i class="fa-solid fa-rotate-right"></i> Actualizar escritorio</li>
        </ul>
    </div>

    <!-- Terminal Window Template (cloned for each instance) -->
    <template id="terminal-template">
        <div class="window terminal-window">
            <!-- Title Bar -->
            <div class="title-bar">
                <div class="title-text">marcos@portfolio: ~</div>
                <div class="win-controls">
                    <button class="btn-minimize" title="Minimizar"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize" title="Maximizar"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close"    title="Cerrar"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>

            <!-- Terminal Body -->
            <div class="terminal-body">
                <div class="terminal-output"></div>
                <div class="terminal-input-line">
                    <span class="prompt">
                        <span class="p-user">marcos</span><span class="p-at">@</span><span class="p-host">mint-desktop</span><span class="p-sep">:</span><span class="p-path">~</span><span class="p-dollar">$</span>
                    </span>
                    <input class="terminal-input" type="text" autocomplete="off" spellcheck="false">
                </div>
            </div>

            <!-- Resize Handles -->
            <div class="resizer n"></div>
            <div class="resizer e"></div>
            <div class="resizer s"></div>
            <div class="resizer w"></div>
            <div class="resizer ne"></div>
            <div class="resizer nw"></div>
            <div class="resizer se"></div>
            <div class="resizer sw"></div>
        </div>
    </template>

    <!-- Explorer Window Template (for Projects) -->
    <template id="explorer-template">
        <div class="window explorer-window">
            <!-- Title Bar -->
            <div class="title-bar explorer-title-bar">
                <div class="title-text"><i class="fa-solid fa-folder-open" style="color: #f6d274; margin-right: 5px;"></i> Proyectos - Navegador de Archivos</div>
                <div class="win-controls">
                    <button class="btn-minimize" title="Minimizar"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize" title="Maximizar"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close"    title="Cerrar"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>

            <!-- Explorer Body -->
            <div class="explorer-body">
                <div class="sidebar">
                    <ul>
                        <li><i class="fa-solid fa-house"></i> Inicio</li>
                        <li><i class="fa-solid fa-desktop"></i> Escritorio</li>
                        <li><i class="fa-solid fa-download"></i> Descargas</li>
                        <li class="active"><i class="fa-solid fa-folder"></i> Proyectos</li>
                    </ul>
                </div>
                <div class="main-content">
                    <div class="project-grid">
                        <!-- Project 1 -->
                        <div class="project-card" data-url="https://marcos.is-a-good.dev/">
                            <div class="project-icon"><img src="img/icons/folder.png" alt="Folder"></div>
                            <div class="project-info">
                                <div class="project-title">Proyecto Uno</div>
                                <div class="project-tags"><span>React</span><span>Tailwind</span><span>TS</span></div>
                                <div class="project-desc">Proyecto web desarrollado con el stack moderno de frontend.</div>
                                <div class="project-links">
                                    <a href="https://marcos.is-a-good.dev/" target="_blank" class="project-btn-link" title="Ver Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>
                                </div>
                            </div>
                        </div>
                        <!-- Portfolio v2 -->
                        <div class="project-card" data-url="https://marcos.is-a-good.dev/">
                            <div class="project-icon"><img src="img/icons/folder.png" alt="Folder"></div>
                            <div class="project-info">
                                <div class="project-title">Portfolio v2</div>
                                <div class="project-tags"><span>Astro</span><span>Tailwind</span></div>
                                <div class="project-desc">Portafolio personal con diseño UI/UX personalizado.</div>
                                <div class="project-links">
                                    <a href="https://marcos.is-a-good.dev/" target="_blank" class="project-btn-link" title="Ver Demo"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>
                                </div>
                            </div>
                        </div>
                        <!-- Terminal Portfolio -->
                        <div class="project-card" data-url="#">
                            <div class="project-icon"><img src="img/icons/terminal.png" alt="Terminal"></div>
                            <div class="project-info">
                                <div class="project-title">Portfolio Terminal</div>
                                <div class="project-tags"><span>HTML</span><span>CSS</span><span>JS</span></div>
                                <div class="project-desc">¡Este mismo sitio! Simulador de escritorio Linux Mint.</div>
                                <div class="project-links">
                                    <span class="project-btn-link"><i class="fa-solid fa-circle-info"></i> Estás aquí</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Status Bar -->
            <div class="explorer-statusbar">
                <span>3 objetos (160 KB)</span>
            </div>

            <!-- Resize Handles -->
            <div class="resizer n"></div>
            <div class="resizer e"></div>
            <div class="resizer s"></div>
            <div class="resizer w"></div>
            <div class="resizer ne"></div>
            <div class="resizer nw"></div>
            <div class="resizer se"></div>
            <div class="resizer sw"></div>
        </div>
    </template>

    <!-- System Settings Template -->
    <template id="settings-template">
        <div class="window settings-window">
            <!-- Title Bar -->
            <div class="title-bar settings-title-bar">
                <div class="title-text"><i class="fa-solid fa-gears" style="color: #878787; margin-right: 5px;"></i> Configuración del Sistema</div>
                <div class="win-controls">
                    <button class="btn-minimize" title="Minimizar"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize" title="Maximizar"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close"    title="Cerrar"><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>

            <!-- Settings Body -->
            <div class="settings-body">
                <!-- Sidebar -->
                <div class="settings-sidebar">
                    <ul>
                        <li class="settings-tab active" data-tab="tab-wallpaper"><i class="fa-solid fa-image"></i> Fondo</li>
                        <li class="settings-tab" data-tab="tab-theme"><i class="fa-solid fa-palette"></i> Temas</li>
                        <li class="settings-tab" data-tab="tab-terminal"><i class="fa-solid fa-terminal"></i> Terminal</li>
                    </ul>
                </div>
                <!-- Main Content Panel -->
                <div class="settings-content">
                    <!-- Wallpaper Tab -->
                    <div class="settings-panel active" id="tab-wallpaper">
                        <h3>Fondo de Escritorio</h3>
                        <p class="settings-desc">Selecciona uno de los fondos predeterminados o introduce un color sólido/gradiente.</p>
                        <div class="wallpaper-grid">
                            <div class="wp-option active" data-wp="mint-image" style="background-image: url('img/wallpaper.jpg'); background-size: cover; background-position: center;">
                                <span class="wp-name">Fondo Default</span>
                            </div>
                            <div class="wp-option" data-wp="mint-default" style="background: linear-gradient(135deg, #1f2d24, #0b0c0c);">
                                <span class="wp-name">Mint Oscuro</span>
                            </div>
                            <div class="wp-option" data-wp="mint-gradient" style="background: linear-gradient(45deg, #2e4d36, #16241a);">
                                <span class="wp-name">Mint Degradado</span>
                            </div>
                            <div class="wp-option" data-wp="dracula-theme" style="background: linear-gradient(135deg, #282a36, #44475a);">
                                <span class="wp-name">Dracula Dark</span>
                            </div>
                            <div class="wp-option" data-wp="deep-blue" style="background: linear-gradient(135deg, #0f172a, #1e293b);">
                                <span class="wp-name">Slate Blue</span>
                            </div>
                            <div class="wp-option" data-wp="sunset" style="background: linear-gradient(135deg, #451a03, #180828);">
                                <span class="wp-name">Sunset</span>
                            </div>
                            <div class="wp-option" data-wp="cyberpunk" style="background: linear-gradient(135deg, #1a0826, #091c29);">
                                <span class="wp-name">Cyberpunk</span>
                            </div>
                        </div>
                    </div>
                    <!-- Theme Tab -->
                    <div class="settings-panel" id="tab-theme">
                        <h3>Temas del Sistema</h3>
                        <p class="settings-desc">Elige un tema visual para tus ventanas y la barra de tareas.</p>
                        <div class="theme-options">
                            <div class="theme-option-card active" data-theme="classic">
                                <div class="theme-preview mint-preview">
                                    <div class="prev-titlebar" style="background: linear-gradient(to bottom, #383838, #2c2c2c);"></div>
                                    <div class="prev-body" style="background: #1a1a1a; border-left: 2px solid #8ae234;"></div>
                                </div>
                                <h4>Linux Mint Classic</h4>
                                <p>Verde menta tradicional y tonos plateados/oscuros.</p>
                            </div>
                            <div class="theme-option-card" data-theme="dracula">
                                <div class="theme-preview dracula-preview">
                                    <div class="prev-titlebar" style="background: #282a36;"></div>
                                    <div class="prev-body" style="background: #1e1f29; border-left: 2px solid #ff79c6;"></div>
                                </div>
                                <h4>Dracula Theme</h4>
                                <p>Púrpura, rosa y grises oscuros intensos.</p>
                            </div>
                        </div>
                    </div>
                    <!-- Terminal Tab -->
                    <div class="settings-panel" id="tab-terminal">
                        <h3>Ajustes de Terminal</h3>
                        <p class="settings-desc">Configura el tamaño de fuente para todas las instancias de terminal.</p>
                        <div class="terminal-config">
                            <div class="config-row" style="margin-bottom: 15px; display: flex; align-items: center; gap: 10px;">
                                <label for="term-font-size">Tamaño de Fuente:</label>
                                <input type="range" id="term-font-size" min="11" max="20" value="14" step="1">
                                <span id="term-font-size-val">14px</span>
                            </div>
                            <div class="terminal-preview-box" style="background: #1a1a1a; border: 1px solid #333; padding: 12px; border-radius: 4px; font-family: 'Fira Code', monospace; font-size: 14px; color: #d4d4d4;">
                                <span class="p-user" style="color: #8ae234; font-weight: 600;">marcos</span><span class="p-at" style="color: #fff;">@</span><span class="p-host" style="color: #8ae234; font-weight: 600;">mint-desktop</span><span class="p-sep" style="color: #fff;">:</span><span class="p-path" style="color: #729fcf; font-weight: 600;">~</span><span class="p-dollar" style="color: #fff;">$</span> neofetch<br>
                                <span style="color: #8ae234;">OS: Linux Mint Cinnamon (Web Edition)</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Resize Handles -->
            <div class="resizer n"></div>
            <div class="resizer e"></div>
            <div class="resizer s"></div>
            <div class="resizer w"></div>
            <div class="resizer ne"></div>
            <div class="resizer nw"></div>
            <div class="resizer se"></div>
            <div class="resizer sw"></div>
        </div>
    </template>

    <!-- Mi Perfil Template (Bootstrap Integration) -->
    <template id="profile-template">
        <div class="window profile-window">
            <div class="title-bar profile-title-bar">
                <div class="title-text"><i class="fa-solid fa-user-tie" style="color: #3498db; margin-right: 5px;"></i> Mi Perfil - Información y Habilidades</div>
                <div class="win-controls">
                    <button class="btn-minimize"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close" aria-label=""><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
            <div class="window-body profile-body">
                <div class="container-fluid">
                    <div class="row mb-4">
                        <div class="col-md-4 text-center">
                            <img src="" id="prof-img" class="img-fluid rounded-circle border border-3 border-primary shadow-sm mb-3" style="width: 150px; height: 150px; object-fit: cover;" alt="Avatar">
                            <h3 id="prof-name" class="mb-1">Cargando...</h3>
                            <p id="prof-title" class="text-muted fw-bold mb-0">...</p>
                        </div>
                        <div class="col-md-8 d-flex align-items-center">
                            <div class="card w-100 shadow-sm">
                                <div class="card-body">
                                    <h5 class="card-title text-primary"><i class="fa-solid fa-address-card"></i> Sobre Mí</h5>
                                    <p class="card-text mt-3" id="prof-desc">Cargando información del perfil...</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div class="row">
                        <div class="col-12">
                            <h4 class="mb-3 text-secondary border-bottom pb-2"><i class="fa-solid fa-code"></i> Tecnologías Dominadas</h4>
                            <div class="row" id="prof-skills-container">
                                <!-- Skills injected here via AJAX -->
                                <div class="col-12 text-center text-muted"><div class="spinner-border spinner-border-sm"></div> Cargando...</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="resizer n"></div><div class="resizer e"></div><div class="resizer s"></div><div class="resizer w"></div>
            <div class="resizer ne"></div><div class="resizer nw"></div><div class="resizer se"></div><div class="resizer sw"></div>
        </div>
    </template>

    <!-- Contacto Template -->
    <template id="contact-template">
        <div class="window contact-window">
            <div class="title-bar contact-title-bar">
                <div class="title-text"><i class="fa-solid fa-envelope" style="color: #f1c40f; margin-right: 5px;"></i> Correo - Contacto</div>
                <div class="win-controls">
                    <button class="btn-minimize"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close" aria-label=""><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
            <div class="window-body contact-body">
                <div class="container-fluid h-100 d-flex flex-column">
                    <h4 class="mb-3 border-bottom pb-2 text-primary"><i class="fa-solid fa-paper-plane"></i> Enviar Mensaje</h4>
                    <form id="contact-form" class="flex-grow-1 d-flex flex-column">
                        <div class="row mb-3">
                            <div class="col-md-6">
                                <label class="form-label fw-bold">Nombre</label>
                                <input type="text" name="nombre" class="form-control" required placeholder="Tu nombre">
                            </div>
                            <div class="col-md-6">
                                <label class="form-label fw-bold">Correo Electrónico</label>
                                <input type="email" name="correo" class="form-control" required placeholder="tu@correo.com">
                            </div>
                        </div>
                        <div class="mb-3">
                            <label class="form-label fw-bold">Asunto</label>
                            <input type="text" name="asunto" class="form-control" required placeholder="Motivo del contacto">
                        </div>
                        <div class="mb-3 flex-grow-1 d-flex flex-column">
                            <label class="form-label fw-bold">Mensaje</label>
                            <textarea name="mensaje" class="form-control flex-grow-1" required placeholder="Escribe tu mensaje aquí..." style="resize: none;"></textarea>
                        </div>
                        <div class="text-end">
                            <button type="submit" class="btn btn-primary px-4"><i class="fa-solid fa-paper-plane"></i> Enviar</button>
                        </div>
                        <div id="contact-alert" class="alert mt-3 d-none" role="alert"></div>
                    </form>
                </div>
            </div>
            <div class="resizer n"></div><div class="resizer e"></div><div class="resizer s"></div><div class="resizer w"></div>
            <div class="resizer ne"></div><div class="resizer nw"></div><div class="resizer se"></div><div class="resizer sw"></div>
        </div>
    </template>

    <!-- Admin Login / Dashboard Template -->
    <template id="admin-template">
        <div class="window admin-window">
            <div class="title-bar admin-title-bar">
                <div class="title-text"><i class="fa-solid fa-shield-halved" style="color: #e74c3c; margin-right: 5px;"></i> Centro de Control (Admin)</div>
                <div class="win-controls">
                    <button class="btn-minimize"><i class="fa-solid fa-minus"></i></button>
                    <button class="btn-maximize"><i class="fa-regular fa-square"></i></button>
                    <button class="btn-close" aria-label=""><i class="fa-solid fa-xmark"></i></button>
                </div>
            </div>
            <div class="window-body admin-body">
                <!-- Zona de Login -->
                <div id="admin-login-view" class="container h-100 d-flex justify-content-center align-items-center">
                    <div class="card shadow" style="width: 350px;">
                        <div class="card-header bg-dark text-white text-center">
                            <h5 class="mb-0"><i class="fa-solid fa-lock"></i> Autenticación Requerida</h5>
                        </div>
                        <div class="card-body">
                            <form id="admin-login-form">
                                <div class="mb-3">
                                    <label class="form-label">Usuario</label>
                                    <input type="text" class="form-control" name="username" required>
                                </div>
                                <div class="mb-3">
                                    <label class="form-label">Contraseña</label>
                                    <input type="password" class="form-control" name="password" required>
                                </div>
                                <div class="d-grid">
                                    <button type="submit" class="btn btn-danger">Iniciar Sesión</button>
                                </div>
                                <div id="login-alert" class="alert alert-danger mt-3 d-none py-2 text-center" role="alert"></div>
                            </form>
                        </div>
                    </div>
                </div>

                <!-- Zona de Dashboard (Oculta hasta login) -->
                <div id="admin-dashboard-view" class="container-fluid py-4 d-none">
                    <div class="d-flex justify-content-between align-items-center mb-4 border-bottom pb-2">
                        <h3 class="text-danger"><i class="fa-solid fa-gauge"></i> Dashboard Administrativo</h3>
                        <button id="admin-logout-btn" class="btn btn-outline-dark btn-sm"><i class="fa-solid fa-right-from-bracket"></i> Cerrar Sesión</button>
                    </div>
                    
                    <div class="row">
                        <div class="col-md-6 mb-4">
                            <div class="card shadow-sm h-100">
                                <div class="card-header bg-primary text-white fw-bold"><i class="fa-solid fa-folder-plus"></i> Nuevo Proyecto</div>
                                <div class="card-body">
                                    <form id="admin-project-form">
                                        <div class="mb-2">
                                            <input type="text" class="form-control form-control-sm" name="titulo" placeholder="Título del proyecto" required>
                                        </div>
                                        <div class="mb-2">
                                            <input type="text" class="form-control form-control-sm" name="tecnologias" placeholder="Tecnologías (ej: React, PHP)" required>
                                        </div>
                                        <div class="mb-2">
                                            <textarea class="form-control form-control-sm" name="descripcion" placeholder="Descripción breve" rows="2" required></textarea>
                                        </div>
                                        <div class="row mb-2">
                                            <div class="col-6"><input type="text" class="form-control form-control-sm" name="url_demo" placeholder="URL Demo (opcional)"></div>
                                            <div class="col-6"><input type="text" class="form-control form-control-sm" name="url_github" placeholder="URL GitHub (opcional)"></div>
                                        </div>
                                        <div class="mb-3">
                                            <input type="text" class="form-control form-control-sm" name="imagen" placeholder="Ruta imagen (ej: img/icons/folder.png)" value="img/icons/folder.png">
                                        </div>
                                        <button type="submit" class="btn btn-primary btn-sm w-100"><i class="fa-solid fa-plus"></i> Agregar Proyecto</button>
                                    </form>
                                </div>
                            </div>
                        </div>
                        <div class="col-md-6 mb-4">
                            <div class="card shadow-sm h-100">
                                <div class="card-header bg-dark text-white fw-bold"><i class="fa-solid fa-list-check"></i> Proyectos Actuales</div>
                                <div class="card-body p-0">
                                    <ul class="list-group list-group-flush" id="admin-projects-list" style="max-height: 250px; overflow-y: auto;">
                                        <li class="list-group-item text-center text-muted">Cargando...</li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div class="resizer n"></div><div class="resizer e"></div><div class="resizer s"></div><div class="resizer w"></div>
            <div class="resizer ne"></div><div class="resizer nw"></div><div class="resizer se"></div><div class="resizer sw"></div>
        </div>
    </template>

    <!-- Start Menu -->
    <div id="start-menu" class="hidden">
        <div class="start-menu-container">
            <!-- Sidebar: User / Power -->
            <div class="start-sidebar">
                <div class="user-avatar-section">
                    <div class="user-avatar" style="background: transparent;">
                        <img src="img/icons/mint.png" alt="Marcos" style="width: 100%; height: 100%; object-fit: contain; border-radius: 50%;">
                    </div>
                    <span class="user-name">marcos</span>
                </div>
                <div class="power-buttons">
                    <button id="sm-lock" title="Bloquear pantalla"><i class="fa-solid fa-lock"></i></button>
                    <button id="sm-logout" title="Cerrar sesión"><i class="fa-solid fa-right-from-bracket"></i></button>
                    <button id="sm-shutdown" title="Apagar"><i class="fa-solid fa-power-off"></i></button>
                </div>
            </div>
            <!-- Category and App Lists -->
            <div class="start-main">
                <div class="categories-panel">
                    <ul>
                        <li class="cat-item active" data-category="all"><i class="fa-solid fa-cubes"></i> Todos</li>
                        <li class="cat-item" data-category="internet"><i class="fa-solid fa-globe"></i> Internet</li>
                        <li class="cat-item" data-category="files"><i class="fa-solid fa-folder"></i> Archivos</li>
                        <li class="cat-item" data-category="office"><i class="fa-solid fa-file-lines"></i> Oficina</li>
                        <li class="cat-item" data-category="settings"><i class="fa-solid fa-gears"></i> Preferencias</li>
                    </ul>
                </div>
                <div class="apps-panel">
                    <div class="apps-list" id="apps-list">
                        <div class="app-item" data-category="all,files" data-action="open-projects">
                            <img src="img/icons/folder.png" alt="Proyectos">
                            <div class="app-info">
                                <div class="app-title">Navegador de Archivos</div>
                                <div class="app-desc">Explorar proyectos y carpetas</div>
                            </div>
                        </div>
                        <div class="app-item" data-category="all,internet" data-action="open-firefox">
                            <img src="img/icons/firefox.png" alt="Firefox">
                            <div class="app-info">
                                <div class="app-title">Firefox</div>
                                <div class="app-desc">Navegar por la web</div>
                            </div>
                        </div>
                        <div class="app-item" data-category="all,internet" data-action="open-terminal">
                            <img src="img/icons/terminal.png" alt="Terminal">
                            <div class="app-info">
                                <div class="app-title">Terminal</div>
                                <div class="app-desc">Consola interactiva de comandos</div>
                            </div>
                        </div>
                        <div class="app-item" data-category="all,settings" data-action="open-settings">
                            <i class="fa-solid fa-sliders" style="font-size: 24px; color: #878787; margin-right: 12px; margin-left: 10px;"></i>
                            <div class="app-info">
                                <div class="app-title">Configuración del Sistema</div>
                                <div class="app-desc">Ajustar temas, fondos de pantalla y terminal</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <!-- Search bar -->
        <div class="start-search">
            <i class="fa-solid fa-magnifying-glass"></i>
            <input type="text" id="start-search-input" placeholder="Buscar aplicaciones..." autocomplete="off">
        </div>
    </div>

    <!-- Desktop Environment -->
    <div id="desktop">
        <!-- Desktop Icons -->
        <div class="desktop-icon" data-action="open-terminal">
            <img src="img/icons/terminal.png" alt="Terminal">
            <span>Terminal</span>
        </div>
        <div class="desktop-icon" data-action="open-projects">
            <img src="img/icons/folder.png" alt="Proyectos">
            <span>Proyectos</span>
        </div>
        <div class="desktop-icon" data-action="open-settings">
            <i class="fa-solid fa-gears" style="font-size:40px; color:#dcdcdc;"></i>
            <span>Configuración</span>
        </div>
    </div>

    <!-- Taskbar as Responsive Navbar -->
    <nav id="taskbar" class="navbar navbar-expand-lg navbar-dark p-0">
        <div class="container-fluid p-0 h-100">
            <!-- Start Menu Button -->
            <a class="navbar-brand start-button m-0 h-100 d-flex align-items-center" href="#" id="navbar-mint-logo" style="padding: 0 10px;">
                <img src="img/icons/mint.png" alt="Linux Mint" style="height: 24px;">
            </a>

            <!-- Quick Launch Icons (visible on desktop) -->
            <div class="quick-launch d-none d-md-flex">
                <img src="img/icons/folder.png" alt="Proyectos" id="ql-explorer" title="Abrir Proyectos">
                <img src="img/icons/firefox.png" id="ql-firefox" title="Abrir Navegador" alt="Navegador">
                <img src="img/icons/terminal.png" id="ql-terminal" title="Abrir Terminal" alt="Terminal">
            </div>

            <!-- Toggler for mobile -->
            <button class="navbar-toggler me-2 border-0" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                <span class="navbar-toggler-icon" style="width: 1em; height: 1em;"></span>
            </button>

            <!-- Navbar Links -->
            <div class="collapse navbar-collapse" id="navbarNav">
                <ul class="navbar-nav me-auto ps-2">
                    <li class="nav-item"><a class="nav-link py-1 px-2" href="#" onclick="window.openProfile(); return false;"><i class="fa-solid fa-user fa-lg me-1"></i> Biografía y Habilidades</a></li>
                    <li class="nav-item"><a class="nav-link py-1 px-2" href="#" onclick="window.openExplorer(); return false;"><i class="fa-solid fa-code fa-lg me-1"></i> Proyectos</a></li>
                    <li class="nav-item"><a class="nav-link py-1 px-2" href="#" onclick="window.openContact(); return false;"><i class="fa-solid fa-envelope fa-lg me-1"></i> Contacto</a></li>
                </ul>
                
                <!-- Open Windows (Taskbar Items) -->
                <div class="taskbar-windows d-flex align-items-center flex-grow-1" id="taskbar-windows" style="margin: 0 10px; overflow: hidden;"></div>

                <ul class="navbar-nav ms-auto align-items-center flex-row px-2">
                    <li class="nav-item me-2"><button class="btn btn-outline-light btn-sm" onclick="window.openAdmin();"><i class="fa-solid fa-lock"></i> Login</button></li>
                    <li class="nav-item system-tray d-flex align-items-center">
                        <span class="keyboard-layout me-2">CL</span>
                        <i class="fa-solid fa-wifi me-2"></i>
                        <i class="fa-solid fa-volume-high me-2"></i>
                        <div id="clock">00:00</div>
                    </li>
                </ul>
            </div>
        </div>
    </nav>

    <!-- Scripts -->
    <!-- Bootstrap JS Bundle with Popper -->
    <script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.8/dist/js/bootstrap.bundle.min.js"></script>
    <script src="js/desktop.js"></script>
    <script src="js/terminal.js"></script>
</body>
</html>
