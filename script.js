/* =========================================================
   Security Playground v2 — Unified CTF Engine & Lab Handlers
   ========================================================= */

window.SecPlay = (function () {
    'use strict';

    const STORAGE_KEY = 'secplay_v2_solved';

    const LABS = [
        {
            id: 'xss',
            title: 'Cross-Site Scripting (XSS)',
            file: 'xss.html',
            category: 'client',
            difficulty: 'easy',
            owasp: 'A03:2021 Injection',
            xp: 100,
            flag: 'FLAG{xss_script_injected_2026}',
            desc: 'Inject executable JavaScript into a vulnerable comment section and test the patched fix.'
        },
        {
            id: 'sqli',
            title: 'SQL Injection (SQLi)',
            file: 'sqli.html',
            category: 'injection',
            difficulty: 'easy',
            owasp: 'A03:2021 Injection',
            xp: 100,
            flag: 'FLAG{sqli_auth_bypassed_2026}',
            desc: 'Watch a live SQL query mutate as you bypass login authentication, then test parameterized queries.'
        },
        {
            id: 'clickjacking',
            title: 'Clickjacking Attack',
            file: 'clickjacking.html',
            category: 'client',
            difficulty: 'easy',
            owasp: 'A04:2021 Insecure Design',
            xp: 100,
            flag: 'FLAG{clickjacking_overlay_revealed}',
            desc: 'Use an X-Ray opacity slider to uncover hidden transparent UI overlays and test frame protection.'
        },
        {
            id: 'csrf',
            title: 'CSRF Simulation',
            file: 'csrf.html',
            category: 'client',
            difficulty: 'medium',
            owasp: 'A01:2021 Broken Access',
            xp: 150,
            flag: 'FLAG{csrf_token_missing_pwn}',
            desc: 'Trigger an unauthorized cross-site bank transfer and see how anti-CSRF tokens block it.'
        },
        {
            id: 'auth',
            title: 'Hardcoded Credentials',
            file: 'auth.html',
            category: 'auth',
            difficulty: 'easy',
            owasp: 'A07:2021 Auth Failures',
            xp: 100,
            flag: 'FLAG{never_hardcode_secrets_js}',
            desc: 'Inspect client-side source code to discover leaked admin credentials.'
        },
        {
            id: 'idor',
            title: 'IDOR — Broken Access Control',
            file: 'idor.html',
            category: 'auth',
            difficulty: 'medium',
            owasp: 'A01:2021 Broken Access',
            xp: 150,
            flag: 'FLAG{idor_unauthorized_file_read}',
            desc: 'Manipulate object references in the URL to access another user’s private files.'
        },
        {
            id: 'misconfig',
            title: 'Security Misconfiguration',
            file: 'misconfig.html',
            category: 'recon',
            difficulty: 'easy',
            owasp: 'A05:2021 Misconfiguration',
            xp: 100,
            flag: 'FLAG{hidden_admin_panel_exposed}',
            desc: 'Audit the HTML source code to uncover an exposed internal admin panel.'
        },
        {
            id: 'dirlisting',
            title: 'Directory Listing Exposure',
            file: 'dirlisting.html',
            category: 'recon',
            difficulty: 'easy',
            owasp: 'A05:2021 Misconfiguration',
            xp: 100,
            flag: 'FLAG{directory_index_leaked}',
            desc: 'Discover an unprotected /hidden/ directory and inspect leaked backup files.'
        },
        {
            id: 'weakpass',
            title: 'Weak Password Policy',
            file: 'weakpass.html',
            category: 'auth',
            difficulty: 'easy',
            owasp: 'A07:2021 Auth Failures',
            xp: 100,
            flag: 'FLAG{common_password_cracked}',
            desc: 'Test how rapidly attackers crack accounts using top-10 leaked passwords.'
        },
        {
            id: 'base64',
            title: 'Base64 Is Not Encryption',
            file: 'base64.html',
            category: 'recon',
            difficulty: 'easy',
            owasp: 'A02:2021 Crypto Failures',
            xp: 100,
            flag: 'flag{you-decoded-this-really}',
            desc: 'Locate a hidden Base64 string in the page source and decode it using the built-in decoder.'
        },
        {
            id: 'captcha',
            title: 'Client-Side CAPTCHA Bypass',
            file: 'captcha.html',
            category: 'client',
            difficulty: 'medium',
            owasp: 'A04:2021 Insecure Design',
            xp: 150,
            flag: 'FLAG{client_captcha_bypassed}',
            desc: 'Examine why validating CAPTCHA answers in browser JavaScript is completely ineffective.'
        },
        {
            id: 'jwt',
            title: 'JWT Token Tampering',
            file: 'jwt.html',
            category: 'auth',
            difficulty: 'hard',
            owasp: 'A07:2021 Auth Failures',
            xp: 200,
            isNew: true,
            flag: 'FLAG{jwt_role_escalated_admin}',
            desc: 'Decode a JSON Web Token, escalate role from "user" to "admin" (alg: none), and hijack admin access.'
        },
        {
            id: 'traversal',
            title: 'Path Traversal (LFI)',
            file: 'traversal.html',
            category: 'injection',
            difficulty: 'hard',
            owasp: 'A01:2021 Broken Access',
            xp: 200,
            isNew: true,
            flag: 'FLAG{path_traversal_etc_passwd}',
            desc: 'Break out of the documents directory using ../ sequences to read sensitive system files.'
        }
    ];

    /* ---------------- Progress & Ranks ---------------- */
    function getSolved() {
        try {
            const arr = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
            return Array.isArray(arr) ? arr : [];
        } catch {
            return [];
        }
    }

    function getRank(solvedCount) {
        if (solvedCount === 0) return 'Newbie Scout';
        if (solvedCount < 4) return 'Script Explorer';
        if (solvedCount < 8) return 'Bug Hunter';
        if (solvedCount < LABS.length) return 'Red Teamer';
        return 'Security Master 🏆';
    }

    function getTotalXP(solvedIds) {
        return LABS.filter(l => solvedIds.includes(l.id)).reduce((sum, l) => sum + l.xp, 0);
    }

    function markSolved(labId) {
        const lab = LABS.find(l => l.id === labId);
        if (!lab) return null;
        const solved = getSolved();
        if (!solved.includes(labId)) {
            solved.push(labId);
            localStorage.setItem(STORAGE_KEY, JSON.stringify(solved));
            showToast(`✅ Lab Solved! +${lab.xp} XP`);
        }
        return lab;
    }

    function resetProgress() {
        localStorage.removeItem(STORAGE_KEY);
        showToast('Progress reset');
        renderDashboard();
    }

    function flagBannerHTML(lab) {
        return `
          <div class="flag-box">
            <span>🚩 Captured Flag: <strong>${lab.flag}</strong> (+${lab.xp} XP)</span>
            <button type="button" class="pill-btn" onclick="SecPlay.copyText('${lab.flag}')">Copy Flag</button>
          </div>
        `;
    }

    /* ---------------- UI Utilities ---------------- */
    function showToast(msg) {
        let toast = document.getElementById('secplay-toast');
        if (!toast) {
            toast = document.createElement('div');
            toast.id = 'secplay-toast';
            toast.className = 'toast';
            document.body.appendChild(toast);
        }
        toast.textContent = msg;
        toast.classList.add('show');
        clearTimeout(showToast._t);
        showToast._t = setTimeout(() => toast.classList.remove('show'), 2600);
    }

    function copyText(text) {
        if (navigator.clipboard && window.isSecureContext) {
            navigator.clipboard.writeText(text).then(() => showToast('Copied to clipboard ✓'));
        } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            ta.remove();
            showToast('Copied to clipboard ✓');
        }
    }

    function escapeHTML(str) {
        return String(str)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function toggleBox(id) {
        const el = document.getElementById(id);
        if (el) el.classList.toggle('open');
    }

    /* ---------------- Home Dashboard Rendering ---------------- */
    let activeFilter = 'all';
    let searchQuery = '';

    function renderDashboard() {
        const grid = document.getElementById('challenges-grid');
        if (!grid) return;

        const solved = getSolved();
        const total = LABS.length;
        const pct = Math.round((solved.length / total) * 100);

        const rankEl = document.getElementById('rank-badge');
        const solvedEl = document.getElementById('solved-count');
        const xpEl = document.getElementById('xp-count');
        const fillEl = document.getElementById('progress-fill');

        if (rankEl) rankEl.textContent = `Rank: ${getRank(solved.length)}`;
        if (solvedEl) solvedEl.textContent = `${solved.length} / ${total}`;
        if (xpEl) xpEl.textContent = `${getTotalXP(solved)} XP`;
        if (fillEl) fillEl.style.width = `${pct}%`;

        grid.innerHTML = '';
        const filtered = LABS.filter(lab => {
            const matchCat = activeFilter === 'all' ||
                lab.category === activeFilter ||
                lab.difficulty === activeFilter ||
                (activeFilter === 'unsolved' && !solved.includes(lab.id));
            const q = searchQuery.toLowerCase();
            const matchSearch = !q ||
                lab.title.toLowerCase().includes(q) ||
                lab.desc.toLowerCase().includes(q) ||
                lab.owasp.toLowerCase().includes(q);
            return matchCat && matchSearch;
        });

        filtered.forEach(lab => {
            const isSolved = solved.includes(lab.id);
            const card = document.createElement('article');
            card.className = 'challenge-card' + (isSolved ? ' solved' : '');
            card.innerHTML = `
              <div class="card-badges">
                <span class="badge badge-${lab.difficulty}">${lab.difficulty}</span>
                <span class="badge badge-owasp">${lab.owasp}</span>
                ${lab.isNew ? '<span class="badge badge-new">NEW</span>' : ''}
                ${isSolved ? '<span class="badge badge-solved">✓ SOLVED</span>' : ''}
              </div>
              <h3>${lab.title}</h3>
              <p>${lab.desc}</p>
              <div class="card-footer">
                <span class="xp-tag">+${lab.xp} XP</span>
                <a class="start-link" href="${lab.file}">${isSolved ? 'Replay Lab →' : 'Start Lab →'}</a>
              </div>
            `;
            grid.appendChild(card);
        });
    }

    function setupLabNavigation() {
        const navContainer = document.getElementById('lab-nav-links');
        if (!navContainer) return;

        const currentFile = window.location.pathname.split('/').pop() || 'index.html';
        const idx = LABS.findIndex(l => l.file === currentFile);
        const prev = idx > 0 ? LABS[idx - 1] : null;
        const next = idx >= 0 && idx < LABS.length - 1 ? LABS[idx + 1] : null;

        navContainer.innerHTML = `
          <a href="index.html" class="pill-btn">← All Labs</a>
          <div style="display:flex;gap:0.5rem;flex-wrap:wrap;">
            ${prev ? `<a href="${prev.file}" class="pill-btn">← ${prev.title}</a>` : ''}
            ${next ? `<a href="${next.file}" class="pill-btn">${next.title} →</a>` : ''}
          </div>
        `;
    }

    function setupMatrixToggle() {
        const btn = document.getElementById('matrix-toggle-btn');
        if (!btn || !window.MatrixBG) return;
        const sync = () => {
            btn.textContent = window.MatrixBG.isRunning() ? 'Matrix: ON' : 'Matrix: OFF';
        };
        sync();
        btn.addEventListener('click', () => {
            window.MatrixBG.toggle();
            sync();
        });
    }

    /* ---------------- Init ---------------- */
    document.addEventListener('DOMContentLoaded', () => {
        if (window.MatrixBG) window.MatrixBG.init();
        setupMatrixToggle();
        setupLabNavigation();
        renderDashboard();

        document.querySelectorAll('.filter-chip').forEach(chip => {
            chip.addEventListener('click', () => {
                document.querySelectorAll('.filter-chip').forEach(c => c.classList.remove('active'));
                chip.classList.add('active');
                activeFilter = chip.dataset.filter;
                renderDashboard();
            });
        });

        const searchEl = document.getElementById('lab-search');
        if (searchEl) {
            searchEl.addEventListener('input', e => {
                searchQuery = e.target.value;
                renderDashboard();
            });
        }

        const resetBtn = document.getElementById('reset-progress-btn');
        if (resetBtn) {
            resetBtn.addEventListener('click', resetProgress);
        }
    });

    return {
        LABS,
        markSolved,
        flagBannerHTML,
        showToast,
        copyText,
        escapeHTML,
        toggleBox
    };
})();
