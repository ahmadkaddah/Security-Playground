/* =========================================================
   Security Playground v2 — Singleton Matrix Rain Controller
   ========================================================= */

window.MatrixBG = (function () {
    let initialized = false;
    let running = localStorage.getItem('secplay_matrix') !== 'off';
    let timer = null;
    let canvas = null;
    let ctx = null;
    let drops = [];
    const fontSize = 14;
    const chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';

    function setupCanvas() {
        if (!canvas) return;
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        const cols = Math.ceil(canvas.width / fontSize);
        drops = Array.from({ length: cols }, () => Math.floor(Math.random() * -40));
    }

    function draw() {
        if (!running || !ctx) return;
        ctx.fillStyle = 'rgba(7, 11, 18, 0.08)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#00ff88';
        ctx.font = `${fontSize}px monospace`;

        for (let i = 0; i < drops.length; i++) {
            const text = chars[Math.floor(Math.random() * chars.length)];
            ctx.fillText(text, i * fontSize, drops[i] * fontSize);
            if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
                drops[i] = 0;
            }
            drops[i]++;
        }
    }

    function init() {
        if (initialized) return;
        canvas = document.getElementById('matrix-canvas');
        if (!canvas) {
            canvas = document.createElement('canvas');
            canvas.id = 'matrix-canvas';
            canvas.className = 'matrix-background';
            document.body.appendChild(canvas);
        }
        ctx = canvas.getContext('2d');
        initialized = true;
        setupCanvas();
        window.addEventListener('resize', setupCanvas);

        if (!running) {
            canvas.classList.add('paused');
        }
        timer = setInterval(draw, 45);
    }

    function toggle() {
        running = !running;
        localStorage.setItem('secplay_matrix', running ? 'on' : 'off');
        if (canvas) {
            canvas.classList.toggle('paused', !running);
            if (!running && ctx) ctx.clearRect(0, 0, canvas.width, canvas.height);
        }
        return running;
    }

    function isRunning() {
        return running;
    }

    return { init, toggle, isRunning };
})();
