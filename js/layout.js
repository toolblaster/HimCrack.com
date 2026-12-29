/**
 * --------------------------------------------------------------------------
 * Layout Manager for HimCrack (https://himcrack.com)
 * Slogan: "One Mission, Crack it."
 * Handles global SiteConfig, Header, Footer, Theme logic, Back to Top,
 * Google Auth, Accessible Mobile Menu, Glassmorphism Countdown & Paywall UI.
 * --------------------------------------------------------------------------
 */

const SiteConfig = {
    brandName: 'HimCrack',
    domain: 'himcrack.com',
    slogan: 'One Mission, Crack it.',
    root: 'https://himcrack.com',
    adminEmail: 'amanrana7350@gmail.com',
    routes: {
        home: '/',
        mocks: '/hp-exam-full-mock-test/',
        gkSeries: '/himachal-pradesh-gk/',
        studyNotes: '/study-notes/',
        agriculture: '/subject-quiz/general-agriculture/',
        computer: '/subject-quiz/computer/',
        science: '/subject-quiz/science/',
        english: '/subject-quiz/english/',
        mockPatwari: '/hp-exam-full-mock-test/hp-patwari-mock/',
        mockJoaIt: '/hp-exam-full-mock-test/hp-joa-it-mock/',
        mockPolice: '/hp-exam-full-mock-test/hp-police-constable-mock/',
        mockHrtc: '/hp-exam-full-mock-test/hp-hrtc-conductor-mock/',
        oneLiners: '/study-notes/hpgk-one-liners/',
        districts: '/study-notes/hp-district-mastery/',
        revenueLaws: '/study-notes/hp-revenue-and-land-laws/',
        economicSurvey: '/study-notes/economic-survey/',
        revenueLawsQuiz: '/study-notes/hp-revenue-and-land-laws/quiz/',
        dashboard: '/user/dashboard.html',
        upgrade: '/user/upgrade.html',
        admin: '/user/admin.html',
        about: '/user/legal/about.html',
        privacy: '/user/legal/privacy.html',
        terms: '/user/legal/terms.html'
    },
    url(path = '/') {
        if (!path) return `${this.root}/`;
        if (/^https?:\/\//i.test(path)) return path;
        const cleanPath = path.startsWith('/') ? path : `/${path}`;
        return `${this.root}${cleanPath}`;
    }
};

// Expose SiteConfig globally for future pages and modular scripts
window.SiteConfig = SiteConfig;

// Global variable to store rootPath for auth UI
let currentRootPath = '.';
let countdownInterval = null;

// Initialize HPGK_Layout (backwards-compatible) & HimCrack namespaces
window.HPGK_Layout = window.HPGK_Layout || {};
window.HimCrack = window.HimCrack || {
    config: SiteConfig,
    layout: window.HPGK_Layout
};

// =========================================================================
// PREMIUM MOBILE HAMBURGER MENU (Slide-out Navigation)
// =========================================================================
const HIMCRACK_BRAND_SVG = (cls, extraStyle) => `<svg class="${cls} hc-brand-svg" viewBox="2 2.5 26.5 18.5" fill="none" aria-hidden="true" style="${extraStyle || ''}"><circle cx="23.5" cy="6.5" r="4" fill="#f97316"/><path d="M2 21L10.8 5.2c.5-.9 1.9-.9 2.4 0L22 21H2z" fill="var(--primary)"/><path d="M14.5 21l5.6-9.4c.5-.8 1.7-.8 2.2 0L28.5 21h-14z" fill="var(--primary)" opacity="0.88"/></svg>`;

function initMobileMenu() {
    if (document.getElementById('mobileSideMenu')) return;

    const menuHTML = `
        <div id="mobileMenuOverlay" class="mobile-menu-overlay" onclick="closeSideMenu()" aria-hidden="true"></div>
        <div id="mobileSideMenu" class="mobile-side-menu" role="dialog" aria-modal="true" aria-label="Main Navigation" aria-hidden="true" inert>
            <div class="side-menu-header">
                <a href="${SiteConfig.url(SiteConfig.routes.home)}" class="brand" style="text-decoration:none; display:flex; align-items:center; gap:8px;">
                    ${HIMCRACK_BRAND_SVG('brand-icon', 'font-size:1.25rem; margin:0;')}
                    <div class="brand-name" style="color:var(--text-main); font-weight:800; font-size:1.05rem; line-height:1.15; letter-spacing:-0.4px; display:block;">
                        <span style="display:inline-flex; align-items:baseline; white-space:nowrap; color:inherit;">${SiteConfig.brandName}<span style="font-size:0.78em; font-weight:700; color:inherit;">.com</span></span>
                        <span class="brand-sub" style="display:block; font-size:0.62rem; color:var(--text-sec); font-weight:600; letter-spacing:0; margin-top:0; line-height:1.1;">${SiteConfig.slogan}</span>
                    </div>
                </a>
                <div style="display:flex; align-items:center; gap:10px;">
                    <button class="theme-icon-btn" id="mobileThemeBtn" onclick="toggleTheme()" title="Toggle Theme" aria-label="Toggle Theme">
                        <i class="fa-solid fa-moon"></i>
                    </button>
                    <button class="close-menu-btn" onclick="closeSideMenu()" aria-label="Close Menu">
                        <i class="fa-solid fa-xmark"></i>
                    </button>
                </div>
            </div>
            
            <div class="side-menu-content">
                <div class="menu-section">
                    <a href="${SiteConfig.url(SiteConfig.routes.home)}" class="menu-link is-top-pill">
                        <div class="menu-icon icon-primary"><i class="fa-solid fa-house"></i></div>
                        <span>Home</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.gkSeries)}" class="menu-link is-top-pill">
                        <div class="menu-icon" style="color: #2563eb;"><i class="fa-solid fa-layer-group"></i></div>
                        <span>HP GK Series</span>
                    </a>
                </div>

                <div class="menu-section">
                    <div class="menu-label">
                        <span>Subjects &amp; Study Notes</span>
                        <a href="${SiteConfig.url(SiteConfig.routes.studyNotes)}" class="menu-label-all">All &rarr;</a>
                    </div>
                    <a href="${SiteConfig.url(SiteConfig.routes.computer)}" class="menu-link">
                        <div class="menu-icon" style="color: #0284c7;"><i class="fa-solid fa-laptop-code"></i></div>
                        <span>Computer</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.science)}" class="menu-link">
                        <div class="menu-icon" style="color: #16a34a;"><i class="fa-solid fa-flask"></i></div>
                        <span>Science</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.english)}" class="menu-link">
                        <div class="menu-icon" style="color: #7c3aed;"><i class="fa-solid fa-book"></i></div>
                        <span>English</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.agriculture)}" class="menu-link">
                        <div class="menu-icon icon-green"><i class="fa-solid fa-seedling"></i></div>
                        <span>Agriculture</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.oneLiners)}" class="menu-link">
                        <div class="menu-icon" style="color: #d97706;"><i class="fa-solid fa-bolt"></i></div>
                        <span>2250+ One-Liners</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.districts)}" class="menu-link">
                        <div class="menu-icon" style="color: #059669;"><i class="fa-solid fa-map-location-dot"></i></div>
                        <span>HP Districts</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.revenueLaws)}" class="menu-link">
                        <div class="menu-icon" style="color: #0d9488;"><i class="fa-solid fa-gavel"></i></div>
                        <span>Revenue Laws</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.economicSurvey)}" class="menu-link">
                        <div class="menu-icon" style="color: #7c3aed;"><i class="fa-solid fa-chart-line"></i></div>
                        <span>Economic Survey</span>
                    </a>
                </div>

                <div class="menu-section">
                    <div class="menu-label">
                        <span>Top Mock Tests</span>
                        <a href="${SiteConfig.url(SiteConfig.routes.mocks)}" class="menu-label-all">All &rarr;</a>
                    </div>
                    <a href="${SiteConfig.url(SiteConfig.routes.mockPatwari)}" class="menu-link">
                        <div class="menu-icon" style="color: #2563eb;"><i class="fa-solid fa-file-signature"></i></div>
                        <span>HP Patwari</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.mockJoaIt)}" class="menu-link">
                        <div class="menu-icon" style="color: #0ea5e9;"><i class="fa-solid fa-desktop"></i></div>
                        <span>HP JOA IT</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.mockPolice)}" class="menu-link">
                        <div class="menu-icon" style="color: #4f46e5;"><i class="fa-solid fa-shield-halved"></i></div>
                        <span>Police Constable</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.mockHrtc)}" class="menu-link">
                        <div class="menu-icon" style="color: #0891b2;"><i class="fa-solid fa-bus"></i></div>
                        <span>HRTC Conductor</span>
                    </a>
                </div>

                <div class="menu-section">
                    <div class="menu-label"><span>Account</span></div>
                    <a href="${SiteConfig.url(SiteConfig.routes.dashboard)}" class="menu-link">
                        <div class="menu-icon icon-purple"><i class="fa-solid fa-circle-user"></i></div>
                        <span>Dashboard</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.upgrade)}" class="menu-link">
                        <div class="menu-icon" style="color: #ef4444;"><i class="fa-solid fa-crown"></i></div>
                        <span>Mock Plans</span>
                    </a>
                    <a href="${SiteConfig.url(SiteConfig.routes.admin)}" id="sideMenuAdminLink" class="menu-link" style="display: none;">
                        <div class="menu-icon" style="color: #3b82f6;"><i class="fa-solid fa-server"></i></div>
                        <span>Admin Room</span>
                    </a>
                </div>
            </div>
            <div class="side-menu-footer">
                &copy; ${new Date().getFullYear()} ${SiteConfig.brandName} &bull; ${SiteConfig.domain}
            </div>
        </div>
    `;

    const menuCSS = `
        <style>
            .mobile-menu-overlay {
                position: fixed; top: 0; left: 0; right: 0; bottom: 0;
                background: rgba(15, 23, 42, 0.6); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
                z-index: 999800; opacity: 0; pointer-events: none; transition: opacity 0.3s ease;
            }
            .mobile-menu-overlay.show { opacity: 1; pointer-events: auto; }

            .mobile-side-menu {
                position: fixed; top: 0; right: 0; bottom: 0;
                width: 376px; max-width: 92vw;
                background: var(--card-bg, #ffffff);
                backdrop-filter: blur(24px); -webkit-backdrop-filter: blur(24px);
                box-shadow: -10px 0 40px rgba(0,0,0,0.15);
                z-index: 999801;
                transform: translateX(100%);
                transition: transform 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.1);
                display: flex; flex-direction: column;
                border-left: 1px solid var(--card-border);
            }
            [data-theme="dark"] .mobile-side-menu { background: rgba(30, 41, 59, 0.95); box-shadow: -10px 0 40px rgba(0,0,0,0.6); }
            
            .mobile-side-menu.open { transform: translateX(0); }

            .side-menu-header {
                padding: 8px 14px; display: flex; justify-content: space-between; align-items: center;
                border-bottom: 1px solid var(--card-border); background: rgba(37, 99, 235, 0.02);
            }
            .close-menu-btn, .theme-icon-btn {
                background: var(--input-bg); border: 1px solid var(--card-border);
                width: 30px; height: 30px; border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                color: var(--text-sec); cursor: pointer; transition: all 0.2s; font-size: 1rem;
                text-decoration: none; padding: 0;
            }
            .close-menu-btn:hover { background: #ef4444; color: white; border-color: #ef4444; transform: rotate(90deg); }
            .theme-icon-btn:hover { background: var(--primary); color: white; border-color: var(--primary); transform: translateY(-2px); box-shadow: 0 4px 10px rgba(37,99,235,0.2); }

            .side-menu-content { padding: 10px 14px; overflow-y: auto; flex: 1; }
            .menu-section {
                display: grid; grid-template-columns: 1fr 1fr; gap: 5px;
                margin-bottom: 10px; padding-top: 9px;
                border-top: 1px solid rgba(148, 163, 184, 0.16);
            }
            .menu-section:first-child { padding-top: 0; border-top: none; }
            .menu-label {
                grid-column: 1 / -1;
                display: flex; align-items: center; justify-content: space-between;
                font-size: 0.62rem; font-weight: 800; color: var(--text-sec);
                text-transform: uppercase; letter-spacing: 0.85px; margin-bottom: 2px;
                padding: 0 2px; opacity: 0.78;
            }
            .menu-label-all {
                font-size: 0.63rem; font-weight: 700; color: var(--primary);
                text-decoration: none; text-transform: none; letter-spacing: 0;
                white-space: nowrap;
            }
            .menu-label-all:hover { text-decoration: underline; }
            .menu-link {
                display: flex; align-items: center; gap: 7px;
                padding: 6px 8px; border-radius: 9px;
                color: var(--text-main); text-decoration: none;
                font-size: 11.6px; font-weight: 600; line-height: 1.15;
                transition: background 0.18s ease, color 0.18s ease, border-color 0.18s ease, transform 0.14s ease;
                margin-bottom: 0;
                border: 1px solid transparent;
                background: rgba(148, 163, 184, 0.07);
                min-width: 0;
            }
            .menu-link span {
                white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
            }
            .menu-link:hover {
                background: var(--primary-light); color: var(--primary);
                border-color: rgba(37, 99, 235, 0.18);
                transform: translateY(-1px);
            }
            .menu-link.active {
                background: var(--primary-light); color: var(--primary);
                border-color: rgba(37, 99, 235, 0.25);
                font-weight: 700;
            }
            .menu-link.is-top-pill {
                background: rgba(37, 99, 235, 0.07);
                font-weight: 700;
            }
            .menu-icon {
                width: 22px; height: 22px; border-radius: 7px; flex-shrink: 0;
                background: rgba(255, 255, 255, 0.72);
                box-shadow: 0 1px 2px rgba(15, 23, 42, 0.06);
                display: flex; align-items: center; justify-content: center;
                font-size: 0.68rem;
            }
            [data-theme="dark"] .menu-link { background: rgba(255, 255, 255, 0.05); }
            [data-theme="dark"] .menu-icon { background: rgba(15, 23, 42, 0.55); box-shadow: none; }

            .side-menu-footer {
                padding: 12px 15px; border-top: 1px solid var(--card-border);
                font-size: 0.72rem; color: var(--text-sec); text-align: center; font-weight: 600;
            }
        </style>
    `;

    document.body.insertAdjacentHTML('beforeend', menuHTML + menuCSS);
    
    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    const mobileBtn = document.getElementById('mobileThemeBtn');
    if (mobileBtn) {
        mobileBtn.innerHTML = currentTheme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    }

    // Highlight active page link in side menu
    const normalizePath = (p) => (p || '/').replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
    const currentPath = normalizePath(window.location.pathname);
    document.querySelectorAll('#mobileSideMenu .menu-link').forEach(link => {
        try {
            const linkPath = normalizePath(new URL(link.href).pathname);
            if (linkPath === currentPath) {
                link.classList.add('active');
            }
        } catch (e) {}
    });

    // Show Admin Control Room link if already signed in as admin
    const adminLink = document.getElementById('sideMenuAdminLink');
    if (adminLink && window.HPGK_User && window.HPGK_User.email === SiteConfig.adminEmail) {
        adminLink.style.display = 'flex';
    }
}

function setSideMenuState(isOpen) {
    const menu = document.getElementById('mobileSideMenu');
    const overlay = document.getElementById('mobileMenuOverlay');
    const hamburger = document.querySelector('.hamburger-btn');
    if (!menu || !overlay) return;

    if (!isOpen && menu.contains(document.activeElement)) {
        if (hamburger) hamburger.focus();
        else if (document.activeElement && typeof document.activeElement.blur === 'function') document.activeElement.blur();
    }

    menu.classList.toggle('open', isOpen);
    overlay.classList.toggle('show', isOpen);
    menu.inert = !isOpen;
    if (isOpen) menu.removeAttribute('inert');
    else menu.setAttribute('inert', '');
    menu.setAttribute('aria-hidden', String(!isOpen));
    overlay.setAttribute('aria-hidden', String(!isOpen));
    if (hamburger) hamburger.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
}

window.openSideMenu = function() {
    setSideMenuState(true);
};

window.closeSideMenu = function() {
    setSideMenuState(false);
};

window.toggleMobileMenu = function() {
    const menu = document.getElementById('mobileSideMenu');
    if (!menu) return;
    setSideMenuState(!menu.classList.contains('open'));
};

// =========================================================================
// PREMIUM SAAS LOGIN MODAL (Injects the popup into any page)
// =========================================================================
function initLoginModal() {
    if (document.getElementById('saasLoginModal')) return;

    const termsUrl = SiteConfig.url(SiteConfig.routes.terms);
    const privacyUrl = SiteConfig.url(SiteConfig.routes.privacy);

    const modalHTML = `
        <div id="saasLoginModal" class="login-modal-overlay" role="dialog" aria-modal="true" aria-labelledby="loginModalTitle" onclick="if(event.target === this) closeLoginModal()">
            <div class="login-modal-content">
                <button class="close-modal-btn" onclick="closeLoginModal()" aria-label="Close">
                    <i class="fa-solid fa-xmark"></i>
                </button>
                
                <div class="login-modal-header">
                    <div class="modal-logo">
                        <i class="fa-solid fa-mountain-sun"></i>
                    </div>
                    <h2 id="loginModalTitle">Sign in to ${SiteConfig.brandName}</h2>
                    <div class="login-modal-slogan">${SiteConfig.slogan}</div>
                    <p class="login-modal-desc">
                        Log in for free to unlock all <strong>6,500+ MCQs</strong>, save your progress across devices, and access your personalised dashboard.
                    </p>
                </div>
                
                <button class="modal-google-btn" id="modalGoogleBtn" onclick="startGoogleLogin()">
                    <img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google Logo">
                    <span>Continue with Google</span>
                </button>
                
                <div class="login-terms">
                    By continuing, you agree to our <a href="${termsUrl}">Terms</a> &amp; <a href="${privacyUrl}">Privacy Policy</a>.
                </div>
            </div>
        </div>
    `;

    const modalCSS = `
        <style>
            .login-modal-overlay {
                position: fixed; top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(15, 23, 42, 0.75); backdrop-filter: blur(4px); -webkit-backdrop-filter: blur(4px);
                z-index: 1000000; display: none; align-items: center; justify-content: center; padding: 15px;
                opacity: 0; transition: opacity 0.3s ease;
            }
            .login-modal-overlay.show { display: flex; opacity: 1; }
            
            .login-modal-content {
                background: #ffffff !important; 
                width: 95%; max-width: 340px; margin: auto;
                border: 1px solid #e2e8f0 !important;
                border-radius: 16px; padding: 25px 20px;
                box-shadow: 0 20px 40px rgba(0,0,0,0.15) !important; 
                transform: translateY(20px) scale(0.95); 
                transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
                position: relative; box-sizing: border-box; text-align: center;
            }
            [data-theme="dark"] .login-modal-content { 
                background: #1e293b !important; border-color: #334155 !important; box-shadow: 0 20px 40px rgba(0,0,0,0.5) !important; 
            }
            
            .login-modal-overlay.show .login-modal-content { transform: translateY(0) scale(1); }
            
            .close-modal-btn {
                position: absolute; top: 10px; right: 10px;
                background: transparent; border: none; font-size: 1.1rem; cursor: pointer; 
                color: #64748b !important; transition: color 0.2s; width: 28px; height: 28px;
                display: flex; align-items: center; justify-content: center; border-radius: 50%;
            }
            .close-modal-btn:hover { color: #ef4444 !important; background: rgba(239, 68, 68, 0.1); }
            
            .login-modal-header { margin-bottom: 20px; }
            .modal-logo {
                width: 45px; height: 45px; margin: 0 auto 12px auto;
                background: rgba(37, 99, 235, 0.1);
                color: #2563eb; border-radius: 50%;
                display: flex; align-items: center; justify-content: center; font-size: 1.3rem;
            }
            [data-theme="dark"] .modal-logo { color: #60a5fa; background: rgba(96, 165, 250, 0.15); }
            
            .login-modal-header h2 { 
                font-size: 1.15rem; font-weight: 800; margin: 0 0 4px 0; 
                color: #0f172a !important; letter-spacing: -0.3px; 
            }
            .login-modal-slogan {
                font-size: 0.72rem; font-weight: 700; color: #2563eb !important;
                margin-bottom: 10px; letter-spacing: 0.2px;
            }
            [data-theme="dark"] .login-modal-slogan { color: #60a5fa !important; }
            
            .login-modal-desc { 
                font-size: 12.5px; color: #475569 !important; margin: 0; line-height: 1.5; 
            }
            .login-modal-desc strong { color: #0f172a !important; font-weight: 700; }
            
            [data-theme="dark"] .login-modal-header h2 { color: #f8fafc !important; }
            [data-theme="dark"] .login-modal-desc { color: #cbd5e1 !important; }
            [data-theme="dark"] .login-modal-desc strong { color: #f8fafc !important; }
            
            .modal-google-btn {
                background: #ffffff !important; color: #334155 !important; border: 1px solid #cbd5e1 !important; 
                padding: 10px 15px; border-radius: 30px; font-family: 'Inter', sans-serif;
                font-size: 0.9rem; font-weight: 700; cursor: pointer; 
                display: flex; align-items: center; justify-content: center; gap: 8px;
                width: 100%; box-shadow: 0 2px 4px rgba(0, 0, 0, 0.05) !important; transition: all 0.2s ease;
            }
            .modal-google-btn img { width: 1.15em; height: 1.15em; display: inline-block; }
            .modal-google-btn:hover { border-color: #94a3b8 !important; }
            
            [data-theme="dark"] .modal-google-btn { 
                background: #1e293b !important; color: #f8fafc !important; border-color: #475569 !important; box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3) !important; 
            }
            [data-theme="dark"] .modal-google-btn:hover { border-color: #94a3b8 !important; }
            
            .login-terms { 
                margin-top: 15px; font-size: 0.65rem; color: #64748b !important; 
                white-space: nowrap; 
            }
            .login-terms a { color: #2563eb !important; text-decoration: none; font-weight: 600; }
            .login-terms a:hover { text-decoration: underline; }
            [data-theme="dark"] .login-terms { color: #94a3b8 !important; }
            [data-theme="dark"] .login-terms a { color: #60a5fa !important; }

            @media (max-width: 360px) {
                .login-modal-content { padding: 20px 15px; }
                .login-terms { font-size: 0.55rem; white-space: normal; line-height: 1.2; }
                .login-modal-desc { font-size: 0.75rem; }
            }
        </style>
    `;
    document.body.insertAdjacentHTML('beforeend', modalHTML + modalCSS);
}

window.openLoginModal = function() {
    const modal = document.getElementById('saasLoginModal');
    if (modal) {
        modal.style.display = 'flex';
        setTimeout(() => modal.classList.add('show'), 10);
    }
};

window.closeLoginModal = function() {
    const modal = document.getElementById('saasLoginModal');
    if (modal) {
        modal.classList.remove('show');
        setTimeout(() => modal.style.display = 'none', 300);
    }
};

window.startGoogleLogin = function() {
    if (window.loginWithGoogle) window.loginWithGoogle();
};

/**
 * Renders the Global Header
 * @param {Object} options Configuration for the header
 */
function renderHeader(options = {}) {
    const { 
        title: rawTitle = SiteConfig.brandName, 
        subtitle: rawSubtitle = SiteConfig.slogan, 
        iconClass = 'fa-solid fa-mountain-sun', 
        link: rawLink = SiteConfig.root, 
        isQuizPage = false, 
        rootPath = '.' 
    } = options;

    currentRootPath = rootPath;

    const title = /^hpgk(\s*quiz)?$/i.test(String(rawTitle || '').trim())
        ? SiteConfig.brandName
        : (rawTitle || SiteConfig.brandName);
    const subtitle = (!rawSubtitle || /^by\s+/i.test(String(rawSubtitle).trim()))
        ? SiteConfig.slogan
        : rawSubtitle;

    const getMobileHeaderTitle = (raw) => {
        const clean = String(raw || '').replace(/\s+/g, ' ').trim();
        if (clean.length <= 16) return clean;
        const words = clean.split(' ');
        const shortWords = words.slice(0, 2);
        while (shortWords.length > 1 && /^(&|&amp;|and|of|in|for|the|or|-|–|—|\/)$/i.test(shortWords[shortWords.length - 1])) {
            shortWords.pop();
        }
        let result = shortWords.join(' ').replace(/[,:;.\-\/&]+$/, '').trim();
        if (result.length > 18 && words[0].length >= 3) {
            result = words[0].replace(/[,:;.\-\/&]+$/, '').trim();
        }
        return result || clean;
    };
    const mobileTitle = getMobileHeaderTitle(title);

    const displayTitleHTML = (title === SiteConfig.brandName)
        ? `<span class="brand-title-inline">${SiteConfig.brandName}<span class="brand-tld">.com</span></span>`
        : `<span class="brand-title-inline is-page-title"><span class="title-desktop">${title}</span><span class="title-mobile">${mobileTitle}</span></span>`;

    let cleanLink = String(rawLink || SiteConfig.root)
        .replace(/\/index\.html$/, '/')
        .replace(/^index\.html$/, './');
    if (cleanLink === '#' || /^https?:\/\/hpgk\./i.test(cleanLink)) cleanLink = SiteConfig.root;

    const headerEl = document.getElementById('site-header');
    if (!headerEl) return;

    headerEl.style.position = 'relative'; 
    headerEl.style.width = '100%';
    headerEl.style.zIndex = '1000';
    document.body.style.paddingTop = '0px';

    headerEl.innerHTML = `
        <div class="header-content" style="position: relative; display: flex; align-items: center; justify-content: space-between; gap: 8px;">
            
            <a href="${cleanLink}" class="brand" style="display: inline-flex; align-items: center; gap: 6px; text-decoration: none;">
                ${/fa-mountain-sun/.test(iconClass) ? HIMCRACK_BRAND_SVG('brand-icon', 'margin:0 !important; flex-shrink:0;' + (isQuizPage ? ' font-size:1.15rem;' : '')) : `<i class="${iconClass} brand-icon" style="margin: 0 !important; flex-shrink: 0; ${isQuizPage ? 'font-size:1.15rem;' : ''}"></i>`}
                <div class="brand-name" style="margin: 0; line-height: 1.15;">
                    ${displayTitleHTML}
                    <span class="brand-sub">${subtitle}</span>
                </div>
            </a>
            
            <!-- Right Group: Auth / Dashboard Container + Hamburger -->
            <div class="header-actions" style="display: flex; align-items: center; gap: 8px; flex-shrink: 0;">
                <div id="auth-ui-container">
                    <div class="auth-group-wrapper" style="pointer-events: none;">
                        <div class="skeleton-shimmer skeleton-dash-btn" style="width: 110px; height: 28px; border-radius: 14px;"></div>
                        <div class="skeleton-shimmer skeleton-login-btn" style="width: 75px; height: 28px; border-radius: 14px;"></div>
                    </div>
                </div>
                
                <button class="hamburger-btn" onclick="toggleMobileMenu()" aria-label="Open Menu" aria-expanded="false" aria-controls="mobileSideMenu">
                    <i class="fa-solid fa-bars-staggered"></i>
                </button>
            </div>
            
        </div>
        <style>
            #auth-ui-container {
                min-width: 215px; 
                min-height: 40px;
                display: flex; 
                justify-content: flex-end; 
                align-items: center;
            }

            .skeleton-shimmer {
                background: linear-gradient(90deg, rgba(203, 213, 225, 0.4) 25%, rgba(241, 245, 249, 0.7) 50%, rgba(203, 213, 225, 0.4) 75%);
                background-size: 200% 100%;
                animation: authShimmer 1.5s infinite linear;
            }
            [data-theme="dark"] .skeleton-shimmer {
                background: linear-gradient(90deg, rgba(51, 65, 85, 0.5) 25%, rgba(71, 85, 105, 0.8) 50%, rgba(51, 65, 85, 0.5) 75%);
            }
            @keyframes authShimmer {
                0% { background-position: 200% 0; }
                100% { background-position: -200% 0; }
            }

            .auth-group-wrapper {
                display: flex; align-items: center; gap: 8px;
                padding: 4px 6px 4px 4px; border: 1px solid var(--card-border, #cbd5e1);
                border-radius: 30px; background: rgba(255, 255, 255, 0.5);
                box-shadow: 0 2px 6px rgba(0,0,0,0.04); transition: all 0.2s ease;
            }
            [data-theme="dark"] .auth-group-wrapper { border-color: #334155; background: rgba(0, 0, 0, 0.2); }

            .hamburger-btn {
                background: var(--input-bg); 
                border: 1px solid var(--card-border);
                color: var(--text-main);
                width: 38px; height: 38px; border-radius: 50%;
                display: flex; align-items: center; justify-content: center;
                font-size: 1.1rem; cursor: pointer; transition: all 0.2s ease;
                box-shadow: 0 2px 6px rgba(0,0,0,0.04); margin-left: 4px;
            }
            [data-theme="dark"] .hamburger-btn { border-color: #334155; background: rgba(0, 0, 0, 0.2); }
            .hamburger-btn:hover { background: var(--primary); color: white; border-color: var(--primary); transform: translateY(-2px); box-shadow: 0 4px 10px rgba(37, 99, 235, 0.2); }

            .login-btn {
                background: #dc2626; color: #ffffff; border: 1px solid transparent; padding: 5px 13px;
                border-radius: 20px; font-size: 0.8rem; font-weight: 700; cursor: pointer;
                display: flex; align-items: center; gap: 6px; transition: all 0.2s ease; font-family: 'Inter', sans-serif;
            }
            .login-btn:hover { border-color: #fca5a5; box-shadow: 0 2px 8px rgba(220, 38, 38, 0.2); transform: none; background: #dc2626; }
            [data-theme="dark"] .login-btn { background: #ef4444; color: #ffffff; border: 1px solid transparent; }
            [data-theme="dark"] .login-btn:hover { border-color: #f87171; box-shadow: 0 2px 8px rgba(239, 68, 68, 0.2); transform: none; background: #ef4444; }
            
            .dashboard-btn {
                background: var(--primary-light); color: var(--primary); border: none; padding: 6px 12px;
                border-radius: 20px; font-size: 0.75rem; font-weight: 700; cursor: pointer;
                text-decoration: none; display: flex; align-items: center; gap: 5px; transition: all 0.2s; font-family: 'Inter', sans-serif;
            }
            .dashboard-btn:hover { background: var(--primary); color: white; }
            [data-theme="dark"] .dashboard-btn { background: rgba(255, 255, 255, 0.1); color: var(--text-main); }
            [data-theme="dark"] .dashboard-btn:hover { background: var(--primary); color: white; }

            .user-avatar { width: 28px; height: 28px; border-radius: 50%; border: 2px solid var(--primary); object-fit: cover; background: #fff; }

            .logout-icon-btn {
                color: #ef4444; background: rgba(239, 68, 68, 0.1); border: none;
                width: 28px; height: 28px; border-radius: 50%; display: flex; align-items: center; justify-content: center;
                font-size: 0.8rem; cursor: pointer; transition: all 0.2s;
            }
            .logout-icon-btn:hover { background: #ef4444; color: white; }

            .text-mobile { display: none; }

            .brand {
                display: inline-flex !important;
                align-items: center !important;
                gap: 6px !important;
                min-width: 0 !important;
                flex: 1 1 auto !important;
                overflow: hidden;
            }
            .brand-icon {
                margin: 0 !important;
                flex-shrink: 0 !important;
            }
            .hc-brand-svg {
                width: 1.25em;
                height: 1em;
                display: inline-block;
                vertical-align: -0.125em;
                flex-shrink: 0;
            }
            .brand-name {
                display: block !important;
                margin: 0 !important;
                line-height: 1.15 !important;
                font-family: 'Inter', system-ui, -apple-system, sans-serif;
                font-weight: 800;
                letter-spacing: -0.4px;
                min-width: 0 !important;
                overflow: hidden;
            }
            .brand-title-inline {
                display: inline-flex;
                align-items: baseline;
                white-space: nowrap;
                color: inherit;
            }
            .brand-title-inline.is-page-title {
                display: block;
                max-width: 100%;
                white-space: nowrap;
                font-size: 15px;
                font-weight: 800;
                letter-spacing: -0.3px;
                line-height: 1.15;
            }
            .brand-title-inline .title-mobile { display: none; }
            .brand-tld {
                font-size: 0.78em;
                font-weight: 700;
                letter-spacing: 0;
                color: inherit;
            }
            .brand-sub {
                display: block;
                font-size: 0.68rem;
                font-weight: 600;
                letter-spacing: 0.1px;
                color: var(--text-sec);
                margin-top: 1px;
                overflow: hidden;
                text-overflow: ellipsis;
                white-space: nowrap;
            }

            @media (max-width: 600px) {
                #auth-ui-container { min-width: 125px; min-height: 34px; }
                .skeleton-dash-btn { width: 34px !important; }
                .skeleton-login-btn { width: 65px !important; }

                .brand { gap: 5px !important; }
                .brand-name { font-size: 0.88rem !important; line-height: 1.1 !important; }
                .brand-title-inline.is-page-title { font-size: 0.88rem; }
                .brand-title-inline .title-desktop { display: none; }
                .brand-title-inline .title-mobile { display: inline; }
                .brand-sub { font-size: 0.62rem !important; display: block; }
                .brand-icon { font-size: 1.05rem !important; margin: 0 !important; }
                .header-content { padding: 10px 12px !important; }
                
                .login-btn { padding: 5px 12px; font-size: 0.8rem; }
                .dashboard-btn { padding: 6px 12px; font-size: 1.1rem; } 
                .text-desktop { display: none; } 
                
                .auth-group-wrapper { gap: 6px; padding: 3px 5px 3px 3px; }
                .user-avatar, .logout-icon-btn { width: 26px; height: 26px; }
                
                .hamburger-btn { width: 34px; height: 34px; font-size: 1rem; flex-shrink: 0; }
            }
        </style>
    `;
}

/**
 * Renders the Global Footer
 * @param {string} rootPath Relative root path for sub-pages
 */
function renderFooter(rootPath = '.') {
    const footerEl = document.getElementById('site-footer');
    if (!footerEl) return;

    if (footerEl.parentNode !== document.body) {
        document.body.appendChild(footerEl);
    }
    
    footerEl.style.marginTop = 'auto'; 
    document.body.style.paddingBottom = '0px';

    const cleanRoot = (rootPath || '.').replace(/\/+$/, '') || '.';
    const currentYear = new Date().getFullYear();
    
    footerEl.innerHTML = `
        <footer class="site-footer-compact">
            <div class="footer-container">
                <div class="footer-top-row">
                    <a href="${cleanRoot}/" class="footer-brand-box">
                        ${HIMCRACK_BRAND_SVG('footer-brand-icon', '')}
                        <div style="display:flex; flex-direction:column;">
                            <span class="footer-brand-text" style="display:inline-flex; align-items:baseline; white-space:nowrap;">${SiteConfig.brandName}<span style="font-size:0.78em; font-weight:700; color:inherit;">.com</span></span>
                            <span class="footer-brand-sub">${SiteConfig.slogan}</span>
                        </div>
                    </a>

                    <nav class="footer-nav" aria-label="Footer Subjects">
                        <a href="${cleanRoot}/himachal-pradesh-gk/history/" class="footer-link">History</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/geography/" class="footer-link">Geography</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/district/" class="footer-link">Districts</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/polity/" class="footer-link">Polity</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/economy/" class="footer-link">Economy</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/famous-people/" class="footer-link">Famous People</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/environment/" class="footer-link">Environment</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/tourism/" class="footer-link">Tourism</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/art-culture/" class="footer-link">Art &amp; Culture</a>
                        <a href="${cleanRoot}/himachal-pradesh-gk/rivers/" class="footer-link">Rivers</a>
                    </nav>
                </div>

                <div class="footer-divider"></div>

                <div class="footer-bottom-row">
                    <span>&copy; ${currentYear} All rights reserved.</span>
                    <div class="footer-legal-links">
                        <a href="${SiteConfig.url(SiteConfig.routes.about)}" class="footer-legal-link">About</a>
                        <a href="${SiteConfig.url(SiteConfig.routes.privacy)}" class="footer-legal-link">Privacy</a>
                        <a href="${SiteConfig.url(SiteConfig.routes.terms)}" class="footer-legal-link">Terms</a>
                    </div>
                </div>
            </div>
        </footer>
    `;
}

// --- Shared Logic (Theme & Back to Top) ---

function initThemeState() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

function toggleTheme() {
    const current = document.documentElement.getAttribute('data-theme');
    const next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
    updateThemeIcon(next);
}

function updateThemeIcon(theme) {
    const btn = document.getElementById('themeBtn');
    const mobileBtn = document.getElementById('mobileThemeBtn');
    const iconHtml = theme === 'dark' ? '<i class="fa-solid fa-sun"></i>' : '<i class="fa-solid fa-moon"></i>';
    
    if (btn) btn.innerHTML = iconHtml;
    if (mobileBtn) mobileBtn.innerHTML = iconHtml;
}

function initBackToTop() {
    if (document.getElementById('backToTopBtn')) return;
    const style = document.createElement('style');
    style.innerHTML = `
        #backToTopBtn {
            position: fixed; bottom: 25px; right: 25px; width: 42px; height: 42px;
            background-color: var(--primary); color: #ffffff; border: none; border-radius: 50%;
            cursor: pointer; display: flex; align-items: center; justify-content: center;
            font-size: 1.1rem; box-shadow: 0 4px 10px rgba(0,0,0,0.15); opacity: 0; visibility: hidden;
            transform: translateY(20px); transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1); z-index: 9999;
        }
        #backToTopBtn:hover { background-color: var(--primary-hover); transform: translateY(-3px); box-shadow: 0 6px 15px rgba(37, 99, 235, 0.3); }
        #backToTopBtn.show { opacity: 1; visibility: visible; transform: translateY(0); }
        @media (max-width: 600px) { #backToTopBtn { bottom: 15px; right: 15px; width: 38px; height: 38px; font-size: 1rem; } }
    `;
    document.head.appendChild(style);

    const btn = document.createElement('button');
    btn.id = 'backToTopBtn';
    btn.title = 'Back to Top';
    btn.setAttribute('aria-label', 'Back to top');
    btn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';
    document.body.appendChild(btn);

    window.addEventListener('scroll', () => {
        if (window.scrollY > 300) btn.classList.add('show');
        else btn.classList.remove('show');
    }, { passive: true });

    btn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// =========================================================================
// FIREBASE GOOGLE AUTHENTICATION INTEGRATION
// =========================================================================

let auth, provider;

async function initFirebase() {
    try {
        const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
        const { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js");

        const firebaseConfig = {
            apiKey: "AIzaSyDfz5Y4oVQHl-crnATIv5dMWsw7edSKddQ",
            authDomain: "hpgk-quiz.firebaseapp.com",
            projectId: "hpgk-quiz",
            storageBucket: "hpgk-quiz.firebasestorage.app",
            messagingSenderId: "273909571419",
            appId: "1:273909571419:web:20d5e06d8b582f4d2dc47e",
            measurementId: "G-LFXVQ2JNTY"
        };

        const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
        auth = getAuth(app);
        provider = new GoogleAuthProvider();

        onAuthStateChanged(auth, async (user) => {
            window.HPGK_User = window.HPGK_User || {};
            if (user && !user.isAnonymous) {
                window.HPGK_User.isLoggedIn = true;
                window.HPGK_User.uid = user.uid;
                window.HPGK_User.email = user.email;
                window.HPGK_User.displayName = user.displayName;
                window.HPGK_User.photoURL = user.photoURL;

                // Global auto-sync of student profile to Firestore (throttled to once per 10 mins)
                try {
                    const syncKey = `hpgk_profile_synced_${user.uid}`;
                    const lastSync = Number(sessionStorage.getItem(syncKey) || 0);
                    if (Date.now() - lastSync > 10 * 60 * 1000) {
                        const { getFirestore, doc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");
                        const db = getFirestore(app);
                        const userRef = doc(db, 'artifacts', 'hpgk-quiz', 'users', user.uid);
                        await setDoc(userRef, {
                            name: user.displayName || 'Student',
                            email: user.email || '',
                            photo: user.photoURL || '',
                            lastSeen: Date.now()
                        }, { merge: true });
                        sessionStorage.setItem(syncKey, String(Date.now()));
                    }
                } catch (err) {
                    console.warn("Global profile email sync skipped:", err);
                }

                // Auto-dismiss auth popup modal and bonus countdown backdrop upon successful login
                closeLoginModal();
                const bonusModal = document.getElementById('hpgk-bonus-modal');
                if (bonusModal) bonusModal.classList.remove('active');
                if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
                
                if (window.HPGK_Guard && typeof window.HPGK_Guard.claimBonusOnLogin === 'function') {
                    window.HPGK_Guard.claimBonusOnLogin();
                }

                // Show Admin Control Room link only for authorized admin email
                const adminLink = document.getElementById('sideMenuAdminLink');
                if (adminLink) {
                    adminLink.style.display = (user.email === SiteConfig.adminEmail) ? 'flex' : 'none';
                }
            } else {
                window.HPGK_User.isLoggedIn = false;
                window.HPGK_User.uid = null;
                window.HPGK_User.email = null;
                window.HPGK_User.displayName = null;
                window.HPGK_User.photoURL = null;

                const adminLink = document.getElementById('sideMenuAdminLink');
                if (adminLink) adminLink.style.display = 'none';
            }

            // Update Header Auth UI state
            updateAuthUI(user && !user.isAnonymous ? user : null);

            // Notify active quiz engines in-memory without forcing page reload
            window.dispatchEvent(new CustomEvent('hpgk_auth_changed', { detail: { user } }));
        });

        window.loginWithGoogle = async () => {
            const modalBtn = document.getElementById('modalGoogleBtn');
            
            const resetBtnState = () => {
                if (modalBtn) {
                    modalBtn.innerHTML = '<img src="https://www.svgrepo.com/show/475656/google-color.svg" alt="Google Logo"><span>Continue with Google</span>';
                    modalBtn.style.opacity = '1';
                    modalBtn.style.pointerEvents = 'auto';
                }
            };

            const handleFocusReturn = () => {
                setTimeout(() => {
                    if (!auth.currentUser) { resetBtnState(); }
                    window.removeEventListener('focus', handleFocusReturn);
                    document.removeEventListener('visibilitychange', handleVisibilityChange);
                }, 800); 
            };

            const handleVisibilityChange = () => {
                if (document.visibilityState === 'visible') { handleFocusReturn(); }
            };

            window.addEventListener('focus', handleFocusReturn);
            document.addEventListener('visibilitychange', handleVisibilityChange);

            try {
                if (modalBtn) {
                    modalBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin" style="font-size: 1.15em;"></i><span>Connecting...</span>';
                    modalBtn.style.opacity = '0.8';
                    modalBtn.style.pointerEvents = 'none';
                }
                
                await signInWithPopup(auth, provider);
                
                window.removeEventListener('focus', handleFocusReturn);
                document.removeEventListener('visibilitychange', handleVisibilityChange);
                closeLoginModal();
                
            } catch (error) {
                console.error("Login Error Details:", error);
                
                updateAuthUI(null); 
                resetBtnState();
                window.removeEventListener('focus', handleFocusReturn);
                document.removeEventListener('visibilitychange', handleVisibilityChange);
                
                if (error.code === 'auth/popup-closed-by-user' || error.code === 'auth/cancelled-popup-request') {
                    return; 
                }

                showToast("Login failed. Please check your internet connection and try again.", "error");
            }
        };

        window.logoutUser = async () => {
            try { 
                for (let i = localStorage.length - 1; i >= 0; i--) {
                    const key = localStorage.key(i);
                    if (key && (key.startsWith('hpgk_quiz_') || key.startsWith('hpgk_progress_') || key.startsWith('quiz_idx_'))) {
                        localStorage.removeItem(key);
                    }
                }
                sessionStorage.removeItem('hpgk_bonus_modal_dismissed');
                sessionStorage.removeItem('hpgk_bonus_modal_shown');

                await signOut(auth); 
                window.location.reload();
            } catch (error) { 
                console.error("Logout Error:", error); 
            }
        };

    } catch (error) {
        console.error("Firebase Initialization Failed in Layout:", error);
        updateAuthUI(null);
    }
}

function updateAuthUI(user) {
    const authContainer = document.getElementById('auth-ui-container');
    if (!authContainer) return;

    const cleanRoot = (currentRootPath || '.').replace(/\/+$/, '') || '.';
    const dashLink = cleanRoot === '.' ? './user/dashboard.html' : `${cleanRoot}/user/dashboard.html`;

    if (user) {
        const userPhoto = user.photoURL || 'https://ui-avatars.com/api/?name=' + encodeURIComponent(user.displayName || 'S') + '&background=2563eb&color=fff';
        
        authContainer.innerHTML = `
            <div class="auth-group-wrapper">
                <a href="${dashLink}" class="dashboard-btn" title="My Dashboard">
                    <i class="fa-solid fa-circle-user"></i> 
                    <span class="text-desktop">My Dashboard</span>
                </a>
                <img src="${userPhoto}" alt="Profile" class="user-avatar" title="${user.displayName || 'Student'}">
                <button class="logout-icon-btn" onclick="logoutUser()" title="Logout" aria-label="Logout">
                    <i class="fa-solid fa-power-off"></i>
                </button>
            </div>
        `;
    } else {
        authContainer.innerHTML = `
            <div class="auth-group-wrapper">
                <a href="${dashLink}" class="dashboard-btn" title="My Dashboard">
                    <i class="fa-solid fa-circle-user"></i> 
                    <span class="text-desktop">My Dashboard</span>
                </a>
                <button class="login-btn" onclick="openLoginModal()" title="Login Securely">
                    <i class="fa-brands fa-google"></i> 
                    <span>Login</span>
                </button>
            </div>
        `;
    }
}

// =========================================================================
// DYNAMIC GLASSMORPHISM EXIT-INTENT COUNTDOWN & MOCK PAYWALL MODAL SYSTEM
// =========================================================================

function injectModalStyles() {
    if (document.getElementById('hpgk-layout-modal-styles')) return;

    const styleTag = document.createElement('style');
    styleTag.id = 'hpgk-layout-modal-styles';
    styleTag.textContent = `
        /* Glassmorphism Backdrop Overlay */
        .hpgk-modal-backdrop {
            position: fixed;
            top: 0;
            left: 0;
            width: 100vw;
            height: 100vh;
            background: rgba(15, 23, 42, 0.75);
            backdrop-filter: blur(8px);
            -webkit-backdrop-filter: blur(8px);
            z-index: 999900;
            display: flex;
            align-items: center;
            justify-content: center;
            padding: 16px;
            opacity: 0;
            visibility: hidden;
            transition: opacity 0.3s ease, visibility 0.3s ease;
        }
        .hpgk-modal-backdrop.active {
            opacity: 1;
            visibility: visible;
        }

        /* Glass Modal Card */
        .hpgk-modal-card {
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.95), rgba(15, 23, 42, 0.98));
            border: 1px solid rgba(255, 255, 255, 0.12);
            box-shadow: 0 20px 50px rgba(0, 0, 0, 0.5), 0 0 30px rgba(234, 179, 8, 0.15);
            border-radius: 20px;
            max-width: 460px;
            width: 100%;
            padding: 28px;
            color: #f8fafc;
            text-align: center;
            transform: scale(0.9);
            transition: transform 0.3s cubic-bezier(0.34, 1.56, 0.64, 1);
            position: relative;
            overflow: hidden;
        }
        .hpgk-modal-backdrop.active .hpgk-modal-card {
            transform: scale(1);
        }

        /* Ticking Timer Display */
        .hpgk-timer-badge {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            background: rgba(234, 179, 8, 0.12);
            border: 1px solid rgba(234, 179, 8, 0.3);
            color: #facc15;
            font-size: 2rem;
            font-weight: 800;
            font-family: monospace;
            padding: 10px 24px;
            border-radius: 14px;
            margin: 16px 0;
            letter-spacing: 2px;
            box-shadow: inset 0 0 12px rgba(234, 179, 8, 0.1);
        }
        .hpgk-timer-badge.expired {
            background: rgba(239, 68, 68, 0.12);
            border-color: rgba(239, 68, 68, 0.3);
            color: #f87171;
        }

        /* Action Buttons */
        .hpgk-btn-primary {
            width: 100%;
            padding: 14px 20px;
            border-radius: 12px;
            border: none;
            font-size: 1rem;
            font-weight: 700;
            cursor: pointer;
            background: linear-gradient(135deg, #eab308, #ca8a04);
            color: #0f172a;
            box-shadow: 0 4px 15px rgba(234, 179, 8, 0.3);
            transition: all 0.2s ease;
            display: flex;
            align-items: center;
            justify-content: center;
            gap: 10px;
        }
        .hpgk-btn-primary:hover {
            transform: translateY(-2px);
            box-shadow: 0 6px 20px rgba(234, 179, 8, 0.4);
        }
        .hpgk-btn-secondary {
            background: transparent;
            border: 1px solid rgba(255, 255, 255, 0.2);
            color: #94a3b8;
            width: 100%;
            padding: 10px;
            border-radius: 10px;
            margin-top: 10px;
            cursor: pointer;
            font-size: 0.875rem;
            transition: background 0.2s ease;
        }
        .hpgk-btn-secondary:hover {
            background: rgba(255, 255, 255, 0.05);
            color: #f1f5f9;
        }

        /* Toast Notification Styling */
        .hpgk-toast-container {
            position: fixed;
            bottom: 24px;
            right: 24px;
            z-index: 1000010;
            display: flex;
            flex-direction: column;
            gap: 10px;
            max-width: calc(100vw - 32px);
        }
        .hpgk-toast {
            background: linear-gradient(135deg, #1e293b, #0f172a);
            border: 1px solid rgba(234, 179, 8, 0.4);
            color: #f8fafc;
            padding: 14px 20px;
            border-radius: 12px;
            font-size: 0.9rem;
            font-weight: 600;
            box-shadow: 0 10px 25px rgba(0,0,0,0.5);
            display: flex;
            align-items: center;
            gap: 12px;
            animation: hpgkToastSlide 0.3s ease forwards;
        }
        .hpgk-toast.toast-success { border-color: rgba(16, 185, 129, 0.5); }
        .hpgk-toast.toast-error { border-color: rgba(239, 68, 68, 0.5); }
        .hpgk-toast.toast-warning { border-color: rgba(245, 158, 11, 0.5); }
        @keyframes hpgkToastSlide {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
    `;
    document.head.appendChild(styleTag);
}

/**
 * Shows the Login Prompt Countdown Modal when a guest reaches the preview limit
 * @param {boolean} forceOpen - If true, bypasses session dismissal checks
 */
function showBonusCountdownModal(forceOpen = false) {
    injectModalStyles();

    const isDismissed = sessionStorage.getItem('hpgk_bonus_modal_dismissed') === 'true';
    const isAlreadyShown = sessionStorage.getItem('hpgk_bonus_modal_shown') === 'true';

    if (!forceOpen && (isDismissed || isAlreadyShown)) {
        return;
    }

    let backdrop = document.getElementById('hpgk-bonus-modal');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'hpgk-bonus-modal';
        backdrop.className = 'hpgk-modal-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.innerHTML = `
            <div class="hpgk-modal-card">
                <div style="font-size: 2.5rem; margin-bottom: 8px;"><i class="fa-solid fa-unlock-keyhole" style="color: #facc15;"></i></div>
                <h2 style="font-size: 1.4rem; font-weight: 800; color: #fff; margin: 0 0 6px 0;">
                    Unlock All 6,500+ MCQs Free!
                </h2>
                <p style="color: #94a3b8; font-size: 0.9rem; margin: 0; line-height: 1.5;" id="hpgk-bonus-subtext">
                    You have reached the <strong style="color: #facc15;">30 Free Guest Questions</strong> limit. 
                    Log in now with Google to unlock <strong style="color: #facc15;">Unlimited Free MCQs</strong> on ${SiteConfig.brandName} and save your progress!
                </p>
                
                <div class="hpgk-timer-badge" id="hpgk-timer-display">
                    05:00
                </div>

                <button class="hpgk-btn-primary" id="hpgk-bonus-login-btn">
                    <i class="fa-brands fa-google"></i>
                    Log in Free &amp; Continue Practicing
                </button>

                <button class="hpgk-btn-secondary" id="hpgk-bonus-dismiss-btn">
                    I'll think about it later
                </button>
            </div>
        `;
        document.body.appendChild(backdrop);

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) {
                backdrop.classList.remove('active');
                sessionStorage.setItem('hpgk_bonus_modal_dismissed', 'true');
            }
        });

        document.getElementById('hpgk-bonus-login-btn').addEventListener('click', () => {
            backdrop.classList.remove('active');
            if (typeof window.openLoginModal === 'function') {
                window.openLoginModal();
            } else if (typeof window.startGoogleLogin === 'function') {
                window.startGoogleLogin();
            }
        });

        document.getElementById('hpgk-bonus-dismiss-btn').addEventListener('click', () => {
            backdrop.classList.remove('active');
            sessionStorage.setItem('hpgk_bonus_modal_dismissed', 'true');
        });
    }

    sessionStorage.setItem('hpgk_bonus_modal_shown', 'true');
    backdrop.classList.add('active');
    
    if (countdownInterval) clearInterval(countdownInterval);

    function updateTimerUI() {
        if (!window.HPGK_Guard || typeof window.HPGK_Guard.getCountdownState !== 'function') return;

        const state = window.HPGK_Guard.getCountdownState();
        const timerDisplay = document.getElementById('hpgk-timer-display');
        const subtext = document.getElementById('hpgk-bonus-subtext');
        const loginBtn = document.getElementById('hpgk-bonus-login-btn');

        if (!timerDisplay) return;

        if (state.isExpired) {
            timerDisplay.textContent = "00:00";
            timerDisplay.classList.add('expired');
            if (subtext) {
                subtext.innerHTML = `Log in with your Google account to unlock <strong style="color: #facc15;">Unlimited Free MCQs</strong> across all ${SiteConfig.brandName} topics.`;
            }
            if (loginBtn) {
                loginBtn.innerHTML = `
                    <i class="fa-brands fa-google"></i>
                    Log in Free to Unlock All MCQs
                `;
            }
            clearInterval(countdownInterval);
        } else {
            const mins = String(Math.floor(state.remainingSeconds / 60)).padStart(2, '0');
            const secs = String(state.remainingSeconds % 60).padStart(2, '0');
            timerDisplay.textContent = `${mins}:${secs}`;
            timerDisplay.classList.remove('expired');
        }
    }

    updateTimerUI();
    countdownInterval = setInterval(updateTimerUI, 1000);
}

/**
 * Shows the Mock Master Upgrade Modal (Preserved for Mock Tests)
 * @param {number|string} quota - Optional quota message
 */
function showUpgradeModal(quota) {
    injectModalStyles();

    let backdrop = document.getElementById('hpgk-upgrade-modal');
    if (!backdrop) {
        backdrop = document.createElement('div');
        backdrop.id = 'hpgk-upgrade-modal';
        backdrop.className = 'hpgk-modal-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.innerHTML = `
            <div class="hpgk-modal-card" style="max-width: 500px;">
                <div style="font-size: 2.5rem; margin-bottom: 8px;"><i class="fa-solid fa-crown" style="color: #facc15;"></i></div>
                <h2 style="font-size: 1.4rem; font-weight: 800; color: #fff; margin: 0 0 6px 0;">
                    Unlock Mock Master Pass
                </h2>
                <p id="hpgk-upgrade-subtext" style="color: #94a3b8; font-size: 0.9rem; margin: 0 0 16px 0;">
                    Upgrade to an active ${SiteConfig.brandName} Mock Master Pass for unlimited full-length mock tests, Official PYQs, and detailed exam analytics.
                </p>

                <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;">
                    <div style="background: rgba(234, 179, 8, 0.1); border: 1px solid rgba(234, 179, 8, 0.3); padding: 14px; border-radius: 12px; text-align: left; display: flex; justify-content: space-between; align-items: center;">
                        <div>
                            <div style="font-weight: 700; color: #fff;">Mock Master Pass</div>
                            <div style="font-size: 0.8rem; color: #94a3b8;">All Full-Length Mock Exams &amp; Official PYQs</div>
                        </div>
                        <div style="font-weight: 800; font-size: 1.2rem; color: #facc15;">&#8377;89<span style="font-size: 0.75rem; color: #94a3b8;">/mo</span></div>
                    </div>
                </div>

                <button class="hpgk-btn-primary" onclick="window.location.href='${SiteConfig.url(SiteConfig.routes.upgrade)}'">
                    View Mock Master Pass Options
                </button>
                <button class="hpgk-btn-secondary" onclick="document.getElementById('hpgk-upgrade-modal').classList.remove('active')">
                    Close
                </button>
            </div>
        `;
        document.body.appendChild(backdrop);

        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) {
                backdrop.classList.remove('active');
            }
        });
    }

    const subtext = document.getElementById('hpgk-upgrade-subtext');
    if (subtext && quota) {
        subtext.textContent = `You've used your free preview (${quota}). Upgrade to an active ${SiteConfig.brandName} Mock Master Pass for unlimited full-length mock tests, Official PYQs, and detailed exam analytics.`;
    }

    backdrop.classList.add('active');
}

/**
 * Displays a lightweight floating toast notification
 * @param {string} message - Toast content to render
 * @param {'info'|'success'|'error'|'warning'} [type='info'] - Visual variant
 */
function showToast(message, type = 'info') {
    injectModalStyles();

    let container = document.getElementById('hpgk-toast-container');
    if (!container) {
        container = document.createElement('div');
        container.id = 'hpgk-toast-container';
        container.className = 'hpgk-toast-container';
        document.body.appendChild(container);
    }

    const iconMap = {
        success: '<i class="fa-solid fa-circle-check" style="color:#10b981;"></i>',
        error: '<i class="fa-solid fa-circle-exclamation" style="color:#ef4444;"></i>',
        warning: '<i class="fa-solid fa-triangle-exclamation" style="color:#f59e0b;"></i>',
        info: '<i class="fa-solid fa-circle-info" style="color:#facc15;"></i>'
    };

    const toast = document.createElement('div');
    toast.className = `hpgk-toast toast-${type}`;
    toast.innerHTML = iconMap[type] || iconMap.info;
    const span = document.createElement('span');
    span.textContent = message;
    toast.appendChild(span);
    container.appendChild(toast);

    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        toast.style.transition = 'all 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 4000);
}

// Attach renderer and utility methods to window.HPGK_Layout (and window.HimCrack.layout)
window.HPGK_Layout.showBonusCountdownModal = showBonusCountdownModal;
window.HPGK_Layout.showUpgradeModal = showUpgradeModal;
window.HPGK_Layout.showToast = showToast;
window.HPGK_Layout.openSideMenu = window.openSideMenu;
window.HPGK_Layout.closeSideMenu = window.closeSideMenu;
window.HPGK_Layout.toggleMobileMenu = window.toggleMobileMenu;
window.HPGK_Layout.renderHeader = renderHeader;
window.HPGK_Layout.renderFooter = renderFooter;
window.HPGK_Layout.toggleTheme = toggleTheme;
window.HPGK_Layout.getBrandConfig = () => SiteConfig;
window.HPGK_Layout.updatePageTitle = (pageTitle) => {
    document.title = pageTitle
        ? `${pageTitle} | ${SiteConfig.brandName}`
        : `${SiteConfig.brandName} — ${SiteConfig.slogan}`;
};

// Initialize everything when the DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    initBackToTop();
    initLoginModal(); 
    initMobileMenu(); 
    initThemeState(); 
    initFirebase(); 
});

// Capture referral code on any landing page (so ?ref= isn't lost before visiting dashboard)
try {
    const refParam = new URLSearchParams(window.location.search).get('ref');
    if (refParam && refParam.trim()) {
        localStorage.setItem('hpgk_pending_ref', refParam.trim());
    }
} catch (e) {}

// Global Escape key handler for modals & drawer
document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (typeof window.closeLoginModal === 'function') window.closeLoginModal();
    if (typeof window.closeSideMenu === 'function') window.closeSideMenu();
    const bonusModal = document.getElementById('hpgk-bonus-modal');
    if (bonusModal) bonusModal.classList.remove('active');
    const upgradeModal = document.getElementById('hpgk-upgrade-modal');
    if (upgradeModal) upgradeModal.classList.remove('active');
    if (countdownInterval) { clearInterval(countdownInterval); countdownInterval = null; }
});
// Global Ctrl+U / Cmd+U shortcut lock (view-source deterrent only)
document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && (e.key || '').toLowerCase() === 'u') {
        e.preventDefault();
    }
});


// =========================================================================
// CENTRALIZED SUB-TOPIC AUTO-RESUME & READING PROGRESS BAR
// Guarded: runs ONLY on pages containing .fact-row one-liners.
// Zero extra files, zero HTML edits needed for 50+ sub-topic pages.
// =========================================================================
(function initSubtopicReadingProgress() {
    function run() {
        var rows = document.querySelectorAll('.fact-row');
        if (!rows || !rows.length) return;

        var total = rows.length;
        var keyPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
        var storageKey = 'hc_ol_prog_' + keyPath;

        function readState() {
            try {
                var raw = localStorage.getItem(storageKey);
                if (!raw) return { last: 0, max: 0 };
                var parsed = JSON.parse(raw);
                return {
                    last: Math.max(0, Math.min(total, parseInt(parsed.last, 10) || 0)),
                    max: Math.max(0, Math.min(total, parseInt(parsed.max, 10) || 0))
                };
            } catch (e) {
                return { last: 0, max: 0 };
            }
        }

        function writeState(lastNum, maxNum) {
            try {
                localStorage.setItem(storageKey, JSON.stringify({
                    last: lastNum,
                    max: maxNum,
                    total: total,
                    t: Date.now()
                }));
            } catch (e) {}
        }

        function getRowNum(row, fallbackIdx) {
            var numEl = row.querySelector('.fact-num');
            var n = numEl ? parseInt(numEl.textContent, 10) : NaN;
            return isNaN(n) ? (fallbackIdx + 1) : n;
        }

        var rowByNum = {};
        for (var i = 0; i < rows.length; i++) {
            rowByNum[getRowNum(rows[i], i)] = rows[i];
        }

        var state = readState();
        var savedLast = state.last;
        var maxSeen = state.max;

        // Slim top progress bar
        var bar = document.createElement('div');
        bar.className = 'ol-progress-bar';
        bar.setAttribute('aria-hidden', 'true');
        var fill = document.createElement('div');
        fill.className = 'ol-progress-fill';
        bar.appendChild(fill);
        document.body.appendChild(bar);

        var scrollRaf = null;
        function updateLiveScrollBar() {
            scrollRaf = null;
            var docEl = document.documentElement;
            var scrollTop = window.scrollY || window.pageYOffset || docEl.scrollTop || 0;
            var maxScroll = Math.max(1, (docEl.scrollHeight || 0) - window.innerHeight);
            var ratio = Math.max(0, Math.min(1, scrollTop / maxScroll));
            fill.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
        }
        function requestBarSync() {
            if (scrollRaf === null) scrollRaf = requestAnimationFrame(updateLiveScrollBar);
        }
        window.addEventListener('scroll', requestBarSync, { passive: true });
        window.addEventListener('resize', requestBarSync, { passive: true });
        updateLiveScrollBar();

        // Floating Resume pill (only if returning user stopped between #5 and total-1)
        if (savedLast >= 5 && savedLast < total && rowByNum[savedLast]) {
            var pct = Math.round((Math.max(maxSeen, savedLast) / total) * 100);
            var pill = document.createElement('div');
            pill.className = 'ol-resume-pill';
            pill.setAttribute('role', 'status');

            var goBtn = document.createElement('button');
            goBtn.type = 'button';
            goBtn.className = 'ol-resume-go';
            goBtn.innerHTML = '<span>Resume from #' + savedLast + ' &rarr;</span><span class="ol-resume-meta">' + Math.max(maxSeen, savedLast) + '/' + total + ' &middot; ' + pct + '%</span>';

            var closeBtn = document.createElement('button');
            closeBtn.type = 'button';
            closeBtn.className = 'ol-resume-close';
            closeBtn.setAttribute('aria-label', 'Dismiss resume prompt');
            closeBtn.innerHTML = '&times;';

            pill.appendChild(goBtn);
            pill.appendChild(closeBtn);
            document.body.appendChild(pill);

            requestAnimationFrame(function() {
                setTimeout(function() { pill.classList.add('is-visible'); }, 300);
            });

            goBtn.addEventListener('click', function() {
                var target = rowByNum[savedLast];
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    target.classList.add('ol-resume-focus');
                    setTimeout(function() { target.classList.remove('ol-resume-focus'); }, 2600);
                }
                pill.classList.remove('is-visible');
                setTimeout(function() { if (pill.parentNode) pill.parentNode.removeChild(pill); }, 300);
            });

            closeBtn.addEventListener('click', function() {
                pill.classList.remove('is-visible');
                setTimeout(function() { if (pill.parentNode) pill.parentNode.removeChild(pill); }, 300);
            });
        }

        // Track reading position smoothly via IntersectionObserver
        var saveTimer = null;
        var pendingLast = savedLast;
        function scheduleSave(num) {
            if (!num || num < 1) return;
            pendingLast = num;
            if (num > maxSeen) maxSeen = num;
            if (saveTimer) clearTimeout(saveTimer);
            saveTimer = setTimeout(function() {
                writeState(pendingLast, maxSeen);
            }, 350);
        }

        if ('IntersectionObserver' in window) {
            var io = new IntersectionObserver(function(entries) {
                var highestInView = 0;
                for (var j = 0; j < entries.length; j++) {
                    if (entries[j].isIntersecting) {
                        var idx = Array.prototype.indexOf.call(rows, entries[j].target);
                        var n = getRowNum(entries[j].target, idx);
                        if (n > highestInView) highestInView = n;
                    }
                }
                if (highestInView > 0) scheduleSave(highestInView);
            }, { rootMargin: '-15% 0px -35% 0px', threshold: 0.1 });

            for (var k = 0; k < rows.length; k++) {
                io.observe(rows[k]);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

// =========================================================================
// TRIAL: SUB-TOPIC BOOKMARK STARS (1-block removable)
// Guarded: runs ONLY on pages containing .fact-row one-liners.
// =========================================================================
(function initSubtopicBookmarks() {
    function run() {
        var rows = document.querySelectorAll('.fact-row');
        if (!rows || !rows.length) return;

        var keyPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
        var bmKey = 'hc_ol_bm_' + keyPath;

        function loadSet() {
            try {
                var arr = JSON.parse(localStorage.getItem(bmKey) || '[]');
                return Array.isArray(arr) ? arr.map(Number).filter(function(n) { return n > 0; }) : [];
            } catch (e) { return []; }
        }
        function saveSet(arr) {
            try { localStorage.setItem(bmKey, JSON.stringify(arr)); } catch (e) {}
        }

        var saved = loadSet();
        var savedMap = {};
        for (var s = 0; s < saved.length; s++) savedMap[saved[s]] = true;

        var savedPill = null;
        var strip = document.querySelector('.oneliner-parts-strip');
        var filterActive = false;
        var preFilterScrollY = 0;

        function toggleSavedFilter(scrollFirstOnOpen) {
            if (!filterActive) {
                preFilterScrollY = window.scrollY || window.pageYOffset || 0;
                filterActive = true;
            } else {
                filterActive = false;
            }
            document.body.classList.toggle('ol-filter-saved', filterActive);
            if (savedPill) savedPill.classList.toggle('is-active', filterActive);
            updatePartVisibility();
            refreshPill();
            if (filterActive) {
                if (scrollFirstOnOpen) {
                    var firstSaved = document.querySelector('.fact-row.is-bookmarked');
                    if (firstSaved) firstSaved.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }
            } else {
                requestAnimationFrame(function() {
                    window.scrollTo({ top: preFilterScrollY, behavior: 'smooth' });
                });
            }
        }

        function updatePartVisibility() {
            var cards = document.querySelectorAll('.oneliner-part-card, .section-card');
            for (var c = 0; c < cards.length; c++) {
                cards[c].classList.toggle('has-saved', !!cards[c].querySelector('.fact-row.is-bookmarked'));
            }
            var lists = document.querySelectorAll('.facts-list');
            for (var l = 0; l < lists.length; l++) {
                var has = !!lists[l].querySelector('.fact-row.is-bookmarked');
                lists[l].classList.toggle('has-saved', has);
                var prev = lists[l].previousElementSibling;
                if (prev && prev.classList.contains('ol-block-head')) {
                    prev.classList.toggle('has-saved', has);
                }
            }
        }

        function refreshPill() {
            var count = Object.keys(savedMap).length;
            if (!savedPill && strip) {
                savedPill = document.createElement('button');
                savedPill.type = 'button';
                savedPill.className = 'jump-pill ol-saved-pill';
                strip.appendChild(savedPill);
                savedPill.addEventListener('click', function() {
                    toggleSavedFilter(true);
                });
            }
            if (savedPill) {
                if (count > 0) {
                    savedPill.style.display = '';
                    savedPill.textContent = filterActive ? ('★ Show All (' + count + ' saved)') : ('★ Saved (' + count + ')');
                } else {
                    savedPill.style.display = 'none';
                    if (filterActive) {
                        filterActive = false;
                        document.body.classList.remove('ol-filter-saved');
                        savedPill.classList.remove('is-active');
                    }
                }
            }
            updatePartVisibility();
            syncFab(count, false);
        }

        var fab = document.createElement('button');
        fab.type = 'button';
        fab.className = 'ol-saved-fab';
        fab.setAttribute('aria-label', 'Filter bookmarked one-liners');
        document.body.appendChild(fab);

        function isScrolledPastJump() {
            var qj = document.querySelector('.quick-jump-wrap');
            if (qj) {
                var r = qj.getBoundingClientRect();
                return r.bottom < 0;
            }
            return (window.scrollY || window.pageYOffset || 0) > 360;
        }

        function syncFab(count, pulse) {
            if (typeof count !== 'number') count = Object.keys(savedMap).length;
            fab.classList.toggle('is-active', filterActive);
            if (count > 0) {
                fab.textContent = filterActive ? ('★ Show All (' + count + ')') : ('★ ' + count + ' Saved');
                var show = filterActive || isScrolledPastJump();
                fab.classList.toggle('is-visible', show);
                if (pulse && show) {
                    fab.classList.remove('is-pulse');
                    void fab.offsetWidth;
                    fab.classList.add('is-pulse');
                }
            } else {
                fab.classList.remove('is-visible');
            }
        }

        fab.addEventListener('click', function() {
            toggleSavedFilter(true);
        });

        window.addEventListener('scroll', function() { syncFab(Object.keys(savedMap).length, false); }, { passive: true });
        window.addEventListener('resize', function() { syncFab(Object.keys(savedMap).length, false); }, { passive: true });

        for (var i = 0; i < rows.length; i++) {
            (function(row, idx) {
                if (row.querySelector('.ol-star-btn')) return;
                var numEl = row.querySelector('.fact-num');
                var num = numEl ? parseInt(numEl.textContent, 10) : (idx + 1);
                if (isNaN(num)) num = idx + 1;

                var btn = document.createElement('button');
                btn.type = 'button';
                btn.className = 'ol-star-btn';
                btn.setAttribute('aria-label', 'Bookmark fact #' + num);

                function syncBtn() {
                    var on = !!savedMap[num];
                    btn.classList.toggle('is-saved', on);
                    btn.setAttribute('aria-pressed', on ? 'true' : 'false');
                    btn.innerHTML = on ? '&#9733;' : '&#9734;';
                    row.classList.toggle('is-bookmarked', on);
                }

                btn.addEventListener('click', function(e) {
                    e.stopPropagation();
                    if (savedMap[num]) {
                        delete savedMap[num];
                    } else {
                        savedMap[num] = true;
                    }
                    var list = Object.keys(savedMap).map(Number).sort(function(a, b) { return a - b; });
                    saveSet(list);
                    syncBtn();
                    refreshPill();
                    syncFab(list.length, true);
                });

                syncBtn();
                row.appendChild(btn);
            })(rows[i], i);
        }

        refreshPill();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', run);
    } else {
        run();
    }
})();

// =========================================================================
// CENTRALIZED: AUTO-SCROLL ACTIVE CHAPTER PILL INTO VIEW ON PAGE LOAD
// Guarded: runs ONLY on pages with .chapter-rail and .ch-pill.active.
// Also dispatches 'scroll' so the 2px hairpin thumb syncs immediately.
// =========================================================================
(function initActiveChapterPillScroll() {
    function centerActive() {
        var rail = document.querySelector('.chapter-rail');
        if (!rail) return;
        var active = rail.querySelector('.ch-pill.active, .ch-pill[aria-current="page"]');
        if (!active) return;
        var max = rail.scrollWidth - rail.clientWidth;
        if (max <= 2) return;
        var railRect = rail.getBoundingClientRect();
        var activeRect = active.getBoundingClientRect();
        var delta = (activeRect.left + (activeRect.width / 2)) - (railRect.left + (railRect.width / 2));
        var target = Math.max(0, Math.min(max, rail.scrollLeft + delta));
        var prevBehavior = rail.style.scrollBehavior;
        rail.style.scrollBehavior = 'auto';
        rail.scrollLeft = target;
        rail.style.scrollBehavior = prevBehavior;
        try { rail.dispatchEvent(new Event('scroll')); } catch (e) {}
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', function() {
            centerActive();
            setTimeout(centerActive, 180);
        });
    } else {
        centerActive();
        setTimeout(centerActive, 180);
    }
    window.addEventListener('load', centerActive);
})();
