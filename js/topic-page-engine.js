/**
 * --------------------------------------------------------------------------
 * HPGK SHARED TOPIC MCQ PAGE ENGINE
 * Auto-injects shared styles, renders the interactive MCQ toolbar,
 * stats dashboard, help modal, header/footer, and sets up free-with-login access.
 * --------------------------------------------------------------------------
 */

(function() {
    // 1. AUTO-INJECT SHARED TOPIC PAGE CSS IMMEDIATELY IN <HEAD>
    function ensureTopicStyles() {
        if (document.getElementById('hpgk-topic-page-inline-css')) return;
        const styleEl = document.createElement('style');
        styleEl.id = 'hpgk-topic-page-inline-css';
        styleEl.textContent = `
            :root {
                --site-width: 1100px;
                --primary: #2563eb;
                --primary-hover: #1d4ed8;
                --primary-light: rgba(37, 99, 235, 0.1);
                --primary-dark: #1e3a8a;
                --accent: #ea580c;

                --bg-gradient: linear-gradient(135deg, #eff6ff 0%, #dbeafe 50%, #f3e8ff 100%);
                --card-bg: rgba(255, 255, 255, 0.85);
                --card-border: rgba(148, 163, 184, 0.4);
                --glass-shadow: 0 8px 32px 0 rgba(31, 38, 135, 0.07);
                --tooltip-bg: #ffffff;

                --text-main: #0f172a;
                --text-body: #334155;
                --text-sec: #475569;
                --input-bg: rgba(255, 255, 255, 0.4);
                --correct-bg: rgba(220, 252, 231, 0.9);
                --correct-border: #22c55e;
                --correct-text: #14532d;
                --wrong-bg: rgba(254, 226, 226, 0.9);
                --wrong-border: #ef4444;
                --wrong-text: #7f1d1d;

                --radius-md: 8px;
                --radius-lg: 12px;
                --radius-xl: 16px;
            }

            [data-theme="dark"] {
                --primary: #60a5fa;
                --primary-hover: #93c5fd;
                --primary-light: rgba(96, 165, 250, 0.15);
                --primary-dark: #bfdbfe;
                --accent: #fbbf24;

                --bg-gradient: linear-gradient(135deg, #0f172a 0%, #1e1b4b 50%, #020617 100%);
                --card-bg: rgba(30, 41, 59, 0.7);
                --card-border: rgba(255, 255, 255, 0.08);
                --glass-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.3);
                --tooltip-bg: #1e293b;

                --text-main: #f8fafc;
                --text-body: #cbd5e1;
                --text-sec: #94a3b8;
                --input-bg: rgba(0, 0, 0, 0.2);
                --correct-bg: rgba(6, 78, 59, 0.9);
                --correct-border: #059669;
                --correct-text: #6ee7b7;
                --wrong-bg: rgba(127, 29, 29, 0.9);
                --wrong-border: #dc2626;
                --wrong-text: #fca5a5;
            }

            html, body { -webkit-overflow-scrolling: touch; }

            .glass-panel,
            .seo-card,
            .faq-static-card,
            .quiz-card,
            .indicator-card,
            .related-modules-box {
                transform: translateZ(0);
                -webkit-transform: translateZ(0);
                will-change: transform;
                -webkit-backface-visibility: hidden;
                backface-visibility: hidden;
                -webkit-transform-style: preserve-3d;
                transform-style: preserve-3d;
                isolation: isolate;
            }

            body {
                background: var(--bg-gradient);
                color: var(--text-body);
                font-family: 'Inter', 'Noto Sans Devanagari', sans-serif;
                min-height: 100vh;
                display: flex;
                flex-direction: column;
            }

            .font-sans { font-family: 'Inter', sans-serif; }
            .font-heading { font-family: 'Poppins', sans-serif; }
            h1, h2, h3, h4 { font-family: 'Inter', sans-serif !important; color: var(--text-main); }

            .glass-panel {
                background: var(--card-bg);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--card-border);
                box-shadow: var(--glass-shadow);
            }

            main { flex: 1; width: 100%; padding: 8px 0 15px 0 !important; box-sizing: border-box; }

            .top-meta-bar {
                display: flex; justify-content: space-between; align-items: center;
                width: 100%; max-width: var(--site-width); margin: 0 auto 8px auto;
                padding: 0 15px; flex-wrap: nowrap; gap: 10px; box-sizing: border-box;
            }
            .top-meta-right { display: flex; align-items: center; gap: 8px; }

            .page-header-top, .main-layout, .seo-content-wrapper, .faq-section-wrapper {
                width: 100%; max-width: var(--site-width); margin: 0 auto; padding: 0 15px; box-sizing: border-box;
            }

            .page-header-top { margin-bottom: 18px; }

            .hero-glass-section {
                background: var(--card-bg);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--card-border);
                box-shadow: var(--glass-shadow);
                border-radius: var(--radius-xl);
                padding: 22px 20px;
                text-align: center;
                transform: translateZ(0);
                -webkit-transform: translateZ(0);
            }

            .hero-desc {
                margin: 0 auto;
                text-align: center;
                max-width: 800px;
                font-size: 13.5px !important;
                line-height: 1.5;
                color: var(--text-sec);
                font-weight: 500;
            }
            .hero-desc span.hi-desc {
                font-family: 'Noto Sans Devanagari', sans-serif;
                font-size: 0.82rem;
                color: var(--text-sec);
                display: block;
                margin-top: 3px;
            }
            [data-theme="dark"] .hero-desc span.hi-desc { color: #e2e8f0; }

            .section-separator {
                height: 1px; background: linear-gradient(90deg, transparent, var(--card-border), transparent);
                margin: 25px auto; width: 100%; max-width: var(--site-width);
            }

            @media (max-width: 480px) {
                .top-meta-bar, .page-header-top, .main-layout, .seo-content-wrapper, .faq-section-wrapper {
                    padding: 0 12px !important;
                }
                .page-header-top { margin-bottom: 20px; }
            }

            .breadcrumb-nav { margin: 0; flex-shrink: 1; display: flex; align-items: center; height: 20px; overflow-x: auto; scrollbar-width: none; }
            .breadcrumb-nav::-webkit-scrollbar { display: none; }

            .breadcrumb-list {
                list-style: none; padding: 0 8px; margin: 0; display: flex; flex-wrap: nowrap;
                align-items: center; gap: 4px; background: rgba(255, 255, 255, 0.35); border-radius: 10px;
                border: 1px solid var(--card-border); backdrop-filter: blur(8px);
                box-shadow: 0 1px 2px rgba(0,0,0,0.05); height: 100%; box-sizing: border-box;
            }
            [data-theme="dark"] .breadcrumb-list { background: rgba(30, 41, 59, 0.4); box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
            .breadcrumb-item { font-size: 0.58rem; font-weight: 600; color: var(--text-sec); display: flex; align-items: center; white-space: nowrap; height: 100%; }
            .breadcrumb-item a { color: var(--text-sec); text-decoration: none; transition: color 0.2s; display: flex; align-items: center; gap: 4px; }
            .breadcrumb-item a:hover { color: var(--primary); }
            .breadcrumb-item.active { color: var(--primary); pointer-events: none; }
            .breadcrumb-separator { font-size: 0.52rem; color: var(--text-sec); opacity: 0.6; margin: 0 2px; }

            .hero-badge {
                display: none !important;
            }

            .print-btn {
                display: inline-flex; align-items: center; gap: 5px; height: 20px;
                background: var(--card-bg); color: var(--text-sec); border: 1px solid var(--card-border);
                padding: 0 8px; border-radius: 10px; font-size: 0.58rem; font-weight: 700;
                cursor: pointer; transition: all 0.2s ease; box-sizing: border-box; white-space: nowrap;
            }
            .print-btn:hover { color: var(--primary); border-color: var(--primary); background: var(--primary-light); }

            .hero-title {
                margin: 0 0 8px 0; letter-spacing: -0.5px; background: linear-gradient(135deg, var(--text-main) 0%, var(--primary) 100%);
                -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
                color: var(--primary); font-size: 28px !important; font-weight: 800; line-height: 1.2;
            }

            .hero-interlinks {
                display: inline-flex; align-items: center; justify-content: center; flex-wrap: wrap; gap: 8px;
                margin-top: 15px; padding: 10px 20px; background: var(--card-bg); border: 1px solid var(--card-border);
                border-radius: 30px; box-shadow: 0 4px 15px rgba(0,0,0,0.05);
            }
            [data-theme="dark"] .hero-interlinks { background: #1e293b; border-color: #334155; box-shadow: 0 4px 15px rgba(0,0,0,0.2); }
            .hero-interlinks .interlink-label { font-size: 0.8rem; font-weight: 800; color: var(--text-sec); text-transform: uppercase; letter-spacing: 0.5px; }
            .hero-interlinks .interlink-label i { color: var(--primary); margin-right: 4px; }
            .hero-interlinks a { font-size: 0.9rem; font-weight: 700; color: #2563eb; text-decoration: none; transition: all 0.2s ease; }
            .hero-interlinks a:hover { color: #1d4ed8; text-decoration: underline; }
            [data-theme="dark"] .hero-interlinks a { color: #60a5fa; }
            [data-theme="dark"] .hero-interlinks a:hover { color: #93c5fd; }
            .hero-interlinks .dot { color: var(--text-sec); font-size: 0.8rem; opacity: 0.6; }

            /* MOBILE-ONLY JUMP TO MCQ QUIZ CTA */
            .mobile-jump-quiz-wrap {
                display: none;
                margin-top: 14px;
                width: 100%;
                justify-content: center;
            }
            .mobile-jump-quiz-btn {
                background: linear-gradient(135deg, var(--primary) 0%, var(--primary-dark) 100%);
                color: #ffffff !important;
                border: none;
                border-radius: 999px;
                padding: 9px 18px;
                font-size: 0.8rem;
                font-weight: 800;
                letter-spacing: 0.2px;
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 8px;
                cursor: pointer;
                box-shadow: 0 4px 14px rgba(37, 99, 235, 0.28);
                transition: transform 0.18s ease, box-shadow 0.18s ease;
                font-family: 'Inter', sans-serif;
            }
            .mobile-jump-quiz-btn:active {
                transform: scale(0.97);
            }
            @media (max-width: 899px) {
                .mobile-jump-quiz-wrap {
                    display: flex;
                }
            }

            /* ACCENT TOOLS STRIP */
            .tools-strip {
                margin-top: 20px; background: rgba(20, 184, 166, 0.08); border: 1px solid rgba(20, 184, 166, 0.3);
                border-radius: var(--radius-lg); padding: 8px 14px; display: flex; align-items: center; justify-content: space-between; gap: 20px; flex-wrap: wrap;
                width: 100%; transition: all 0.3s ease; box-sizing: border-box;
            }
            @media (max-width: 480px) {
                .top-meta-bar, .page-header-top, .main-layout, .seo-content-wrapper, .faq-section-wrapper {
                    padding: 0 12px !important;
                }
                .page-header-top { margin-bottom: 20px; }
                .seo-content-wrapper, .faq-section-wrapper {
                    padding: 14px 12px !important;
                }
            }
            .tools-strip:hover { border-color: #0f766e; box-shadow: 0 4px 12px rgba(20, 184, 166, 0.15); }
            .tools-strip-left { display: flex; align-items: center; gap: 12px; flex: 1 1 auto; min-width: 260px; }
            .tools-strip-title { font-weight: 800; color: var(--text-main); font-size: 0.95rem; text-align: left; font-family: 'Inter', sans-serif; }
            .tools-strip-desc { font-size: 0.75rem; color: var(--text-sec); margin-top: 2px; text-align: left; font-weight: 500; }
            .tools-strip-btn-group { display: flex; gap: 8px; align-items: center; flex-wrap: wrap; justify-content: flex-end; }

            .tools-strip-btn {
                background: #0f766e; color: white !important; padding: 5px 12px; border-radius: 6px;
                font-size: 12px; font-weight: 700; text-decoration: none; display: flex; align-items: center; gap: 5px;
                transition: all 0.2s; white-space: nowrap; letter-spacing: 0.2px;
            }
            .tools-strip-btn:hover { background: #115e59; }
            [data-theme="dark"] .tools-strip-btn { background: #0d9488; }
            [data-theme="dark"] .tools-strip-btn:hover { background: #0f766e; }

            .tools-strip-btn.outline {
                background: transparent; color: #0f766e !important; border: 1px solid #0f766e;
            }
            .tools-strip-btn.outline:hover { background: rgba(15, 118, 110, 0.1); color: #115e59 !important; }
            [data-theme="dark"] .tools-strip-btn.outline { color: #5eead4 !important; border-color: #5eead4; }
            [data-theme="dark"] .tools-strip-btn.outline:hover { background: rgba(94, 234, 212, 0.15); color: #5eead4 !important; }

            /* KEY INDICATORS STRIP */
            .key-indicators-grid {
                display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 6px; margin-top: 14px; width: 100%;
            }
            @media (min-width: 900px) { .key-indicators-grid { grid-template-columns: repeat(6, minmax(0, 1fr)); gap: 8px; margin-top: 16px; } }

            .indicator-card {
                background: var(--card-bg); border: 1px solid var(--card-border); border-radius: var(--radius-lg);
                padding: 8px 10px; display: flex; align-items: center; gap: 8px; box-shadow: 0 2px 6px rgba(0,0,0,0.02);
                min-width: 0; overflow: hidden; box-sizing: border-box;
            }
            .indicator-icon {
                width: 32px; height: 32px; border-radius: 8px; background: var(--primary-light); color: var(--primary);
                display: flex; align-items: center; justify-content: center; font-size: 0.95rem; flex-shrink: 0;
            }
            [data-theme="dark"] .indicator-icon { color: #60a5fa; background: rgba(96, 165, 250, 0.15); }
            .indicator-content { text-align: left; min-width: 0; flex: 1; }
            .indicator-value { font-size: 0.95rem; font-weight: 800; color: var(--primary-dark); line-height: 1.1; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
            [data-theme="dark"] .indicator-value { color: #60a5fa; }
            .indicator-label { font-size: 0.65rem; font-weight: 600; color: var(--text-sec); margin-top: 2px; line-height: 1.15; }

            .section-heading-divider {
                display: flex; align-items: center; justify-content: center;
                margin: 30px 0 20px 0; position: relative; text-align: center; width: 100%;
            }
            .section-heading-divider::before {
                content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px;
                background: linear-gradient(90deg, transparent, var(--primary), transparent); opacity: 0.3; z-index: 1;
            }
            .divider-tag-lead { white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
            .divider-tag {
                position: relative; z-index: 2; background: var(--card-bg); border: 1px solid var(--primary);
                color: var(--primary-dark); padding: 6px 18px; border-radius: 20px; font-size: 0.8rem;
                font-weight: 800; letter-spacing: 0.4px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.08);
                display: inline-flex; align-items: center; gap: 8px; max-width: 92%; box-sizing: border-box;
            }
            .divider-tag i { flex-shrink: 0; }
            [data-theme="dark"] .divider-tag { color: #60a5fa; background: #1e293b; border-color: #3b82f6; }

            .main-layout { display: flex; flex-direction: column; gap: 20px; }
            @media (min-width: 900px) {
                .main-layout { flex-direction: row; align-items: flex-start; }
                .intro-column, .quiz-widget-wrapper { flex: 1; width: 50%; box-sizing: border-box; }
            }

            .intro-grid { display: grid; gap: 12px; text-align: left; }
            .intro-card { background: var(--input-bg); border: 1px solid var(--card-border); border-radius: var(--radius-lg); padding: 15px; box-shadow: var(--shadow-sm); box-sizing: border-box; width: 100%; }
            .intro-card h2 { font-size: 0.94rem; line-height: 1.35; color: var(--primary); margin: 0 0 8px 0; display: flex; align-items: center; gap: 6px; font-weight: 700; justify-content: center; flex-wrap: wrap; text-align: center; }
            .intro-card p { font-size: 0.85rem; color: var(--text-body); margin: 0; line-height: 1.5; }
            .intro-list { margin: 8px 0 0 0; padding-left: 18px; font-size: 0.82rem; color: var(--text-body); line-height: 1.48; font-weight: 500; }
            .intro-list li { margin-bottom: 6px; }

            .quiz-card { border-radius: var(--radius-xl); display: flex; flex-direction: column; overflow: hidden; height: auto; min-height: 480px; background: var(--card-bg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid var(--card-border); box-shadow: var(--glass-shadow); position: sticky; top: 80px; box-sizing: border-box; width: 100%; }
            .quick-start-ribbon { background: var(--primary); color: #fff; border: none; padding: 12px; font-size: 0.95rem; font-weight: 700; cursor: pointer; display: flex; justify-content: center; align-items: center; gap: 8px; transition: background 0.2s; width: 100%; flex-shrink: 0; min-height: 45px; box-sizing: border-box; }
            .quick-start-ribbon:hover { background: var(--primary-dark); }

            .widget-header {
                padding: 12px 10px; border-bottom: none; display: flex; justify-content: center; align-items: center;
                flex-wrap: nowrap; overflow-x: auto; scrollbar-width: none; background: transparent !important;
            }
            .widget-header::-webkit-scrollbar { display: none; }

            .text-controls {
                display: flex; flex-wrap: nowrap; gap: 5px; justify-content: center; align-items: center;
                overflow-x: auto; scrollbar-width: none; width: 100%; padding: 2px 0;
            }
            .text-controls::-webkit-scrollbar { display: none; }

            .icon-btn, .text-btn, .text-controls label {
                background: #ffffff !important; border: none !important; color: var(--text-sec); width: 32px !important; height: 32px !important;
                border-radius: 8px !important; cursor: pointer !important; font-size: 13.6px !important; display: flex !important;
                align-items: center !important; justify-content: center !important; transition: all 0.2s cubic-bezier(0.4, 0, 0.2, 1) !important;
                margin: 0 !important; padding: 0 !important; flex-shrink: 0 !important;
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.05), 0 1px 3px rgba(0, 0, 0, 0.02) !important;
            }

            .icon-btn:hover, .text-btn:hover, .text-controls label:hover {
                color: var(--primary) !important; transform: translateY(-2px) !important;
                box-shadow: 0 6px 15px rgba(37, 99, 235, 0.15) !important;
            }

            .icon-btn.active, .icon-btn:active, .text-btn:active, .text-controls label:active {
                color: var(--primary) !important; background: var(--input-bg) !important;
                transform: translateY(1px) !important; box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05) !important;
            }

            [data-theme="dark"] .icon-btn, [data-theme="dark"] .text-btn, [data-theme="dark"] .text-controls label {
                background: rgba(30, 41, 59, 0.9) !important; color: var(--text-body);
                box-shadow: 0 4px 10px rgba(0, 0, 0, 0.3) !important;
            }

            [data-theme="dark"] .icon-btn:hover, [data-theme="dark"] .text-btn:hover, [data-theme="dark"] .text-controls label:hover {
                color: var(--primary) !important; background: #1e293b !important;
                box-shadow: 0 6px 15px rgba(96, 165, 250, 0.2) !important;
            }

            [data-theme="dark"] .icon-btn.active, [data-theme="dark"] .icon-btn:active, [data-theme="dark"] .text-btn:active, [data-theme="dark"] .text-controls label:active {
                background: rgba(0,0,0,0.3) !important; box-shadow: inset 0 2px 4px rgba(0,0,0,0.2) !important;
            }

            .v-divider { width: 1px; height: 16px; background: var(--card-border); margin: 0 2px; border-radius: 2px; flex-shrink: 0; }

            .quiz-mcq-container {
                display: flex; flex-direction: column; flex: 1; overflow: hidden; margin: 10px 15px 15px 15px;
                border: 1px solid rgba(37, 99, 235, 0.25); border-radius: var(--radius-lg); background: var(--input-bg);
                box-shadow: inset 0 2px 8px rgba(0, 0, 0, 0.03); box-sizing: border-box;
            }
            [data-theme="dark"] .quiz-mcq-container { border-color: rgba(96, 165, 250, 0.25); }

            .stats-dashboard {
                display: flex; flex-wrap: nowrap; background: rgba(0,0,0,0.03);
                border-bottom: 1px solid var(--card-border); align-items: center; width: 100%; box-sizing: border-box;
            }
            [data-theme="dark"] .stats-dashboard { background: rgba(255,255,255,0.02); }

            .stat-item {
                flex: 1; padding: 8px 4px; text-align: center; border-right: 1px solid var(--card-border);
                display: flex; flex-direction: row; justify-content: center; align-items: baseline; gap: 6px;
            }
            .stat-item:last-child { border-right: none; }

            .stat-label { font-size: 10.4px !important; text-transform: uppercase; color: var(--text-sec); font-weight: 700; margin: 0; }
            .stat-value { font-size: 10.4px !important; font-weight: 800; color: var(--text-main); line-height: 1; }

            .stat-value.green { color: var(--correct-border); }
            .stat-value.red { color: var(--wrong-border); }
            .stat-value.accent { color: var(--accent); }

            .quiz-content { flex: 1; padding: 15px; position: relative; background: transparent; border: none; margin: 0; box-shadow: none; overflow-y: auto; box-sizing: border-box; width: 100%; }

            .q-meta { display: flex; justify-content: space-between; align-items: center; margin-bottom: 10px; font-size: 0.75rem; font-weight: 700; color: var(--text-sec); border-bottom: 1px dashed var(--card-border); padding-bottom: 4px; }
            .q-id { font-size: 0.85rem; color: var(--text-main); }
            .q-actions { display: flex; align-items: center; gap: 12px; font-size: 1rem; }
            .q-status { font-size: 0.7rem; color: var(--primary); margin-right: 5px; }
            .share-icon, .bookmark-icon { cursor: pointer; color: var(--text-sec); transition: transform 0.2s; }
            .share-icon:hover { color: var(--primary); transform: scale(1.1); }
            .bookmark-icon:hover { color: var(--accent); transform: scale(1.1); }
            .bookmark-icon.active { color: var(--accent); }
            .q-text-en { font-weight: 700; color: var(--text-main); margin-bottom: 6px; line-height: 1.4; font-size: 0.9rem; }
            .q-text-hi { font-weight: 600; color: var(--text-sec); margin-bottom: 12px; font-family: 'Noto Sans Devanagari', sans-serif; line-height: 1.4; font-size: 0.85rem; }
            mark.highlight { background: var(--accent); color: #fff; padding: 0 2px; border-radius: 3px; }

            .options-list { display: flex; flex-direction: column; gap: 8px; counter-reset: opt-counter; width: 100%; box-sizing: border-box; }

            .option-btn {
                width: 100%; text-align: left; padding: 12px 40px 12px 12px; background: var(--card-bg);
                border: 1px solid var(--card-border); border-radius: var(--radius-md); cursor: pointer;
                color: var(--text-body); font-weight: 600; transition: all 0.2s; display: flex;
                align-items: flex-start; line-height: 1.4; position: relative; box-sizing: border-box;
            }

            .option-btn::before {
                counter-increment: opt-counter; content: counter(opt-counter, upper-alpha) ". ";
                color: var(--primary); font-weight: 800; margin-right: 8px; min-width: 20px;
                flex-shrink: 0; margin-top: 1px;
            }

            .option-btn span:not(.status-icon) { flex: 1; word-break: break-word; }

            .option-btn .status-icon {
                position: absolute !important; right: 12px !important; top: 50% !important;
                transform: translateY(-50%) !important; font-size: 1.1rem !important;
                display: flex; align-items: center; justify-content: center; width: 20px;
            }

            .option-btn:hover:not(.disabled) { border-color: var(--primary); background: var(--primary-light); }
            .option-btn.disabled { cursor: default; opacity: 0.8; }
            .option-btn.correct { background: var(--correct-bg); border-color: var(--correct-border); color: var(--correct-text); }
            .option-btn.wrong { background: var(--wrong-bg); border-color: var(--wrong-border); color: var(--wrong-text); }

            .feedback-row { display: flex; gap: 8px; align-items: center; margin-top: 12px; width: 100%; box-sizing: border-box; }
            .feedback-msg { flex: 1; padding: 8px 12px; border-radius: var(--radius-md); font-weight: 700; font-size: 0.85rem; text-align: center; margin: 0; border: 1px solid transparent; box-sizing: border-box; }
            .correct-feed { background: var(--correct-bg); color: var(--correct-text); border-color: var(--correct-border); }
            .wrong-feed { background: var(--wrong-bg); color: var(--wrong-text); border-color: var(--wrong-border); }

            .expl-wrapper { position: relative; }
            .expl-btn { background: var(--card-bg); color: var(--primary); border: 1px solid var(--card-border); width: 34px; height: 34px; border-radius: 50%; cursor: pointer; display: flex; align-items: center; justify-content: center; font-size: 1rem; transition: 0.2s; box-shadow: var(--shadow-sm); }
            .expl-btn:hover { background: var(--primary); color: #fff; border-color: var(--primary); }
            .explanation-tooltip { position: absolute; bottom: 120%; right: 0; width: 280px; background: var(--tooltip-bg); border: 1px solid var(--card-border); box-shadow: var(--glass-shadow); padding: 15px; border-radius: var(--radius-md); font-size: 0.8rem; color: var(--text-main); z-index: 100; margin-bottom: 10px; display: none; text-align: left; line-height: 1.4; font-weight: 500; box-sizing: border-box; }
            .explanation-tooltip::after { content: ''; position: absolute; top: 100%; right: 12px; border-width: 6px; border-style: solid; border-color: var(--tooltip-bg) transparent transparent transparent; }
            .explanation-tooltip::before { content: ''; position: absolute; top: 100%; right: 11px; border-width: 7px; border-style: solid; border-color: var(--card-border) transparent transparent transparent; z-index: -1; }
            .explanation-tooltip.show { display: block; animation: fadeUp 0.2s ease-out; }
            .explanation-tooltip strong { color: var(--primary); display: block; margin-bottom: 6px; font-size: 0.75rem; text-transform: uppercase; letter-spacing: 0.5px; }
            @keyframes fadeUp { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }

            .widget-controls { padding: 10px 15px; border-top: 1px solid var(--card-border); background: rgba(0,0,0,0.03); display: flex; justify-content: space-between; align-items: center; width: 100%; box-sizing: border-box; }
            [data-theme="dark"] .widget-controls { background: rgba(255,255,255,0.02); }
            .nav-btn { background: var(--card-bg); border: 1px solid var(--card-border); color: var(--text-main); padding: 6px 12px; border-radius: var(--radius-md); cursor: pointer; font-weight: 600; font-size: 0.85rem; display: flex; align-items: center; gap: 5px; transition: 0.2s; }
            .nav-btn:hover:not(:disabled) { border-color: var(--primary); color: var(--primary); }
            .nav-btn:disabled { opacity: 0.5; cursor: not-allowed; }

            .progress-display { display: flex; align-items: center; justify-content: center; padding: 4px 10px; }
            .progress-text { font-weight: 800; color: var(--text-main); font-size: 0.85rem; }

            .seo-content-wrapper {
                margin: 0 auto 30px auto;
                background: var(--card-bg);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--card-border);
                box-shadow: var(--glass-shadow);
                border-radius: var(--radius-xl);
                padding: 18px 16px !important;
            }
            .seo-header { text-align: center; margin-bottom: 16px; }
            .seo-header h2 { font-size: clamp(1.2rem, 3vw, 1.6rem); margin-bottom: 8px; font-weight: 800; }
            .seo-header p { color: var(--text-sec); max-width: 720px; margin: 0 auto; font-size: 0.85rem; font-weight: 500; }

            .seo-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 14px; align-items: stretch; width: 100%; }

            .seo-card {
                background: var(--input-bg);
                border: 1px solid var(--card-border);
                padding: 16px 18px;
                border-radius: var(--radius-lg);
                border-left: 3px solid rgba(37, 99, 235, 0.25);
                display: flex; flex-direction: column; box-sizing: border-box; width: 100%;
                transition: box-shadow 0.2s ease;
            }
            [data-theme="dark"] .seo-card { border-left: 3px solid rgba(96, 165, 250, 0.25); }
            .seo-card:hover { box-shadow: 0 6px 16px rgba(0, 0, 0, 0.05); }
            .seo-card h3 { font-size: 1rem; margin-bottom: 10px; display: flex; align-items: center; gap: 8px; color: var(--text-main) !important; font-weight: 800; }
            .seo-card h3 i { color: var(--primary); }
            .seo-card p { color: var(--text-body) !important; font-size: 0.85rem; margin-bottom: 15px; }

            .seo-list { list-style: none; padding-left: 0; margin-top: 0; }
            .seo-list li { position: relative; padding-left: 18px; margin-bottom: 6px; font-size: 0.8rem; color: var(--text-body) !important; line-height: 1.35; font-weight: 500; }
            .seo-list li::before {
                content: "\\f111"; font-family: "Font Awesome 6 Free"; font-weight: 900;
                color: var(--primary); position: absolute; left: 0; top: 5px; font-size: 0.4rem;
            }

            .faq-section-wrapper {
                margin: 20px auto 30px auto;
                width: 100%;
                background: var(--card-bg);
                backdrop-filter: blur(16px);
                -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--card-border);
                box-shadow: var(--glass-shadow);
                border-radius: var(--radius-xl);
                padding: 18px 16px !important;
            }

            .faq-grid { display: grid; grid-template-columns: 1fr; gap: 12px; margin-top: 4px; }
            @media (min-width: 768px) { .faq-grid { grid-template-columns: repeat(2, 1fr); gap: 12px; } }

            .faq-static-card {
                background: var(--input-bg); border: 1px solid var(--card-border); border-radius: var(--radius-lg);
                padding: 12px 15px; display: flex; flex-direction: column;
                justify-content: center; gap: 6px; transition: border-color 0.2s, box-shadow 0.2s; box-sizing: border-box;
            }
            .faq-static-card:hover { border-color: var(--primary); box-shadow: 0 4px 12px rgba(37, 99, 235, 0.08); }

            .faq-q { font-size: 0.85rem; font-weight: 700; color: var(--text-main); display: flex; align-items: flex-start; gap: 8px; line-height: 1.35; }
            .faq-q i { color: var(--primary); margin-top: 2px; flex-shrink: 0; font-size: 0.85rem; }

            .faq-a { font-size: 0.82rem; color: var(--text-body); line-height: 1.4; padding-left: 22px; }
            .faq-a strong { color: var(--primary-dark); font-weight: 700; }
            [data-theme="dark"] .faq-a strong { color: #60a5fa; }

            .related-modules-box {
                width: 100%; max-width: var(--site-width); margin: 28px auto 12px auto;
                background: var(--card-bg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px);
                border: 1px solid var(--card-border); border-radius: var(--radius-xl);
                padding: 18px 20px; text-align: center;
                box-shadow: var(--glass-shadow); box-sizing: border-box;
                display: flex; flex-direction: column; align-items: center; gap: 10px;
            }
            [data-theme="dark"] .related-modules-box { background: var(--card-bg); border-color: var(--card-border); }
            .related-tag {
                display: inline-flex; align-items: center; gap: 6px; font-size: 0.65rem; font-weight: 800;
                text-transform: uppercase; letter-spacing: 0.6px; color: var(--primary);
                background: var(--primary-light); border: 1px solid rgba(37, 99, 235, 0.2);
                padding: 4px 12px; border-radius: 999px; margin-bottom: 2px;
            }
            [data-theme="dark"] .related-tag { color: #60a5fa; background: rgba(96, 165, 250, 0.15); border-color: rgba(96, 165, 250, 0.3); }
            .related-modules-box .tools-strip-left {
                justify-content: center; text-align: center; width: 100%; margin-bottom: 2px !important;
            }
            .related-modules-box .tools-strip-title {
                font-size: 1.05rem !important; font-weight: 800; color: var(--text-main); margin: 0 0 3px 0 !important;
            }
            .related-modules-box .tools-strip-desc {
                font-size: 0.78rem !important; color: var(--text-sec); margin: 0 !important;
            }
            .related-modules-box .tools-strip-btn-group {
                display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; width: 100%; margin-top: 2px;
            }
            .related-modules-box .tools-strip-btn {
                padding: 8px 16px !important; border-radius: 10px !important; font-size: 0.78rem !important;
                font-weight: 700 !important; gap: 7px !important; box-shadow: 0 2px 8px rgba(37, 99, 235, 0.12);
                transition: transform 0.18s ease, box-shadow 0.18s ease, background-color 0.18s ease;
            }
            .related-modules-box .tools-strip-btn:hover {
                transform: translateY(-2px); box-shadow: 0 6px 16px rgba(37, 99, 235, 0.22);
            }
            .related-modules-box .tools-strip-btn.outline {
                background: var(--input-bg) !important; color: var(--text-main) !important;
                border: 1px solid var(--card-border) !important; box-shadow: none;
            }
            .related-modules-box .tools-strip-btn.outline:hover {
                border-color: var(--primary) !important; color: var(--primary) !important;
                background: var(--primary-light) !important;
            }
            [data-theme="dark"] .related-modules-box .tools-strip-btn.outline {
                color: var(--text-main) !important; border-color: var(--card-border) !important;
            }
            [data-theme="dark"] .related-modules-box .tools-strip-btn.outline:hover {
                border-color: var(--primary) !important; color: var(--primary) !important;
            }

            .quiz-modal-overlay {
                position: fixed !important; top: 0 !important; left: 0 !important; right: 0 !important; bottom: 0 !important;
                background: rgba(0,0,0,0.5) !important; backdrop-filter: blur(4px) !important; -webkit-backdrop-filter: blur(4px) !important;
                z-index: 999999 !important; display: none; align-items: center !important; justify-content: center !important; padding: 20px;
                opacity: 0; transition: opacity 0.2s ease;
            }
            .quiz-modal-overlay.show { display: flex !important; opacity: 1; }

            .quiz-modal-content {
                background: var(--tooltip-bg) !important; width: 100%; max-width: 320px; margin: auto !important;
                border: 1px solid var(--card-border); border-radius: 12px; padding: 15px;
                box-shadow: var(--glass-shadow); transform: translateY(20px); transition: transform 0.2s ease;
                position: relative !important; z-index: 1000000 !important; box-sizing: border-box;
            }
            .quiz-modal-overlay.show .quiz-modal-content { transform: translateY(0); }
            .quiz-modal-header { display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid var(--card-border); padding-bottom: 10px; margin-bottom: 10px; }

            @media (max-width: 600px) {
                .page-header-top { margin-top: 6px; }
                .hero-glass-section { padding: 16px 12px; }
                .hero-title { font-size: 22px !important; white-space: normal; padding: 0 8px; line-height: 1.2; margin-bottom: 6px; }
                .hero-desc { font-size: 12px !important; line-height: 1.4 !important; max-width: 96%; }
                .hero-desc span.hi-desc { font-size: 11px !important; line-height: 1.35 !important; margin-top: 2px; }
                .top-meta-bar { flex-wrap: nowrap; justify-content: space-between; }
                .breadcrumb-nav { height: 18px; }
                .hero-badge { height: 16px; padding: 0 6px; border-radius: 8px; font-size: 0.50rem; }
                .print-btn { height: 19px; padding: 0 6px; font-size: 0.55rem; }
                .widget-header { padding: 10px; align-items: center; }
                .text-controls { justify-content: center; gap: 3px; padding: 2px 0; }
                .icon-btn, .text-btn, .text-controls label { width: 28px !important; height: 28px !important; font-size: 13.6px !important; border-radius: 6px !important; }
                .v-divider { margin: 0 1px; height: 14px; }
                .stat-item { flex-direction: column; gap: 1px; padding: 4px 1px; align-items: center; }
                .stat-label { font-size: 10.4px !important; letter-spacing: -0.2px; margin: 0; }
                .stat-value { font-size: 10.4px !important; }
                .quiz-mcq-container { margin: 8px 10px 10px 10px; border-width: 1.5px; }
                .seo-card { padding: 15px; }
                .nav-btn { padding: 4px 8px; font-size: 0.7rem; min-width: 55px; }
                .progress-display { padding: 2px 6px; }
                .progress-text { font-size: 0.7rem; }
                .hero-interlinks { flex-direction: row; flex-wrap: wrap; gap: 6px; padding: 8px 12px; border-radius: 30px; }
                .hero-interlinks .dot { display: inline; font-size: 0.7rem; }
                .hero-interlinks a { font-size: 0.8rem; }
                .hero-interlinks .interlink-label { font-size: 0.75rem; }

                .indicator-card { padding: 6px 5px; gap: 5px; }
                .indicator-icon { width: 22px; height: 22px; font-size: 0.72rem; border-radius: 6px; }
                .indicator-value { font-size: 0.72rem; letter-spacing: -0.3px; }
                .indicator-label { font-size: 0.54rem; }

                .tools-strip { flex-direction: column; align-items: stretch; gap: 12px; }
                .tools-strip-left { flex-direction: column; text-align: center; justify-content: center; width: 100%; }
                .tools-strip-title, .tools-strip-desc { text-align: center !important; }
                .tools-strip-btn-group { width: 100%; justify-content: center; display: flex; gap: 8px; flex-wrap: wrap; }
                .tools-strip-btn { justify-content: center; padding: 6px 12px; font-size: 11.5px; width: fit-content; margin: 0; }

                .faq-q { font-size: 0.8rem; }
                .faq-a { font-size: 0.78rem; padding-left: 20px; }
            }

            @media print {
                #site-header, #site-footer, .top-meta-bar, .hero-interlinks, .tools-strip, .related-modules-box, .print-btn, .section-heading-divider, .faq-section-wrapper {
                    display: none !important;
                }
                body { background: #ffffff !important; color: #000000 !important; font-size: 11pt !important; }
                main, .main-layout { max-width: 100% !important; padding: 0 !important; margin: 0 !important; }
                .hero-title { color: #000000 !important; -webkit-text-fill-color: #000000 !important; font-size: 20pt !important; text-align: left !important; }
                .hero-desc { color: #333333 !important; text-align: left !important; margin-bottom: 20px !important; }
                .key-indicators-grid { grid-template-columns: repeat(3, 1fr) !important; gap: 10px !important; margin-bottom: 20px !important; }
                .indicator-card { border: 1px solid #ccc !important; box-shadow: none !important; padding: 8px !important; }
                .seo-card { border: 1px solid #cccccc !important; box-shadow: none !important; page-break-inside: avoid !important; break-inside: avoid !important; background: #ffffff !important; }
            }
        `;
        document.head.appendChild(styleEl);
    }

    // 2. RENDER INTERACTIVE QUIZ WIDGET & HELP MODAL
    window.jumpToTopicQuiz = function() {
        const target = document.getElementById('topic-quiz-widget') || document.querySelector('.quiz-widget-wrapper');
        if (target) {
            const yOffset = -12;
            const y = target.getBoundingClientRect().top + window.pageYOffset + yOffset;
            window.scrollTo({ top: y, behavior: 'smooth' });
        }
    };

    function injectMobileJumpButton() {
        // 1. Ensure any legacy breadcrumb badge is removed from DOM on all topic pages
        document.querySelectorAll('.top-meta-bar .hero-badge').forEach(el => el.remove());

        // 2. Remove Print / PDF button globally unless explicitly enabled with showPrint: true
        const allowPrint = (meta.showPrint === true);
        if (!allowPrint) {
            document.querySelectorAll('.top-meta-bar .print-btn').forEach(el => el.remove());
        } else {
            const topMetaBar = document.querySelector('.top-meta-bar');
            if (topMetaBar) {
                let rightSlot = topMetaBar.querySelector('.top-meta-right');
                if (!rightSlot) {
                    rightSlot = document.createElement('div');
                    rightSlot.className = 'top-meta-right';
                    topMetaBar.appendChild(rightSlot);
                }

                if (!rightSlot.querySelector('.print-btn')) {
                    const printBtn = document.createElement('button');
                    printBtn.className = 'print-btn';
                    printBtn.title = 'Print or Save Page as PDF';
                    printBtn.setAttribute('onclick', 'window.print()');
                    printBtn.innerHTML = '<i class="fa-solid fa-print"></i> Print / PDF';
                    rightSlot.appendChild(printBtn);
                }
            }
        }

        // Only inject "Jump to MCQ Quiz" CTA on Quiz pages (skip on Study Notes / Hub pages)
        const isQuiz = (meta.isQuizPage !== false);
        if (!isQuiz) return;

        const heroSection = document.querySelector('.hero-glass-section');
        if (!heroSection || document.getElementById('mobileJumpQuizWrap')) return;

        const jumpWrap = document.createElement('div');
        jumpWrap.id = 'mobileJumpQuizWrap';
        jumpWrap.className = 'mobile-jump-quiz-wrap';
        jumpWrap.innerHTML = `
            <button type="button" class="mobile-jump-quiz-btn" onclick="jumpToTopicQuiz()">
                <i class="fa-solid fa-bolt"></i> Jump to MCQ Quiz <i class="fa-solid fa-arrow-down" style="font-size: 0.72rem;"></i>
            </button>
        `;

        // Always place below the 6 indicator cards at the bottom of the hero card
        heroSection.appendChild(jumpWrap);
    }

    function injectQuizWidgetAndModal() {
        const widgetSlot = document.getElementById('topic-quiz-widget');
        if (!widgetSlot) return;

        if (!widgetSlot.innerHTML.trim()) {
            widgetSlot.innerHTML = `
                <div class="quiz-card glass-panel">
                    <button class="quick-start-ribbon" onclick="toggleQuickMode(true)">
                        <i class="fa-solid fa-bolt"></i> Start Quick 10 Quiz
                    </button>

                    <div class="widget-header">
                        <div class="text-controls" style="margin: 0 auto;">
                            <button class="icon-btn" onclick="toggleHelpModal()" title="Help Guide" type="button">
                                <i class="fa-solid fa-circle-question"></i>
                            </button>
                            <div class="v-divider"></div>

                            <button class="icon-btn" onclick="exportProgress()" title="Backup Progress" type="button">
                                <i class="fa-solid fa-download"></i>
                            </button>
                            <label for="importFile" class="icon-btn" title="Restore Progress" style="margin:0; cursor:pointer;">
                                <i class="fa-solid fa-upload"></i>
                            </label>
                            <input type="file" id="importFile" style="display: none;" accept=".json" onchange="importProgress(this)">

                            <button class="icon-btn reset" onclick="resetProgress()" title="Reset Progress" type="button" style="color: var(--wrong-text);">
                                <i class="fa-solid fa-rotate-right"></i>
                            </button>

                            <div class="v-divider"></div>

                            <button class="icon-btn" id="quickModeBtn" onclick="toggleQuickMode()" title="Quick 10 Quiz" type="button" style="color: var(--accent);">
                                <i class="fa-solid fa-bolt"></i>
                            </button>
                            <button class="icon-btn" id="shuffleBtn" onclick="toggleShuffle()" title="Shuffle Questions" type="button" style="color: var(--primary);">
                                <i class="fa-solid fa-shuffle"></i>
                            </button>
                            <button class="icon-btn" id="mistakeFilterBtn" onclick="toggleMistakeFilter()" title="Review Mistakes" type="button" style="color: var(--wrong-text);">
                                <i class="fa-solid fa-triangle-exclamation"></i>
                            </button>
                            <button class="icon-btn" id="bookmarkFilterBtn" onclick="toggleBookmarkFilter()" title="Saved Bookmarks" type="button" style="color: var(--primary);">
                                <i class="fa-regular fa-bookmark"></i>
                            </button>

                            <div class="v-divider"></div>

                            <button class="text-btn" onclick="adjustFont(-1)" title="Decrease Font" type="button">A-</button>
                            <button class="text-btn" onclick="adjustFont(1)" title="Increase Font" type="button">A+</button>
                        </div>
                    </div>

                    <div class="quiz-mcq-container">
                        <div class="stats-dashboard">
                            <div class="stat-item"><span class="stat-label">Done</span><span class="stat-value" id="statDone">0</span></div>
                            <div class="stat-item"><span class="stat-label">Left</span><span class="stat-value" id="statLeft">0</span></div>
                            <div class="stat-item"><span class="stat-label">Right</span><span class="stat-value green" id="statCorrect">0</span></div>
                            <div class="stat-item"><span class="stat-label">Wrong</span><span class="stat-value red" id="statWrong">0</span></div>
                            <div class="stat-item"><span class="stat-label">Acc.</span><span class="stat-value accent" id="statAccuracy">0%</span></div>
                        </div>

                        <div id="quizContent" class="quiz-content">
                            <div id="cardArea">
                                <div style="text-align:center; padding: 20px; color: var(--text-sec); font-size: 0.85rem;">
                                    Loading Quiz Data...
                                </div>
                            </div>
                        </div>

                        <div class="widget-controls">
                            <button id="prevBtn" class="nav-btn"><i class="fa-solid fa-arrow-left"></i> Prev</button>
                            <div class="progress-display">
                                <span class="progress-text" id="progressText">0 / 0</span>
                            </div>
                            <button id="nextBtn" class="nav-btn">Next <i class="fa-solid fa-arrow-right"></i></button>
                        </div>
                    </div>
                </div>
            `;
        }

        if (!document.getElementById('quizHelpModal')) {
            const modalDiv = document.createElement('div');
            modalDiv.innerHTML = `
                <div id="quizHelpModal" class="quiz-modal-overlay" onclick="if(event.target === this) toggleHelpModal()">
                    <div class="quiz-modal-content glass-panel">
                        <div class="quiz-modal-header">
                            <h3 style="margin:0; font-size:1.1rem; display:flex; align-items:center; gap:8px; color:var(--text-main);">
                                <i class="fa-solid fa-circle-question" style="color:var(--primary)"></i> Toolbar Guide
                            </h3>
                            <button onclick="toggleHelpModal()" style="background:transparent; border:none; font-size:1.2rem; cursor:pointer; color:var(--text-sec); transition:color 0.2s;">
                                <i class="fa-solid fa-xmark"></i>
                            </button>
                        </div>
                        <div class="quiz-modal-body" style="font-size:0.75rem; color:var(--text-body); line-height:1.4; padding-top:10px;">
                            <ul style="list-style:none; padding:0; margin:0; display:grid; gap:8px;">
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-download" style="color:var(--text-sec); font-size:0.9rem;"></i></span> <span><strong>Backup:</strong> Save your progress.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-upload" style="color:var(--text-sec); font-size:0.9rem;"></i></span> <span><strong>Restore:</strong> Load saved progress.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-rotate-right" style="color:var(--wrong-text); font-size:0.9rem;"></i></span> <span><strong>Reset:</strong> Clear all history.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-bolt" style="color:var(--accent); font-size:0.9rem;"></i></span> <span><strong>Quick 10:</strong> Start fast 10-Q session.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-shuffle" style="color:var(--primary); font-size:0.9rem;"></i></span> <span><strong>Shuffle:</strong> Randomize questions.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-solid fa-triangle-exclamation" style="color:var(--wrong-text); font-size:0.9rem;"></i></span> <span><strong>Mistakes:</strong> Review incorrect answers.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center;"><i class="fa-regular fa-bookmark" style="color:var(--primary); font-size:0.9rem;"></i></span> <span><strong>Bookmarks:</strong> View saved questions.</span></li>
                                <li style="display:flex; gap:8px; align-items:center;"><span style="width:20px; text-align:center; font-weight:bold; color:var(--text-sec); font-size:0.9rem;">A&plusmn;</span> <span><strong>Text Size:</strong> Adjust font size.</span></li>
                            </ul>
                        </div>
                    </div>
                </div>
            `;
            document.body.appendChild(modalDiv.firstElementChild);
        }
    }

    // 3. INITIALIZE PAGE CONFIG, HEADER & FOOTER IMMEDIATELY
    const meta = window.TOPIC_META || {};
    const categorySlug = meta.category || 'general';
    const rootPath = meta.rootPath || '../..';
    const isQuizPage = (meta.isQuizPage !== false);

    if (isQuizPage) {
        // Free-with-login MCQ model: 30 free guest preview questions, unlimited for logged-in users
        window.PAGE_ACCESS = Object.assign({
            category: categorySlug,
            loginLimit: 30,
            freeWithLogin: true
        }, window.PAGE_ACCESS || {});

        window.QUIZ_NAME = meta.quizName || meta.title || 'HP GK Quiz';
        window.QUIZ_CONFIG = { category: categorySlug };
        window.quizData = window.quizData || [];
    }

    ensureTopicStyles();

    function bootstrapTopicPage() {
        injectMobileJumpButton();
        if (isQuizPage) {
            injectQuizWidgetAndModal();
        }

        if (typeof renderHeader === 'function') {
            renderHeader({
                title: meta.title || (window.SiteConfig ? window.SiteConfig.brandName : 'HimCrack'),
                subtitle: meta.subtitle || (isQuizPage ? 'HimCrack Series' : 'Study Material'),
                iconClass: meta.iconClass || 'fa-solid fa-layer-group',
                link: meta.headerLink || (isQuizPage ? (window.SiteConfig ? window.SiteConfig.root : 'https://himcrack.com') : '../'),
                isQuizPage: isQuizPage,
                rootPath: rootPath
            });
        }
        if (typeof renderFooter === 'function') {
            renderFooter(rootPath);
        }

        if (isQuizPage && typeof window.HPGK_Engine_Refresh === 'function') {
            window.HPGK_Engine_Refresh();
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', bootstrapTopicPage);
    } else {
        bootstrapTopicPage();
    }
})();
