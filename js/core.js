/**
 * --------------------------------------------------------------------------
 * HPGK CORE SYSTEM & GLOBAL SECURITY (PRODUCTION)
 * Handles Global User Session, Universal UI Protection & Decoy Routing
 * --------------------------------------------------------------------------
 */

(function() {
    // 1. GLOBAL USER OBJECT
    window.HPGK_User = {
        isLoggedIn: false,
        uid: null,
        displayName: null,
        email: null,
        photoURL: null,
        passes: {}
    };

    // CENTRALIZED PASS EXPIRATION VALIDATOR
    window.HPGK_IsPassValid = function(passData) {
        if (!passData || typeof passData !== 'object') return false;

        // 1. Permanent / Lifetime check
        if (passData.expiryDate === 'Lifetime' || passData.expiryTimestamp === 9999) return true;

        // 2. Direct millisecond comparison (if expiryTimestamp exists)
        if (passData.expiryTimestamp !== undefined && passData.expiryTimestamp !== null && passData.expiryTimestamp !== 9999) {
            const ts = Number(passData.expiryTimestamp);
            if (Number.isFinite(ts) && ts > 0) {
                return Date.now() < ts;
            }
        }

        // 2b. ISO timestamp fallback
        if (passData.expiryISO) {
            const isoMs = Date.parse(passData.expiryISO);
            if (!isNaN(isoMs)) {
                return Date.now() < isoMs;
            }
        }

        // 3. String parsing fallback for legacy records (Indian DD/MM/YYYY FIRST before Date.parse!)
        if (typeof passData.expiryDate === 'string' && passData.expiryDate.trim()) {
            const rawDate = passData.expiryDate.trim();

            // Custom Indian string format parser: "DD/MM/YYYY" or "DD/MM/YYYY, HH:MM am/pm"
            try {
                const parts = rawDate.split(/[\s,]+/);
                if (parts.length >= 1 && /^\d{1,2}\/\d{1,2}\/\d{4}$/.test(parts[0])) {
                    const dateParts = parts[0].split('/');
                    const day = parseInt(dateParts[0], 10);
                    const month = parseInt(dateParts[1], 10) - 1;
                    const year = parseInt(dateParts[2], 10);

                    let hours = 23, minutes = 59, seconds = 59;
                    if (parts[1] && parts[1].includes(':')) {
                        const timeParts = parts[1].split(':');
                        hours = parseInt(timeParts[0], 10) || 0;
                        minutes = parseInt(timeParts[1], 10) || 0;
                        seconds = 0;
                        if (parts[2] && parts[2].toLowerCase() === 'pm' && hours < 12) hours += 12;
                        if (parts[2] && parts[2].toLowerCase() === 'am' && hours === 12) hours = 0;
                    }
                    const expTime = new Date(year, month, day, hours, minutes, seconds).getTime();
                    if (Number.isFinite(expTime)) {
                        return Date.now() < expTime;
                    }
                }
            } catch (e) {}

            // Fallback standard Date.parse (e.g., ISO or "Month DD, YYYY")
            const parsed = Date.parse(rawDate);
            if (!isNaN(parsed)) {
                return Date.now() < parsed;
            }
        }

        // 4. Default purchase timestamp fallback (30 days)
        if (passData.timestamp !== undefined && passData.timestamp !== null) {
            const baseTs = Number(passData.timestamp);
            if (Number.isFinite(baseTs) && baseTs > 0) {
                const default30Days = 30 * 24 * 60 * 60 * 1000;
                return Date.now() < (baseTs + default30Days);
            }
        }

        return false;
    };

    window.HPGK_HasActivePass = function(passId) {
        if (!window.HPGK_User || !window.HPGK_User.passes) return false;
        const p = window.HPGK_User.passes[passId];
        return window.HPGK_IsPassValid(p);
    };

    window.HPGK_HasMockMaster = function() {
        if (!window.HPGK_User || !window.HPGK_User.passes) return false;
        return window.HPGK_HasActivePass('mock_master_pass') ||
               window.HPGK_HasActivePass('vip_lifetime_pass') ||
               window.HPGK_HasActivePass('mega_combo_pass');
    };

    const PREMIUM_BTN_SELECTOR = 'button[onclick*="handleTestClick("][onclick*="true)"], button[onclick*="checkAccessAndRedirect("][onclick*="true)"]';

    // CENTRALIZED UI UNLOCKER (For Mock Tests & Master Passes)
    window.HPGK_AutoUnlockPremiumUI = function() {
        if (!window.HPGK_User || !window.HPGK_User.passes) return;

        const hasMockMaster = window.HPGK_HasMockMaster();

        if (hasMockMaster) {
            document.querySelectorAll(PREMIUM_BTN_SELECTOR).forEach(btn => {
                btn.innerHTML = 'Attempt Free <i class="fa-solid fa-arrow-right"></i>';
                btn.classList.remove('btn-pro');
                btn.classList.add('btn-free');
            });

            document.querySelectorAll('.pro-badge').forEach(badge => {
                badge.className = 'tc-badge-common free-badge unlocked';
                badge.innerHTML = '<i class="fa-solid fa-unlock"></i> UNLOCKED';
            });

            document.querySelectorAll('.tc-icon i.fa-lock').forEach(icon => {
                icon.className = 'fa-solid fa-unlock';
                if (icon.parentElement) icon.parentElement.style.color = 'var(--success)';
            });
        } else {
            if (typeof window.HPGK_LockPremiumUI === 'function') window.HPGK_LockPremiumUI();
        }
    };

    // CENTRALIZED UI LOCKER (For Mock Tests & Master Passes)
    window.HPGK_LockPremiumUI = function() {
        document.querySelectorAll(PREMIUM_BTN_SELECTOR).forEach(btn => {
            btn.innerHTML = 'Unlock <i class="fa-solid fa-lock"></i>';
            btn.classList.remove('btn-free');
            btn.classList.add('btn-pro');
        });

        document.querySelectorAll('.unlocked').forEach(badge => {
            badge.className = 'tc-badge-common pro-badge';
            badge.innerHTML = '<i class="fa-solid fa-crown" style="font-size:0.5rem; margin-right:2px;"></i> PRO';
        });

        document.querySelectorAll('.tc-icon i.fa-unlock').forEach(icon => {
            icon.className = 'fa-solid fa-lock';
            if (icon.parentElement) icon.parentElement.style.color = 'var(--text-main)';
        });
    };

    // 2. FIREBASE INITIALIZATION & AUTH LISTENER
    async function initCore() {
        try {
            const { getApp, getApps, initializeApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
            const { getAuth, onAuthStateChanged, signInWithPopup, GoogleAuthProvider } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js");
            const { getFirestore, doc, getDoc, setDoc } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");

            const firebaseConfig = {
                apiKey: "AIzaSyDfz5Y4oVQHl-crnATIv5dMWsw7edSKddQ",
                authDomain: "hpgk-quiz.firebaseapp.com",
                projectId: "hpgk-quiz",
                storageBucket: "hpgk-quiz.firebasestorage.app",
                messagingSenderId: "273909571419",
                appId: "1:273909571419:web:20d5e06d8b582f4d2dc47e"
            };

            const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
            const auth = getAuth(app);
            const db = getFirestore(app);

            if (!window.loginWithGoogle) {
                window.loginWithGoogle = async function() {
                    const provider = new GoogleAuthProvider();
                    return signInWithPopup(auth, provider);
                };
            }

            onAuthStateChanged(auth, async (user) => {
                if (user && !user.isAnonymous) {
                    window.HPGK_User.isLoggedIn = true;
                    window.HPGK_User.uid = user.uid;
                    window.HPGK_User.displayName = user.displayName || null;
                    window.HPGK_User.email = user.email || null;
                    window.HPGK_User.photoURL = user.photoURL || null;
                    window.HPGK_User.passes = {};

                    try {
                        const userDoc = await getDoc(doc(db, 'artifacts', 'hpgk-quiz', 'users', user.uid));
                        if (userDoc.exists() && userDoc.data().passes) {
                            window.HPGK_User.passes = userDoc.data().passes;
                        }
                    } catch (e) {
                        console.error("Error fetching passes:", e);
                    }

                    // Dynamically Lock/Unlock UI strictly for Mock Master / VIP passes
                    if (window.HPGK_HasMockMaster()) {
                        if (typeof window.HPGK_AutoUnlockPremiumUI === 'function') window.HPGK_AutoUnlockPremiumUI();
                    } else {
                        if (typeof window.HPGK_LockPremiumUI === 'function') window.HPGK_LockPremiumUI();
                    }

                    if (typeof window.HPGK_Engine_Refresh === 'function') {
                        window.HPGK_Engine_Refresh();
                    }
                } else {
                    window.HPGK_User.isLoggedIn = false;
                    window.HPGK_User.uid = null;
                    window.HPGK_User.displayName = null;
                    window.HPGK_User.email = null;
                    window.HPGK_User.photoURL = null;
                    window.HPGK_User.passes = {};

                    if (typeof window.HPGK_LockPremiumUI === 'function') window.HPGK_LockPremiumUI();
                    if (typeof window.HPGK_Engine_Refresh === 'function') {
                        window.HPGK_Engine_Refresh();
                    }
                }
            });

            window.HPGK_SaveScore = async function(category, correctCount, totalCount) {
                if (!window.HPGK_User.isLoggedIn || !window.HPGK_User.uid) return;
                try {
                    const safeCatId = category.toLowerCase().replace(/[^a-z0-9]/g, '-');
                    const scoreRef = doc(db, 'artifacts', 'hpgk-quiz', 'users', window.HPGK_User.uid, 'scores', 'topic_' + safeCatId);

                    await setDoc(scoreRef, {
                        category: category,
                        correct: correctCount,
                        total: totalCount,
                        timestamp: Date.now()
                    }, { merge: true });

                } catch (e) {
                    console.error("Cloud sync failed:", e);
                }
            };

        } catch (e) {
            console.error("Core initialization error:", e);
        }
    }

    // 3. UNIVERSAL DECOY INJECTOR
    function injectDecoyTokens() {
        const tokenParam = '_secToken=';

        function getFakeHash() {
            return 'tx_' + Math.random().toString(36).substring(2, 10) + Date.now().toString(16) + '_v9';
        }

        document.querySelectorAll('a[href*="mock-engine/index.html"]').forEach(a => {
            if (!a.href.includes(tokenParam)) {
                const sep = a.href.includes('?') ? '&' : '?';
                a.href = a.href + sep + tokenParam + getFakeHash();
            }
        });

        document.querySelectorAll('[onclick*="mock-engine/index.html"]').forEach(el => {
            let onclickStr = el.getAttribute('onclick');
            if (onclickStr && !onclickStr.includes(tokenParam)) {
                let newOnclick = onclickStr.replace(
                    /(mock-engine\/index\.html(?:\?[^'"]*)?)/,
                    (match) => {
                        const sep = match.includes('?') ? '&' : '?';
                        return match + sep + tokenParam + getFakeHash();
                    }
                );
                el.setAttribute('onclick', newOnclick);
            }
        });
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            injectDecoyTokens();
            initCore();
        });
    } else {
        injectDecoyTokens();
        initCore();
    }
})();
