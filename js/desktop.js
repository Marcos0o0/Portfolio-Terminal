window.globalZIndex = 200;

document.addEventListener('DOMContentLoaded', function() {
    var systemBooted = false;

    // ── Apply Settings on Boot ────────────────────────────────────────────────
    var wallpapers = {
        'mint-image': '', // Empty string allows CSS background-image to show
        'mint-default': 'linear-gradient(135deg, #1f2d24, #0b0c0c)',
        'mint-gradient': 'linear-gradient(45deg, #2e4d36, #16241a)',
        'dracula-theme': 'linear-gradient(135deg, #282a36, #44475a)',
        'deep-blue': 'linear-gradient(135deg, #0f172a, #1e293b)',
        'sunset': 'linear-gradient(135deg, #451a03, #180828)',
        'cyberpunk': 'linear-gradient(135deg, #1a0826, #091c29)'
    };

    window.applyWallpaper = function(wpKey) {
        if (wallpapers.hasOwnProperty(wpKey)) {
            if (wpKey === 'mint-image') {
                document.body.style.backgroundImage = '';
                document.body.style.background = '';
            } else {
                document.body.style.backgroundImage = 'none';
                document.body.style.background = wallpapers[wpKey];
            }
            localStorage.setItem('settings-wallpaper', wpKey);
        }
    };

    window.applyTheme = function(themeKey) {
        if (themeKey === 'dracula') {
            document.body.classList.remove('theme-classic');
            document.body.classList.add('theme-dracula');
        } else {
            document.body.classList.remove('theme-dracula');
            document.body.classList.add('theme-classic');
        }
        localStorage.setItem('settings-theme', themeKey);
    };

    window.applyTerminalFontSize = function(size) {
        document.documentElement.style.setProperty('--terminal-font-size', size + 'px');
        localStorage.setItem('settings-terminal-font-size', size);
    };

    // Load and apply saved configurations
    var savedWp = localStorage.getItem('settings-wallpaper') || 'mint-image';
    window.applyWallpaper(savedWp);

    var savedTheme = localStorage.getItem('settings-theme') || 'classic';
    window.applyTheme(savedTheme);

    var savedFontSize = localStorage.getItem('settings-terminal-font-size') || '14';
    window.applyTerminalFontSize(savedFontSize);


    // ── Boot Splash Animation ─────────────────────────────────────────────────
    var bootSplash = document.getElementById('boot-splash');
    if (bootSplash) {
        setTimeout(function() {
            bootSplash.classList.add('hidden');
            setTimeout(function() {
                bootSplash.remove();
                systemBooted = true;
            }, 500); // wait for fade out transition
        }, 2800); // 2.8s total boot time
    } else {
        systemBooted = true;
    }

    // ── Live Clock ────────────────────────────────────────────────────────────
    var clockEl = document.getElementById('clock');
    function updateClock() {
        var now = new Date();
        clockEl.textContent = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        clockEl.title = now.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }
    setInterval(updateClock, 1000);
    updateClock();

    // ── Context Menu ──────────────────────────────────────────────────────────
    var contextMenu = document.getElementById('context-menu');

    document.addEventListener('contextmenu', function(e) {
        var desktop = document.getElementById('desktop');
        if (e.target === desktop || (e.target.closest && e.target.closest('#desktop') && !e.target.closest('.window'))) {
            e.preventDefault();
            contextMenu.style.left = e.clientX + 'px';
            contextMenu.style.top  = e.clientY + 'px';
            contextMenu.classList.remove('hidden');
        } else {
            contextMenu.classList.add('hidden');
        }
    });

    document.addEventListener('click', function(e) {
        if (!e.target.closest('#context-menu')) {
            contextMenu.classList.add('hidden');
        }
    });

    document.getElementById('cm-open-terminal').addEventListener('click', function() {
        window.openTerminal();
        contextMenu.classList.add('hidden');
    });

    var cmOpenProjects = document.getElementById('cm-open-projects');
    if (cmOpenProjects) {
        cmOpenProjects.addEventListener('click', function() {
            window.openExplorer();
            contextMenu.classList.add('hidden');
        });
    }

    document.getElementById('cm-refresh').addEventListener('click', function() {
        location.reload();
    });

    // ── Desktop Icons ─────────────────────────────────────────────────────────
    var icons = document.querySelectorAll('.desktop-icon');
    
    // Position grid settings
    var startTop = 20;
    var startLeft = 20;
    var spacingY = 105;
    var spacingX = 100;
    
    var curTop = startTop;
    var curLeft = startLeft;

    icons.forEach(function(icon) {
        var action = icon.getAttribute('data-action');
        
        // Restore saved position or use default grid
        var savedPos = localStorage.getItem('icon-pos-' + action);
        if (savedPos) {
            var coords = JSON.parse(savedPos);
            var maxLeft = window.innerWidth - 80;
            var maxTop = window.innerHeight - 40 - 100;
            icon.style.left = Math.min(Math.max(0, coords.left), maxLeft) + 'px';
            icon.style.top = Math.min(Math.max(0, coords.top), maxTop) + 'px';
        } else {
            icon.style.left = curLeft + 'px';
            icon.style.top = curTop + 'px';
            
            curTop += spacingY;
            if (curTop + spacingY > (window.innerHeight - 80)) {
                curTop = startTop;
                curLeft += spacingX;
            }
        }

        // Selection
        icon.addEventListener('click', function(e) {
            icons.forEach(function(i) { i.classList.remove('selected'); });
            icon.classList.add('selected');
            e.stopPropagation();
        });

        // Double click/tap action triggers
        function triggerIconAction() {
            if (action === 'open-terminal') {
                window.openTerminal();
            } else if (action === 'open-projects') {
                window.openExplorer();
            } else if (action === 'open-settings') {
                window.openSettings();
            }
        }

        icon.addEventListener('dblclick', function() {
            triggerIconAction();
        });

        // Double tap on mobile support
        var lastTap = 0;
        icon.addEventListener('touchend', function(e) {
            var currentTime = new Date().getTime();
            var tapLength = currentTime - lastTap;
            if (tapLength < 300 && tapLength > 0 && !hasMoved) {
                triggerIconAction();
                e.preventDefault();
            }
            lastTap = currentTime;
        });

        // Drag & Drop logic
        var isDragging = false;
        var startX, startY;
        var initialLeft, initialTop;
        var hasMoved = false;

        icon.addEventListener('dragstart', function(e) {
            e.preventDefault();
        });

        function startDrag(e) {
            if (e.type === 'mousedown' && e.button !== 0) return;
            
            isDragging = true;
            hasMoved = false;
            
            var clientX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
            var clientY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
            
            startX = clientX;
            startY = clientY;
            
            var styleLeft = icon.style.left;
            var styleTop = icon.style.top;
            
            initialLeft = styleLeft ? parseInt(styleLeft) : icon.offsetLeft;
            initialTop = styleTop ? parseInt(styleTop) : icon.offsetTop;
            
            icon.style.zIndex = 1000;
        }

        function drag(e) {
            if (!isDragging) return;
            
            var clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
            var clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
            
            var dx = clientX - startX;
            var dy = clientY - startY;
            
            if (Math.abs(dx) > 3 || Math.abs(dy) > 3) {
                hasMoved = true;
            }
            
            if (hasMoved) {
                var newLeft = initialLeft + dx;
                var newTop = initialTop + dy;
                
                var maxLeft = window.innerWidth - 80;
                var maxTop = window.innerHeight - 40 - 90;
                
                newLeft = Math.min(Math.max(0, newLeft), maxLeft);
                newTop = Math.min(Math.max(0, newTop), maxTop);
                
                icon.style.left = newLeft + 'px';
                icon.style.top = newTop + 'px';
                
                if (e.cancelable) {
                    e.preventDefault(); // Prevent touch scrolling while dragging
                }
            }
        }

        function endDrag() {
            if (!isDragging) return;
            isDragging = false;
            icon.style.zIndex = '';
            
            if (hasMoved) {
                var pos = {
                    left: parseInt(icon.style.left),
                    top: parseInt(icon.style.top)
                };
                localStorage.setItem('icon-pos-' + action, JSON.stringify(pos));
            }
        }

        icon.addEventListener('mousedown', startDrag);
        icon.addEventListener('touchstart', startDrag, { passive: true });
        
        document.addEventListener('mousemove', drag, { passive: false });
        document.addEventListener('touchmove', drag, { passive: false });
        
        document.addEventListener('mouseup', endDrag);
        document.addEventListener('touchend', endDrag);
    });

    document.getElementById('desktop').addEventListener('click', function() {
        icons.forEach(function(i) { i.classList.remove('selected'); });
    });

    // ── Quick-launch terminal ─────────────────────────────────────────────────
    var qlTerminal = document.getElementById('ql-terminal');
    if (qlTerminal) {
        qlTerminal.style.cursor = 'pointer';
        qlTerminal.addEventListener('click', function() {
            window.openTerminal();
        });
    }

    // ── Quick-launch explorer ─────────────────────────────────────────────────
    var qlExplorer = document.getElementById('ql-explorer');
    if (qlExplorer) {
        qlExplorer.style.cursor = 'pointer';
        qlExplorer.addEventListener('click', function() {
            window.openExplorer();
        });
    }

    // ── Quick-launch firefox ──────────────────────────────────────────────────
    var qlFirefox = document.getElementById('ql-firefox');
    if (qlFirefox) {
        qlFirefox.style.cursor = 'pointer';
        qlFirefox.addEventListener('click', function() {
            window.open('https://marcos.is-a-good.dev/', '_blank');
            if (window.showNotification) {
                window.showNotification('Navegador Web', 'Abriendo el portafolio de Marcos Godoy.');
            }
        });
    }

    // ── Taskbar window management ─────────────────────────────────────────────
    var taskbarWindows = document.getElementById('taskbar-windows');

    /**
     * Creates (or activates) a taskbar entry for a window.
     * @param {string}   id         - Unique window ID
     * @param {string}   title      - Display label
     * @param {string}   iconClass  - FontAwesome class string
     * @param {Function} onClickCb  - Called with the window element when clicked
     */
    window.createTaskbarItem = function(id, title, iconClass, onClickCb) {
        var existing = document.getElementById('tb-' + id);
        if (existing) {
            existing.classList.add('active');
            return;
        }

        var item = document.createElement('div');
        item.id        = 'tb-' + id;
        item.className = 'taskbar-item active';
        item.innerHTML = '<i class="' + iconClass + '"></i><span>' + title + '</span>';

        item.addEventListener('click', function() {
            var win = document.getElementById(id);
            if (!win) { item.remove(); return; }
            if (typeof onClickCb === 'function') {
                onClickCb(win);
            }
        });

        taskbarWindows.appendChild(item);
    };

    window.removeTaskbarItem = function(id) {
        var item = document.getElementById('tb-' + id);
        if (item) item.remove();
    };


    // ── Cinnamon Start Menu Logic ──────────────────────────────────────────────
    var startBtn = document.querySelector('.start-button');
    var startMenu = document.getElementById('start-menu');
    var startSearchInput = document.getElementById('start-search-input');
    var catItems = document.querySelectorAll('.cat-item');
    var appItems = document.querySelectorAll('.app-item');

    function toggleStartMenu() {
        if (startMenu.classList.contains('hidden')) {
            startMenu.classList.remove('hidden');
            window.globalZIndex++;
            startMenu.style.zIndex = window.globalZIndex;
            if (startSearchInput) {
                startSearchInput.value = '';
                filterApps('');
                setTimeout(function() { startSearchInput.focus(); }, 50);
            }
        } else {
            startMenu.classList.add('hidden');
        }
    }

    if (startBtn && startMenu) {
        startBtn.addEventListener('click', function(e) {
            toggleStartMenu();
            e.stopPropagation();
        });
        
        startMenu.addEventListener('click', function(e) {
            e.stopPropagation();
        });
    }

    document.addEventListener('click', function() {
        if (startMenu && !startMenu.classList.contains('hidden')) {
            startMenu.classList.add('hidden');
        }
    });

    function filterApps(query) {
        query = query.toLowerCase().trim();
        var activeCat = document.querySelector('.cat-item.active');
        var selectedCat = activeCat ? activeCat.getAttribute('data-category') : 'all';

        appItems.forEach(function(app) {
            var title = app.querySelector('.app-title').textContent.toLowerCase();
            var desc = app.querySelector('.app-desc').textContent.toLowerCase();
            var appCats = app.getAttribute('data-category').split(',');

            if (query === '') {
                if (selectedCat === 'all' || appCats.indexOf(selectedCat) !== -1) {
                    app.classList.remove('hidden');
                } else {
                    app.classList.add('hidden');
                }
            } else {
                if (title.indexOf(query) !== -1 || desc.indexOf(query) !== -1) {
                    app.classList.remove('hidden');
                } else {
                    app.classList.add('hidden');
                }
            }
        });
    }

    if (startSearchInput) {
        startSearchInput.addEventListener('input', function() {
            filterApps(startSearchInput.value);
        });
    }

    catItems.forEach(function(cat) {
        function selectCategory() {
            catItems.forEach(function(c) { c.classList.remove('active'); });
            cat.classList.add('active');
            filterApps(startSearchInput ? startSearchInput.value : '');
        }
        cat.addEventListener('mouseenter', selectCategory);
        cat.addEventListener('click', selectCategory);
    });

    appItems.forEach(function(app) {
        app.addEventListener('click', function() {
            var action = app.getAttribute('data-action');
            if (action === 'open-projects') {
                window.openExplorer();
            } else if (action === 'open-firefox') {
                window.open('https://marcos.is-a-good.dev/', '_blank');
                if (window.showNotification) {
                    window.showNotification('Navegador Web', 'Abriendo el portafolio de Marcos Godoy.');
                }
            } else if (action === 'open-terminal') {
                window.openTerminal();
            } else if (action === 'open-settings') {
                window.openSettings();
            }
            startMenu.classList.add('hidden');
        });
    });

    // Start Menu Power Actions
    var smLock = document.getElementById('sm-lock');
    var smLogout = document.getElementById('sm-logout');
    var smShutdown = document.getElementById('sm-shutdown');

    if (smLock) {
        smLock.addEventListener('click', function() {
            startMenu.classList.add('hidden');
            if (window.showNotification) {
                window.showNotification('Sistema', 'Pantalla bloqueada.');
            }
            alert('Pantalla Bloqueada. Presiona Aceptar para desbloquear.');
        });
    }

    if (smLogout) {
        smLogout.addEventListener('click', function() {
            startMenu.classList.add('hidden');
            if (window.showNotification) {
                window.showNotification('Sistema', 'Cerrando sesión...');
            }
            setTimeout(function() {
                location.reload();
            }, 1000);
        });
    }

    if (smShutdown) {
        smShutdown.addEventListener('click', function() {
            startMenu.classList.add('hidden');
            var overlay = document.createElement('div');
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100vw';
            overlay.style.height = '100vh';
            overlay.style.backgroundColor = '#000';
            overlay.style.zIndex = '99999999';
            overlay.style.display = 'flex';
            overlay.style.flexDirection = 'column';
            overlay.style.alignItems = 'center';
            overlay.style.justifyContent = 'center';
            overlay.style.color = '#fff';
            overlay.style.fontFamily = 'monospace';
            overlay.style.opacity = '0';
            overlay.style.transition = 'opacity 1s ease-in-out';
            
            overlay.innerHTML = '<div style="text-align: center;"><i class="fa-solid fa-power-off" style="font-size: 50px; color: #ff6e6e; margin-bottom: 20px;"></i><div style="font-size: 16px;">Shutting down Mint Desktop...</div></div>';
            
            document.body.appendChild(overlay);
            overlay.offsetHeight; // trigger reflow
            overlay.style.opacity = '1';
            
            setTimeout(function() {
                overlay.innerHTML = '<div style="text-align: center; cursor: pointer;"><i class="fa-solid fa-rotate-right" style="font-size: 50px; color: #8ae234; margin-bottom: 20px;"></i><div style="font-size: 16px;">Sistema Apagado.<br>Haz clic en cualquier lugar para reiniciar.</div></div>';
                overlay.addEventListener('click', function() {
                    location.reload();
                });
            }, 3000);
        });
    }


    // ── Open Explorer Window ──────────────────────────────────────────────────
    window.openExplorer = function() {
        var id = 'explorer-window-main';
        var existing = document.getElementById(id);
        if (existing) {
            existing.classList.remove('minimized');
            window.globalZIndex++;
            existing.style.zIndex = window.globalZIndex;
            return;
        }

        var tpl = document.getElementById('explorer-template');
        var node = tpl.content.cloneNode(true).querySelector('.explorer-window');
        node.id = id;
        
        window.globalZIndex++;
        node.style.zIndex = window.globalZIndex;

        // Center on screen
        var w = 600, h = 400;
        node.style.left   = Math.max(0, (window.innerWidth  - w) / 2 + 30) + 'px';
        node.style.top    = Math.max(0, (window.innerHeight - 40 - h) / 2 - 20) + 'px';
        node.style.width  = w + 'px';
        node.style.height = h + 'px';
        
        // Hide sidebar on small screen
        if (window.innerWidth < 768) {
            node.classList.add('maximized');
        }

        document.getElementById('desktop').appendChild(node);
        
        if (window.showNotification) {
            window.showNotification('Navegador de Archivos', 'Abriendo carpeta Proyectos...');
        }

        var titleBar = node.querySelector('.title-bar');
        var closeBtn = node.querySelector('.btn-close');
        var minBtn   = node.querySelector('.btn-minimize');
        var maxBtn   = node.querySelector('.btn-maximize');

        // Taskbar entry
        window.createTaskbarItem(id, 'Proyectos', 'fa-solid fa-folder-open', function(win) {
            if (win.classList.contains('minimized')) {
                win.classList.remove('minimized');
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            } else if (parseInt(win.style.zIndex) === window.globalZIndex) {
                win.classList.add('minimized');
            } else {
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            }
        });

        // Bring to front on click
        node.addEventListener('mousedown', function() {
            window.globalZIndex++;
            node.style.zIndex = window.globalZIndex;
        });

        // Controls
        closeBtn.addEventListener('click', function() {
            node.remove();
            window.removeTaskbarItem(id);
        });

        minBtn.addEventListener('click', function() {
            node.classList.add('minimized');
            var tb = document.getElementById('tb-' + id);
            if (tb) tb.classList.remove('active');
        });

        var isMaximized = window.innerWidth < 768;
        var preMax = {};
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

        titleBar.addEventListener('dblclick', function(e) {
            if (e.target.closest('.win-controls')) return;
            maxBtn.click();
        });

        // Dragging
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

        // Resizing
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

        // Cleanup MutationObserver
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
    };


    // ── (PDF Viewer removed) ──────────────────────────────────────────────────


    // ── Open Settings (Control Center) Window ─────────────────────────────────
    window.openSettings = function() {
        var id = 'settings-window';
        var existing = document.getElementById(id);
        if (existing) {
            existing.classList.remove('minimized');
            window.globalZIndex++;
            existing.style.zIndex = window.globalZIndex;
            return;
        }

        var tpl = document.getElementById('settings-template');
        var node = tpl.content.cloneNode(true).querySelector('.settings-window');
        node.id = id;
        
        window.globalZIndex++;
        node.style.zIndex = window.globalZIndex;

        // Center on screen
        var w = 600, h = 420;
        node.style.left   = Math.max(0, (window.innerWidth  - w) / 2) + 'px';
        node.style.top    = Math.max(0, (window.innerHeight - 40 - h) / 2) + 'px';
        node.style.width  = w + 'px';
        node.style.height = h + 'px';
        
        if (window.innerWidth < 768) {
            node.classList.add('maximized');
        }

        document.getElementById('desktop').appendChild(node);
        
        if (window.showNotification) {
            window.showNotification('Configuración del Sistema', 'Abriendo el panel de control...');
        }

        var titleBar = node.querySelector('.title-bar');
        var closeBtn = node.querySelector('.btn-close');
        var minBtn   = node.querySelector('.btn-minimize');
        var maxBtn   = node.querySelector('.btn-maximize');

        // Taskbar entry
        window.createTaskbarItem(id, 'Configuración', 'fa-solid fa-gears', function(win) {
            if (win.classList.contains('minimized')) {
                win.classList.remove('minimized');
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            } else if (parseInt(win.style.zIndex) === window.globalZIndex) {
                win.classList.add('minimized');
            } else {
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            }
        });

        node.addEventListener('mousedown', function() {
            window.globalZIndex++;
            node.style.zIndex = window.globalZIndex;
        });

        // Controls
        closeBtn.addEventListener('click', function() {
            node.remove();
            window.removeTaskbarItem(id);
        });

        minBtn.addEventListener('click', function() {
            node.classList.add('minimized');
            var tb = document.getElementById('tb-' + id);
            if (tb) tb.classList.remove('active');
        });

        var isMaximized = window.innerWidth < 768;
        var preMax = {};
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

        titleBar.addEventListener('dblclick', function(e) {
            if (e.target.closest('.win-controls')) return;
            maxBtn.click();
        });

        // Dragging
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

        // Resizing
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
                if (cl === 'resizer ne') { nw = rSW + dx; nh = rSH - dy; nt = rST + dy; }
                if (cl === 'resizer nw') { nw = rSW - dx; nl = rSL + dx; nh = rSH - dy; nt = rST + dy; }
                if (cl === 'resizer se') { nw = rSW + dx; nh = rSH + dy; }
                if (cl === 'resizer sw') { nw = rSW - dx; nl = rSL + dx; nh = rSH + dy; }

                if (nw > 400) { node.style.width = nw + 'px'; node.style.left = nl + 'px'; }
                if (nh > 250) { node.style.height = nh + 'px'; node.style.top = nt + 'px'; }
            }
        }
        function onMouseUp() { dragging = false; resizing = false; curResizer = null; }
        
        document.addEventListener('mousemove', onMouseMove);
        document.addEventListener('mouseup',   onMouseUp);

        // Sidebar tabs switching
        var tabs = node.querySelectorAll('.settings-tab');
        var panels = node.querySelectorAll('.settings-panel');
        tabs.forEach(function(tab) {
            tab.addEventListener('click', function() {
                tabs.forEach(function(t) { t.classList.remove('active'); });
                tab.classList.add('active');
                
                var targetTab = tab.getAttribute('data-tab');
                panels.forEach(function(p) {
                    if (p.id === targetTab) {
                        p.classList.add('active');
                    } else {
                        p.classList.remove('active');
                    }
                });
            });
        });

        // Initialize active selections in settings panel from current state
        var currentWp = localStorage.getItem('settings-wallpaper') || 'mint-default';
        node.querySelectorAll('.wp-option').forEach(function(opt) {
            if (opt.getAttribute('data-wp') === currentWp) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
            opt.addEventListener('click', function() {
                node.querySelectorAll('.wp-option').forEach(function(o) { o.classList.remove('active'); });
                opt.classList.add('active');
                window.applyWallpaper(opt.getAttribute('data-wp'));
            });
        });

        var currentTheme = localStorage.getItem('settings-theme') || 'classic';
        node.querySelectorAll('.theme-option-card').forEach(function(opt) {
            if (opt.getAttribute('data-theme') === currentTheme) {
                opt.classList.add('active');
            } else {
                opt.classList.remove('active');
            }
            opt.addEventListener('click', function() {
                node.querySelectorAll('.theme-option-card').forEach(function(o) { o.classList.remove('active'); });
                opt.classList.add('active');
                window.applyTheme(opt.getAttribute('data-theme'));
            });
        });

        var currentFontSize = localStorage.getItem('settings-terminal-font-size') || '14';
        var fsRange = node.querySelector('#term-font-size');
        var fsVal = node.querySelector('#term-font-size-val');
        if (fsRange && fsVal) {
            fsRange.value = currentFontSize;
            fsVal.textContent = currentFontSize + 'px';
            fsRange.addEventListener('input', function() {
                fsVal.textContent = fsRange.value + 'px';
                window.applyTerminalFontSize(fsRange.value);
            });
        }

        // Cleanup MutationObserver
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
    };


    // ── Notifications System ──────────────────────────────────────────────────
    window.showNotification = function(title, message) {
        if (!systemBooted) return;
        var container = document.getElementById('toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'toast-container';
            document.body.appendChild(container);
        }
        var toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = '<span class="toast-title">' + title + '</span><span class="toast-body">' + message + '</span>';
        container.appendChild(toast);
        
        // Trigger reflow
        toast.offsetHeight;
        toast.classList.add('show');

        setTimeout(function() {
            toast.classList.remove('show');
            setTimeout(function() {
                toast.remove();
            }, 300);
        }, 3000);
    };

    // ── Keyboard Shortcuts ────────────────────────────────────────────────────
    document.addEventListener('keydown', function(e) {
        // Super + T or Meta + T
        if (e.metaKey && e.key.toLowerCase() === 't') {
            e.preventDefault();
            window.openTerminal();
        }
    });

    // ── New Backend Integrated Apps ───────────────────────────────────────────
    
    // Generic Window Builder
    function createGenericWindow(id, title, iconClass, templateId, onLoadCallback) {
        var existing = document.getElementById(id);
        if (existing) {
            existing.classList.remove('minimized');
            window.globalZIndex++;
            existing.style.zIndex = window.globalZIndex;
            return;
        }

        var tpl = document.getElementById(templateId);
        var node = tpl.content.cloneNode(true).querySelector('.window');
        node.id = id;
        
        window.globalZIndex++;
        node.style.zIndex = window.globalZIndex;

        var w = 800, h = 600;
        node.style.left   = Math.max(0, (window.innerWidth  - w) / 2) + 'px';
        node.style.top    = Math.max(0, (window.innerHeight - 40 - h) / 2) + 'px';
        node.style.width  = w + 'px';
        node.style.height = h + 'px';
        
        if (window.innerWidth < 768) {
            node.classList.add('maximized');
        }

        document.getElementById('desktop').appendChild(node);
        
        var closeBtn = node.querySelector('.btn-close');
        var minBtn   = node.querySelector('.btn-minimize');
        var maxBtn   = node.querySelector('.btn-maximize');
        var titleBar = node.querySelector('.title-bar');

        window.createTaskbarItem(id, title, iconClass, function(win) {
            if (win.classList.contains('minimized')) {
                win.classList.remove('minimized');
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            } else if (parseInt(win.style.zIndex) === window.globalZIndex) {
                win.classList.add('minimized');
            } else {
                window.globalZIndex++;
                win.style.zIndex = window.globalZIndex;
            }
        });

        node.addEventListener('mousedown', function() {
            window.globalZIndex++;
            node.style.zIndex = window.globalZIndex;
        });

        closeBtn.addEventListener('click', function() {
            node.remove();
            window.removeTaskbarItem(id);
        });

        minBtn.addEventListener('click', function() {
            node.classList.add('minimized');
            var tb = document.getElementById('tb-' + id);
            if (tb) tb.classList.remove('active');
        });

        var isMaximized = window.innerWidth < 768;
        var preMax = {};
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

        titleBar.addEventListener('dblclick', function(e) {
            if (e.target.closest('.win-controls')) return;
            maxBtn.click();
        });

        // Window dragging logic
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

        // Window resizing logic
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
        document.addEventListener('mouseup', onMouseUp);

        var obs = new MutationObserver(function(muts) {
            muts.forEach(function(m) {
                m.removedNodes.forEach(function(n) {
                    if (n === node) {
                        document.removeEventListener('mousemove', onMouseMove);
                        document.removeEventListener('mouseup', onMouseUp);
                        obs.disconnect();
                    }
                });
            });
        });
        obs.observe(document.getElementById('desktop'), { childList: true });

        if (onLoadCallback) onLoadCallback(node);
    }

    // Window: Profile
    window.openProfile = function() {
        createGenericWindow('profile-window-main', 'Mi Perfil', 'fa-solid fa-user-tie', 'profile-template', function(node) {
            fetch('api/get_data.php')
                .then(res => res.json())
                .then(data => {
                    if(data.perfil) {
                        node.querySelector('#prof-name').textContent = data.perfil.nombre;
                        node.querySelector('#prof-title').textContent = data.perfil.presentacion;
                        node.querySelector('#prof-desc').textContent = data.perfil.descripcion;
                        node.querySelector('#prof-img').src = 'img/icons/mint.png'; // Fix explicit request
                    }
                    if(data.habilidades) {
                        var container = node.querySelector('#prof-skills-container');
                        container.innerHTML = '';
                        data.habilidades.forEach(skill => {
                            container.innerHTML += `
                                <div class="col-md-6 mb-3">
                                    <div class="d-flex align-items-center mb-1">
                                        <i class="${skill.icono} fs-4 me-2"></i>
                                        <span class="fw-bold flex-grow-1">${skill.nombre}</span>
                                        <span class="text-muted small">${skill.nivel}%</span>
                                    </div>
                                    <div class="progress" style="height: 8px;">
                                        <div class="progress-bar bg-success" role="progressbar" style="width: ${skill.nivel}%;"></div>
                                    </div>
                                </div>
                            `;
                        });
                    }
                })
                .catch(err => console.error("Error cargando perfil", err));
        });
    };

    // Window: Contact
    window.openContact = function() {
        createGenericWindow('contact-window-main', 'Contacto', 'fa-solid fa-envelope', 'contact-template', function(node) {
            var form = node.querySelector('#contact-form');
            var alertBox = node.querySelector('#contact-alert');
            
            form.addEventListener('submit', function(e) {
                e.preventDefault();
                var fd = new FormData(form);
                var data = Object.fromEntries(fd.entries());
                
                fetch('api/contact.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(data)
                })
                .then(res => res.json())
                .then(res => {
                    alertBox.classList.remove('d-none', 'alert-danger', 'alert-success');
                    alertBox.classList.add(res.success ? 'alert-success' : 'alert-danger');
                    alertBox.textContent = res.message;
                    if(res.success) form.reset();
                });
            });
        });
    };

    // Window: Admin
    window.openAdmin = function() {
        createGenericWindow('admin-window-main', 'Centro de Control', 'fa-solid fa-shield-halved', 'admin-template', function(node) {
            var loginView = node.querySelector('#admin-login-view');
            var dashboardView = node.querySelector('#admin-dashboard-view');
            var loginForm = node.querySelector('#admin-login-form');
            var loginAlert = node.querySelector('#login-alert');
            
            function checkSession() {
                fetch('api/login.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({action: 'check_session'})
                }).then(res => res.json()).then(res => {
                    if(res.success) {
                        loginView.classList.add('d-none');
                        dashboardView.classList.remove('d-none');
                        loadAdminProjects();
                    } else {
                        loginView.classList.remove('d-none');
                        dashboardView.classList.add('d-none');
                    }
                });
            }
            checkSession();

            loginForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var fd = new FormData(loginForm);
                var data = Object.fromEntries(fd.entries());
                fetch('api/login.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(data)
                }).then(res => res.json()).then(res => {
                    if(res.success) {
                        loginAlert.classList.add('d-none');
                        loginForm.reset();
                        checkSession();
                    } else {
                        loginAlert.classList.remove('d-none');
                        loginAlert.textContent = res.message;
                    }
                });
            });

            node.querySelector('#admin-logout-btn').addEventListener('click', function() {
                fetch('api/login.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify({action: 'logout'})
                }).then(() => checkSession());
            });

            function loadAdminProjects() {
                fetch('api/get_data.php').then(res => res.json()).then(data => {
                    var list = node.querySelector('#admin-projects-list');
                    list.innerHTML = '';
                    if(data.proyectos) {
                        data.proyectos.forEach(p => {
                            list.innerHTML += `
                                <li class="list-group-item d-flex justify-content-between align-items-center">
                                    <span><strong>${p.titulo}</strong> <small class="text-muted">(${p.tecnologias})</small></span>
                                    <button class="btn btn-sm btn-danger delete-proj-btn" data-id="${p.id}"><i class="fa-solid fa-trash"></i></button>
                                </li>
                            `;
                        });
                        
                        node.querySelectorAll('.delete-proj-btn').forEach(btn => {
                            btn.addEventListener('click', function() {
                                if(confirm('¿Eliminar proyecto?')) {
                                    fetch('api/admin.php', {
                                        method: 'POST',
                                        headers: {'Content-Type': 'application/json'},
                                        body: JSON.stringify({action: 'delete_project', id: this.getAttribute('data-id')})
                                    }).then(() => loadAdminProjects());
                                }
                            });
                        });
                    }
                });
            }

            var projectForm = node.querySelector('#admin-project-form');
            projectForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var data = Object.fromEntries(new FormData(projectForm).entries());
                data.action = 'create_project';
                fetch('api/admin.php', {
                    method: 'POST',
                    headers: {'Content-Type': 'application/json'},
                    body: JSON.stringify(data)
                }).then(res => res.json()).then(res => {
                    if(res.success) {
                        projectForm.reset();
                        loadAdminProjects();
                    } else {
                        alert(res.message);
                    }
                });
            });
        });
    };

    // ── Update Open Explorer to use AJAX + Event Delegation ──────────────────
    var originalOpenExplorer = window.openExplorer;
    window.openExplorer = function() {
        originalOpenExplorer(); // Creates the window
        // Now fetch data and populate
        setTimeout(function() {
            var explorerWin = document.getElementById('explorer-window-main');
            if (!explorerWin) return;
            var grid = explorerWin.querySelector('.project-grid');
            if (!grid || grid.hasAttribute('data-loaded')) return;

            grid.innerHTML = '<div style="color:#888; padding: 20px; font-family: Fira Code, monospace; font-size: 13px;"><i class="fa-solid fa-circle-notch fa-spin" style="color:#50fa7b"></i> Cargando proyectos desde la base de datos...</div>';

            fetch('api/get_data.php')
                .then(function(res) { return res.json(); })
                .then(function(data) {
                    grid.innerHTML = '';
                    if (data.proyectos && data.proyectos.length > 0) {
                        data.proyectos.forEach(function(p) {
                            var tagsHtml = (p.tecnologias || '').split(',').map(function(t) {
                                return '<span>' + t.trim() + '</span>';
                            }).join('');

                            var linksHtml = '';
                            if (p.url_demo && p.url_demo.trim() !== '') {
                                linksHtml += '<a href="' + p.url_demo + '" target="_blank" class="project-btn-link" title="Ver Demo" data-href="' + p.url_demo + '"><i class="fa-solid fa-arrow-up-right-from-square"></i> Demo</a>';
                            }
                            if (p.url_github && p.url_github.trim() !== '') {
                                linksHtml += '<a href="' + p.url_github + '" target="_blank" class="project-btn-link github" title="Ver en GitHub" data-href="' + p.url_github + '"><i class="fa-brands fa-github"></i> GitHub</a>';
                            }
                            if (!linksHtml) {
                                linksHtml = '<span class="project-btn-link" style="opacity:0.5;cursor:default;"><i class="fa-solid fa-circle-info"></i> Sin enlace</span>';
                            }

                            var card = document.createElement('div');
                            card.className = 'project-card';
                            card.setAttribute('data-demo', p.url_demo || '');
                            card.setAttribute('data-github', p.url_github || '');
                            card.innerHTML = '<div class="project-icon"><img src="' + (p.imagen || 'img/icons/folder.png') + '" alt="' + p.titulo + '" onerror="this.src=\'img/icons/folder.png\'"></div>' +
                                '<div class="project-info">' +
                                    '<div class="project-title">' + p.titulo + '</div>' +
                                    '<div class="project-tags">' + tagsHtml + '</div>' +
                                    '<div class="project-desc">' + p.descripcion + '</div>' +
                                    '<div class="project-links">' + linksHtml + '</div>' +
                                '</div>';
                            grid.appendChild(card);
                        });
                        grid.setAttribute('data-loaded', 'true');
                        var statusEl = explorerWin.querySelector('.explorer-statusbar span');
                        if (statusEl) statusEl.textContent = data.proyectos.length + ' proyecto(s) cargado(s)';
                    } else {
                        grid.innerHTML = '<div style="color:#888; padding: 20px; font-size: 13px;">No hay proyectos registrados aún.</div>';
                    }
                })
                .catch(function() {
                    grid.innerHTML = '<div style="color:#ff5555; padding: 20px; font-size: 13px;"><i class="fa-solid fa-triangle-exclamation"></i> Error de conexión a la base de datos.</div>';
                });

            // ── Event delegation: capture clicks on dynamic cards & buttons ──
            grid.addEventListener('click', function(e) {
                // If a button link was clicked, open that specific URL
                var btn = e.target.closest('.project-btn-link');
                if (btn) {
                    var href = btn.getAttribute('href') || btn.getAttribute('data-href');
                    if (href && href !== '#') {
                        e.stopPropagation();
                        return; // <a> with target=_blank handles itself
                    }
                    return;
                }
                // Otherwise open demo URL from the card itself
                var card = e.target.closest('.project-card');
                if (card) {
                    var demo = card.getAttribute('data-demo');
                    var github = card.getAttribute('data-github');
                    var url = demo || github;
                    if (url && url.trim() !== '') window.open(url, '_blank');
                }
            });
        }, 100);
    };

    // ── Open one terminal on load ─────────────────────────────────────────────
    window.openTerminal(true);
});
