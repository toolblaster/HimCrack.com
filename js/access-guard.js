/**
 * --------------------------------------------------------------------------
 * HPGK ACCESS GUARD (MCQ Free + Login Required | Mock Rules Preserved)
 * --------------------------------------------------------------------------
 * Manages guest preview limits, login prompts for guests, and full free
 * MCQ access for authenticated users, while preserving pass validation helpers.
 * --------------------------------------------------------------------------
 */

(function() {
    const GUEST_QUESTION_LIMIT = 30;

    function isAuthenticatedUser(user) {
        return Boolean(user && (user.isLoggedIn === true || user.uid));
    }

    function getCountdownState() {
        return { remainingSeconds: 0, isExpired: true, isActive: false };
    }

    function startBonusTimer() {
        return Date.now();
    }

    function claimBonusOnLogin() {
        // All 6,500+ topic MCQs are free with Google login (legacy +10 bonus retired)
    }

    function getUserQuotaLimit() {
        const user = window.HPGK_User || { isLoggedIn: false, passes: {} };
        if (isAuthenticatedUser(user)) {
            return Infinity;
        }
        return GUEST_QUESTION_LIMIT;
    }

    window.HPGK_Guard = {
        MASTER_KEYS: ['mega_combo_pass', 'vip_lifetime_pass', 'mock_master_pass'],
        BONUS_QUESTIONS_REWARD: 0,

        getCountdownState: getCountdownState,
        startBonusTimer: startBonusTimer,
        claimBonusOnLogin: claimBonusOnLogin,
        getUserQuotaLimit: getUserQuotaLimit,

        getUserKey: function(baseKey) {
            const user = window.HPGK_User;
            if (user && user.isLoggedIn && user.uid) {
                return `hpgk_usr_${user.uid}_${baseKey}`;
            }
            return `hpgk_guest_${baseKey}`;
        },

        canAccessQuestion: function(currentIndex) {
            const access = this.checkAccess(currentIndex);
            return access.status === 'allowed';
        },

        checkAccess: function(currentIndex) {
            const fallbackLimit = (window.PAGE_FREE_LIMIT !== undefined)
                ? Number(window.PAGE_FREE_LIMIT)
                : GUEST_QUESTION_LIMIT;
            const config = window.PAGE_ACCESS || {};
            const loginLimit = (config.loginLimit !== undefined)
                ? Number(config.loginLimit)
                : fallbackLimit;

            const user = window.HPGK_User || { isLoggedIn: false, passes: {} };

            if (isAuthenticatedUser(user)) {
                return { status: 'allowed' };
            }

            if (currentIndex >= loginLimit) {
                return { status: 'blocked_login', limit: loginLimit };
            }

            return { status: 'allowed' };
        },

        showBlocker: function(containerElement, accessState) {
            if (!containerElement) return;

            const limitVal = accessState && accessState.limit ? accessState.limit : GUEST_QUESTION_LIMIT;
            const borderColor = "#2563eb";

            containerElement.innerHTML = `
                <div class="paywall-card" style="border-top-color: ${borderColor};">
                    <div class="paywall-badge" style="background: ${borderColor}1a; color: ${borderColor}; border-color: ${borderColor}40;">
                        FREE WITH GOOGLE LOGIN
                    </div>

                    <div class="paywall-icon-wrap" style="background: ${borderColor}15; color: ${borderColor};">
                        <i class="fa-solid fa-user-shield"></i>
                    </div>

                    <h2 class="paywall-title">Free Guest Limit Reached</h2>
                    <div class="paywall-subtitle">Sign In Free to Unlock All MCQs</div>

                    <p class="paywall-desc">
                        You've completed <strong>${limitVal} Free Guest Questions</strong>. Log in free with Google to unlock all 6,500+ topic MCQs and sync your progress across devices.
                    </p>

                    <button type="button" class="paywall-btn paywall-btn-primary" onclick="window.openLoginModal ? window.openLoginModal() : (window.loginWithGoogle && window.loginWithGoogle())">
                        <i class="fa-brands fa-google"></i>
                        <span>Sign In with Google (Free)</span>
                    </button>
                </div>
            `;

            if (!document.getElementById('guard-paywall-css')) {
                const style = document.createElement('style');
                style.id = 'guard-paywall-css';
                style.textContent = `
                    @keyframes fadeUp {
                        from { opacity: 0; transform: translateY(10px); }
                        to { opacity: 1; transform: translateY(0); }
                    }
                    .paywall-card {
                        position: relative;
                        background: var(--card-bg, #ffffff);
                        border: 1px solid var(--card-border, #e2e8f0);
                        border-top: 4px solid var(--primary, #2563eb);
                        padding: 22px 18px 18px 18px;
                        border-radius: var(--radius-lg, 14px);
                        box-sizing: border-box;
                        width: 100%;
                        text-align: center;
                        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.06);
                        animation: fadeUp 0.3s ease;
                        margin: 10px 0;
                        overflow: hidden;
                    }
                    [data-theme="dark"] .paywall-card {
                        background: rgba(30, 41, 59, 0.96);
                        border-color: rgba(255, 255, 255, 0.1);
                        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
                    }
                    .paywall-badge {
                        display: inline-block;
                        font-size: 0.65rem;
                        font-weight: 800;
                        letter-spacing: 0.8px;
                        text-transform: uppercase;
                        padding: 3px 10px;
                        border-radius: 20px;
                        border: 1px solid transparent;
                        margin-bottom: 10px;
                    }
                    .paywall-icon-wrap {
                        width: 50px;
                        height: 50px;
                        margin: 0 auto 10px auto;
                        border-radius: 50%;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        font-size: 1.35rem;
                    }
                    .paywall-title {
                        font-size: 1.15rem;
                        font-weight: 800;
                        margin: 0 0 3px 0;
                        color: var(--text-main, #0f172a);
                        letter-spacing: -0.3px;
                    }
                    [data-theme="dark"] .paywall-title { color: #f8fafc; }
                    .paywall-subtitle {
                        font-size: 0.8rem;
                        font-weight: 700;
                        color: var(--primary, #2563eb);
                        margin-bottom: 10px;
                    }
                    .paywall-desc {
                        color: var(--text-sec, #64748b);
                        margin: 0 auto 14px auto;
                        font-size: 0.8rem;
                        line-height: 1.45;
                        max-width: 400px;
                        font-weight: 500;
                    }
                    [data-theme="dark"] .paywall-desc { color: #94a3b8; }
                    .paywall-btn {
                        width: 100%;
                        max-width: 260px;
                        margin: 0 auto;
                        padding: 10px 18px;
                        font-size: 0.85rem;
                        font-weight: 800;
                        border-radius: 24px;
                        border: none;
                        cursor: pointer;
                        display: inline-flex;
                        align-items: center;
                        justify-content: center;
                        gap: 8px;
                        transition: transform 0.2s ease, opacity 0.2s ease;
                        font-family: inherit;
                    }
                    .paywall-btn:hover { transform: translateY(-1px); opacity: 0.95; }
                    .paywall-btn-primary {
                        background: var(--primary, #2563eb);
                        color: #ffffff;
                        box-shadow: 0 3px 12px rgba(37, 99, 235, 0.25);
                    }
                `;
                document.head.appendChild(style);
            }
        }
    };
})();
