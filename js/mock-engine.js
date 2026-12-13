/**
- --------------------------------------------------------------------------
- HPGK MOCK TEST ENGINE (TCS/NTA Style Master Logic - SECURE STORAGE EDITION)
- Includes Score Calculation, Detailed Analytics & Firebase DB Sync
- Compact UI Updates, Production Paywall Fixes, Custom Watermark & Summary Mode
- UPDATED: Strict Timestamp Pass Expiration Validation via HPGK_IsPassValid
- UPDATED: Custom Non-Blocking Re-Attempt Modal & Question Explanations
- UPDATED: Language Auto-Fallback (Zero Blank Questions), Progress Hairline,
-          Auto-Save & Resume Draft, Per-Question Time Tracking + Time Trap,
-          Re-Attempt Wrong Only Drill, Swipe & Keyboard Shortcuts, Report Flag,
-          Mobile -0.75px Font Balance
- --------------------------------------------------------------------------
 */

const engine = (function() {
    
    const isMobileInit = window.innerWidth <= 800;

    let state = {
        exam: null,
        testId: null,
        testTitle: 'Mock Test',
        questions: [],
        allOriginalQuestions: [],
        sections: [],
        currentIndex: 0,
        responses: {},
        questionTimes: {},
        questionEnteredAt: null,
        timerInterval: null,
        autoSaveInterval: null,
        timeLeftSeconds: 0,
        totalDurationMinutes: 120,
        positiveMark: 1, 
        language: 'en', 
        isPanelHidden: false,
        fontSize: isMobileInit ? 13.25 : 14,
        lastResultSummary: null,
        isDrillMode: false
    };

    let DOM = {};

    function getDraftKey() {
        return `mock_draft_${window.HPGK_User?.uid || 'guest'}_${state.testId}`;
    }

    function recordCurrentQuestionTime() {
        if (state.questionEnteredAt !== null && state.currentIndex >= 0) {
            const elapsed = Math.max(0, Math.round((Date.now() - state.questionEnteredAt) / 1000));
            state.questionTimes[state.currentIndex] = (state.questionTimes[state.currentIndex] || 0) + elapsed;
        }
        state.questionEnteredAt = Date.now();
    }

    function saveDraftState() {
        if (state.isDrillMode || !state.testId || !state.questions.length) return;
        try {
            recordCurrentQuestionTime();
            localStorage.setItem(getDraftKey(), JSON.stringify({
                responses: state.responses,
                questionTimes: state.questionTimes,
                timeLeftSeconds: state.timeLeftSeconds,
                currentIndex: state.currentIndex,
                language: state.language,
                savedAt: Date.now()
            }));
        } catch (e) {}
    }

    function clearDraftState() {
        try {
            localStorage.removeItem(getDraftKey());
        } catch (e) {}
    }

    function injectUIWatermark() {
        const wm = document.createElement('div');
        wm.innerHTML = (window.SiteConfig && window.SiteConfig.domain ? window.SiteConfig.domain.toUpperCase() : 'HIMCRACK.COM');
        wm.style.cssText = 'position:fixed; top:50%; left:50%; transform:translate(-50%, -50%) rotate(-35deg); font-size:clamp(3rem, 6vw, 6rem); color:rgba(100, 116, 139, 0.04); z-index:0; pointer-events:none; white-space:nowrap; font-weight:900; letter-spacing:4px; font-family:Inter, sans-serif; user-select:none;';
        document.body.appendChild(wm);
    }

    function injectAdvancedResultStyles() {
        if (document.getElementById('advanced-result-styles')) return;
        const style = document.createElement('style');
        style.id = 'advanced-result-styles';
        style.innerHTML = `
            .advanced-results-container {
                display: flex;
                gap: 20px;
                align-items: flex-start;
                margin-top: 4px;
                width: 100%;
            }
            .advanced-results-left {
                flex: 1.6;
                display: flex;
                flex-direction: column;
                min-width: 0; 
            }
            .advanced-results-right {
                flex: 1;
                position: sticky;
                top: 10px; 
                min-width: 0;
            }
            .solutions-header-card {
                background: var(--card-bg);
                border: 1px solid var(--border-color);
                border-radius: 16px;
                padding: 12px 14px;
                margin-bottom: 12px;
                box-shadow: 0 8px 22px rgba(15, 23, 42, 0.06);
            }
            [data-theme="dark"] .solutions-header-card {
                box-shadow: 0 8px 24px rgba(0, 0, 0, 0.35);
            }
            .solutions-top-bar {
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 8px;
                flex-wrap: wrap;
                margin-bottom: 10px;
            }
            .btn-drill-wrong {
                padding: 3px 9px;
                border-radius: 999px;
                border: 1px solid rgba(220, 38, 38, 0.3);
                background: rgba(239, 68, 68, 0.08);
                color: #dc2626;
                font-size: 0.63rem;
                font-weight: 800;
                cursor: pointer;
                display: inline-flex;
                align-items: center;
                gap: 4px;
                transition: 0.18s;
                white-space: nowrap;
                box-shadow: 0 1px 3px rgba(220, 38, 38, 0.1);
            }
            .btn-drill-wrong:hover {
                background: #dc2626;
                color: #ffffff;
            }
            [data-theme="dark"] .btn-drill-wrong { color: #f87171; }
            [data-theme="dark"] .btn-drill-wrong:hover { color: #ffffff; }

            .solutions-filter-bar {
                display: flex;
                flex-wrap: nowrap;
                overflow-x: auto;
                scrollbar-width: none;
                gap: 7px;
                margin-bottom: 0;
                padding: 2px 0;
                max-width: 100%;
                box-sizing: border-box;
            }
            .solutions-filter-bar::-webkit-scrollbar { display: none; }

            .sol-filter-btn {
                padding: 6px 12px;
                border-radius: 999px;
                border: 1px solid var(--border-color);
                background: var(--input-bg);
                color: var(--text-sec);
                font-size: 0.72rem;
                font-weight: 700;
                cursor: pointer;
                transition: all 0.18s ease;
                display: inline-flex;
                align-items: center;
                gap: 6px;
                white-space: nowrap;
                flex-shrink: 0;
                box-shadow: 0 2px 5px rgba(15, 23, 42, 0.06), inset 0 1px 0 rgba(255, 255, 255, 0.55);
            }
            [data-theme="dark"] .sol-filter-btn {
                box-shadow: 0 2px 6px rgba(0, 0, 0, 0.3);
            }
            .sol-filter-btn:hover { background: var(--input-bg); color: var(--text-main); }
            .sol-filter-btn .f-cnt {
                font-size: 0.64rem;
                font-weight: 800;
                padding: 1px 6px;
                border-radius: 999px;
                background: var(--input-bg);
                color: var(--text-main);
            }
            .sol-filter-btn.f-wrong { color: #dc2626; border-color: rgba(220, 38, 38, 0.25); }
            .sol-filter-btn.f-correct { color: #16a34a; border-color: rgba(22, 163, 74, 0.25); }
            .sol-filter-btn.f-marked { color: #7c3aed; border-color: rgba(124, 58, 237, 0.25); }
            [data-theme="dark"] .sol-filter-btn.f-wrong { color: #f87171; }
            [data-theme="dark"] .sol-filter-btn.f-correct { color: #4ade80; }
            [data-theme="dark"] .sol-filter-btn.f-marked { color: #c4b5fd; }

            .sol-filter-btn.active {
                background: var(--primary);
                color: #ffffff !important;
                border-color: var(--primary);
                box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25);
            }
            .sol-filter-btn.active .f-cnt {
                background: rgba(255, 255, 255, 0.22);
                color: #ffffff;
            }
            .sol-filter-btn.f-wrong.active {
                background: #dc2626;
                border-color: #dc2626;
                box-shadow: 0 4px 12px rgba(220, 38, 38, 0.25);
            }
            .sol-filter-btn.f-skipped.active {
                background: #475569;
                border-color: #475569;
                box-shadow: 0 4px 12px rgba(71, 85, 105, 0.25);
            }
            .sol-filter-btn.f-correct.active {
                background: #16a34a;
                border-color: #16a34a;
                box-shadow: 0 4px 12px rgba(22, 163, 74, 0.25);
            }
            .sol-filter-btn.f-marked.active {
                background: #7c3aed;
                border-color: #7c3aed;
                box-shadow: 0 4px 12px rgba(124, 58, 237, 0.25);
            }

            .solutions-grid {
                display: grid;
                grid-template-columns: repeat(2, minmax(0, 1fr));
                gap: 14px;
                width: 100%;
                box-sizing: border-box;
            }
            .res-explanation-box {
                margin-top: 2px;
                padding: 9px 11px;
                border-radius: 8px;
                background: rgba(37, 99, 235, 0.06);
                border: 1px solid rgba(37, 99, 235, 0.14);
                border-left: 3px solid var(--primary);
                font-size: 0.78rem;
                color: var(--text-body);
                line-height: 1.48;
            }
            .subj-acc-wrap {
                display: flex;
                flex-direction: column;
                gap: 3px;
                align-items: center;
            }
            .subj-acc-bar {
                width: 48px;
                height: 4px;
                background: var(--border-color);
                border-radius: 999px;
                overflow: hidden;
            }
            .subj-acc-fill {
                height: 100%;
                border-radius: 999px;
            }
            @media (max-width: 1024px) {
                .advanced-results-container {
                    flex-direction: column;
                    align-items: stretch;
                    gap: 14px;
                }
                .advanced-results-left {
                    flex: none;
                    width: 100%;
                }
                .advanced-results-right {
                    flex: none;
                    position: relative;
                    top: 0;
                    order: -1; 
                    width: 100%;
                    margin-bottom: 4px;
                }
                .solutions-grid {
                    grid-template-columns: minmax(0, 1fr);
                    gap: 12px;
                    width: 100%;
                }
            }
            @media (max-width: 640px) {
                .solutions-header-card {
                    padding: 10px 10px;
                    border-radius: 14px;
                }
                .solutions-filter-bar {
                    display: flex;
                    flex-wrap: nowrap;
                    overflow-x: visible;
                    gap: 4px;
                    width: 100%;
                }
                .sol-filter-btn {
                    flex: 1 1 0;
                    min-width: 0;
                    justify-content: center;
                    padding: 6px 3px;
                    font-size: 0.65rem;
                    gap: 3px;
                }
                .sol-filter-btn .f-cnt {
                    font-size: 0.58rem;
                    padding: 1px 4px;
                }
            }
        `;
        document.head.appendChild(style);
    }

    function showToastMsg(msg) {
        if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
            window.HPGK_Layout.showToast(msg);
            return;
        }
        let t = document.getElementById('engine-toast-msg');
        if (!t) {
            t = document.createElement('div');
            t.id = 'engine-toast-msg';
            t.style.cssText = 'position:fixed; bottom:75px; left:50%; transform:translateX(-50%); background:#0f172a; color:#fff; padding:8px 16px; border-radius:999px; font-size:0.78rem; font-weight:700; z-index:999999; box-shadow:0 6px 20px rgba(0,0,0,0.25); pointer-events:none; transition:opacity 0.25s;';
            document.body.appendChild(t);
        }
        t.innerText = msg;
        t.style.opacity = '1';
        clearTimeout(t._timer);
        t._timer = setTimeout(() => { t.style.opacity = '0'; }, 2400);
    }

    function showReattemptConfirmModal(onConfirm) {
        let modal = document.getElementById('engine-reattempt-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'engine-reattempt-modal';
            modal.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.72); backdrop-filter:blur(4px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px;';
            modal.innerHTML = `
                <div style="background:var(--card-bg, #ffffff); border:1px solid var(--border-color, #e2e8f0); border-radius:14px; max-width:360px; width:100%; padding:22px 18px; text-align:center; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                    <div style="font-size:2rem; color:#ef4444; margin-bottom:8px;"><i class="fa-solid fa-rotate-right"></i></div>
                    <h3 style="margin:0 0 6px 0; font-size:1.05rem; font-weight:800; color:var(--text-main, #0f172a);">Re-attempt Mock Test?</h3>
                    <p style="margin:0 0 16px 0; font-size:0.78rem; color:var(--text-sec, #475569); line-height:1.45;">Your current session responses will be cleared and a fresh timed test will start.</p>
                    <div style="display:flex; gap:10px;">
                        <button id="eng-reattempt-cancel" class="exam-btn" style="flex:1; padding:9px;">Cancel</button>
                        <button id="eng-reattempt-proceed" class="exam-btn" style="flex:1; padding:9px; background:#dc2626; color:#ffffff; border-color:#dc2626;">Start Fresh</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.style.display = 'none';
            });
            document.getElementById('eng-reattempt-cancel').onclick = () => {
                modal.style.display = 'none';
            };
        }
        document.getElementById('eng-reattempt-proceed').onclick = () => {
            modal.style.display = 'none';
            onConfirm();
        };
        modal.style.display = 'flex';
    }

    function showResumeDraftModal(draftData, onResume, onFresh) {
        let modal = document.getElementById('engine-resume-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'engine-resume-modal';
            modal.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.72); backdrop-filter:blur(4px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px;';
            const minsLeft = Math.max(1, Math.round((draftData.timeLeftSeconds || 0) / 60));
            const answeredCount = Object.values(draftData.responses || {}).filter(r => r && r.selected !== null && r.selected !== undefined).length;
            modal.innerHTML = `
                <div style="background:var(--card-bg, #ffffff); border:1px solid var(--border-color, #e2e8f0); border-radius:14px; max-width:360px; width:100%; padding:22px 18px; text-align:center; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                    <div style="font-size:2rem; color:var(--primary, #2563eb); margin-bottom:8px;"><i class="fa-solid fa-clock-rotate-left"></i></div>
                    <h3 style="margin:0 0 6px 0; font-size:1.05rem; font-weight:800; color:var(--text-main, #0f172a);">Resume Saved Session?</h3>
                    <p style="margin:0 0 16px 0; font-size:0.78rem; color:var(--text-sec, #475569); line-height:1.45;">Found an unfinished attempt (<strong>${answeredCount} answered</strong>, ~<strong>${minsLeft} mins</strong> left).</p>
                    <div style="display:flex; gap:10px;">
                        <button id="eng-draft-fresh" class="exam-btn" style="flex:1; padding:9px;">Start Fresh</button>
                        <button id="eng-draft-resume" class="exam-btn" style="flex:1; padding:9px; background:var(--primary, #2563eb); color:#ffffff; border-color:var(--primary, #2563eb);">Resume Test</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
        }
        document.getElementById('eng-draft-resume').onclick = () => {
            modal.style.display = 'none';
            onResume();
        };
        document.getElementById('eng-draft-fresh').onclick = () => {
            modal.style.display = 'none';
            onFresh();
        };
        modal.style.display = 'flex';
    }

    function openReportModal(customQIdx = null) {
        const qIdx = (customQIdx !== null) ? customQIdx : state.currentIndex;
        const q = state.questions[qIdx];
        if (!q) return;

        let modal = document.getElementById('engine-report-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'engine-report-modal';
            modal.style.cssText = 'position:fixed; inset:0; background:rgba(15,23,42,0.72); backdrop-filter:blur(4px); z-index:99999; display:flex; align-items:center; justify-content:center; padding:16px;';
            modal.innerHTML = `
                <div style="background:var(--card-bg, #ffffff); border:1px solid var(--border-color, #e2e8f0); border-radius:14px; max-width:360px; width:100%; padding:20px 18px; box-shadow:0 20px 40px rgba(0,0,0,0.3);">
                    <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                        <h3 style="margin:0; font-size:1rem; font-weight:800; color:var(--text-main);"><i class="fa-solid fa-flag" style="color:#ef4444;"></i> Report Question <span id="rep-q-num"></span></h3>
                        <button id="eng-rep-close" style="background:transparent; border:none; font-size:1.1rem; color:var(--text-sec); cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
                    </div>
                    <p style="margin:0 0 12px 0; font-size:0.75rem; color:var(--text-sec);">Select the issue you spotted so we can fix it quickly:</p>
                    <div style="display:flex; flex-direction:column; gap:8px;">
                        <button class="exam-btn rep-reason-btn" data-reason="Wrong Answer / Key" style="justify-content:flex-start; padding:9px 12px;">Wrong Answer / Answer Key</button>
                        <button class="exam-btn rep-reason-btn" data-reason="Typo / Translation Error" style="justify-content:flex-start; padding:9px 12px;">Typo / Hindi-English Translation</button>
                        <button class="exam-btn rep-reason-btn" data-reason="Formatting / Missing Data" style="justify-content:flex-start; padding:9px 12px;">Formatting / Math / Missing Option</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);
            modal.addEventListener('click', (e) => {
                if (e.target === modal) modal.style.display = 'none';
            });
            document.getElementById('eng-rep-close').onclick = () => { modal.style.display = 'none'; };
        }

        const numEl = document.getElementById('rep-q-num');
        if (numEl) numEl.innerText = `#${qIdx + 1}`;

        modal.querySelectorAll('.rep-reason-btn').forEach(btn => {
            btn.onclick = async () => {
                const reason = btn.getAttribute('data-reason');
                modal.style.display = 'none';
                showToastMsg(`Reported Q.${qIdx + 1} (${reason}). Thank you!`);
                try {
                    const { getApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
                    if (getApps().length > 0) {
                        const { getFirestore, collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");
                        const db = getFirestore(getApp());
                        await addDoc(collection(db, 'artifacts', 'hpgk-quiz', 'question_reports'), {
                            exam: state.exam,
                            testId: state.testId,
                            questionNumber: qIdx + 1,
                            reason: reason,
                            uid: window.HPGK_User?.uid || 'guest',
                            timestamp: Date.now()
                        });
                    }
                } catch (err) {
                    console.error('Report submit failed:', err);
                }
            };
        });

        modal.style.display = 'flex';
    }

    function resolveQuestionContent(q, preferredLang) {
        const enText = (q.questionEn || '').trim();
        const hiText = (q.questionHi || '').trim();

        let text = '';
        let displayLang = preferredLang;
        let autoFallbackLabel = '';

        if (preferredLang === 'hi') {
            if (hiText) {
                text = hiText;
                displayLang = 'hi';
            } else {
                text = enText;
                displayLang = 'en';
                if (enText) autoFallbackLabel = 'English Section (Auto)';
            }
        } else {
            if (enText) {
                text = enText;
                displayLang = 'en';
            } else {
                text = hiText;
                displayLang = 'hi';
                if (hiText) autoFallbackLabel = 'Hindi Section (Auto)';
            }
        }

        let options = q.options || [];
        if (displayLang === 'hi' && Array.isArray(q.optionsHi) && q.optionsHi.some(o => (o || '').trim())) {
            options = q.optionsHi;
        } else if (displayLang === 'en' && Array.isArray(q.optionsEn) && q.optionsEn.some(o => (o || '').trim())) {
            options = q.optionsEn;
        }

        return { text, displayLang, autoFallbackLabel, options };
    }

    function getSectionNameForIndex(qIdx) {
        if (!state.sections || !state.sections.length) return '';
        const sec = state.sections.find(s => qIdx >= s.startIdx && qIdx <= s.endIdx);
        return sec ? sec.name : '';
    }

    function updateProgressBar() {
        const bar = document.getElementById('exam-progress-bar');
        if (!bar || !state.questions.length) return;
        let attempted = 0;
        state.questions.forEach((_, i) => {
            const r = state.responses[i];
            if (r && r.selected !== null && r.selected !== undefined) attempted++;
        });
        const pct = Math.round((attempted / state.questions.length) * 100);
        bar.style.width = `${pct}%`;
    }

    function bindNavigationShortcuts() {
        // Desktop Keyboard Shortcuts
        document.addEventListener('keydown', (e) => {
            const instVisible = DOM.instPanel && DOM.instPanel.style.display !== 'none';
            const sumVisible = DOM.summaryPanel && DOM.summaryPanel.style.display !== 'none';
            const resVisible = DOM.resultPanel && DOM.resultPanel.style.display !== 'none';
            const modalVisible = DOM.midTestModal && DOM.midTestModal.style.display === 'flex';
            if (instVisible || sumVisible || resVisible || modalVisible) return;
            if (e.target && (e.target.tagName === 'INPUT' && e.target.type !== 'radio' || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'SELECT')) return;

            if (e.key === 'ArrowRight') {
                e.preventDefault();
                saveAndNext();
            } else if (e.key === 'ArrowLeft') {
                e.preventDefault();
                previousQuestion();
            } else if (['1', '2', '3', '4'].includes(e.key)) {
                const idx = parseInt(e.key, 10) - 1;
                const q = state.questions[state.currentIndex];
                if (q && q.options && idx < q.options.length) {
                    selectOption(idx);
                    goToQuestion(state.currentIndex);
                }
            }
        });

        // Mobile Horizontal Swipe on Question Content Area
        if (DOM.qContent) {
            let touchStartX = 0;
            let touchStartY = 0;
            DOM.qContent.addEventListener('touchstart', (e) => {
                if (e.changedTouches && e.changedTouches[0]) {
                    touchStartX = e.changedTouches[0].clientX;
                    touchStartY = e.changedTouches[0].clientY;
                }
            }, { passive: true });
            DOM.qContent.addEventListener('touchend', (e) => {
                if (!e.changedTouches || !e.changedTouches[0]) return;
                const dx = e.changedTouches[0].clientX - touchStartX;
                const dy = e.changedTouches[0].clientY - touchStartY;
                if (Math.abs(dx) > 65 && Math.abs(dy) < 40) {
                    if (dx < 0) saveAndNext();
                    else previousQuestion();
                }
            }, { passive: true });
        }
    }

    function init() {
        injectUIWatermark(); 

        DOM = {
            blocker: document.getElementById('security-blocker'),
            secTitle: document.getElementById('security-title'),
            secDesc: document.getElementById('security-desc'),
            title: document.getElementById('ui-exam-title'),
            timer: document.getElementById('ui-timer'),
            qNum: document.getElementById('ui-q-num'),
            qContent: document.getElementById('ui-q-content'),
            palette: document.getElementById('ui-palette-grid'),
            paletteTitle: document.getElementById('ui-palette-title'),
            sectionsBar: document.getElementById('ui-sections-bar'),
            instPanel: document.getElementById('instructions-panel'),
            summaryPanel: document.getElementById('summary-panel'),
            midTestModal: document.getElementById('mid-test-modal'),
            instAgree: document.getElementById('inst-agree-chk'),
            btnStart: document.getElementById('btn-start-exam'),
            btnLangEn: document.getElementById('lang-btn-en'),
            btnLangHi: document.getElementById('lang-btn-hi'),
            instLangSelect: document.getElementById('inst-lang-select'),
            sumAnswered: document.getElementById('sum-answered'),
            sumNotAnswered: document.getElementById('sum-not-answered'),
            sumReview: document.getElementById('sum-review'),
            sumReviewAns: document.getElementById('sum-review-ans'),
            sumNotVisited: document.getElementById('sum-not-visited'),
            rightPanel: document.getElementById('right-panel'),
            panelArrow: document.getElementById('ui-panel-arrow'),
            penaltyText: document.getElementById('inst-penalty-text'),
            sectionTooltip: document.getElementById('section-stats-tooltip'),
            legAns: document.getElementById('leg-ans'),
            legNotAns: document.getElementById('leg-not-ans'),
            legRev: document.getElementById('leg-rev'),
            legRevAns: document.getElementById('leg-rev-ans'),
            legNotVis: document.getElementById('leg-not-vis'),
            
            resultPanel: document.getElementById('result-panel'),
            resExamLabel: document.getElementById('res-exam-label'),
            resScoreVal: document.getElementById('res-score-val'),
            resAccVal: document.getElementById('res-acc-val'),
            resAccRingFill: document.getElementById('res-acc-ring-fill'),
            resAttemptedVal: document.getElementById('res-attempted-val'),
            resTimeVal: document.getElementById('res-time-val'),
            resAvgTimeVal: document.getElementById('res-avg-time-val'),
            resPerfBadge: document.getElementById('res-perf-badge'),
            resDistCorr: document.getElementById('res-dist-corr'),
            resDistWrong: document.getElementById('res-dist-wrong'),
            resDistSkip: document.getElementById('res-dist-skip'),
            resCorrVal: document.getElementById('res-corr-val'),
            resWrongVal: document.getElementById('res-wrong-val'),
            resSkipVal: document.getElementById('res-skip-val'),
            resDetailedList: document.getElementById('res-detailed-list')
        };

        bindNavigationShortcuts();

        const urlParams = new URLSearchParams(window.location.search);
        const examParam = urlParams.get('exam');     
        const testParam = urlParams.get('testId');   

        if (!examParam || !testParam) {
            triggerFatalError("Invalid Test Session", "Please start the test properly from your Exam Dashboard.");
            return;
        }

        state.exam = examParam;
        state.testId = testParam;

        waitForAuth().then(async (isLoggedIn) => {
            const user = window.HPGK_User;
            
            if (!isLoggedIn || !user) {
                 triggerFatalError("Login Required", "You must be logged in to attempt any mock test (Free or Paid). Please log in securely from the Dashboard.");
                 return;
            }

            try {
                const { getApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
                const { getFirestore, doc, getDoc } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");
                const db = getFirestore(getApp());
                const uDoc = await getDoc(doc(db, 'artifacts', 'hpgk-quiz', 'users', user.uid));
                
                if (uDoc.exists() && uDoc.data().passes) {
                    user.passes = uDoc.data().passes;
                }
            } catch(e) {
                console.error("Engine live pass sync failed:", e);
            }

            const userName = user.displayName || user.name || user.email || 'Candidate';
            const userPhoto = user.photoURL || user.picture || user.avatar || null;

            if (document.getElementById('ui-user-name')) {
                document.getElementById('ui-user-name').innerText = userName;
            }

            const avatarImg = document.getElementById('ui-user-avatar');
            if (avatarImg) {
                if (userPhoto) {
                    avatarImg.src = userPhoto;
                    avatarImg.onerror = function() {
                        this.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userName) + '&background=cbd5e1';
                    };
                } else {
                    avatarImg.src = 'https://ui-avatars.com/api/?name=' + encodeURIComponent(userName) + '&background=cbd5e1';
                }
            }

            const isFree = /-(?:mock-test-)?1$/.test(testParam); 
            
            const checkPass = window.HPGK_IsPassValid || (p => !!p);
            const hasPass = (typeof window.HPGK_HasMockMaster === 'function' && window.HPGK_HasMockMaster()) ||
                Boolean(user.passes && (
                    checkPass(user.passes['mock_master_pass']) || 
                    checkPass(user.passes['vip_lifetime_pass']) || 
                    checkPass(user.passes['mega_combo_pass'])
                ));
            
            if (!isFree && !hasPass) {
                DOM.blocker.style.backgroundColor = "rgba(15, 23, 42, 0.9)"; 
                DOM.blocker.style.backdropFilter = "blur(8px)";
                DOM.blocker.innerHTML = `
                    <div style="background: #ffffff; border-radius: 14px; padding: 40px 30px; max-width: 400px; text-align: center; box-shadow: 0 10px 40px rgba(0,0,0,0.3); margin: 20px;">
                        <div style="width: 60px; height: 60px; background: rgba(245, 158, 11, 0.1); border-radius: 50%; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px auto;">
                            <i class="fa-solid fa-crown" style="font-size: 2rem; color: #f59e0b;"></i>
                        </div>
                        <h2 style="margin: 0 0 10px 0; font-size: 1.4rem; color: #0f172a; font-weight: 900;">Unlock Mock Master</h2>
                        <p style="font-size: 0.85rem; color: #475569; margin-bottom: 20px; line-height: 1.5;">Upgrade to the <strong>Mock Master Pass</strong> to unlock all premium full-length mock tests, Official PYQs, and detailed analytics.</p>
                        <div style="font-size: 2.2rem; font-weight: 900; color: #0f172a; margin-bottom: 20px; letter-spacing: -1px;">₹89<span style="font-size: 1rem; color: #64748b; font-weight: 600;">/mo</span></div>
                        <button onclick="window.location.href='../user/upgrade.html'" style="width: 100%; background: #10b981; color: white; border: none; padding: 12px; border-radius: 8px; font-weight: 800; font-size: 1rem; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; margin-bottom: 15px; box-shadow: 0 4px 12px rgba(16, 185, 129, 0.3); transition: 0.2s;">
                            <i class="fa-solid fa-rocket"></i> Get Mock Master Pass
                        </button>
                        <div style="display: flex; flex-direction: column; gap: 10px;">
                            <button onclick="window.location.href='../user/upgrade.html'" style="background: #f1f5f9; color: #334155; border: none; padding: 10px; border-radius: 8px; font-weight: 700; font-size: 0.85rem; cursor: pointer; transition: 0.2s;">View All Features</button>
                            <button onclick="window.location.href='../user/dashboard.html'" style="background: transparent; color: #64748b; border: none; font-weight: 600; font-size: 0.8rem; cursor: pointer; text-decoration: underline;">Back to Dashboard</button>
                        </div>
                        <div style="margin-top: 18px; font-size: 0.7rem; color: #10b981; font-weight: 700; display: flex; align-items: center; justify-content: center; gap: 6px;">
                            <i class="fa-solid fa-shield-halved"></i> SECURE 256-BIT CHECKOUT
                        </div>
                    </div>
                `;
                DOM.blocker.style.display = 'flex';
                return;
            }

            fetchTestData();
        });

        document.addEventListener('click', (e) => {
            if (DOM.sectionTooltip && !DOM.sectionTooltip.contains(e.target) && !e.target.closest('.sec-info-icon')) {
                DOM.sectionTooltip.style.display = 'none';
            }
        });
    }

    function waitForAuth() {
        return new Promise(resolve => {
            let attempts = 0;
            const check = setInterval(async () => {
                try {
                    const { getApps, getApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
                    if (getApps().length > 0) {
                        const app = getApp();
                        const { getAuth, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js");
                        const auth = getAuth(app);
                        
                        if (auth.currentUser && !auth.currentUser.isAnonymous) {
                            clearInterval(check);
                            window.HPGK_User = window.HPGK_User || {};
                            window.HPGK_User.isLoggedIn = true;
                            window.HPGK_User.uid = auth.currentUser.uid;
                            window.HPGK_User.displayName = auth.currentUser.displayName;
                            window.HPGK_User.photoURL = auth.currentUser.photoURL;
                            resolve(true);
                            return;
                        }
                        
                        onAuthStateChanged(auth, (user) => {
                            if (user && !user.isAnonymous) {
                                clearInterval(check);
                                window.HPGK_User = window.HPGK_User || {};
                                window.HPGK_User.isLoggedIn = true;
                                window.HPGK_User.uid = user.uid;
                                window.HPGK_User.displayName = user.displayName;
                                window.HPGK_User.photoURL = user.photoURL;
                                resolve(true);
                            }
                        });
                    }
                } catch(e) {}

                if (++attempts > 40) {
                    clearInterval(check);
                    resolve(window.HPGK_User ? window.HPGK_User.isLoggedIn : false);
                }
            }, 100);
        });
    }

    function triggerFatalError(title, desc, rawError = null) {
        if (DOM.secTitle) DOM.secTitle.innerText = title;
        if (DOM.secDesc) DOM.secDesc.innerText = desc;
        
        let debugBox = '';
        if (rawError) {
            debugBox = `<div style="margin-top:15px; padding:10px; background:#fef2f2; border:1px solid #fca5a5; color:#991b1b; font-size:0.75rem; border-radius:6px; max-width:450px; word-break:break-all; text-align:left; font-family:monospace;"><strong>Debug Info:</strong> ${rawError}</div>`;
        }

        DOM.blocker.innerHTML = `
            <i class="fa-solid fa-lock" style="font-size: 3rem; color: #ef4444; margin-bottom: 15px;"></i>
            <h2 style="margin:0; font-size: 1.4rem; color: var(--text-main);">${title}</h2>
            <p style="font-size:0.9rem; color:var(--text-sec); margin-top: 10px; max-width: 400px;">${desc}</p>
            ${debugBox}
            <button onclick="window.location.href='../user/dashboard.html'" style="margin-top:20px; padding: 10px 20px; background:var(--primary); color:white; border:none; border-radius:4px; font-weight:700; cursor:pointer;">Go to Dashboard</button>
        `;
        DOM.blocker.style.display = 'flex';
    }

    async function fetchTestData() {
        try {
            const { getApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
            const { getAuth } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js");
            const { getStorage, ref, getDownloadURL } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-storage.js");
            
            const app = getApp();
            const auth = getAuth(app);
            
            if (auth.currentUser === null) {
                await new Promise(res => {
                    const unsub = auth.onAuthStateChanged(u => {
                        unsub();
                        res(u);
                    });
                    setTimeout(() => res(null), 2000);
                });
            }

            const storage = getStorage(app, "gs://hpgk-quiz.firebasestorage.app");
            
            const cleanTestId = state.testId.endsWith('.json') ? state.testId : `${state.testId}.json`;
            const filePath = `premium_mocks/${state.exam}/${cleanTestId}`;
            const fileRef = ref(storage, filePath);

            let downloadUrl;
            try {
                downloadUrl = await getDownloadURL(fileRef);
            } catch (storageErr) {
                throw new Error(`Firebase Storage Error [${storageErr.code || 'UNKNOWN'}]: ${storageErr.message || storageErr} (Path: ${filePath})`);
            }
            
            let response;
            try {
                response = await fetch(downloadUrl);
            } catch (netErr) {
                throw new Error(`CORS or Network Fetch Error: ${netErr.message || netErr}. Check if Firebase Storage domain is blocked.`);
            }

            if (!response.ok) throw new Error(`HTTP Error ${response.status}: Could not read storage file ${filePath}`);
            
            const data = await response.json();
            
            if (data.negativeMarking !== undefined && DOM.penaltyText) {
                DOM.penaltyText.innerText = data.negativeMarking;
            }
            const parsedPos = Number(data.positiveMarking ?? data.positiveMark);
            if (Number.isFinite(parsedPos) && parsedPos > 0) {
                state.positiveMark = parsedPos;
            } else if (state.exam === 'hp-hrtc-conductor-mock' && state.testId.includes('2020')) {
                state.positiveMark = 0.5;
            } else {
                state.positiveMark = 1;
            }
            const headerPosEl = document.getElementById('header-positive-mark');
            if (headerPosEl) headerPosEl.innerText = `+${state.positiveMark}`;
            
            let flatQs = [];
            state.sections = [];
            let totalMarks = 0;

            if (data.sections && data.sections.length > 0) {
                data.sections.forEach(sec => {
                    let startIdx = flatQs.length;
                    flatQs.push(...sec.questions);
                    state.sections.push({ 
                        name: sec.name, 
                        startIdx: startIdx, 
                        endIdx: flatQs.length - 1,
                        qCount: sec.questions.length
                    });
                });
                state.questions = flatQs;
            } else if (data.questions) {
                state.questions = data.questions;
                state.sections.push({ name: "General Section", startIdx: 0, endIdx: state.questions.length - 1, qCount: state.questions.length });
            } else {
                throw new Error("No questions found in JSON payload");
            }

            state.allOriginalQuestions = state.questions.slice();
            totalMarks = Number((state.questions.length * state.positiveMark).toFixed(2)); 
            state.totalDurationMinutes = data.durationMinutes || 120; 
            state.timeLeftSeconds = state.totalDurationMinutes * 60;
            state.testTitle = data.testTitle || "Mock Test";

            if (DOM.title) DOM.title.innerText = state.testTitle;
            
            buildInstructionsTable(state.totalDurationMinutes, totalMarks, data.customInstructions);

            state.questions.forEach((q, i) => {
                state.responses[i] = { selected: null, status: 'not-visited' };
                state.questionTimes[i] = 0;
            });

            const modeParam = new URLSearchParams(window.location.search).get('mode');
            
            if (modeParam === 'summary') {
                const savedRaw = (localStorage.getItem(`mock_history_${window.HPGK_User?.uid || 'guest'}_${state.testId}`) || localStorage.getItem(`mock_history_${state.testId}`));
                let savedTimeTaken = null;
                if (savedRaw) {
                    const parsed = JSON.parse(savedRaw);
                    if (parsed && parsed.responses) {
                        state.responses = parsed.responses;
                        state.questionTimes = parsed.questionTimes || {};
                        savedTimeTaken = parsed.timeTakenSecs ?? null;
                    } else {
                        state.responses = parsed;
                    }
                } else {
                    state.questions.forEach((q, i) => {
                        state.responses[i] = { selected: null, status: 'not-answered' };
                    });
                }
                DOM.blocker.style.display = 'none';
                showResultPanelDirectly(savedTimeTaken); 
            } else {
                DOM.blocker.style.display = 'none';
                const draftRaw = localStorage.getItem(getDraftKey());
                if (draftRaw) {
                    try {
                        const draft = JSON.parse(draftRaw);
                        if (draft && draft.responses && draft.timeLeftSeconds > 0) {
                            showResumeDraftModal(draft, () => {
                                state.responses = draft.responses;
                                state.questionTimes = draft.questionTimes || {};
                                state.timeLeftSeconds = draft.timeLeftSeconds;
                                state.language = draft.language || 'en';
                                if (DOM.instPanel) DOM.instPanel.style.display = 'none';
                                beginExamSession(draft.currentIndex || 0);
                            }, () => {
                                clearDraftState();
                                if (DOM.instPanel) DOM.instPanel.style.display = 'flex';
                            });
                        } else {
                            if (DOM.instPanel) DOM.instPanel.style.display = 'flex';
                        }
                    } catch (e) {
                        if (DOM.instPanel) DOM.instPanel.style.display = 'flex';
                    }
                } else {
                    if (DOM.instPanel) DOM.instPanel.style.display = 'flex';
                }
            }

            if (DOM.instAgree) {
                DOM.instAgree.addEventListener('change', (e) => {
                    if (DOM.btnStart) {
                        DOM.btnStart.disabled = !e.target.checked;
                        DOM.btnStart.style.opacity = e.target.checked ? '1' : '0.5';
                        DOM.btnStart.style.cursor = e.target.checked ? 'pointer' : 'not-allowed';
                    }
                });
            }

        } catch (error) {
            console.error("Secure Storage Fetch Error:", error);
            const errDetail = error.message || error;
            triggerFatalError("Access Denied or Missing File", "Could not load test data. Ensure you have an active Mock Master Pass and are logged in.", errDetail);
        }
    }

    function handleInstLanguageChange(val) {
        if (val) {
            state.language = val;
            if (DOM.instAgree) DOM.instAgree.disabled = false; 
        } else {
            if (DOM.instAgree) {
                DOM.instAgree.disabled = true;
                DOM.instAgree.checked = false;
            }
            if (DOM.btnStart) {
                DOM.btnStart.disabled = true;
                DOM.btnStart.style.opacity = '0.5';
            }
        }
    }

    function buildInstructionsTable(duration, totalMarks, customInstructions) {
        if (document.getElementById('inst-duration')) document.getElementById('inst-duration').innerText = duration;
        if (document.getElementById('inst-time-text')) document.getElementById('inst-time-text').innerText = duration + " minutes";
        if (document.getElementById('inst-total-qs')) document.getElementById('inst-total-qs').innerText = state.questions.length;
        if (document.getElementById('inst-qs-text')) document.getElementById('inst-qs-text').innerText = state.questions.length + " questions";
        if (document.getElementById('inst-max-marks')) document.getElementById('inst-max-marks').innerText = totalMarks;

        let tbodyHTML = '';
        state.sections.forEach((sec, idx) => {
            tbodyHTML += `
                <tr>
                    <td>${idx + 1}</td>
                    <td>${sec.name}</td>
                    <td>${sec.qCount}</td>
                    <td>${sec.qCount}</td>
                    ${idx === 0 ? `<td rowspan="${state.sections.length}">${duration} Mins</td>` : ''}
                </tr>
            `;
        });
        
        tbodyHTML += `
            <tr style="font-weight:bold; background:var(--input-bg);">
                <td colspan="2" style="text-align:right;">Total</td>
                <td>${state.questions.length}</td>
                <td>${totalMarks}</td>
            </tr>
        `;
        if (document.getElementById('inst-table-body')) document.getElementById('inst-table-body').innerHTML = tbodyHTML;

        if (customInstructions && customInstructions.length > 0) {
            const listContainer = document.getElementById('inst-general-list');
            if (listContainer) {
                let customHtml = '';
                customInstructions.forEach(inst => customHtml += `<li style="margin-bottom:6px;">${inst}</li>`);
                listContainer.innerHTML = customHtml;
            }
        }

        const cloneTarget = document.getElementById('mid-test-inst-clone');
        if (cloneTarget) {
            cloneTarget.innerHTML = ''; 
            const cloneContent = document.querySelector('.inst-content');
            if (cloneContent) cloneTarget.appendChild(cloneContent.cloneNode(true));
        }
    }

    function renderSectionsUI() {
        if (state.sections.length <= 1) {
            if (DOM.sectionsBar) DOM.sectionsBar.style.display = 'none';
            return;
        }
        
        if (DOM.sectionsBar) DOM.sectionsBar.style.display = 'flex';
        let html = '';
        state.sections.forEach((sec, idx) => {
            const isActive = (state.currentIndex >= sec.startIdx && state.currentIndex <= sec.endIdx) ? 'active' : '';
            html += `
                <button class="section-tab ${isActive}" onclick="engine.jumpTo(${sec.startIdx})">
                    ${sec.name}
                    <i class="fa-solid fa-circle-info sec-info-icon" onclick="engine.showSectionStats(event, ${idx})" title="Section Stats"></i>
                </button>
            `;
        });
        if (DOM.sectionsBar) DOM.sectionsBar.innerHTML = html;
        
        const currentSec = state.sections.find(s => state.currentIndex >= s.startIdx && state.currentIndex <= s.endIdx);
        if (currentSec && DOM.paletteTitle) DOM.paletteTitle.innerText = currentSec.name;
    }

    function showSectionStats(event, secIdx) {
        event.stopPropagation();
        const sec = state.sections[secIdx];
        
        let ans = 0, notAns = 0, rev = 0, revAns = 0, notVis = 0;
        for (let i = sec.startIdx; i <= sec.endIdx; i++) {
            const s = state.responses[i].status;
            if (s === 'answered') ans++;
            else if (s === 'not-answered') notAns++;
            else if (s === 'review') rev++;
            else if (s === 'review_answered') revAns++;
            else notVis++;
        }

        if (document.getElementById('tt-sec-name')) document.getElementById('tt-sec-name').innerText = sec.name;
        if (document.getElementById('tt-ans')) document.getElementById('tt-ans').innerText = ans;
        if (document.getElementById('tt-not-ans')) document.getElementById('tt-not-ans').innerText = notAns;
        if (document.getElementById('tt-rev')) document.getElementById('tt-rev').innerText = rev;
        if (document.getElementById('tt-rev-ans')) document.getElementById('tt-rev-ans').innerText = revAns;
        if (document.getElementById('tt-not-vis')) document.getElementById('tt-not-vis').innerText = notVis;

        const rect = event.target.getBoundingClientRect();
        if (DOM.sectionTooltip) {
            DOM.sectionTooltip.style.display = 'flex';
            DOM.sectionTooltip.style.top = (rect.bottom + 10) + 'px';
            
            let leftPos = rect.left;
            if (leftPos + 240 > window.innerWidth) {
                leftPos = window.innerWidth - 250;
            }
            DOM.sectionTooltip.style.left = leftPos + 'px';
        }
    }

    function beginExamSession(startIdx = 0) {
        if (state.language === 'en') {
            if (DOM.btnLangEn) DOM.btnLangEn.classList.add('active'); 
            if (DOM.btnLangHi) DOM.btnLangHi.classList.remove('active');
        } else {
            if (DOM.btnLangHi) DOM.btnLangHi.classList.add('active'); 
            if (DOM.btnLangEn) DOM.btnLangEn.classList.remove('active');
        }

        state.questionEnteredAt = Date.now();
        startTimer();
        clearInterval(state.autoSaveInterval);
        if (!state.isDrillMode) {
            state.autoSaveInterval = setInterval(saveDraftState, 10000);
        }
        renderSectionsUI();
        renderPalette();
        goToQuestion(startIdx);
    }

    function startExam() {
        if (DOM.instPanel) DOM.instPanel.style.display = 'none';
        beginExamSession(0);
    }

    function startWrongOnlyDrill() {
        const wrongIndices = [];
        state.questions.forEach((q, i) => {
            const ans = state.responses[i] ? state.responses[i].selected : null;
            if (ans === null || ans === undefined || ans !== q.answer) {
                wrongIndices.push(i);
            }
        });
        if (!wrongIndices.length) {
            showToastMsg("100% Score! No wrong or skipped questions to drill.");
            return;
        }

        state.isDrillMode = true;
        state.questions = wrongIndices.map(idx => state.allOriginalQuestions[idx] || state.questions[idx]);
        state.sections = [{ name: `Wrong & Skipped Drill (${state.questions.length} Qs)`, startIdx: 0, endIdx: state.questions.length - 1, qCount: state.questions.length }];
        state.responses = {};
        state.questionTimes = {};
        state.questions.forEach((_, i) => {
            state.responses[i] = { selected: null, status: 'not-visited' };
            state.questionTimes[i] = 0;
        });

        clearInterval(state.timerInterval);
        clearInterval(state.autoSaveInterval);
        state.totalDurationMinutes = Math.max(10, state.questions.length);
        state.timeLeftSeconds = state.totalDurationMinutes * 60;

        if (DOM.resultPanel) DOM.resultPanel.style.display = 'none';
        if (DOM.title) DOM.title.innerText = `${state.testTitle} (Mistake Drill)`;

        beginExamSession(0);
        showToastMsg(`Started drill with ${state.questions.length} wrong/skipped questions!`);
    }

    function toggleMidTestInstructions() {
        const modal = DOM.midTestModal;
        if (modal) modal.style.display = modal.style.display === 'flex' ? 'none' : 'flex';
    }

    function toggleRightPanel() {
        state.isPanelHidden = !state.isPanelHidden;
        if (DOM.rightPanel) {
            if (state.isPanelHidden) {
                DOM.rightPanel.classList.add('collapsed');
                if (DOM.panelArrow) DOM.panelArrow.classList.replace('fa-chevron-left', 'fa-chevron-right');
            } else {
                DOM.rightPanel.classList.remove('collapsed');
                if (DOM.panelArrow) DOM.panelArrow.classList.replace('fa-chevron-right', 'fa-chevron-left');
            }
        }
    }

    function startTimer() {
        clearInterval(state.timerInterval);
        state.timerInterval = setInterval(() => {
            if (state.timeLeftSeconds <= 0) {
                clearInterval(state.timerInterval);
                submitTest(true); 
                return;
            }
            state.timeLeftSeconds--;
            
            const h = Math.floor(state.timeLeftSeconds / 3600).toString().padStart(2, '0');
            const m = Math.floor((state.timeLeftSeconds % 3600) / 60).toString().padStart(2, '0');
            const s = (state.timeLeftSeconds % 60).toString().padStart(2, '0');
            if (DOM.timer) DOM.timer.innerText = `${h}:${m}:${s}`;
        }, 1000);
    }

    function changeLanguage(lang) {
        state.language = lang;
        if (lang === 'en') {
            if (DOM.btnLangEn) DOM.btnLangEn.classList.add('active'); 
            if (DOM.btnLangHi) DOM.btnLangHi.classList.remove('active');
        } else {
            if (DOM.btnLangHi) DOM.btnLangHi.classList.add('active'); 
            if (DOM.btnLangEn) DOM.btnLangEn.classList.remove('active');
        }
        goToQuestion(state.currentIndex); 
    }

    function goToQuestion(index) {
        if (index < 0 || index >= state.questions.length) return;
        
        if (index !== state.currentIndex) {
            recordCurrentQuestionTime();
        } else if (state.questionEnteredAt === null) {
            state.questionEnteredAt = Date.now();
        }

        if (state.responses[state.currentIndex] && state.responses[state.currentIndex].status === 'not-visited') {
            state.responses[state.currentIndex].status = 'not-answered';
        }
        
        state.currentIndex = index;
        const q = state.questions[index];
        const res = state.responses[index];

        if (res.status === 'not-visited') res.status = 'not-answered';

        if (DOM.qNum) DOM.qNum.innerText = `Question No. ${index + 1} / ${state.questions.length}`;
        
        const resolved = resolveQuestionContent(q, state.language);

        let optionsHtml = resolved.options.map((opt, i) => {
            const isChecked = res.selected === i ? 'checked' : '';
            return `
                <label class="option-label" style="position:relative; z-index:2;">
                    <input type="radio" name="exam_q" value="${i}" ${isChecked} onchange="engine.selectOption(${i})">
                    <span>${opt}</span>
                </label>
            `;
        }).join('');

        const fontClass = resolved.displayLang === 'hi' ? "font-family: 'Noto Sans Devanagari', sans-serif;" : "";
        const autoBadgeHtml = resolved.autoFallbackLabel
            ? `<div><span class="auto-lang-pill"><i class="fa-solid fa-language"></i> ${resolved.autoFallbackLabel}</span></div>`
            : '';

        if (DOM.qContent) {
            DOM.qContent.innerHTML = `
                ${autoBadgeHtml}
                <div id="ui-q-text-container" style="margin-bottom: 16px; font-weight: 600; line-height: 1.58; position:relative; z-index:2; ${fontClass}">${resolved.text}</div>
                <div>${optionsHtml}</div>
            `;
        }

        adjustFontSize(0); 
        renderSectionsUI();
        renderPalette();
    }
    
    function adjustFontSize(step) {
        state.fontSize += step;
        const minFont = window.innerWidth <= 800 ? 12.5 : 13.5;
        if (state.fontSize < minFont) state.fontSize = minFont;
        if (state.fontSize > 16) state.fontSize = 16;
        
        const qText = document.getElementById('ui-q-text-container');
        if (qText) qText.style.fontSize = state.fontSize + 'px';
        
        if (DOM.qContent) {
            const options = DOM.qContent.querySelectorAll('.option-label');
            options.forEach(opt => {
                opt.style.fontSize = (state.fontSize - 1) + 'px'; 
            });
        }
    }

    function renderPalette() {
        let html = '';
        let ans = 0, notAns = 0, rev = 0, revAns = 0, notVis = 0;

        state.questions.forEach((_, i) => {
            const status = state.responses[i].status;
            let cssClass = '';
            
            if (status === 'answered') { cssClass = 'answered'; ans++; }
            else if (status === 'not-answered') { cssClass = 'not-answered'; notAns++; }
            else if (status === 'review') { cssClass = 'review'; rev++; }
            else if (status === 'review_answered') { cssClass = 'review-answered'; revAns++; }
            else { notVis++; }

            const isCurrent = i === state.currentIndex ? 'box-shadow: 0 0 0 2px var(--text-main);' : '';

            html += `<div class="q-bubble ${cssClass}" style="${isCurrent}" onclick="engine.jumpTo(${i})">${i + 1}</div>`;
        });

        if (DOM.palette) DOM.palette.innerHTML = html;

        if (DOM.legAns) DOM.legAns.innerText = ans;
        if (DOM.legNotAns) DOM.legNotAns.innerText = notAns;
        if (DOM.legRev) DOM.legRev.innerText = rev;
        if (DOM.legRevAns) DOM.legRevAns.innerText = revAns;
        if (DOM.legNotVis) DOM.legNotVis.innerText = notVis;

        updateProgressBar();
    }

    function selectOption(idx) {
        const res = state.responses[state.currentIndex];
        res.selected = idx;
        res.status = (res.status === 'review' || res.status === 'review_answered') ? 'review_answered' : 'answered';
        renderPalette();
        saveDraftState();
    }

    function saveAndNext() {
        const res = state.responses[state.currentIndex];
        res.status = res.selected !== null ? 'answered' : 'not-answered';
        saveDraftState();
        
        if (state.currentIndex < state.questions.length - 1) {
            goToQuestion(state.currentIndex + 1);
        } else {
            renderPalette(); 
        }
    }

    function previousQuestion() {
        if (state.currentIndex > 0) {
            goToQuestion(state.currentIndex - 1);
        }
    }

    function markForReview() {
        const res = state.responses[state.currentIndex];
        res.status = res.selected !== null ? 'review_answered' : 'review';
        saveDraftState();
        
        if (state.currentIndex < state.questions.length - 1) {
            goToQuestion(state.currentIndex + 1);
        } else {
            renderPalette();
        }
    }

    function clearResponse() {
        const res = state.responses[state.currentIndex];
        res.selected = null;
        res.status = 'not-answered';
        saveDraftState();
        goToQuestion(state.currentIndex); 
    }

    function jumpTo(idx) {
        goToQuestion(idx);
        if (window.innerWidth <= 800) {
            const rp = document.getElementById('right-panel');
            if (rp) rp.classList.remove('open');
        }
    }

    function submitTest(isAuto = false) {
        if (isAuto) {
            finalSubmit();
            return;
        }

        let answered = 0, notAnswered = 0, review = 0, reviewAns = 0, notVisited = 0;
        state.questions.forEach((_, i) => {
            const s = state.responses[i].status;
            if (s === 'answered') answered++;
            else if (s === 'not-answered') notAnswered++;
            else if (s === 'review') review++;
            else if (s === 'review_answered') reviewAns++;
            else if (s === 'not-visited') notVisited++;
        });

        if (DOM.sumAnswered) DOM.sumAnswered.innerText = answered;
        if (DOM.sumNotAnswered) DOM.sumNotAnswered.innerText = notAnswered;
        if (DOM.sumReview) DOM.sumReview.innerText = review;
        if (DOM.sumReviewAns) DOM.sumReviewAns.innerText = reviewAns;
        if (DOM.sumNotVisited) DOM.sumNotVisited.innerText = notVisited;

        if (DOM.summaryPanel) DOM.summaryPanel.style.display = 'flex';
        if (window.innerWidth <= 800) {
            const rp = document.getElementById('right-panel');
            if (rp) rp.classList.remove('open');
        }
    }

    function resumeTest() {
        if (DOM.summaryPanel) DOM.summaryPanel.style.display = 'none';
    }

    function generateSubjectSummaryHtml(penaltyAmount) {
        if (!state.sections || state.sections.length <= 1) return ''; 

        const posMark = state.positiveMark || 1;
        const negMark = penaltyAmount || 0;

        let html = `
        <div style="background: var(--card-bg); border-radius: 14px; border: 1px solid rgba(37, 99, 235, 0.2); box-shadow: 0 6px 20px rgba(15, 23, 42, 0.07), 0 1px 3px rgba(15, 23, 42, 0.04); overflow: hidden;">
            <div style="padding: 11px 14px; background: rgba(37, 99, 235, 0.06); border-bottom: 1px solid var(--border-color);">
                <h3 style="margin: 0; font-size: 0.92rem; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px;">
                    <i class="fa-solid fa-chart-pie" style="color: var(--primary);"></i> Subject-wise Analytics
                </h3>
            </div>
            <div style="overflow-x: auto;">
                <table style="width: 100%; border-collapse: collapse;">
                    <thead>
                        <tr style="border-bottom: 1px solid var(--border-color); background: var(--input-bg);">
                            <th style="padding: 8px 10px; text-align: left; font-size: 0.66rem; font-weight: 800; color: var(--text-sec); text-transform: uppercase;">Subject</th>
                            <th style="padding: 8px 6px; text-align: center; font-size: 0.66rem; font-weight: 800; color: #16a34a; text-transform: uppercase;">R</th>
                            <th style="padding: 8px 6px; text-align: center; font-size: 0.66rem; font-weight: 800; color: #dc2626; text-transform: uppercase;">W</th>
                            <th style="padding: 8px 6px; text-align: center; font-size: 0.66rem; font-weight: 800; color: var(--text-sec); text-transform: uppercase;">Marks</th>
                            <th style="padding: 8px 10px; text-align: center; font-size: 0.66rem; font-weight: 800; color: var(--text-sec); text-transform: uppercase;">Acc</th>
                        </tr>
                    </thead>
                    <tbody>
        `;

        let gTotal = 0, gCorr = 0, gWro = 0;

        state.sections.forEach(sec => {
            let sTot = sec.qCount;
            let sAtt = 0, sCorr = 0, sWro = 0;
            
            for (let i = sec.startIdx; i <= sec.endIdx; i++) {
                let ans = state.responses[i].selected;
                if (ans !== null && ans !== undefined) {
                    sAtt++;
                    if (ans === state.questions[i].answer) sCorr++;
                    else sWro++;
                }
            }
            
            gTotal += sTot; gCorr += sCorr; gWro += sWro;
            const sMarks = Math.max(0, (sCorr * posMark) - (sWro * negMark)).toFixed(1).replace(/\.0$/, '');
            const sAcc = sAtt > 0 ? Math.round((sCorr / sAtt) * 100) : 0;
            const barColor = sAcc >= 75 ? '#16a34a' : (sAcc >= 50 ? '#d97706' : '#dc2626');

            html += `
                <tr style="border-bottom: 1px dashed var(--border-color);">
                    <td style="padding: 8px 10px; font-weight: 700; color: var(--text-main); font-size: 0.76rem; line-height: 1.25;">${sec.name} <span style="font-size:0.66rem; color:var(--text-sec); font-weight:600;">(${sTot})</span></td>
                    <td style="padding: 8px 6px; text-align: center; font-weight: 800; color: #16a34a; font-size: 0.78rem;">${sCorr}</td>
                    <td style="padding: 8px 6px; text-align: center; font-weight: 800; color: #dc2626; font-size: 0.78rem;">${sWro}</td>
                    <td style="padding: 8px 6px; text-align: center; font-weight: 800; color: var(--primary); font-size: 0.78rem;">${sMarks}</td>
                    <td style="padding: 8px 10px; text-align: center;">
                        <div class="subj-acc-wrap">
                            <span style="font-size:0.7rem; font-weight:800; color:var(--text-main);">${sAcc}%</span>
                            <div class="subj-acc-bar"><div class="subj-acc-fill" style="width:${sAcc}%; background:${barColor};"></div></div>
                        </div>
                    </td>
                </tr>
            `;
        });

        const totalMarksVal = Math.max(0, (gCorr * posMark) - (gWro * negMark)).toFixed(1).replace(/\.0$/, '');
        const totalAccVal = (gCorr + gWro) > 0 ? Math.round((gCorr / (gCorr + gWro)) * 100) : 0;

        html += `
                <tr style="background: var(--input-bg); border-top: 2px solid var(--border-color);">
                    <td style="padding: 9px 10px; font-weight: 900; color: var(--text-main); font-size: 0.8rem;">Total (${gTotal})</td>
                    <td style="padding: 9px 6px; text-align: center; font-weight: 800; color: #16a34a; font-size: 0.8rem;">${gCorr}</td>
                    <td style="padding: 9px 6px; text-align: center; font-weight: 800; color: #dc2626; font-size: 0.8rem;">${gWro}</td>
                    <td style="padding: 9px 6px; text-align: center; font-weight: 900; color: var(--primary); font-size: 0.8rem;">${totalMarksVal}</td>
                    <td style="padding: 9px 10px; text-align: center; font-weight: 800; color: var(--text-main); font-size: 0.78rem;">${totalAccVal}%</td>
                </tr>
            </tbody></table></div></div>
        `;

        return html;
    }

    function getDetailsHtml() {
        let html = '';
        let counts = { all: state.questions.length, wrong: 0, skipped: 0, correct: 0, marked: 0 };

        state.questions.forEach((q, i) => {
            const r = state.responses[i] || {};
            const ans = r.selected;
            const isMarked = r.status === 'review' || r.status === 'review_answered';
            if (isMarked) counts.marked++;

            const qTime = state.questionTimes[i] || 0;
            const timeBadge = qTime > 0 ? `<span class="res-q-badge badge-time"><i class="fa-regular fa-clock"></i> ${qTime}s</span>` : '';

            let statusClass = '';
            let statusBadge = '';
            let trapBadge = '';
            
            if (ans === null || ans === undefined) {
                statusClass = 'skipped';
                counts.skipped++;
                statusBadge = '<span class="res-q-badge badge-skipped">Skipped</span>';
            } else if (ans === q.answer) {
                statusClass = 'correct';
                counts.correct++;
                statusBadge = '<span class="res-q-badge badge-correct"><i class="fa-solid fa-check"></i> Correct</span>';
            } else {
                statusClass = 'wrong';
                counts.wrong++;
                statusBadge = '<span class="res-q-badge badge-wrong"><i class="fa-solid fa-xmark"></i> Incorrect</span>';
                if (qTime > 60) {
                    trapBadge = '<span class="res-q-badge badge-trap"><i class="fa-solid fa-triangle-exclamation"></i> Time Trap</span>';
                }
            }

            const markedBadge = isMarked ? '<span class="res-q-badge badge-marked"><i class="fa-solid fa-bookmark"></i> Marked</span>' : '';
            const secName = getSectionNameForIndex(i);
            const secTagHtml = (secName && state.sections.length > 1)
                ? `<span class="res-q-sec-tag" title="${secName}">${secName}</span>`
                : '';

            let optsHtml = (q.options || []).map((opt, optIdx) => {
                let optClass = '';
                let icon = '<div style="width:16px; flex-shrink:0; font-weight:800; color:var(--text-sec); font-size:0.72rem;">' + String.fromCharCode(65 + optIdx) + '.</div>'; 
                let tagHtml = '';

                if (optIdx === q.answer) {
                    optClass = 'is-correct';
                    icon = '<div style="width:16px; flex-shrink:0;"><i class="fa-solid fa-check-circle" style="color:#16a34a;"></i></div>';
                    tagHtml = '<span class="res-opt-tag tag-ans">Correct</span>';
                } else if (optIdx === ans && ans !== q.answer) {
                    optClass = 'is-wrong';
                    icon = '<div style="width:16px; flex-shrink:0;"><i class="fa-solid fa-times-circle" style="color:#dc2626;"></i></div>';
                    tagHtml = '<span class="res-opt-tag tag-yours">Yours</span>';
                }
                
                return `
                    <div class="res-opt ${optClass}">
                        ${icon}
                        <div style="flex:1; z-index:2; position:relative;">${opt}</div>
                        ${tagHtml}
                    </div>
                `;
            }).join('');

            const qEn = (q.questionEn || '').trim();
            const qHi = (q.questionHi || '').trim();
            const qEnHtml = qEn ? `<div class="res-q-text-en" style="font-weight:600; font-size:0.88rem; color:var(--text-main); line-height:1.42;">${qEn}</div>` : '';
            const qHiHtml = qHi ? `<div class="res-q-text-hi" style="font-weight:500; font-size:0.83rem; color:${qEn ? 'var(--text-sec)' : 'var(--text-main)'}; font-family:'Noto Sans Devanagari', sans-serif; line-height:1.45;">${qHi}</div>` : '';

            const explHtml = q.explanation
                ? `<div class="res-explanation-box"><strong><i class="fa-solid fa-lightbulb" style="color:var(--primary);"></i> Explanation:</strong> ${q.explanation.replace(/\n/g, '<br>')}</div>`
                : '';

            html += `
                <div class="res-q-card ${statusClass}" data-status="${statusClass}" data-marked="${isMarked ? 'true' : 'false'}" style="position:relative; z-index:2;">
                    <div class="res-q-head">
                        <div style="display:flex; align-items:center; gap:6px; min-width:0;">
                            <span class="res-q-num-pill">Q.${i+1}</span>
                            ${secTagHtml}
                            ${timeBadge}
                        </div>
                        <div style="display:flex; gap:4px; flex-wrap:wrap; flex-shrink:0; align-items:center;">
                            ${trapBadge}${markedBadge}${statusBadge}
                            <button onclick="engine.openReportModal(${i})" title="Report Question" style="background:transparent; border:none; color:var(--text-sec); cursor:pointer; padding:2px 4px; font-size:0.72rem;"><i class="fa-regular fa-flag"></i></button>
                        </div>
                    </div>
                    ${qEnHtml}
                    ${qHiHtml}
                    <div style="display:flex; flex-direction:column; gap:6px;">
                        ${optsHtml}
                    </div>
                    ${explHtml}
                </div>
            `;
        });
        return { html, counts };
    }

    function filterSolutions(filterType, btnEl) {
        const bar = document.getElementById('solutions-filter-bar');
        if (bar) {
            bar.querySelectorAll('.sol-filter-btn').forEach(b => b.classList.remove('active'));
            if (btnEl) btnEl.classList.add('active');
        }
        const cards = document.querySelectorAll('#solutions-grid .res-q-card');
        cards.forEach(card => {
            const st = card.getAttribute('data-status');
            const mk = card.getAttribute('data-marked') === 'true';
            if (filterType === 'all') card.style.display = 'flex';
            else if (filterType === 'marked') card.style.display = mk ? 'flex' : 'none';
            else card.style.display = (st === filterType) ? 'flex' : 'none';
        });
    }

    function attachReattemptListeners() {
        const buttons = document.querySelectorAll('button');
        buttons.forEach(btn => {
            const btnText = btn.innerText.toLowerCase();
            if (btnText.includes('re-attempt') || btnText.includes('reattempt')) {
                btn.onclick = null; 
                btn.onclick = function() {
                    showReattemptConfirmModal(() => {
                        clearDraftState();
                        localStorage.removeItem(`mock_history_${window.HPGK_User?.uid || 'guest'}_${state.testId}`);
                        localStorage.removeItem(`mock_history_${state.testId}`);
                        const currentUrl = new URL(window.location.href);
                        currentUrl.searchParams.delete('mode');
                        window.location.href = currentUrl.toString();
                    });
                };
            }
        });
    }

    function shareResult() {
        const s = state.lastResultSummary;
        if (!s) return;
        const shareText = `HimCrack Mock Result — ${state.testTitle}\nScore: ${s.finalScore}/${s.totalMarks} | Accuracy: ${s.accuracy}%\nCorrect: ${s.correct} | Wrong: ${s.wrong} | Skipped: ${s.unattempted}\nPractice on: https://himcrack.com`;
        if (navigator.share) {
            navigator.share({ title: `${state.testTitle} Result`, text: shareText }).catch(() => {});
        } else if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(shareText).then(() => {
                showToastMsg("Score summary copied! Ready to share.");
            }).catch(() => {});
        }
    }

    function renderFinalResultUI(finalScore, totalQs, accuracy, timeTakenStr, correct, wrong, unattempted, timeTakenSecs = null) {
        const totalMarks = Number((totalQs * (state.positiveMark || 1)).toFixed(2));
        const scorePct = totalMarks > 0 ? Math.round((parseFloat(finalScore) / totalMarks) * 100) : 0;
        const attemptedCount = correct + wrong;

        state.lastResultSummary = { finalScore, totalMarks, accuracy, correct, wrong, unattempted };

        if (DOM.resExamLabel) DOM.resExamLabel.innerText = state.isDrillMode ? `${state.testTitle} (Mistake Drill)` : (state.testTitle || 'Scorecard');
        if (DOM.resScoreVal) DOM.resScoreVal.innerHTML = `${finalScore} <span style="font-size:0.75em; font-weight:700; color:var(--text-sec);">/ ${totalMarks}</span>`;
        if (DOM.resAccVal) DOM.resAccVal.innerText = accuracy + '%';
        if (DOM.resAttemptedVal) DOM.resAttemptedVal.innerText = `${attemptedCount} / ${totalQs}`;

        if (DOM.resAccRingFill) {
            const circ = 119.4;
            const offset = circ - (circ * Math.max(0, Math.min(100, accuracy))) / 100;
            DOM.resAccRingFill.style.strokeDashoffset = offset.toFixed(1);
            DOM.resAccRingFill.style.stroke = accuracy >= 75 ? '#16a34a' : (accuracy >= 50 ? '#d97706' : '#dc2626');
        }

        if (DOM.resTimeVal) DOM.resTimeVal.innerText = timeTakenStr;
        if (DOM.resAvgTimeVal) {
            if (timeTakenSecs !== null && totalQs > 0) {
                DOM.resAvgTimeVal.innerText = Math.round(timeTakenSecs / totalQs) + 's';
            } else {
                DOM.resAvgTimeVal.innerText = '--';
            }
        }
        if (DOM.resPerfBadge) {
            DOM.resPerfBadge.classList.remove('mid', 'low');
            if (scorePct >= 75) {
                DOM.resPerfBadge.innerHTML = `<i class="fa-solid fa-trophy"></i> Safe Zone (${scorePct}%)`;
            } else if (scorePct >= 55) {
                DOM.resPerfBadge.classList.add('mid');
                DOM.resPerfBadge.innerHTML = `<i class="fa-solid fa-chart-line"></i> Good (${scorePct}%)`;
            } else {
                DOM.resPerfBadge.classList.add('low');
                DOM.resPerfBadge.innerHTML = `<i class="fa-solid fa-bolt"></i> Needs Push (${scorePct}%)`;
            }
        }

        if (totalQs > 0) {
            const pCorr = (correct / totalQs) * 100;
            const pWrong = (wrong / totalQs) * 100;
            const pSkip = Math.max(0, 100 - pCorr - pWrong);
            if (DOM.resDistCorr) DOM.resDistCorr.style.width = pCorr.toFixed(1) + '%';
            if (DOM.resDistWrong) DOM.resDistWrong.style.width = pWrong.toFixed(1) + '%';
            if (DOM.resDistSkip) DOM.resDistSkip.style.width = pSkip.toFixed(1) + '%';
        }

        if (DOM.resCorrVal) DOM.resCorrVal.innerText = correct;
        if (DOM.resWrongVal) DOM.resWrongVal.innerText = wrong;
        if (DOM.resSkipVal) DOM.resSkipVal.innerText = unattempted;

        injectAdvancedResultStyles();

        let penaltyTextStr = DOM.penaltyText ? DOM.penaltyText.innerText : "0.25";
        let penaltyAmount = parseFloat(penaltyTextStr) || 0;

        const { html: detailsHtml, counts } = getDetailsHtml();
        const summaryHtml = generateSubjectSummaryHtml(penaltyAmount);
        const drillCount = counts.wrong + counts.skipped;
        const drillBtnHtml = (!state.isDrillMode && drillCount > 0)
            ? `<button class="btn-drill-wrong" onclick="engine.startWrongOnlyDrill()"><i class="fa-solid fa-bolt"></i> Drill Wrong &amp; Skipped (${drillCount})</button>`
            : '';

        const filterBarHtml = `
            <div class="solutions-filter-bar" id="solutions-filter-bar">
                <button class="sol-filter-btn active" onclick="engine.filterSolutions('all', this)">All <span class="f-cnt">${counts.all}</span></button>
                <button class="sol-filter-btn f-wrong" onclick="engine.filterSolutions('wrong', this)">Wrong <span class="f-cnt">${counts.wrong}</span></button>
                <button class="sol-filter-btn f-skipped" onclick="engine.filterSolutions('skipped', this)">Skipped <span class="f-cnt">${counts.skipped}</span></button>
                <button class="sol-filter-btn f-correct" onclick="engine.filterSolutions('correct', this)">Correct <span class="f-cnt">${counts.correct}</span></button>
                ${counts.marked > 0 ? `<button class="sol-filter-btn f-marked" onclick="engine.filterSolutions('marked', this)">Marked <span class="f-cnt">${counts.marked}</span></button>` : ''}
            </div>
        `;

        if (DOM.resDetailedList) {
            DOM.resDetailedList.innerHTML = `
                <div class="advanced-results-container">
                    <div class="advanced-results-left">
                        <div class="solutions-header-card">
                            <div class="solutions-top-bar">
                                <h3 style="font-size: 0.96rem; color: var(--text-main); margin: 0; font-weight: 800; display:flex; align-items:center; gap:6px;"><i class="fa-solid fa-list-check" style="color:var(--primary);"></i> Detailed Solutions</h3>
                                ${drillBtnHtml}
                            </div>
                            ${filterBarHtml}
                        </div>
                        <div class="solutions-grid" id="solutions-grid">
                            ${detailsHtml}
                        </div>
                    </div>
                    ${summaryHtml ? `
                    <div class="advanced-results-right">
                        ${summaryHtml}
                    </div>
                    ` : ''}
                </div>
            `;
        }
        
        if (DOM.resultPanel) DOM.resultPanel.style.display = 'flex';
        attachReattemptListeners();
    }

    async function finalSubmit() {
        clearInterval(state.timerInterval);
        clearInterval(state.autoSaveInterval);
        recordCurrentQuestionTime();

        if (DOM.summaryPanel) DOM.summaryPanel.style.display = 'none';
        if (DOM.secTitle) DOM.secTitle.innerText = "Calculating Score...";
        if (DOM.secDesc) DOM.secDesc.innerText = state.isDrillMode ? "Preparing your drill analytics..." : "Saving result securely to the cloud. Please don't refresh.";
        if (DOM.blocker) DOM.blocker.style.display = 'flex';
        
        let correct = 0, wrong = 0, unattempted = 0;
        let penaltyTextStr = DOM.penaltyText ? DOM.penaltyText.innerText : "0.25";
        let penaltyAmount = parseFloat(penaltyTextStr) || 0;

        state.questions.forEach((q, i) => {
            let ans = state.responses[i].selected;
            if (ans === null || ans === undefined) {
                unattempted++;
            } else if (ans === q.answer) {
                correct++;
            } else {
                wrong++;
            }
        });

        let rawScore = (correct * (state.positiveMark || 1)) - (wrong * penaltyAmount);
        let finalScore = Math.max(0, rawScore).toFixed(2); 
        let totalQs = state.questions.length;
        let accuracy = (correct + wrong) > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;
        
        let totalTimeSecs = (state.totalDurationMinutes || 120) * 60;
        let timeTakenSecs = Math.max(0, totalTimeSecs - state.timeLeftSeconds);
        let timeMin = Math.floor(timeTakenSecs / 60);
        let timeSec = timeTakenSecs % 60;
        let timeTakenStr = `${timeMin}m ${timeSec}s`;

        if (!state.isDrillMode) {
            clearDraftState();
            localStorage.setItem(
                `mock_history_${window.HPGK_User?.uid || 'guest'}_${state.testId}`,
                JSON.stringify({ responses: state.responses, questionTimes: state.questionTimes, timeTakenSecs })
            );

            try {
                const { getApp, getApps } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
                if (getApps().length > 0) {
                    const app = getApp();
                    const { getFirestore, collection, addDoc } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");
                    const db = getFirestore(app);
                    
                    const user = window.HPGK_User;
                    if (user && user.uid) {
                        const appId = 'hpgk-quiz'; 
                        await addDoc(collection(db, 'artifacts', appId, 'users', user.uid, 'scores'), {
                            testId: state.testId,
                            category: state.exam,
                            score: parseFloat(finalScore),
                            total: totalQs,
                            correct: correct,
                            wrong: wrong,
                            accuracy: accuracy,
                            timeTaken: timeTakenSecs,
                            timestamp: Date.now()
                        });
                    }
                }
            } catch(e) {
                console.error("Firebase Sync Error:", e);
            }
        }

        if (DOM.blocker) DOM.blocker.style.display = 'none';
        renderFinalResultUI(finalScore, totalQs, accuracy, timeTakenStr, correct, wrong, unattempted, timeTakenSecs);
    }

    function showResultPanelDirectly(savedTimeTaken = null) {
        let correct = 0, wrong = 0, unattempted = 0;
        let penaltyTextStr = DOM.penaltyText ? DOM.penaltyText.innerText : "0.25";
        let penaltyAmount = parseFloat(penaltyTextStr) || 0;

        state.questions.forEach((q, i) => {
            let ans = state.responses[i].selected;
            if (ans === null || ans === undefined) {
                unattempted++;
            } else if (ans === q.answer) {
                correct++;
            } else {
                wrong++;
            }
        });

        let rawScore = (correct * (state.positiveMark || 1)) - (wrong * penaltyAmount);
        let finalScore = Math.max(0, rawScore).toFixed(2); 
        let totalQs = state.questions.length;
        let accuracy = (correct + wrong) > 0 ? Math.round((correct / (correct + wrong)) * 100) : 0;

        let timeTakenStr = "Prev";
        if (savedTimeTaken !== null) {
            const m = Math.floor(savedTimeTaken / 60);
            const s = savedTimeTaken % 60;
            timeTakenStr = `${m}m ${s}s`;
        }
        
        renderFinalResultUI(finalScore, totalQs, accuracy, timeTakenStr, correct, wrong, unattempted, savedTimeTaken);
    }

    window.addEventListener('DOMContentLoaded', () => { init(); });

    return {
        startExam,
        startWrongOnlyDrill,
        openReportModal,
        handleInstLanguageChange,
        changeLanguage,
        adjustFontSize,
        selectOption,
        saveAndNext,
        previousQuestion,
        markForReview,
        clearResponse,
        jumpTo,
        submitTest,
        resumeTest,
        finalSubmit,
        toggleMidTestInstructions,
        toggleRightPanel,
        showSectionStats,
        filterSolutions,
        shareResult
    };

})();
window.engine = engine;
