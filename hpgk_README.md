🏔️ HimCrack (himcrack.com) — Master Technical Documentation & Architecture Guide

Welcome to the comprehensive technical documentation for the HimCrack (https://himcrack.com — "One Mission, Crack it."). This document serves as the single source of truth for both AI models and human developers to understand the system architecture, centralized rendering engines, UI design patterns, database schema, security models, freemium access guards, payment webhooks, and deployment workflows.

📌 1. Project Overview & Core Features

HimCrack is a high-performance, zero-framework EdTech web application tailored for Himachal Pradesh state competitive examinations (HPAS, HPPSC, Allied Services, HP Patwari, HP Panchayat Secretary, Police Constable, HRTC Conductor, etc.) as well as specialized agricultural exams (ICAR JRF, IBPS AFO, NABARD, ADO).

Key Platform Features

Bilingual Engine: Simultaneous rendering of questions, options, and detailed explanations in both English (Inter) and Hindi (Noto Sans Devanagari).

Unified Visual & Hero Architecture:

Topic MCQ & Study Note Hubs (himachal-pradesh-gk/*, subject-quiz/*, study-notes/index.html, study-notes/hpgk-one-liners/index.html, study-notes/hp-district-mastery/index.html, study-notes/hp-revenue-and-land-laws/index.html) share the Topic-Page Glass Hero (.hero-glass-section placed inside .page-header-top directly under <main> with 6 At-a-Glance indicator chips), English-only section divider pills (.section-heading-divider with .divider-tag-lead icon wrapping), 2-column FAQ cards, and bottom interlinked study guide boxes.

Flat One-Liner Mastery Pages: Both study-notes/hpgk-one-liners/ (8 parts, 2,250+ bilingual facts) and study-notes/hp-district-mastery/ (12 districts, 3,600 bilingual facts — 300 per district) use flat <slug>.html URLs connected to ../../js/topic-page-engine.js with showPrint: false and a responsive pill navigation strip.

GPU Anti-Flicker Rendering: High-density grids (.modern-card, .district-card, .fact-row 300-card lists) use hardware-accelerated compositing (transform: translateZ(0); backface-visibility: hidden;) while omitting expensive backdrop-filter blurs on dense card grids to prevent scroll-time text flicker.

Zero-Lag Platform Hubs & User Workspace (index.html, himachal-pradesh-gk/index.html, hp-exam-full-mock-test/*, user/dashboard.html, user/upgrade.html) use clean solid/soft surface cards (--card-bg, --card-bg-soft, --card-highlight) without scroll-blocking backdrop blurs, paired with the signature Royal Blue (#2563eb) radial top glow.

Centralized Zero-Flicker Page Engines:

js/topic-page-engine.js synchronously injects shared styles, quiz toolbars, stats dashboards, mobile "Jump to MCQ Quiz" CTAs, help modals, and header/footer layouts in <head> to eliminate Flash of Unstyled Content (FOUC).

js/mock-series-engine.js renders all 6 exam mock series hubs (HP TET TGT (Arts), HP JOA IT, HP Patwari, HP Panchayat Secretary, HP Police Constable, and HRTC Conductor) from a single central registry (SERIES_REGISTRY) with hasStaticHero support (pairing with static HTML #static-hero-source hero blocks styled centrally in js/mock-series.css for zero-FOUC, zero-CLS first paint), isolated pass sync shimmer states (syncMockSeriesCardsUI()), 2+1 mobile toggle grids, #series-app { min-height: 460px; } CLS prevention, and static SEO FAQ reveal after render.

Free-With-Login MCQ Model: Guests receive 30 free preview questions per topic (loginLimit: 30), while authenticated Google users unlock all 6,500+ topic-wise MCQs 100% free (freeWithLogin: true).

TCS/NTA Exam Simulator (js/mock-engine.js & mock-engine/index.html): Full-length mock test environment featuring multi-section switching, countdown timers, negative marking penalties (-0.25), question palette state tracking, non-blocking custom re-attempt confirmation modals, explanation blocks, and cached solution review (?mode=summary).

Cost-Optimized Cloud Sync: Local question progress is saved immediately in localStorage (with automatic guest-to-user migration on sign-in) and synced to Firestore in batches every 10 answers or on page unload.

Secure Cloud Storage Vault: Full-length mock test JSON question banks stored inside private Firebase Cloud Storage buckets (gs://hpgk-quiz.firebasestorage.app/premium_mocks/) gated by Firebase Auth.

Student Workspace & XP Auto-Unlock (user/dashboard.html): 70/30 Bento dashboard with a dedicated identity hero card, Pass Wallet, Mock Command Center, Topic MCQ Pulse (Strength/Priority Focus + Weak-Spot Targeter), multi-layer referral anti-fraud (24-hour new-account check, device lock, 25-referral/500 XP cap), and instant server-verified XP reward auto-unlocks (12HR_500XP, 24HR_1200XP, 5DAY_2500XP).

Super Admin Control Room (user/admin.html): Consolidated 6-tab management console (Command Center, Reported Qs, Rewards & Claims, Users & Growth, Payment Desk, System & Audit) with a 5-minute inactivity lock, verified-email admin check, 1-click UID copy, real-time revenue analytics, custom Mock Master Pass grants, CSV/email exports, Cloud Run ping diagnostics, and immutable audit logs.

Automated Cloud Functions Gen 2 (index.js): Google Cloud Run (Node.js 22 / @google-cloud/functions-framework) endpoints for razorpayWebhook (timing-safe HMAC verification, atomic renewal stacking, processed_payments idempotency, and refund.processed auto-revocation) and claimXpReward (Firebase ID token auth + server-side XP computation and auto-unlock).

🛠️ 2. Tech Stack & Infrastructure

Layer

Technology / Service

Description

Frontend UI

HTML5, CSS3, Vanilla ES6 JavaScript

Zero-framework architecture for sub-second page loads and zero FOUC.

Icons & Fonts

FontAwesome 6.4, Google Fonts

Inter & Poppins (English) + Noto Sans Devanagari (Hindi).

Database

Firebase Firestore (NoSQL)

Real-time onSnapshot listeners for user passes, referrals, and scores.

Authentication

Firebase Auth (Google OAuth 2.0)

Persistent cross-route sessions with automatic guest progress migration.

Protected Storage

Firebase Cloud Storage

Private bucket (gs://hpgk-quiz.firebasestorage.app) for mock test JSON banks.

Backend Webhook

Google Cloud Run (Node.js 22)

Serverless webhook running firebase-admin SDK for Razorpay verification.

Hosting & CDN

Custom Domain HTTPS (https://himcrack.com)

Edge-cached static asset delivery.

📁 3. Directory Structure & Key Files

/
├── index.html                           # Main Platform Landing Page
├── README.md                            # Master Technical Documentation (This File)
├── .htaccess                            # Hardened Apache Security, Canonical 301 & True HTTP 404 Rules
├── llms.txt                             # AI/LLM Site Discovery Index (https://himcrack.com/llms.txt)
├── firestore.rules                      # Production Firestore Security & Anti-Tampering Rules
├── index.js                             # GCP Cloud Functions Gen 2 (razorpayWebhook & claimXpReward)
├── js/
│   ├── core.js                          # Global User Session, Pass Expiration Validator & Decoy Token Injector
│   ├── layout.js                        # Global Header, Footer, Slide-Out Menu, Login Modal & Toast System
│   ├── style.css                        # Core Theme Tokens, Typography & Global Site Styles (933 lines)
│   ├── mock-series.css                  # Centralized Static-Hero & Breadcrumb CSS for All 6 Mock Series Pages (45 lines)
│   ├── access-guard.js                  # Guest 30-Question Preview Quota & Login Gatekeeper
│   ├── mcq-main.js                      # Bilingual Topic MCQ Engine (Quick 10, Bookmarks, Mistakes, Cloud Sync)
│   ├── topic-page-engine.js             # Shared CSS, Quiz Toolbar, Stats Bar, Print Toggle & Mobile CTA Engine
│   ├── mock-series-engine.js            # Central Mock Series Registry (6 Exams), Shimmer Sync, hasStaticHero & Re-Attempt Engine
│   └── mock-engine.js                   # TCS/NTA Full-Length Exam Simulator & Solution Renderer
├── mock-engine/
│   └── index.html                       # Bilingual TCS/NTA Full-Length Mock Test Interface
├── user/
│   ├── admin.html                       # Super Admin Control Center, Token Vault & Audit Logs
│   ├── dashboard.html                   # Student Analytics, XP Levels, Streak Rewards, Referrals & Pass Vault
│   ├── upgrade.html                     # 2-Card Store (Free MCQ Access vs. Mock Master Pass)
│   └── legal/                           # Platform Legal Documents
│       ├── about.html                   # Platform Overview & Vision
│       ├── privacy.html                 # Privacy Policy
│       └── terms.html                   # Terms & Conditions
├── himachal-pradesh-gk/                 # HP GK Hub & 10 Topic-Wise Study Notes + Bilingual MCQ Pages
│   ├── index.html                       # HP GK Topic Hub (6-Chip Hero + 10 Topic Cards)
│   ├── art-culture/index.html           # Standardized SEO + topic-page-engine.js Template
│   ├── district/index.html
│   ├── economy/index.html
│   ├── environment/index.html
│   ├── famous-people/index.html
│   ├── geography/index.html
│   ├── history/index.html
│   ├── polity/index.html
│   ├── rivers/index.html
│   └── tourism/index.html
├── subject-quiz/
│   ├── computer/                        # Computer Knowledge Hub (14 Chapters, 4,400 EN+HI One-Liners, 252 Traps, 42 Sheets)
│   ├── science/                         # General Science Hub (23 Chapters, 6,750 EN+HI One-Liners, 414 Traps, 69 Sheets)
│   └── general-agriculture/             # Specialized General Agriculture Hub (507+ Bilingual MCQs)
├── agriculture-quiz/
│   └── index.html                       # SEO Redirect to /subject-quiz/general-agriculture/
├── hp-exam-full-mock-test/              # Full-Length Mock Exam Hub (3×2 Grid) & Static-Hero HTML Pages
│   ├── index.html                       # Mock Test Series Hub (All 6 HP Exam Series)
│   ├── hp-tet-arts-mock/index.html      # 10 Full Mock Tests + 8 Official HPBOSE PYPs + Solved PDFs
│   ├── hp-joa-it-mock/index.html        # 10 Full Mock Tests + 7 Official PYPs + 8 HPRCA 2026 Shifts
│   ├── hp-patwari-mock/index.html       # 12 Full Mock Tests + 5 Official PYPs + 24 HPRCA 2026 Shifts
│   ├── hp-panchayat-secretary/index.html # 12 Full Mock Tests + 1 Official PYP + 9 HPRCA 2026 Shifts
│   ├── hp-police-constable-mock/index.html # 12 Full Mock Tests + 8 Official PYPs
│   └── hp-hrtc-conductor-mock/index.html # 12 Full Mock Tests + 4 Official PYPs
└── study-notes/                         # HP GK Revision Notes & Bilingual One-Liners (Glass Hero Style)
    ├── index.html                       # Study Notes Master Hub (6 Core Modules)
    ├── hp-govt-schemes.html             # HP Government Schemes Study Guide
    ├── economic-survey/                 # HP Economic Survey & Budget Notes
    │   ├── index.html
    │   ├── hp-govt-budget.html          # HP Govt Budget Notes
    │   ├── eco-one-liners-part-1..4.html# Economy One-Liners (4 Parts)
    │   └── quiz/index.html              # Economic Survey Quiz
    ├── hp-agriculture-and-horticulture/ # HP Agriculture & Horticulture Study Notes
    │   ├── index.html
    │   ├── hp-agri-one-liners-part-1..4.html # Agri One-Liners (4 Parts)
    │   └── quiz/index.html              # HP Agriculture Quiz
    ├── hp-revenue-and-land-laws/        # HP Revenue & Land Laws Guide + Tools
    │   ├── index.html
    │   ├── hp-land-section-118.html     # Section 118 Tenancy & Land Reforms Guide
    │   ├── land-calculator.html         # HP Land Unit Converter & Portals
    │   └── quiz/index.html              # Revenue & Land Laws Quiz
    ├── hpgk-one-liners/                 # 2,250+ Bilingual One-Liners (8 Flat Parts)
    │   ├── index.html                   # One-Liners Master Hub
    │   ├── hp-gk-one-liner-500-part-1.html
    │   ├── hp-gk-one-liner-250-part-2.html
    │   ├── hp-gk-one-liner-250-part-3.html
    │   ├── hp-gk-one-liner-250-part-4.html
    │   ├── hp-gk-one-liner-250-part-5.html
    │   ├── hp-gk-one-liner-250-part-6.html
    │   ├── hp-gk-one-liner-250-part-7.html
    │   └── hp-gk-one-liner-250-part-8.html
    └── hp-district-mastery/             # 12-District Mastery Hub (3,600 Bilingual One-Liners)
        ├── index.html                   # District Mastery Hub (All 12 Districts, Phase 1–3)
        ├── kangra.html                  # Phase 1: 300 Facts
        ├── mandi.html                   # Phase 1: 300 Facts
        ├── shimla.html                  # Phase 1: 300 Facts
        ├── kullu.html                   # Phase 1: 300 Facts
        ├── chamba.html                  # Phase 2: 300 Facts
        ├── sirmaur.html                 # Phase 2: 300 Facts
        ├── kinnaur.html                 # Phase 2: 300 Facts
        ├── lahaul-spiti.html            # Phase 2: 300 Facts
        ├── solan.html                   # Phase 3: 300 Facts
        ├── bilaspur.html                # Phase 3: 300 Facts
        ├── hamirpur.html                # Phase 3: 300 Facts
        └── una.html                     # Phase 3: 300 Facts








⚙️ 4. Core System Subsystem Architectures

A. Session & Pass Validator (js/core.js)

Initializes Firebase Auth and hydrates window.HPGK_User (isLoggedIn, uid, displayName, photoURL, passes).

Provides centralized pass expiration validation (HPGK_IsPassValid(), HPGK_HasActivePass(), HPGK_HasMockMaster()) supporting millisecond timestamps, legacy date strings, and Lifetime passes.

Dynamically locks/unlocks Mock Master UI elements (HPGK_AutoUnlockPremiumUI() / HPGK_LockPremiumUI()).

Injects decoy security tokens (_secToken) into mock links while keeping text selection/copying enabled across study notes and quiz pages.

B. Guest Preview Quota & Access Controller (js/access-guard.js)

Evaluates guest question counts against window.PAGE_ACCESS.loginLimit (default 30).

Prompts guests with the non-intrusive SaaS Google Login Modal (openLoginModal()) once the 30-question preview is completed.

Grants unlimited free access across all topic-wise MCQs immediately upon Google sign-in (freeWithLogin: true).

C. Shared Topic Page Engine (js/topic-page-engine.js)

Loaded synchronously inside <head> so all layout CSS (hero-glass-section, unified SEO & FAQ containers, responsive grids) renders before first paint (zero FOUC).

Automatically renders the interactive quiz card (#topic-quiz-widget), Quick 10 ribbon, toolbar controls (Backup, Restore, Reset, Quick 10, Shuffle, Mistakes, Bookmarks, A-/A+), stats dashboard, Help Modal, and mobile-only "Jump to MCQ Quiz" button.

Automatically removes any legacy breadcrumb .hero-badge and ensures the Print / PDF button appears on topic pages by default (set showPrint: false in window.TOPIC_META for study-note hubs and flat one-liner pages).

Mobile Hero Typography Standard: H1 at 22px, English description at 12px, and Hindi subtitle at 11px with a compact 3x2 indicator chip grid.

D. Topic MCQ Practice Engine (js/mcq-main.js)

Powers bilingual question rendering, instant answer verification, explanation tooltips, keyword highlighting, bookmarking, mistake review, shuffling, and Weak-Spot Booster sessions (?mode=weakspot).

Automatically migrates guest localStorage progress (hpgk_guest_*) into the authenticated user's profile (hpgk_usr_{uid}_*) upon login.

Batches Firestore score updates every 10 solved questions (and on beforeunload) to keep database write operations minimal.

E. Central Mock Series Engine (js/mock-series-engine.js)

Drives all 6 exam hub pages (hp-tet-arts-mock, hp-joa-it-mock, hp-patwari-mock, hp-panchayat-secretary, hp-police-constable-mock, hp-hrtc-conductor-mock) from SERIES_REGISTRY (up to 5 related-series cross-links via .slice(0, 5)).

Static HTML Hero + Dedicated js/mock-series.css: Each mock series HTML page contains its own static #static-hero-source block (breadcrumb, <h1>, description, stat pills, 3 trust pillars) for instant LCP and SEO indexing. Only the static hero & breadcrumb CSS (.static-hero-wrap, .hero-glass-card, .hero-title, .hero-stats-row, .trust-pillars, dark mode, and mobile rules) lives centrally in js/mock-series.css (45 lines, linked right after js/style.css on all 6 mock pages). js/style.css stays purely global (933 lines), and js/mock-series-engine.js (1,739 lines) remains intact with ensureSeriesStyles() for dynamic mock cards, tabs, badges, shimmer, FAQ grid, and modals.

Renders Mock, Official PYP, Shift, and PDF tabs, displays shimmer loading states while verifying Mock Master Pass status in Firestore via syncMockSeriesCardsUI(), injects Score: X/Y badges on completed attempts, routes to ?mode=summary, and handles secure test resets via a custom confirmation modal (#reattemptModal).

Quick Maintenance Map (What to Edit Where)

What you want to change

Where to edit

Scope

Static hero look, <h1> size, colors, spacing, dark mode & mobile rules

js/mock-series.css

All 6 mock pages at once (zero-FOUC, instant first paint)

Static hero text (<h1> wording, description, stat pill counts, trust pillars)

hp-exam-full-mock-test/<slug>/index.html (#static-hero-source)

Only that exam's page (SEO & instant LCP)

Dynamic mock cards, tabs, badges, shimmer, FAQ grid & modal CSS (ensureSeriesStyles())

js/mock-series-engine.js

All 6 mock pages at once

Mock tests, PYPs, shifts, PDF links, free/paid flags & related series

SERIES_REGISTRY in js/mock-series-engine.js

Centralized registry

Note: When SERIES_REGISTRY grows past ~10–12 exam series, split per-exam registry entries into js/series-data/<exam-slug>.js so each page loads only its own data.

F. Dynamic Layout & Modal Manager (js/layout.js)

Injects the global header (renderHeader(), #site-header { min-height: 64px; }), compact footer (renderFooter()), slide-out navigation menu (inert attribute when closed + focus restoration in setSideMenuState(isOpen) for Lighthouse accessibility, stationary hover states, zero Leaderboard links), light/dark theme toggle, Back-to-Top button, Google Login Modal, and non-blocking floating toast notifications (HPGK_Layout.showToast()).

🔐 5. Access Configuration (window.TOPIC_META & window.PAGE_ACCESS)

Every topic page or study-notes page configures its metadata in <head> before loading js/topic-page-engine.js:

window.TOPIC_META = {
    category: 'district-una',       // Category slug for localStorage & Firestore sync
    title: 'Una District',          // Header brand title
    quizName: 'Una District GK',    // Optional display name saved in Firestore score records
    subtitle: '300 One-Liners',     // Header subtitle
    iconClass: 'fa-solid fa-map-location-dot',
    headerLink: './',               // Optional header back-link (e.g. './' for hub)
    isQuizPage: false,              // Set false on study-notes & one-liner pages
    showPrint: false,               // Omit or set true on MCQ topic pages; false on hubs/one-liners
    rootPath: '../..'               // Relative path to site root
};








topic-page-engine.js automatically populates window.PAGE_ACCESS for MCQ pages:

window.PAGE_ACCESS = {
    category: 'art-culture',
    loginLimit: 30,                 // Free preview questions for anonymous guests
    freeWithLogin: true             // All topic MCQs unlocked free after Google sign-in
};








💳 6. Payment Integration & Cloud Run Webhook Flow

[Student Clicks Grab Mock Master Pass on upgrade.html]
                          │
                          ▼
           [Razorpay Checkout Modal Opens]
       (Passes UID & planId: "mock_master_pass")
                          │
                          ▼
             [Payment Captured on Razorpay]
                          │
                          ▼
     [Razorpay POSTs Webhook Payload to Cloud Run]
                          │
                          ▼
   [Google Cloud Run Microservice Verifies Signature]
                          │
                          ▼
 [Firebase Admin SDK writes Mock Master Pass to Firestore]
                          │
                          ▼
[Frontend onSnapshot Listener Unlocks All Mocks & PYPs]








Frontend Razorpay Checkout Configuration (user/upgrade.html):

var options = {
    "key": "rzp_live_YOUR_KEY_HERE",
    "amount": 8900, // ₹89 in paise
    "currency": "INR",
    "name": "HimCrack",
    "description": "Unlock Mock Master Pass (All Inclusive)",
    "handler": function (response) {
        document.getElementById('payment-processing-overlay').style.display = 'flex';
        window.HPGK_verifyAndRedirect('mock_master_pass');
    },
    "notes": {
        "uid": window.HPGK_User.uid,
        "planId": "mock_master_pass"
    }
};








Google Cloud Functions Gen 2 (index.js, Node.js 22 + @google-cloud/functions-framework):

razorpayWebhook (POST from Razorpay):

Verifies x-razorpay-signature via crypto.timingSafeEqual against req.rawBody and RAZORPAY_WEBHOOK_SECRET.

Validates planId (mock_master_pass, amountPaise: 8900, durationDays: 30, INR).

Uses db.runTransaction with processed_payments/{paymentId} idempotency, extends from existingExpiryMs if active (renewal stacking), formats IST dates (Asia/Kolkata), and handles refund.processed revocation.

claimXpReward (POST from user/dashboard.html to https://claim-xp-reward-273909571419.asia-south1.run.app with Authorization: Bearer <Firebase_ID_Token>):

Deployed as a separate Cloud Run Gen 2 service (claim-xp-reward, region asia-south1, entry point claimXpReward, public invocation enabled with in-code Firebase ID Token verification).

Enforces origin CORS allowlist (https://himcrack.com, https://www.himcrack.com, localhost dev ports).

Recomputes verified XP server-side from scores, mock_results, and referrals (capped at 25 referrals = 500 XP) — never trusts client XP totals.

Enforces one-time claimedRewards[rewardKey] lock and stacks reward hours onto passes.mock_master_pass:

12HR_500XP: 500+ XP, 0-day streak → +12 hours

24HR_1200XP: 1,200+ XP, 7-day streak → +24 hours

5DAY_2500XP: 2,500+ XP, 15-day streak → +120 hours (5 days)

🗄️ 7. Firebase Firestore & Security Rules Schema

All application documents live under the /artifacts/hpgk-quiz/ namespace and are protected by firestore.rules:

artifacts/
└── hpgk-quiz/
    ├── public/
    │   └── data/
    │       └── site_config/
    │           └── announcement         # Optional live site announcement banner config
    ├── processed_payments/
    │   └── {paymentId}                  # Webhook idempotency & refund ledger (Admin / Backend only)
    ├── users/
    │   └── {uid}/                       # Private student document
    │       ├── name, email, photo       # Synced profile metadata
    │       ├── lastSeen                 # Last active timestamp (used by Admin User Matrix)
    │       ├── referredBy               # Immutable referrer UID lock
    │       ├── adminNote                # Private support memo (Admin write-only)
    │       ├── claimedRewards           # Server-locked XP reward claims map (Backend / Admin only)
    │       ├── passes/                  # Active passes map (Admin / Cloud Function write-only)
    │       │   └── mock_master_pass     # (name, purchaseDate, expiryDate, expiryTimestamp, paymentId, mode)
    │       ├── scores/
    │       │   └── {scoreDocId}         # Topic & Mock attempts (category, testId, score, total, timestamp)
    │       ├── mock_results/
    │       │   └── {resultId}           # Detailed full-length mock result breakdowns
    │       └── referrals/
    │           └── {referredUid}        # Create-once verified friend referrals (+20 XP, 25-ref cap)
    ├── question_reports/
    │   └── {reportId}                   # Validated MCQ error reports (exam, testId, questionNumber, reason <= 120, uid, timestamp)
    └── admin_logs/
        └── {logId}                      # Immutable admin action log (adminEmail, actionType, targetUid, details)








Note on Leaderboard Removal: The standalone public leaderboard.html page and leaderboard navigation links have been permanently retired to streamline the student workspace around personal XP milestones, streaks, and Mock Master rewards.

Anti-Tampering Protection (firestore.rules): Students can read/write their own scores and mock_results and create-once referrals (non-anonymous signed-in accounts only; updates/deletes Admin-only), while passes, adminNote, and claimedRewards fields are strictly blocked from client writes—writable only by the Cloud Functions Gen 2 backend (razorpayWebhook, claimXpReward) or the verified Admin account (amanrana7350@gmail.com with email_verified == true). question_reports allows validated creates (reason <= 120 chars) with Admin-only read/resolve/delete.

Storage Bucket Path: gs://hpgk-quiz.firebasestorage.app/premium_mocks/{exam_category}/{test_id}.json (e.g., HP TET TGT Arts stores compact mock & PYP JSONs at premium_mocks/hp-tet-arts-mock/, solved Mock PDFs at premium_mocks/hp-tet-arts-mock/hp-tet-arts-mocks-pdf/, and solved PYP PDFs at premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/).

👑 8. Super Admin Control Room (user/admin.html)

Restricted strictly to amanrana7350@gmail.com (emailVerified === true) with an automatic 5-minute inactivity lock:

Command Center: Real-time registered user counts, active Mock VIP subscribers, gross revenue breakdown, and custom Mock Master Pass duration grants (1 Hour to Lifetime, with optional Complimentary / ₹0 flag).

Rewards & Claims Vault: Validates student dashboard XP achievement claim tokens (CLAIM-*) and converts them into active Mock Master VIP trial passes.

Users & Growth (#tab-matrix): Merged Growth & Data Export Center (Full Users CSV export + segmented All/VIP/Expiring/Free email copy tools) pinned at the top, followed by the searchable User Matrix directory sorted by lastSeen with 1-click UID copy, active pass badges, expiration alerts (3–7 days), +7d quick extensions, student inspection modals, private admin notes, and WhatsApp links.

Payment Desk (#tab-payments): Transaction ledger filtering Mock Master, Legacy MCQ Pro, Razorpay Webhook, and Manual Grants with CSV exports (exportFinancialsCSV()).

System & Audit (#tab-health): Merged Active Infrastructure Health (Firestore rules, Storage CORS, Cloud Run webhook ping with no-cors reachability fallback) and the real-time Immutable Admin Action Trail (admin_logs).

🚀 9. Developer Onboarding Workflows

A. Adding a New Topic MCQ Page

Create himachal-pradesh-gk/<topic-slug>/index.html (or subject-quiz/<topic-slug>/index.html) and place the topic's question .js files (appending to window.quizData) in the same folder.

In <head>, configure window.TOPIC_META and load <script src="../../js/topic-page-engine.js"></script>.

Keep all bilingual Study Notes (<section class="seo-content-wrapper">) and FAQs (<section class="faq-section-wrapper">) in static HTML for Google SEO indexing.

Place <section class="quiz-widget-wrapper" id="topic-quiz-widget"></section> in the quiz column, and load core.js, layout.js, access-guard.js, your question .js parts, and mcq-main.js before </body>.

B. Creating a New Study Notes Hub or Flat One-Liner Page

Configure window.TOPIC_META in <head> with isQuizPage: false and showPrint: false, then load ../../js/topic-page-engine.js synchronously.

Place .page-header-top (containing .hero-glass-section + 6 .indicator-card chips + optional .oneliner-parts-strip) directly under <main> so its width matches Topic MCQ pages.

For child revision pages (such as study-notes/hpgk-one-liners/*.html and study-notes/hp-district-mastery/*.html), prefer flat <slug>.html files inside the module folder for cleaner URLs and easier interlinking.

Use English-only section divider pills (.section-heading-divider > .divider-tag with <span class="divider-tag-lead"> wrapping the icon and first word), a 2-column .faq-grid section, and a .related-modules-box cross-linking strip at the bottom.

Add GPU compositing (transform: translateZ(0); backface-visibility: hidden;) to cards/sections and omit backdrop-filter on high-density grids (12+ cards or 300-row one-liner lists) to prevent scroll flicker.

C. Adding a New Exam Mock Series or Test

Prepare the exam JSON question bank and upload it to Firebase Cloud Storage at gs://hpgk-quiz.firebasestorage.app/premium_mocks/{exam_slug}/{test_id}.json.

Add the exam configuration (or new mock/PYP item) inside SERIES_REGISTRY in js/mock-series-engine.js.

Create hp-exam-full-mock-test/{exam_slug}/index.html linking ../../js/style.css, ../../js/mock-series.css, and <script src="../../js/mock-series-engine.js"></script> in <head>, include the static HTML hero block (#static-hero-source) for instant paint and SEO, and add <div id="series-app" data-series="{exam_slug}"></div> (min-height: 460px).

🌐 10. Complete Live URL Directory (https://himcrack.com)

Core Platform & User Workspace

Home: https://himcrack.com/

Mock Test Hub: https://himcrack.com/hp-exam-full-mock-test/

HP TET TGT (Arts) Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-tet-arts-mock/

HP JOA IT Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-joa-it-mock/

HP Patwari Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-patwari-mock/

HP Panchayat Secretary Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-panchayat-secretary/

HP Police Constable Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-police-constable-mock/

HRTC Conductor Mock Series: https://himcrack.com/hp-exam-full-mock-test/hp-hrtc-conductor-mock/

Student Dashboard: https://himcrack.com/user/dashboard.html

About Us: https://himcrack.com/user/legal/about.html

Privacy Policy: https://himcrack.com/user/legal/privacy.html

Terms & Conditions: https://himcrack.com/user/legal/terms.html

AI / LLM Discovery Index: https://himcrack.com/llms.txt

Himachal Pradesh GK & Subject Quizzes

HP GK Master Hub: https://himcrack.com/himachal-pradesh-gk/

Art & Culture: https://himcrack.com/himachal-pradesh-gk/art-culture/

Districts: https://himcrack.com/himachal-pradesh-gk/district/

Economy: https://himcrack.com/himachal-pradesh-gk/economy/

Environment: https://himcrack.com/himachal-pradesh-gk/environment/

Famous People: https://himcrack.com/himachal-pradesh-gk/famous-people/

Geography: https://himcrack.com/himachal-pradesh-gk/geography/

History: https://himcrack.com/himachal-pradesh-gk/history/

Polity: https://himcrack.com/himachal-pradesh-gk/polity/

Rivers: https://himcrack.com/himachal-pradesh-gk/rivers/

Tourism: https://himcrack.com/himachal-pradesh-gk/tourism/

Computer Knowledge Hub: https://himcrack.com/subject-quiz/computer/

General Science Hub: https://himcrack.com/subject-quiz/science/

General Agriculture Quiz: https://himcrack.com/subject-quiz/general-agriculture/

Study Notes, Economic Survey, Agriculture & Revenue Laws

Study Notes Master Hub: https://himcrack.com/study-notes/

HP Govt Schemes: https://himcrack.com/study-notes/hp-govt-schemes.html

Economic Survey Hub: https://himcrack.com/study-notes/economic-survey/

HP Govt Budget: https://himcrack.com/study-notes/economic-survey/hp-govt-budget.html

Eco One-Liners Part 1: https://himcrack.com/study-notes/economic-survey/eco-one-liners-part-1.html

Eco One-Liners Part 2: https://himcrack.com/study-notes/economic-survey/eco-one-liners-part-2.html

Eco One-Liners Part 3: https://himcrack.com/study-notes/economic-survey/eco-one-liners-part-3.html

Eco One-Liners Part 4: https://himcrack.com/study-notes/economic-survey/eco-one-liners-part-4.html

Economic Survey Quiz: https://himcrack.com/study-notes/economic-survey/quiz/

HP Agriculture & Horticulture Hub: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/

HP Agri One-Liners Part 1: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/hp-agri-one-liners-part-1.html

HP Agri One-Liners Part 2: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/hp-agri-one-liners-part-2.html

HP Agri One-Liners Part 3: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/hp-agri-one-liners-part-3.html

HP Agri One-Liners Part 4: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/hp-agri-one-liners-part-4.html

HP Agriculture Quiz: https://himcrack.com/study-notes/hp-agriculture-and-horticulture/quiz/

HP Revenue & Land Laws Hub: https://himcrack.com/study-notes/hp-revenue-and-land-laws/

HP Land Section 118: https://himcrack.com/study-notes/hp-revenue-and-land-laws/hp-land-section-118.html

HP Land Calculator: https://himcrack.com/study-notes/hp-revenue-and-land-laws/land-calculator.html

HP Revenue Quiz: https://himcrack.com/study-notes/hp-revenue-and-land-laws/quiz/

General HP GK One-Liners (8 Parts)

HP GK One-Liners Hub: https://himcrack.com/study-notes/hpgk-one-liners/

Part 1 (500 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-500-part-1.html

Part 2 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-2.html

Part 3 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-3.html

Part 4 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-4.html

Part 5 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-5.html

Part 6 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-6.html

Part 7 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-7.html

Part 8 (250 Facts): https://himcrack.com/study-notes/hpgk-one-liners/hp-gk-one-liner-250-part-8.html

HP District Mastery (12 Districts)

District Mastery Hub: https://himcrack.com/study-notes/hp-district-mastery/

Kangra: https://himcrack.com/study-notes/hp-district-mastery/kangra.html

Mandi: https://himcrack.com/study-notes/hp-district-mastery/mandi.html

Shimla: https://himcrack.com/study-notes/hp-district-mastery/shimla.html

Kullu: https://himcrack.com/study-notes/hp-district-mastery/kullu.html

Chamba: https://himcrack.com/study-notes/hp-district-mastery/chamba.html

Sirmaur: https://himcrack.com/study-notes/hp-district-mastery/sirmaur.html

Kinnaur: https://himcrack.com/study-notes/hp-district-mastery/kinnaur.html

Lahaul & Spiti: https://himcrack.com/study-notes/hp-district-mastery/lahaul-spiti.html

Solan: https://himcrack.com/study-notes/hp-district-mastery/solan.html

Bilaspur: https://himcrack.com/study-notes/hp-district-mastery/bilaspur.html

Hamirpur: https://himcrack.com/study-notes/hp-district-mastery/hamirpur.html

Una: https://himcrack.com/study-notes/hp-district-mastery/una.html

Maintained by HimCrack Dev Team.
