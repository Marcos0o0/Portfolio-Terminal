// ── Terminal Factory ──────────────────────────────────────────────────────────
// Each call to TerminalManager.create() spawns a fully independent terminal window.

var TerminalManager = (function() {
    var instanceCount = 0;

    // ── Filesystem (shared, read-only) ────────────────────────────────────────
    var FS = {
        'bio.txt':
            'Hola, soy Marcos Godoy.\n' +
            'Desarrollador Full Stack & Diseñador UI/UX.\n' +
            'Desarrollo aplicaciones web con diseño fuera de lo típico.\n' +
            'Me meto en cada detalle, la interfaz, la lógica, la experiencia completa.\n' +
            'Lo que me mueve es encontrar cómo hacer las cosas mejor de lo que se han hecho antes.',
        'technologies.md':
            '# Tecnologias y Herramientas\n\n' +
            '## Frontend\n' +
            '  - React, TypeScript, Astro, Tailwind CSS\n\n' +
            '## Backend & Base de Datos\n' +
            '  - Node.js, MongoDB\n\n' +
            '## DevOps / Tools / Diseño\n' +
            '  - Git, GitHub, Vercel, Figma',
        'experiencia.txt':
            '## Educación\n' +
            '  - Técnico Universitario en Informática (2025 - Presente)\n' +
            '    Universidad Católica de Temuco\n' +
            '  - Técnico de Nivel Medio en Programación (2023 - 2024)\n' +
            '    Liceo Técnico Las Américas',
        'skills': '[directorio] — escribe: ls -la skills/',

        // Skills directory files
        'skills/react.txt':
            '╔══════════════════════════════════════╗\n' +
            '║         React (Nivel: Avanzado)      ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Componentes funcionales & Class-based\n' +
            '  ✦ React Hooks (useState, useEffect, useRef, custom hooks)\n' +
            '  ✦ Context API & estado global\n' +
            '  ✦ React Router (SPA navigation)\n' +
            '  ✦ Integración con REST APIs y fetch\n' +
            '  ✦ Optimización de renders con useMemo/useCallback\n' +
            '  ✦ Storybook para documentación de componentes\n\n' +
            '  Proyectos: Portfolio Terminal, Aplicaciones académicas Full Stack',

        'skills/nodejs.txt':
            '╔══════════════════════════════════════╗\n' +
            '║       Node.js (Nivel: Intermedio)    ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Express.js — Creación de REST APIs\n' +
            '  ✦ Middleware pattern & error handling\n' +
            '  ✦ Autenticación con JWT y sesiones\n' +
            '  ✦ Integración con MongoDB via Mongoose\n' +
            '  ✦ CORS, rate-limiting y seguridad básica\n' +
            '  ✦ Variables de entorno con dotenv\n\n' +
            '  Proyectos: APIs RESTful para aplicaciones académicas',

        'skills/typescript.txt':
            '╔══════════════════════════════════════╗\n' +
            '║    TypeScript (Nivel: Intermedio)    ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Tipado estático e interfaces\n' +
            '  ✦ Generics y tipos utilitarios\n' +
            '  ✦ Enums & type guards\n' +
            '  ✦ Integración con React (TSX)\n' +
            '  ✦ Configuración de tsconfig.json\n\n' +
            '  Proyectos: Portfolio v2, aplicaciones React + TS',

        'skills/astro.txt':
            '╔══════════════════════════════════════╗\n' +
            '║         Astro (Nivel: Básico)        ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Islands architecture para SSG/SSR\n' +
            '  ✦ Componentes .astro con frontmatter\n' +
            '  ✦ Integración de React, Svelte en Astro\n' +
            '  ✦ Rutas estáticas y dinámicas\n' +
            '  ✦ Optimización de imágenes y fuentes\n\n' +
            '  Proyectos: Portfolio personal v2 (marcos.is-a-good.dev)',

        'skills/tailwind.txt':
            '╔══════════════════════════════════════╗\n' +
            '║      Tailwind CSS (Nivel: Avanzado)  ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Utility-first workflow\n' +
            '  ✦ Responsive design (breakpoints)\n' +
            '  ✦ Custom design tokens (tailwind.config)\n' +
            '  ✦ Dark mode con clase/media query\n' +
            '  ✦ @apply para estilos reutilizables\n' +
            '  ✦ Integración con shadcn/ui & HeadlessUI\n\n' +
            '  Proyectos: Portfolio v2, proyecto académico React',

        'skills/ui_ux.txt':
            '╔══════════════════════════════════════╗\n' +
            '║        UI/UX Design (Nivel: Alto)    ║\n' +
            '╚══════════════════════════════════════╝\n\n' +
            '  ✦ Diseño en Figma (wireframes, prototipos)\n' +
            '  ✦ Design Systems y tokens de color\n' +
            '  ✦ Principios WCAG de accesibilidad\n' +
            '  ✦ Glassmorphism, Neumorfismo, Dark Mode\n' +
            '  ✦ Animaciones CSS y microinteracciones\n' +
            '  ✦ Mobile-first y diseño responsivo\n\n' +
            '  Destacado: Este mismo Portfolio Terminal es una muestra viva.'
    };

    // ── Commands factory (one set per instance) ───────────────────────────────────
    function makeCommands(output, body, node, input, printLine) {
        var matrixRunning = false;
        var matrixRaf = null;

        return {
            'help': function() {
                return [
                    '  Comandos disponibles:',
                    '',
                    '  help                        Muestra este menú',
                    '  whoami                      Usuario actual',
                    '  pwd                         Directorio actual',
                    '  ls                          Lista archivos',
                    '  ls -la skills/              Lista skills con detalles',
                    '  cat bio.txt                 Muestra bio',
                    '  cat technologies.md         Muestra tecnologías',
                    '  cat experiencia.txt         Educación y experiencia',
                    '  cat skills/react.txt        Detalle habilidad React',
                    '  cat skills/nodejs.txt       Detalle habilidad Node.js',
                    '  cat skills/typescript.txt   Detalle TypeScript',
                    '  cat skills/astro.txt        Detalle Astro',
                    '  cat skills/tailwind.txt     Detalle Tailwind CSS',
                    '  cat skills/ui_ux.txt        Detalle UI/UX Design',
                    '  cowsay <mensaje>            Habla la vaquita ASCII',
                    '  matrix                      Activa la lluvia de Matrix',
                    '  theme dracula|classic        Cambia el tema visual',
                    '  proyectos                   Lista proyectos desde la base de datos',
                    '  ifconfig                    Configuración de red',
                    '  mail -s <asunto>            Envía correo de contacto',
                    '  neofetch                    Info del sistema',
                    '  sudo login                  Intento de acceso root',
                    '  history                     Historial de comandos',
                    '  echo <texto>                Imprime texto en pantalla',
                    '  date                        Muestra la fecha y hora',
                    '  uname -a                    Info de la arquitectura',
                    '  ping <host>                 Verifica conectividad',
                    '  git log                     Ver últimos commits del repo',
                    '  clear                       Limpia la terminal'
                ].join('\n');
            },
            'whoami': function() { return 'marcos'; },
            'pwd':    function() { return '/home/marcos'; },
            'clear':  function() { output.innerHTML = ''; return null; },

            'neofetch': function() {
                var res = window.screen.width + 'x' + window.screen.height;
                var currentTheme = localStorage.getItem('settings-theme') || 'classic';
                var themeLabel = currentTheme === 'dracula' ? 'Dracula' : 'Mint Classic';
                return [
                    '             ...-:::::-...                 marcos@mint-desktop',
                    '          .-MMMMMMMMMMMMMMM-.              -------------------',
                    '      .-MMMM`..-:::::::-..`MMMM-.          OS:         Linux Mint Cinnamon (Web)',
                    '    .:MMMM.:MMMMMMMMMMMMMMM:.MMMM:.        Kernel:     ' + navigator.userAgent.split('/')[0],
                    '   -MMM-M---MMMMMMMMMMMMMMMMMMM.MMM-       Host:       Portfolio Web v2.0',
                    ' `:MMM:MM`  :MMMM:....:---:....:MMM:`      Shell:      JS-Bash 2.0.0',
                    ' :MMM:MMM`  :MMMM:  ..````````.:MMM:       Resolution: ' + res,
                    ' .MMM.MMM`  :MMMM:  -MMMMMMMMMMMMMM.       DE:         Cinnamon (Web Edition)',
                    ' :MMM:MMM`  :MMMM:  -MMMMMMMMMMMMMM:       WM:         Custom JS WM',
                    '  :MMM:MM`  :MMMM:  -MMMMMMMMMMMMMM:       Theme:      ' + themeLabel,
                    '   .MMM-M---MMMMMMMMMMMMMMMMMMMMMMM-       Terminal:   Web Terminal',
                    '    .:MMMM.:MMMMMMMMMMMMMMMMMMMMMM:.       Font:       Fira Code',
                    '      .-MMMM`..-:::::::-...`MMMM-.         ',
                    '         `-MMMMMMMMMMMMMMMMM-`             ',
                    '            ``-::::::::-``                 '
                ].join('\n');
            },

            'sudo': function(args) {
                if (args[0] === 'login') {
                    return '[sudo] Contraseña para marcos:\nPermission denied, are you root?';
                }
                return 'marcos no está en el archivo sudoers. Este incidente será reportado.';
            },

            'ls': function(args) {
                if (args.indexOf('-la') !== -1 && args.indexOf('skills/') !== -1) {
                    return [
                        'total 48',
                        'drwxr-xr-x 2 marcos marcos 4096 may 21 20:00 .',
                        'drwxr-xr-x 7 marcos marcos 4096 may 21 20:00 ..',
                        '-rw-r--r-- 1 marcos marcos  512 may 21 20:05 react.txt',
                        '-rw-r--r-- 1 marcos marcos  480 may 21 20:06 nodejs.txt',
                        '-rw-r--r-- 1 marcos marcos  256 may 21 20:07 typescript.txt',
                        '-rw-r--r-- 1 marcos marcos  310 may 21 20:08 astro.txt',
                        '-rw-r--r-- 1 marcos marcos  310 may 21 20:09 tailwind.txt',
                        '-rw-r--r-- 1 marcos marcos  310 may 21 20:10 ui_ux.txt'
                    ].join('\n');
                }
                // Filter out skills/ sub-files from top-level listing
                var topLevel = Object.keys(FS).filter(function(k) {
                    return k.indexOf('/') === -1;
                });
                return topLevel.join('  ');
            },

            'cat': function(args) {
                var file = args[0];
                if (!file) return 'cat: falta el operando de archivo';
                if (FS[file] !== undefined) return FS[file];
                return 'cat: ' + file + ': No existe el archivo o el directorio';
            },

            'ifconfig': function() {
                return [
                    'eth0: flags=4163<UP,BROADCAST,RUNNING,MULTICAST>  mtu 1500',
                    '        inet 192.168.1.45  netmask 255.255.255.0  broadcast 192.168.1.255',
                    '        ether 00:1A:2B:3C:4D:5E  txqueuelen 1000  (Ethernet)',
                    '        RX packets 154320  bytes 125634560 (119.8 MiB)',
                    '        TX packets 85430   bytes 8654320   (8.2 MiB)',
                    '',
                    'lo: flags=73<UP,LOOPBACK,RUNNING>  mtu 65536',
                    '        inet 127.0.0.1  netmask 255.0.0.0',
                    '        loop  txqueuelen 1000  (Local Loopback)',
                    '        RX packets 2345  bytes 205600 (200.7 KiB)',
                    '        TX packets 2345  bytes 205600 (200.7 KiB)'
                ].join('\n');
            },

            'mail': function(args) {
                if (args[0] === '-s' && args.length > 1) {
                    var subject = args.slice(1).join(' ');
                    window.open('mailto:mgodoy2025@alu.uct.cl?subject=' + encodeURIComponent(subject));
                    return [
                        'De:      visitante@mint-desktop',
                        'Para:    mgodoy2025@alu.uct.cl',
                        'Asunto:  ' + subject,
                        '',
                        '(Abriendo cliente de correo nativo para enviar el mensaje...)'
                    ].join('\n');
                }
                return 'Uso: mail -s <asunto>';
            },

            'history': function() {
                return cmdHistory.map(function(cmd, i) { return ('  ' + (i + 1)).slice(-3) + '  ' + cmd; }).join('\n');
            },
            'echo': function(args) { return args.join(' '); },
            'date': function() { return new Date().toString(); },
            'uname': function(args) {
                if (args[0] === '-a') {
                    return 'Linux mint-desktop 5.15.0-88-generic #98-Ubuntu SMP Mon Oct 2 15:18:56 UTC 2023 x86_64 x86_64 x86_64 GNU/Linux';
                }
                return 'Linux';
            },
            'ping': function(args) {
                var host = args[0] || 'google.com';
                return [
                    'PING ' + host + ' (142.250.74.46) 56(84) bytes of data.',
                    '64 bytes from 142.250.74.46: icmp_seq=1 ttl=116 time=14.2 ms',
                    '64 bytes from 142.250.74.46: icmp_seq=2 ttl=116 time=13.8 ms',
                    '--- ' + host + ' ping statistics ---',
                    '2 packets transmitted, 2 received, 0% packet loss, time 1002ms',
                    'rtt min/avg/max/mdev = 13.820/14.015/14.210/0.195 ms'
                ].join('\n');
            },
            'git': function(args) {
                if (args[0] === 'log') {
                    return [
                        'commit e1a5b82c3f8e4d3a2b1c0 (HEAD -> main, origin/main)',
                        'Author: Marcos Godoy <mgodoy2025@alu.uct.cl>',
                        'Date:   ' + new Date().toDateString() + ' 18:30:00 -0400',
                        '',
                        '    feat: fix project links, add live DB command, remove CV viewer',
                        '',
                        'commit d3b2a1c0e9f8a7b6c5d4',
                        'Author: Marcos Godoy <mgodoy2025@alu.uct.cl>',
                        'Date:   Wed May 21 14:15:22 2026 -0400',
                        '',
                        '    feat: implement modern web portfolio desktop with terminal interface',
                        '',
                        'commit a1b2c3d4e5f6a7b8c9d0',
                        'Author: Marcos Godoy <mgodoy2025@alu.uct.cl>',
                        'Date:   Tue May 20 10:00:00 2026 -0400',
                        '',
                        '    init: setup basic shell structure'
                    ].join('\n');
                }
                return 'git: uso: git log';
            },

            // ── New: cowsay ──────────────────────────────────────────────────
            'cowsay': function(args) {
                var msg = args.length > 0 ? args.join(' ') : '¡Moo!';
                var len = msg.length;
                var top    = ' ' + '_'.repeat(len + 2);
                var bottom = ' ' + '-'.repeat(len + 2);
                return [
                    top,
                    '< ' + msg + ' >',
                    bottom,
                    '        \\   ^__^',
                    '         \\  (oo)\\_______',
                    '            (__)\\       )\\/\\',
                    '                ||----w |',
                    '                ||     ||'
                ].join('\n');
            },

            // ── New: theme ───────────────────────────────────────────────────
            'theme': function(args) {
                var t = args[0];
                if (t === 'dracula' || t === 'classic') {
                    if (window.applyTheme) {
                        window.applyTheme(t);
                        return 'Tema aplicado: ' + t + '. Visualiza el cambio en las ventanas y la barra de tareas.';
                    }
                    return 'Error: sistema de temas no disponible.';
                }
                return 'Uso: theme <dracula|classic>';
            },

            // ── New: matrix ──────────────────────────────────────────────────
            'matrix': function() {
                if (matrixRunning) return null;

                // Hide the normal output & input temporarily
                output.style.display = 'none';
                var inputLine = node.querySelector('.terminal-input-line');
                if (inputLine) inputLine.style.display = 'none';

                // Create canvas overlay
                var canvas = document.createElement('canvas');
                canvas.style.position = 'absolute';
                canvas.style.top      = '0';
                canvas.style.left     = '0';
                canvas.style.width    = '100%';
                canvas.style.height   = '100%';
                canvas.style.display  = 'block';
                body.style.position   = 'relative';
                body.appendChild(canvas);

                function resizeCanvas() {
                    canvas.width  = body.clientWidth;
                    canvas.height = body.clientHeight;
                }
                resizeCanvas();

                var ctx = canvas.getContext('2d');
                var cols = Math.floor(canvas.width / 16);
                var drops = [];
                for (var i = 0; i < cols; i++) {
                    drops[i] = Math.floor(Math.random() * -canvas.height / 16);
                }

                var chars = 'アイウエオカキクケコサシスセソタチツテトナニヌネノABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%^&*()';
                matrixRunning = true;

                function draw() {
                    if (!matrixRunning) return;
                    ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
                    ctx.fillRect(0, 0, canvas.width, canvas.height);

                    var currentTheme = localStorage.getItem('settings-theme') || 'classic';
                    ctx.fillStyle = currentTheme === 'dracula' ? '#ff79c6' : '#0f0';
                    ctx.font = '15px Fira Code, monospace';

                    for (var ci = 0; ci < drops.length; ci++) {
                        var ch = chars[Math.floor(Math.random() * chars.length)];
                        ctx.fillText(ch, ci * 16, drops[ci] * 16);
                        if (drops[ci] * 16 > canvas.height && Math.random() > 0.975) {
                            drops[ci] = 0;
                        }
                        drops[ci]++;
                    }
                    matrixRaf = requestAnimationFrame(draw);
                }
                draw();

                // Hint text overlay
                var hint = document.createElement('div');
                hint.style.position   = 'absolute';
                hint.style.bottom     = '10px';
                hint.style.left       = '0';
                hint.style.width      = '100%';
                hint.style.textAlign  = 'center';
                hint.style.color      = 'rgba(255,255,255,0.4)';
                hint.style.fontSize   = '11px';
                hint.style.fontFamily = 'Fira Code, monospace';
                hint.textContent      = 'Presiona cualquier tecla o Enter para salir...';
                body.appendChild(hint);

                function stopMatrix() {
                    if (!matrixRunning) return;
                    matrixRunning = false;
                    if (matrixRaf) cancelAnimationFrame(matrixRaf);
                    canvas.remove();
                    hint.remove();
                    output.style.display = '';
                    if (inputLine) inputLine.style.display = '';
                    body.style.position = '';
                    input.focus();
                    document.removeEventListener('keydown', stopMatrix);
                }

                setTimeout(function() {
                    document.addEventListener('keydown', stopMatrix);
                }, 300);

                return null;
            },

            // ── proyectos: live DB fetch ───────────────────────────────────────
            'proyectos': function() {
                printLine('┌─────────────────────────────────────────────────────┐');
                printLine('│       PROYECTOS  —  Marcos Godoy Portfolio v3.0     │');
                printLine('└─────────────────────────────────────────────────────┘');
                printLine('Conectando a la base de datos...', 'line-muted');
                fetch('api/get_data.php')
                    .then(function(res) { return res.json(); })
                    .then(function(data) {
                        if (!data.proyectos || data.proyectos.length === 0) {
                            printLine('  Sin proyectos registrados en la DB.', 'line-error');
                            return;
                        }
                        printLine('  ' + data.proyectos.length + ' proyecto(s) encontrado(s):', 'line-muted');
                        printLine('');
                        data.proyectos.forEach(function(p, idx) {
                            printLine('  [' + (idx + 1) + '] ' + p.titulo);
                            printLine('      Stack: ' + (p.tecnologias || 'N/A'), 'line-muted');
                            if (p.url_demo && p.url_demo.trim() !== '') {
                                printLine('      Demo:   ' + p.url_demo, 'line-success');
                            }
                            if (p.url_github && p.url_github.trim() !== '') {
                                printLine('      GitHub: ' + p.url_github, 'line-success');
                            }
                            printLine('');
                        });
                        printLine('── Fin de listado ──', 'line-muted');
                    })
                    .catch(function() {
                        printLine('  Error: no se pudo conectar a la base de datos.', 'line-error');
                    });
                return null; // async — printLine handles output
            }
        };
    }

    var AUTOCOMPLETE = [
        'help', 'clear', 'whoami', 'pwd', 'neofetch', 'ifconfig',
        'ls', 'ls -la skills/',
        'cat bio.txt', 'cat technologies.md', 'cat experiencia.txt',
        'cat skills/react.txt', 'cat skills/nodejs.txt', 'cat skills/typescript.txt',
        'cat skills/astro.txt', 'cat skills/tailwind.txt', 'cat skills/ui_ux.txt',
        'cowsay Hola Mundo',
        'matrix',
        'theme dracula', 'theme classic',
        'proyectos',
        'mail -s contacto',
        'sudo login',
        'history', 'echo', 'date', 'uname -a', 'ping', 'git log'
    ];

    // ── Single instance setup ─────────────────────────────────────────────────
    function create(silent) {
        instanceCount++;
        var id = 'terminal-' + instanceCount;

        // Clone template
        var tpl = document.getElementById('terminal-template');
        var node = tpl.content.cloneNode(true).querySelector('.terminal-window');
        node.id = id;

        // Use shared global z-index (set in desktop.js)
        if (typeof window.globalZIndex === 'undefined') window.globalZIndex = 200;
        node.style.zIndex = ++window.globalZIndex;

        // Center on screen
        var w = 700, h = 450;
        var offsetX = (instanceCount - 1) * 30;
        var offsetY = (instanceCount - 1) * 28;
        node.style.left   = Math.max(0, (window.innerWidth  - w) / 2 + offsetX) + 'px';
        node.style.top    = Math.max(0, (window.innerHeight - 40 - h) / 2 + offsetY) + 'px';
        node.style.width  = w + 'px';
        node.style.height = h + 'px';

        // Maximize on small screens
        if (window.innerWidth < 768) {
            node.classList.add('maximized');
        }

        document.getElementById('desktop').appendChild(node);

        if (window.showNotification && !silent) {
            window.showNotification('Terminal', 'Nueva sesión de terminal iniciada.');
        }

        // Refs
        var titleBar  = node.querySelector('.title-bar');
        var titleText = node.querySelector('.title-text');
        var output    = node.querySelector('.terminal-output');
        var input     = node.querySelector('.terminal-input');
        var body      = node.querySelector('.terminal-body');
        var closeBtn  = node.querySelector('.btn-close');
        var minBtn    = node.querySelector('.btn-minimize');
        var maxBtn    = node.querySelector('.btn-maximize');

        var cmdHistory  = [];
        var histIdx     = -1;
        var isMaximized = window.innerWidth < 768;
        var preMax      = {};

        // commands is initialized after printLine is defined (see below)
        var commands;

        // Title bar label
        titleText.textContent = 'marcos@mint-desktop: ~';

        // Taskbar entry
        window.createTaskbarItem(id, 'Terminal', 'fa-solid fa-terminal', function(win) {
            if (win.classList.contains('minimized')) {
                win.classList.remove('minimized');
                bringToFront(win);
                input.focus();
            } else if (parseInt(win.style.zIndex) === window.globalZIndex) {
                win.classList.add('minimized');
            } else {
                bringToFront(win);
                input.focus();
            }
        });

        // ── Focus / z-index ───────────────────────────────────────────────────
        function bringToFront(win) {
            window.globalZIndex++;
            win.style.zIndex = window.globalZIndex;
            win.classList.add('focused');
            // remove focused from others
            document.querySelectorAll('.terminal-window').forEach(function(w) {
                if (w !== win) w.classList.remove('focused');
            });
            // mark taskbar item active
            var tb = document.getElementById('tb-' + id);
            if (tb) {
                document.querySelectorAll('.taskbar-item').forEach(function(i) { i.classList.remove('active'); });
                tb.classList.add('active');
            }
        }

        node.addEventListener('mousedown', function() { bringToFront(node); });
        bringToFront(node);

        // ── Controls ──────────────────────────────────────────────────────────
        closeBtn.addEventListener('click', function() {
            node.remove();
            window.removeTaskbarItem(id);
        });

        minBtn.addEventListener('click', function() {
            node.classList.add('minimized');
            var tb = document.getElementById('tb-' + id);
            if (tb) tb.classList.remove('active');
        });

        maxBtn.addEventListener('click', function() {
            isMaximized = !isMaximized;
            if (isMaximized) {
                preMax = { left: node.style.left, top: node.style.top, width: node.style.width, height: node.style.height };
                node.classList.add('maximized');
            } else {
                node.classList.remove('maximized');
                node.style.left   = preMax.left;
                node.style.top    = preMax.top;
                node.style.width  = preMax.width;
                node.style.height = preMax.height;
            }
        });

        // Double click title to maximize
        titleBar.addEventListener('dblclick', function(e) {
            if (e.target.closest('.win-controls')) return;
            maxBtn.click();
        });

        // ── Dragging ──────────────────────────────────────────────────────────
        var dragging = false, dragOX = 0, dragOY = 0;

        titleBar.addEventListener('mousedown', function(e) {
            if (isMaximized) return;
            if (e.target.closest('.win-controls')) return;
            dragging = true;
            var r = node.getBoundingClientRect();
            dragOX = e.clientX - r.left;
            dragOY = e.clientY - r.top;
            e.preventDefault();
        });

        // ── Resizing ──────────────────────────────────────────────────────────
        var resizing = false, curResizer = null;
        var rSX, rSY, rSW, rSH, rSL, rST;

        node.querySelectorAll('.resizer').forEach(function(rz) {
            rz.addEventListener('mousedown', function(e) {
                if (isMaximized) return;
                resizing   = true;
                curResizer = rz;
                var r = node.getBoundingClientRect();
                rSX = e.clientX; rSY = e.clientY;
                rSW = r.width;   rSH = r.height;
                rSL = r.left;    rST = r.top;
                e.preventDefault();
            });
        });

        // ── Global mouse move / up ─────────────────────────────────────────────
        function onMouseMove(e) {
            if (dragging) {
                var nx = e.clientX - dragOX;
                var ny = e.clientY - dragOY;
                if (ny < 0) ny = 0;
                node.style.left = nx + 'px';
                node.style.top  = ny + 'px';
            }
            if (resizing && curResizer) {
                var dx = e.clientX - rSX, dy = e.clientY - rSY;
                var nw = rSW, nh = rSH, nl = rSL, nt = rST;
                var cl = curResizer.className;

                if (cl.indexOf('e') !== -1 && cl.indexOf('w') === -1) nw = rSW + dx;
                if (cl.indexOf('s') !== -1 && cl.indexOf('n') === -1) nh = rSH + dy;
                if (cl.indexOf('w') !== -1) { nw = rSW - dx; nl = rSL + dx; }
                if (cl.indexOf('n') !== -1 && cl.indexOf('ne') === -1 && cl.indexOf('nw') === -1) { nh = rSH - dy; nt = rST + dy; }
                // Handle corners
                if (cl === 'resizer ne') { nw = rSW + dx; nh = rSH - dy; nt = rST + dy; }
                if (cl === 'resizer nw') { nw = rSW - dx; nl = rSL + dx; nh = rSH - dy; nt = rST + dy; }
                if (cl === 'resizer se') { nw = rSW + dx; nh = rSH + dy; }
                if (cl === 'resizer sw') { nw = rSW - dx; nl = rSL + dx; nh = rSH + dy; }

                if (nw > 380) { node.style.width = nw + 'px'; node.style.left = nl + 'px'; }
                if (nh > 220) { node.style.height = nh + 'px'; node.style.top = nt + 'px'; }
            }
        }

        function onMouseUp() { dragging = false; resizing = false; curResizer = null; }

        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup',   onMouseUp);

        // Cleanup listeners when window is removed (MutationObserver)
        var obs = new MutationObserver(function(muts) {
            muts.forEach(function(m) {
                m.removedNodes.forEach(function(n) {
                    if (n === node) {
                        document.removeEventListener('mousemove', onMouseMove);
                        document.removeEventListener('mouseup',   onMouseUp);
                        obs.disconnect();
                    }
                });
            });
        });
        obs.observe(document.getElementById('desktop'), { childList: true });

        // ── Focus sync ───────────────────────────────────────────────────────
        input.addEventListener('focus', function() {
            node.classList.add('focused');
        });

        // ── Click body → focus input ──────────────────────────────────────────
        body.addEventListener('click', function(e) {
            if (e.target === body || e.target.classList.contains('terminal-input-line')) {
                input.focus();
            }
        });

        // ── Print helper ──────────────────────────────────────────────────────
        function printLine(text, className) {
            var span = document.createElement('span');
            span.className = 'line' + (className ? ' ' + className : '');
            span.textContent = text;
            output.appendChild(span);
            body.scrollTop = body.scrollHeight;
        }

        // Initialize commands here so printLine is in scope (needed by 'proyectos')
        commands = makeCommands(output, body, node, input, printLine);

        // ── Welcome message ───────────────────────────────────────────────────
        printLine('Linux Mint Cinnamon Web Edition  Copyright (C) 2026 Portfolio Marcos', 'line-muted');
        printLine('Last login: ' + new Date().toDateString() + ' on web', 'line-muted');
        printLine('Escribe "help" para ver los comandos disponibles.', 'line-muted');
        printLine('');

        // ── Keydown handler ───────────────────────────────────────────────────
        input.addEventListener('keydown', function(e) {
            if (e.key === 'Enter') {
                var raw = input.value;
                var cmd = raw.trim();

                // Echo prompt + command
                var promptSpan = document.createElement('span');
                promptSpan.className = 'line';
                promptSpan.innerHTML =
                    '<span class="p-user">marcos</span>' +
                    '<span class="p-at">@</span>' +
                    '<span class="p-host">mint-desktop</span>' +
                    '<span class="p-sep">:</span>' +
                    '<span class="p-path">~</span>' +
                    '<span class="p-dollar">$</span> ' +
                    escapeHtml(cmd);
                output.appendChild(promptSpan);

                if (cmd) {
                    cmdHistory.push(cmd);
                    histIdx = cmdHistory.length;

                    // Parse: handle quoted strings
                    var parts = cmd.match(/(?:[^\s"]+|"[^"]*")+/g) || [];
                    var verb = parts[0];
                    var args = parts.slice(1);

                    if (commands[verb]) {
                        var result = commands[verb](args);
                        if (result !== null && result !== undefined) {
                            printLine(result);
                        }
                    } else {
                        printLine('bash: ' + verb + ': orden no encontrada');
                    }
                } else {
                    histIdx = cmdHistory.length;
                }

                input.value = '';
                body.scrollTop = body.scrollHeight;

            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (histIdx > 0) { histIdx--; input.value = cmdHistory[histIdx]; }

            } else if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (histIdx < cmdHistory.length - 1) {
                    histIdx++;
                    input.value = cmdHistory[histIdx];
                } else {
                    histIdx = cmdHistory.length;
                    input.value = '';
                }

            } else if (e.key === 'Tab') {
                e.preventDefault();
                var val = input.value;
                for (var i = 0; i < AUTOCOMPLETE.length; i++) {
                    if (AUTOCOMPLETE[i].indexOf(val) === 0 && AUTOCOMPLETE[i] !== val) {
                        input.value = AUTOCOMPLETE[i];
                        break;
                    }
                }
            }
        });

        // Focus input on open
        setTimeout(function() { input.focus(); }, 0);

        return node;
    }

    // ── HTML escape helper ────────────────────────────────────────────────────
    function escapeHtml(str) {
        return str
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;');
    }

    return { create: create };
})();

// ── Expose global openTerminal used by desktop.js ─────────────────────────────
window.openTerminal = function(silent) {
    TerminalManager.create(silent);
};
