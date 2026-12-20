/**
 * --------------------------------------------------------------------------
 * HPGK CENTRAL MOCK SERIES ENGINE & REGISTRY
 * Manages all exam mock series (Patwari, Police, HRTC, and future exams)
 * from one single place!
 * --------------------------------------------------------------------------
 */

(function() {
    // =========================================================================
    // 1. CENTRAL EXAM SERIES REGISTRY (Add/Edit Mocks & PYPs Here!)
    // =========================================================================
    const SERIES_REGISTRY = {
        'hp-patwari-mock': {
            headerTitle: 'Patwari Mock',
            breadcrumbName: 'Patwari Series',
            badgeText: 'HP Patwari Series',
            heroTitle: 'HP Patwari Full Mock Test Series',
            heroDesc: 'Elevate your exam readiness with strictly syllabus-aligned 120-question full-length mock tests and authentic official Previous Year Papers (PYPs).',
            iconClass: 'fa-solid fa-file-signature',
            thirdPill: { icon: 'fa-solid fa-check-double', text: 'No Negative Marking' },
            simulatorDesc: 'HPRCA CBT layout with question palette & mark-for-review.',
            mocks: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.patwari-mock-test-${num}`,
                    title: `HP Patwari Full Mock Test ${num}`,
                    qs: 120,
                    mins: 90,
                    pos: '+1',
                    neg: '0',
                    isFree: num === 1
                };
            }),
            shifts: [
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-1', title: 'HPRCA Patwari 2026 — Shift 1', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-2', title: 'HPRCA Patwari 2026 — Shift 2', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-3', title: 'HPRCA Patwari 2026 — Shift 3', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-4', title: 'HPRCA Patwari 2026 — Shift 4', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-5', title: 'HPRCA Patwari 2026 — Shift 5', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-6', title: 'HPRCA Patwari 2026 — Shift 6', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-7', title: 'HPRCA Patwari 2026 — Shift 7', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-8', title: 'HPRCA Patwari 2026 — Shift 8', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-9', title: 'HPRCA Patwari 2026 — Shift 9', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-10', title: 'HPRCA Patwari 2026 — Shift 10', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-11', title: 'HPRCA Patwari 2026 — Shift 11', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-12', title: 'HPRCA Patwari 2026 — Shift 12', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-13', title: 'HPRCA Patwari 2026 — Shift 13', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-14', title: 'HPRCA Patwari 2026 — Shift 14', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-15', title: 'HPRCA Patwari 2026 — Shift 15', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-16', title: 'HPRCA Patwari 2026 — Shift 16', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-17', title: 'HPRCA Patwari 2026 — Shift 17', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-18', title: 'HPRCA Patwari 2026 — Shift 18', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-19', title: 'HPRCA Patwari 2026 — Shift 19', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-20', title: 'HPRCA Patwari 2026 — Shift 20', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-21', title: 'HPRCA Patwari 2026 — Shift 21', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-22', title: 'HPRCA Patwari 2026 — Shift 22', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-23', title: 'HPRCA Patwari 2026 — Shift 23', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-patwari-shifts-2026/patwari-hprca-2026-shift-24', title: 'HPRCA Patwari 2026 — Shift 24', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false }
            ],
            pyps: [
                { testId: 'hpgkdata.patwari-pyp-2019', title: 'HP Patwari 2019 Official Paper', qs: 100, mins: 120, pos: '+1', neg: '0', isFree: false },
                { testId: 'hpgkdata.patwari-pyp-2016', title: 'HP Patwari 2016 Official Paper', qs: 100, mins: 120, pos: '+1', neg: '0', isFree: false },
                { testId: 'hpgkdata.patwari-pyp-2015', title: 'HP Patwari 2015 Official Paper', qs: 100, mins: 120, pos: '+1', neg: '0', isFree: false },
                { testId: 'hpgkdata.patwari-pyp-2013', title: 'HP Patwari 2013 Official Paper', qs: 100, mins: 120, pos: '+1', neg: '0', isFree: false },
                { testId: 'hpgkdata.patwari-pyp-2011', title: 'HP Patwari 2011 Official Paper', qs: 100, mins: 120, pos: '+1', neg: '0', isFree: false }
            ],
            mockPdfs: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP Patwari Full Mock Test ${num} (Solved PDF)`,
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-patwari-mock/hp-patwari-mocks-pdf/patwari-mock-test-${num}.pdf`
                };
            }),
            shiftPdfs: Array.from({ length: 24 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HPRCA HP Patwari 2026 — Shift ${num} (Solved PDF)`,
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: `premium_mocks/hp-patwari-mock/hprca-patwari-shift-pdf/patwari-shift-${num}.pdf`
                };
            }),
            pypPdfs: [
                {
                    title: 'HP Patwari Official Paper (17 Nov 2019) — PYQ PDF',
                    meta: '100 Qs • 90 mins • Official PYQ + Answer Key',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-patwari-mock/hp-patwari-pyp-pdf/patwari-pyp-2019-official.pdf'
                },
                {
                    title: 'HP Patwari Official Paper (Held In 2016) — PYQ PDF',
                    meta: '100 Qs • 120 mins • Bilingual + Answer Key',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-patwari-mock/hp-patwari-pyp-pdf/patwari-pyp-2016-official.pdf'
                },
                {
                    title: 'HP Patwari Official Paper (Held In 2015) — PYQ PDF',
                    meta: '100 Qs • 90 mins • Bilingual + Answer Key',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-patwari-mock/hp-patwari-pyp-pdf/patwari-pyp-2015-official.pdf'
                },
                {
                    title: 'HP Patwari Official Paper (Held In 2013) — PYQ PDF',
                    meta: '100 Qs • 100 mins • Bilingual + Answer Key',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-patwari-mock/hp-patwari-pyp-pdf/patwari-pyp-2013-official.pdf'
                },
                {
                    title: 'HP Patwari Official Paper (Held In 2012) — PYQ PDF',
                    meta: '100 Qs • 120 mins • Bilingual + Answer Key',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-patwari-mock/hp-patwari-pyp-pdf/patwari-pyp-2012-official.pdf'
                }
            ],
            relatedSeries: [
                { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
                { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
                { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
                { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false },
                { slug: 'hp-tet-arts-mock', title: 'HP TET TGT (Arts)', comingSoon: false }
            ]
        },

        'hp-police-constable-mock': {
            headerTitle: 'Police Mock',
            breadcrumbName: 'Police Series',
            badgeText: 'HP Police Series',
            heroTitle: 'HP Police Constable Mock Test Series',
            heroDesc: 'Elevate your exam readiness with strictly HPPSC syllabus-aligned full-length mock tests and authentic official Previous Year Papers (PYPs).',
            iconClass: 'fa-solid fa-shield-halved',
            thirdPill: { icon: 'fa-solid fa-circle-minus', text: '-0.25 Negative Marking' },
            simulatorDesc: 'HPPSC 5-section layout with question palette & mark-for-review.',
            mocks: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.hp-police-constable-mock-test-${num}`,
                    title: `HP Police Full Mock Test ${num}`,
                    qs: 90,
                    mins: 120,
                    pos: '+1',
                    neg: '-0.25',
                    isFree: num === 1
                };
            }),
            pyps: [
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-15-june-2025', title: 'HP Police Official Paper (15 June 2025)', qs: 90, mins: 120, pos: '+1', neg: '-0.25', tag: 'NEW PATTERN', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-27-march-2022', title: 'HP Police Official Paper (27 March 2022)', qs: 80, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-3-july-2022', title: 'HP Police Official Paper (3 July 2022)', qs: 80, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-2019', title: 'HP Police Official Paper (2019)', qs: 80, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-2018', title: 'HP Police Official Paper (2018)', qs: 56, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-2017', title: 'HP Police Official Paper (2017)', qs: 80, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-2016', title: 'HP Police Official Paper (2016)', qs: 81, mins: 60, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-police-constable-previous-year-paper-2015', title: 'HP Police Official Paper (2015)', qs: 72, mins: 60, pos: '+1', isFree: false }
            ],
            mockPdfs: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP Police Full Mock Test ${num} (Solved PDF)`,
                    meta: '90 Qs • 120 mins • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-police-constable-mock/hp-police-mocks-pdf/police-mock-test-${num}.pdf`
                };
            }),
            pypPdfs: [
                {
                    title: 'HP Police Official Paper (15 June 2025) — PYQ PDF',
                    meta: '90 Qs • 120 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-15-june-2025-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (27 March 2022) — PYQ PDF',
                    meta: '80 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-27-march-2022-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (3 July 2022) — PYQ PDF',
                    meta: '80 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-3-july-2022-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (2019) — PYQ PDF',
                    meta: '80 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-2019-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (2018) — PYQ PDF',
                    meta: '56 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-2018-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (2017) — PYQ PDF',
                    meta: '80 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-2017-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (2016) — PYQ PDF',
                    meta: '81 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-2016-official.pdf'
                },
                {
                    title: 'HP Police Official Paper (2015) — PYQ PDF',
                    meta: '72 Qs • 60 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-police-constable-mock/hp-police-pyp-pdf/police-pyp-2015-official.pdf'
                }
            ],
            relatedSeries: [
                { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
                { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
                { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
                { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false },
                { slug: 'hp-tet-arts-mock', title: 'HP TET TGT (Arts)', comingSoon: false }
            ]
        },

        'hp-hrtc-conductor-mock': {
            headerTitle: 'HRTC Conductor Mock',
            breadcrumbName: 'HRTC Conductor',
            badgeText: 'HRTC Conductor Series',
            heroTitle: 'HP HRTC Conductor Mock Test Series',
            heroDesc: 'Elevate your exam readiness with strictly HPRCA TCS iON pattern full-length mock tests covering all 10 HRTC Conductor syllabus units and authentic PYPs.',
            iconClass: 'fa-solid fa-bus',
            thirdPill: { icon: 'fa-solid fa-check-double', text: 'No Negative Marking' },
            simulatorDesc: '10-unit HRTC syllabus layout with CBT palette & review tools.',
            mocks: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.hp-hrtc-conductor-mock-test-${num}`,
                    title: `HP HRTC Conductor Mock Test ${num}`,
                    qs: 120,
                    mins: 90,
                    pos: '+1',
                    neg: '0',
                    isFree: num === 1
                };
            }),
            pyps: [
                { testId: 'hpgkdata.hp-hrtc-conductor-previous-year-paper-2023', title: 'HRTC Conductor 2023 Official Paper', qs: 100, mins: 120, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-hrtc-conductor-previous-year-paper-2020', title: 'HRTC Conductor 2020 Official Paper', qs: 170, mins: 120, pos: '+0.5', isFree: false },
                { testId: 'hpgkdata.hp-hrtc-conductor-previous-year-paper-2017', title: 'HRTC Conductor 2017 Official Paper', qs: 85, mins: 90, pos: '+1', isFree: false },
                { testId: 'hpgkdata.hp-hrtc-conductor-previous-year-paper-2014', title: 'HRTC Conductor 2014 Official Paper', qs: 69, mins: 90, pos: '+1', isFree: false }
            ],
            mockPdfs: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP HRTC Conductor Full Mock Test ${num} (Solved PDF)`,
                    meta: '120 Qs • 90 mins • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-hrtc-conductor-mock/hp-hrtc-mocks-pdf/hrtc-mock-test-${num}.pdf`
                };
            }),
            pypPdfs: [
                {
                    title: 'HRTC Conductor Official Paper (10 Dec 2023) — PYQ PDF',
                    meta: '100 Qs • 120 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-hrtc-conductor-mock/hp-hrtc-pyp-pdf/hrtc-pyp-2023-official.pdf'
                },
                {
                    title: 'HRTC Conductor Official Paper (2020) — PYQ PDF',
                    meta: '170 Qs • 120 mins • 85 Marks (+0.5 Each) • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-hrtc-conductor-mock/hp-hrtc-pyp-pdf/hrtc-pyp-2020-official.pdf'
                },
                {
                    title: 'HRTC Conductor Official Paper (19 Oct 2017) — PYQ PDF',
                    meta: '85 Qs • 90 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-hrtc-conductor-mock/hp-hrtc-pyp-pdf/hrtc-pyp-2017-official.pdf'
                },
                {
                    title: 'HRTC Conductor Official Paper (19 Oct 2014) — PYQ PDF',
                    meta: '69 Qs • 90 mins • Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-hrtc-conductor-mock/hp-hrtc-pyp-pdf/hrtc-pyp-2014-official.pdf'
                }
            ],
            relatedSeries: [
                { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
                { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
                { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
                { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false },
                { slug: 'hp-tet-arts-mock', title: 'HP TET TGT (Arts)', comingSoon: false }
            ]
        },

        'hp-panchayat-secretary': {
            headerTitle: 'Panchayat Secretary',
            breadcrumbName: 'Panchayat Secretary',
            badgeText: 'HP Panchayat Secretary',
            heroTitle: 'HP Panchayat Secretary Mock Test Series',
            heroDesc: 'Practice HPRCA 2026 pattern 120-MCQ full-length mock tests covering Graduation-level Panchayati Raj, GS, Maths, Computers, HP GK & Matric-level subjects.',
            iconClass: 'fa-solid fa-building-columns',
            thirdPill: { icon: 'fa-solid fa-check-double', text: '120 Marks • CBT Pattern' },
            simulatorDesc: 'HPRCA 3-part CBT layout with question palette & mark-for-review.',
            mocks: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.hp-panchayat-secretary-mock-test-${num}`,
                    title: `HP Panchayat Secretary Mock Test ${num}`,
                    qs: 120,
                    mins: 90,
                    pos: '+1',
                    neg: '0',
                    isFree: num === 1
                };
            }),
            pyps: [
                { testId: 'hpgkdata.hp-panchayat-secretary-pyp-2021', title: 'HP Panchayat Secretary 2021 Official Paper (HPU)', qs: 85, mins: 90, pos: '+1', neg: '0', isFree: false }
            ],
            shifts: [
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-1', title: 'HPRCA Panchayat Secretary 2026 — Shift 1', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-2', title: 'HPRCA Panchayat Secretary 2026 — Shift 2', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-3', title: 'HPRCA Panchayat Secretary 2026 — Shift 3', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-4', title: 'HPRCA Panchayat Secretary 2026 — Shift 4', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-5', title: 'HPRCA Panchayat Secretary 2026 — Shift 5', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-6', title: 'HPRCA Panchayat Secretary 2026 — Shift 6', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-7', title: 'HPRCA Panchayat Secretary 2026 — Shift 7', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-8', title: 'HPRCA Panchayat Secretary 2026 — Shift 8', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-panchayat-shifts-2026/panchayat-secretary-hprca-2026-shift-9', title: 'HPRCA Panchayat Secretary 2026 — Shift 9', qs: 120, mins: 90, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false }
            ],
            mockPdfs: Array.from({ length: 12 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP Panchayat Secretary Full Mock Test ${num} (Solved PDF)`,
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-panchayat-secretary/hp-panchayat-secretary-mocks-pdf/panchayat-secretary-mock-test-${num}.pdf`
                };
            }),
            shiftPdfs: [
                {
                    title: 'HPU HP Panchayat Secretary 2021 — Official PYQ (Solved PDF)',
                    meta: '85 Qs • Set B + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-panchayat-secretary/hprca-panchayat-secretary-pdf/HPU-Panchayat-Secretary-2021-Official-PYQ.pdf'
                },
                ...Array.from({ length: 9 }, (_, idx) => {
                    const num = idx + 1;
                    return {
                        title: `HPRCA HP Panchayat Secretary 2026 — Shift ${num} (Solved PDF)`,
                        meta: '120 Qs • Bilingual + Answer Key & Explanations',
                        tag: 'PRO PDF',
                        category: 'shift',
                        storagePath: `premium_mocks/hp-panchayat-secretary/hprca-panchayat-secretary-pdf/panchayat-secretary-shift-${num}.pdf`
                    };
                })
            ],
            relatedSeries: [
                { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
                { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
                { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
                { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false },
                { slug: 'hp-tet-arts-mock', title: 'HP TET TGT (Arts)', comingSoon: false }
            ]
        },

        'hp-joa-it-mock': {
            headerTitle: 'JOA IT Mock',
            breadcrumbName: 'JOA IT Series',
            badgeText: 'HP JOA IT Series',
            heroTitle: 'HP JOA IT Full Mock Test Series',
            heroDesc: 'Practice HPRCA 2026 pattern 120-question bilingual mock tests and official 2026 CBT shift papers covering Computer & IT, Quant & DI, GK, Science, Reasoning, English & Hindi.',
            iconClass: 'fa-solid fa-laptop-code',
            thirdPill: { icon: 'fa-solid fa-check-double', text: 'No Negative Marking' },
            simulatorDesc: 'HPRCA CBT layout with question palette & mark-for-review.',
            mocks: Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.joa-it-mock-test-${num}`,
                    title: `HP JOA IT Full Mock Test ${num}`,
                    qs: 120,
                    mins: 120,
                    pos: '+1',
                    neg: '0',
                    isFree: num === 1
                };
            }),
            shifts: [
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-28-sept-shift-1', title: 'HPRCA JOA IT 2026 — 28 Sept Shift 1', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-28-sept-shift-2', title: 'HPRCA JOA IT 2026 — 28 Sept Shift 2', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: true },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-29-sept-shift-1', title: 'HPRCA JOA IT 2026 — 29 Sept Shift 1', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-29-sept-shift-2', title: 'HPRCA JOA IT 2026 — 29 Sept Shift 2', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-30-sept-shift-1', title: 'HPRCA JOA IT 2026 — 30 Sept Shift 1', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-30-sept-shift-2', title: 'HPRCA JOA IT 2026 — 30 Sept Shift 2', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-01-oct-shift-1', title: 'HPRCA JOA IT 2026 — 01 Oct Shift 1', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false },
                { testId: 'hprca-joa-it-shifts-2026/hprca-joa-it-2026-01-oct-shift-2', title: 'HPRCA JOA IT 2026 — 01 Oct Shift 2', qs: 120, mins: 120, pos: '+1', neg: '0', tag: 'NEW 2026', isFree: false }
            ],
            pyps: [
                { testId: 'hpgkdata.joa-it-pyp-2022-1000', title: 'HPSSC JOA IT PC-1000 Official Paper (09 Oct 2022)', qs: 200, mins: 120, pos: '+0.5', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2022-939', title: 'HPSSSB JOA IT PC-939 Official Paper (24 Apr 2022)', qs: 200, mins: 120, pos: '+0.5', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2021-dec', title: 'HPSSSB JOA IT PC-903 Official Paper (19 Dec 2021)', qs: 170, mins: 120, pos: '+0.5', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2021-817', title: 'HPSSSB JOA IT PC-817 Official Paper (21 Mar 2021)', qs: 170, mins: 120, pos: '+0.5', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2018', title: 'HPSSSB JOA IT Official Paper (23 Dec 2018)', qs: 170, mins: 120, pos: '+0.5', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2017', title: 'HPSSSB JOA IT Official Paper (2017)', qs: 100, mins: 120, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.joa-it-pyp-2015', title: 'HPSSSB JOA IT Official Paper (2015)', qs: 200, mins: 120, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false }
            ],
            mockPdfs: Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP JOA IT Full Mock Test ${num} (Solved PDF)`,
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-joa-it-mock/hp-joa-it-mocks-pdf/joa-it-mock-test-${num}.pdf`
                };
            }),
            shiftPdfs: [
                {
                    title: 'HPRCA HP JOA IT 2026 — 28 Sept Shift 1 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-28-sept-shift-1.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 28 Sept Shift 2 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-28-sept-shift-2.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 29 Sept Shift 1 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-29-sept-shift-1.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 29 Sept Shift 2 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-29-sept-shift-2.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 30 Sept Shift 1 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-30-sept-shift-1.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 30 Sept Shift 2 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-30-sept-shift-2.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 01 Oct Shift 1 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-01-oct-shift-1.pdf'
                },
                {
                    title: 'HPRCA HP JOA IT 2026 — 01 Oct Shift 2 (Solved PDF)',
                    meta: '120 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'shift',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hprca-joa-it-shift-pdf/hprca-joa-it-2026-01-oct-shift-2.pdf'
                }
            ],
            pypPdfs: [
                {
                    title: 'HPSSC JOA IT PC-1000 Official Paper — 09 Oct 2022 (Solved PDF)',
                    meta: '200 Qs • Series-C • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2022-1000-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT PC-939 Official Paper — 24 Apr 2022 (Solved PDF)',
                    meta: '200 Qs • Series-A • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2022-939-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT PC-903 Official Paper — 19 Dec 2021 (Solved PDF)',
                    meta: '170 Qs • Series-C • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2021-dec-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT PC-817 Official Paper — 21 Mar 2021 (Solved PDF)',
                    meta: '170 Qs • Series-B • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2021-817-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT Official Paper — 23 Dec 2018 (Solved PDF)',
                    meta: '170 Qs • Series-A • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2018-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT Official Paper — 2017 (Solved PDF)',
                    meta: '100 Qs • Series-A • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2017-official.pdf'
                },
                {
                    title: 'HPSSSB JOA IT Official Paper — 2015 (Solved PDF)',
                    meta: '200 Qs • Series-B • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-joa-it-mock/hp-joa-it-pyp-pdf/joa-it-pyp-2015-official.pdf'
                }
            ],
            relatedSeries: [
                { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
                { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
                { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
                { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
                { slug: 'hp-tet-arts-mock', title: 'HP TET TGT (Arts)', comingSoon: false }
            ]
        },

        'hp-tet-arts-mock': {
            headerTitle: 'HP TET Arts Mock',
            breadcrumbName: 'HP TET Arts Series',
            badgeText: 'HP TET TGT (Arts) Series',
            heroTitle: 'HP TET TGT (Arts) Full Mock Test Series',
            heroDesc: 'Practice latest HPBOSE 2024–2026 pattern 150-question bilingual mock tests and 8 official solved previous year papers covering Child Psychology, GA & EVS, English, and Social Studies.',
            iconClass: 'fa-solid fa-graduation-cap',
            thirdPill: { icon: 'fa-solid fa-check-double', text: 'No Negative Marking' },
            simulatorDesc: 'HPBOSE-aligned 150-question bilingual interface with question palette & instant explanations.',
            mocks: Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                return {
                    testId: `hpgkdata.tet-arts-mock-test-${num}`,
                    title: `HP TET TGT (Arts) Full Mock Test ${num}`,
                    qs: 150,
                    mins: 150,
                    pos: '+1',
                    neg: '0',
                    isFree: num === 1
                };
            }),
            pyps: [
                { testId: 'hpgkdata.tet-arts-pyp-2026-nov', title: 'HPBOSE HP TET TGT (Arts) Official Paper (22 Nov 2026)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'LATEST PYP', isFree: true },
                { testId: 'hpgkdata.tet-arts-pyp-2026-june', title: 'HPBOSE HP TET TGT (Arts) Official Paper (June 2026)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2025-nov', title: 'HPBOSE HP TET TGT (Arts) Official Paper (Nov 2025)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2025-june', title: 'HPBOSE HP TET TGT (Arts) Official Paper (June 2025)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2024-nov', title: 'HPBOSE HP TET TGT (Arts) Official Paper (Nov 2024)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2024-july', title: 'HPBOSE HP TET TGT (Arts) Official Paper (July 2024)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2023-dec', title: 'HPBOSE HP TET TGT (Arts) Official Paper (Dec 2023)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false },
                { testId: 'hpgkdata.tet-arts-pyp-2022-dec', title: 'HPBOSE HP TET TGT (Arts) Official Paper (Dec 2022)', qs: 150, mins: 150, pos: '+1', neg: '0', tag: 'OFFICIAL PYP', isFree: false }
            ],
            mockPdfs: Array.from({ length: 10 }, (_, idx) => {
                const num = idx + 1;
                return {
                    title: `HP TET TGT (Arts) Full Mock Test ${num} (Solved PDF)`,
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'mock',
                    storagePath: `premium_mocks/hp-tet-arts-mock/hp-tet-arts-mocks-pdf/tet-arts-mock-test-${num}.pdf`
                };
            }),
            pypPdfs: [
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — 22 Nov 2026 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2026-nov-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — June 2026 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2026-june-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — Nov 2025 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2025-nov-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — June 2025 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2025-june-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — Nov 2024 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2024-nov-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — July 2024 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2024-july-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — Dec 2023 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2023-dec-official.pdf'
                },
                {
                    title: 'HPBOSE HP TET TGT (Arts) Official Paper — Dec 2022 (Solved PDF)',
                    meta: '150 Qs • Bilingual + Answer Key & Explanations',
                    tag: 'PRO PDF',
                    category: 'pyp',
                    storagePath: 'premium_mocks/hp-tet-arts-mock/hp-tet-arts-pyp-pdf/tet-arts-pyp-2022-dec-official.pdf'
                }
            ],
            relatedSeries: [
                { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
                { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
                { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
                { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
                { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false }
            ]
        }
    };

    window.HPGK_SERIES_REGISTRY = SERIES_REGISTRY;

    // =========================================================================
    // 1.5 AUTO-INJECT SHARED STYLES (Fallback if mock-series.css is missing)
    // =========================================================================
    function ensureSeriesStyles() {
        if (document.getElementById('hpgk-mock-series-inline-css')) return;
        const styleEl = document.createElement('style');
        styleEl.id = 'hpgk-mock-series-inline-css';
        styleEl.textContent = `
            :root {
                --site-width: 1100px;
                --bg-gradient:
                    radial-gradient(ellipse 80% 45% at 50% -10%, rgba(37, 99, 235, 0.16), transparent 70%),
                    linear-gradient(135deg, #eef2f7 0%, #e4ecfa 50%, #ede9fe 100%);
                --card-bg: rgba(255, 255, 255, 0.96);
                --card-bg-soft: rgba(255, 255, 255, 0.88);
                --card-border: rgba(15, 23, 42, 0.12);
                --card-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.95);
                --input-bg: rgba(241, 245, 249, 0.9);
                --glass-shadow: 0 4px 12px rgba(15, 23, 42, 0.06), 0 14px 32px -8px rgba(37, 99, 235, 0.10);
                --primary: #2563eb;
                --primary-light: rgba(37, 99, 235, 0.09);
                --primary-dark: #1e40af;
                --accent: #7c3aed;
                --accent-light: rgba(124, 58, 237, 0.1);
                --warning: #b45309;
                --success: #059669;
                --danger: #dc2626;
                --text-main: #0f172a;
                --text-body: #334155;
                --text-sec: #475569;
                --radius-md: 10px;
                --radius-lg: 14px;
                --radius-xl: 18px;
            }
            [data-theme="dark"] {
                --bg-gradient:
                    radial-gradient(ellipse 80% 45% at 50% -10%, rgba(59, 130, 246, 0.2), transparent 70%),
                    linear-gradient(135deg, #090d1a 0%, #0f172a 50%, #111827 100%);
                --card-bg: rgba(30, 41, 59, 0.88);
                --card-bg-soft: rgba(30, 41, 59, 0.62);
                --card-border: rgba(255, 255, 255, 0.14);
                --card-highlight: inset 0 1px 0 rgba(255, 255, 255, 0.08);
                --input-bg: rgba(15, 23, 42, 0.65);
                --glass-shadow: 0 6px 16px rgba(0, 0, 0, 0.38), 0 16px 36px -10px rgba(0, 0, 0, 0.55);
                --primary: #60a5fa;
                --primary-light: rgba(96, 165, 250, 0.15);
                --primary-dark: #bfdbfe;
                --accent: #a78bfa;
                --accent-light: rgba(167, 139, 250, 0.15);
                --warning: #fbbf24;
                --success: #34d399;
                --danger: #f87171;
                --text-main: #f8fafc;
                --text-body: #cbd5e1;
                --text-sec: #94a3b8;
            }
            body { background: var(--bg-gradient); font-family: 'Inter', sans-serif; margin: 0; min-height: 100vh; display: flex; flex-direction: column; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; }
            main { flex: 1; width: 100%; padding: 8px 15px 32px 15px; box-sizing: border-box; max-width: var(--site-width); margin: 0 auto; display: flex; flex-direction: column; gap: 12px; }
            .hero-glass-card, .trust-pillar-card, .oneliner-parts-strip, .section-glass-panel, .test-card, .faq-item, .modal-box { transform: translateZ(0); -webkit-transform: translateZ(0); backface-visibility: hidden; -webkit-backface-visibility: hidden; }
            .soft-glass { background: var(--card-bg); border: 1px solid var(--card-border); box-shadow: var(--card-highlight), var(--glass-shadow); }
            .top-meta-bar { display: flex; justify-content: space-between; align-items: center; width: 100%; margin: 0 auto; padding: 0; flex-wrap: nowrap; gap: 8px; box-sizing: border-box; }
            .breadcrumb-nav { margin: 0; flex-shrink: 1; display: flex; align-items: center; height: 20px; overflow-x: auto; scrollbar-width: none; }
            .breadcrumb-nav::-webkit-scrollbar { display: none; }
            .breadcrumb-list { list-style: none; padding: 0 8px; margin: 0; display: flex; flex-wrap: nowrap; align-items: center; gap: 4px; background: rgba(255, 255, 255, 0.35); border-radius: 10px; border: 1px solid var(--card-border); backdrop-filter: blur(8px); -webkit-backdrop-filter: blur(8px); box-shadow: 0 1px 2px rgba(0,0,0,0.05); height: 100%; box-sizing: border-box; }
            [data-theme="dark"] .breadcrumb-list { background: rgba(30, 41, 59, 0.4); box-shadow: 0 1px 3px rgba(0,0,0,0.2); }
            .breadcrumb-item { font-size: 0.58rem; font-weight: 600; color: var(--text-sec); display: flex; align-items: center; white-space: nowrap; height: 100%; }
            .breadcrumb-item a { color: var(--text-sec); text-decoration: none; transition: color 0.2s; display: flex; align-items: center; gap: 4px; }
            .breadcrumb-item a:hover { color: var(--primary); }
            .breadcrumb-item.active { color: var(--primary); pointer-events: none; }
            .breadcrumb-separator { font-size: 0.52rem; color: var(--text-sec); opacity: 0.6; margin: 0 2px; display: inline-block; width: 7px; text-align: center; }
            .hero-badge { display: inline-flex; align-items: center; justify-content: center; height: 20px; background: var(--primary-light); color: var(--primary); padding: 0 8px; border-radius: 10px; font-size: 0.58rem; font-weight: 800; text-transform: uppercase; margin: 0; border: 1px solid rgba(37, 99, 235, 0.22); letter-spacing: 0.4px; white-space: nowrap; flex-shrink: 0; box-sizing: border-box; }
            .hero-glass-card { background: var(--card-bg) !important; backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-radius: var(--radius-xl); padding: 18px 18px; text-align: center; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; gap: 10px; border: 1px solid rgba(37, 99, 235, 0.18); box-shadow: 0 6px 18px rgba(15, 23, 42, 0.07), 0 18px 38px -10px rgba(37, 99, 235, 0.14); }
            [data-theme="dark"] .hero-glass-card { border-color: rgba(96, 165, 250, 0.24); box-shadow: 0 8px 22px rgba(0, 0, 0, 0.45), 0 18px 40px -10px rgba(37, 99, 235, 0.18); }
            .hero-title-wrap { max-width: 800px; }
            .hero-title { margin: 0 0 8px 0; letter-spacing: -0.5px; background: linear-gradient(135deg, var(--text-main) 0%, var(--primary) 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text; color: var(--primary); font-size: 28px !important; font-weight: 800; line-height: 1.2; }
            .hero-desc { margin: 0 auto; text-align: center; max-width: 800px; font-size: 13.5px !important; line-height: 1.5; color: var(--text-sec); font-weight: 500; }
            .hero-stats-row { display: flex; align-items: center; justify-content: center; gap: 6px; flex-wrap: wrap; width: 100%; max-width: 780px; }
            .stat-pill { background: var(--input-bg); border: 1px solid var(--card-border); padding: 4px 10px; border-radius: 20px; font-size: 0.68rem; font-weight: 700; color: var(--text-main); display: flex; align-items: center; gap: 5px; }
            .stat-pill i { color: var(--primary); font-size: 0.75rem; display: inline-block; width: 14px; text-align: center; flex-shrink: 0; }
            .trust-pillars { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 6px; width: 100%; max-width: 900px; }
            .trust-pillar-card { border-radius: var(--radius-md); padding: 6px 10px; display: flex; align-items: center; gap: 8px; text-align: left; border: 1px solid var(--card-border); }
            .trust-pillar-icon { background: var(--input-bg); color: var(--primary); width: 28px; height: 28px; border-radius: 6px; display: flex; align-items: center; justify-content: center; font-size: 0.8rem; flex-shrink: 0; border: 1px solid var(--card-border); }
            .trust-pillar-text { display: flex; flex-direction: column; gap: 1px; }
            .trust-pillar-title { margin: 0; font-size: 0.74rem; font-weight: 800; color: var(--text-main); }
            .trust-pillar-text p { margin: 0; font-size: 0.65rem; color: var(--text-sec); line-height: 1.25; font-weight: 500; }
            .section-glass-panel { background: var(--card-bg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border-radius: var(--radius-xl); padding: 16px 16px; display: flex; flex-direction: column; gap: 10px; border: 1px solid var(--card-border); box-shadow: var(--card-highlight), var(--glass-shadow); }
            .section-header-box { display: flex; align-items: center; justify-content: space-between; gap: 8px; flex-wrap: wrap; border-bottom: 1px solid var(--card-border); padding-bottom: 8px; }
            .section-title-group h2 { margin: 0 0 2px 0; font-size: 1.02rem; font-weight: 800; color: var(--text-main); display: flex; align-items: center; gap: 8px; }
            .section-title-group p { margin: 0; font-size: 0.72rem; color: var(--text-sec); font-weight: 500; }
            .toggle-container { display: flex; gap: 5px; background: var(--input-bg); padding: 4px; border-radius: 30px; border: 1px solid var(--card-border); }
            .toggle-btn { background: rgba(255, 255, 255, 0.65); border: 1px solid rgba(15, 23, 42, 0.10); box-shadow: 0 1px 2px rgba(15, 23, 42, 0.04); padding: 5px 12px; font-size: 0.75rem; font-weight: 800; color: #334155; cursor: pointer; transition: all 0.2s ease; display: flex; align-items: center; gap: 6px; border-radius: 20px; font-family: 'Inter', sans-serif; }
            .toggle-btn:not(.active):hover { background: rgba(37, 99, 235, 0.09); border-color: rgba(37, 99, 235, 0.32); color: var(--primary); }
            [data-theme="dark"] .toggle-btn { background: rgba(30, 41, 59, 0.75); border-color: rgba(255, 255, 255, 0.10); color: #e2e8f0; }
            [data-theme="dark"] .toggle-btn:not(.active):hover { background: rgba(96, 165, 250, 0.14); border-color: rgba(96, 165, 250, 0.35); color: #93c5fd; }
            .t-count { font-size: 0.62rem; background: #cbd5e1; color: #0f172a; padding: 2px 6px; border-radius: 12px; font-weight: 800; }
            [data-theme="dark"] .t-count { background: #475569; color: #f8fafc; }
            .toggle-btn.active { background: #1d4ed8; color: #ffffff; border-color: #1d4ed8; box-shadow: 0 4px 10px rgba(29, 78, 216, 0.25); }
            .toggle-btn.active .t-count { background: #ffffff; color: #1e40af; }
            .tab-content { display: none; }
            .tab-content.active { display: block; animation: fadeIn 0.3s ease; }
            @keyframes fadeIn { from { opacity: 0; transform: translateY(3px); } to { opacity: 1; transform: translateY(0); } }
            .test-list { display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-top: 2px; }
            .test-card { display: flex; align-items: center; justify-content: space-between; padding: 8px 12px; border-radius: var(--radius-lg); transition: border-color 0.2s ease, box-shadow 0.2s ease; border: 1px solid var(--card-border); }
            .test-card:hover { border-color: rgba(37, 99, 235, 0.5); box-shadow: 0 6px 16px rgba(37, 99, 235, 0.08); }
            [data-theme="dark"] .test-card:hover { border-color: rgba(96, 165, 250, 0.5); box-shadow: 0 6px 16px rgba(0, 0, 0, 0.4); }
            .tc-left { display: flex; align-items: center; gap: 8px; flex: 1; }
            .tc-icon { width: 34px; height: 38px; background: var(--input-bg); color: var(--text-main); border-radius: var(--radius-md); display: flex; align-items: center; justify-content: center; font-size: 0.95rem; flex-shrink: 0; border: 1px solid var(--card-border); }
            .tc-info { display: flex; flex-direction: column; gap: 1px; }
            .tc-info h3 { margin: 0; font-size: 13.5px !important; color: var(--text-main); font-weight: 800; line-height: 1.2; }
            .tc-meta { font-size: 0.64rem; color: var(--text-sec); font-weight: 600; display: flex; align-items: center; gap: 4px; flex-wrap: wrap; }
            .tc-badges { display: flex; align-items: center; gap: 4px; flex-wrap: wrap; margin-top: 1px; }
            .tc-badge-common { display: inline-flex; align-items: center; justify-content: center; gap: 3px; font-size: 0.54rem; font-weight: 800; padding: 2px 5px; border-radius: 4px; border: 1px solid var(--card-border); letter-spacing: 0.2px; text-transform: uppercase; background: var(--input-bg); color: var(--text-sec); }
            .pro-badge { background: rgba(109, 40, 217, 0.12); color: #6d28d9; border-color: transparent; }
            [data-theme="dark"] .pro-badge { background: rgba(167, 139, 250, 0.15); color: #c4b5fd; }
            .free-badge { background: rgba(21, 128, 61, 0.12); color: #15803d; border-color: transparent; }
            [data-theme="dark"] .free-badge { background: rgba(34, 197, 94, 0.15); color: #4ade80; }
            .free-badge.unlocked { background: var(--primary-light); color: var(--primary); }
            .mark-positive { color: #15803d; font-weight: 700; }
            .mark-negative { color: #b91c1c; font-weight: 700; }
            [data-theme="dark"] .mark-positive { color: #4ade80; }
            [data-theme="dark"] .mark-negative { color: #f87171; }
            .tc-action-box { display: flex; align-items: center; gap: 5px; flex-shrink: 0; }
            .btn-action { padding: 4px 9px; min-height: 25px; border-radius: 6px; font-size: 10.5px; line-height: 1.1; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; justify-content: center; gap: 4px; border: 1px solid transparent; cursor: pointer; font-family: 'Inter', sans-serif; white-space: nowrap; flex-shrink: 0; box-sizing: border-box; transition: border-color 0.2s ease, background-color 0.2s ease; }
            .btn-free { background: #15803d; color: #ffffff; }
            .btn-free:hover { background: #166534; box-shadow: 0 4px 10px rgba(21, 128, 61, 0.3); }
            [data-theme="dark"] .btn-free { background: #16a34a; color: #ffffff; }
            .btn-pro { background: var(--text-main); color: #ffffff; border: none; }
            .btn-pro:hover { opacity: 0.88; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15); }
            [data-theme="dark"] .btn-pro { background: #ffffff; color: #0f172a; }
            [data-theme="dark"] .btn-pro:hover { background: #f8fafc; box-shadow: 0 4px 10px rgba(255, 255, 255, 0.15); }
            .btn-summary { background: var(--input-bg); color: var(--primary); border: 1px solid var(--primary); font-weight: 800; }
            .btn-summary:hover { background: var(--primary); color: #ffffff; }
            .btn-reattempt { background: rgba(239, 68, 68, 0.1); color: #dc2626; border: 1px solid rgba(239, 68, 68, 0.3); padding: 5px 8px; }
            .btn-reattempt:hover { background: #dc2626; color: #ffffff; border-color: #dc2626; }
            .btn-upgrade { background: var(--primary); color: #ffffff; border: none; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.25); }
            .btn-upgrade:hover { opacity: 0.9; }
            @keyframes cardPassShimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }
            .test-card.is-syncing .btn-pro, .test-card.is-syncing .pro-badge { color: transparent !important; border-color: transparent !important; background: linear-gradient(90deg, rgba(148, 163, 184, 0.22) 25%, rgba(148, 163, 184, 0.42) 50%, rgba(148, 163, 184, 0.22) 75%) !important; background-size: 200% 100% !important; animation: cardPassShimmer 1.3s infinite linear !important; pointer-events: none; box-shadow: none !important; user-select: none; }
            [data-theme="dark"] .test-card.is-syncing .btn-pro, [data-theme="dark"] .test-card.is-syncing .pro-badge { background: linear-gradient(90deg, rgba(71, 85, 105, 0.38) 25%, rgba(100, 116, 139, 0.65) 50%, rgba(71, 85, 105, 0.38) 75%) !important; background-size: 200% 100% !important; }
            .test-card.is-syncing .tc-icon i { opacity: 0.45; }
            .oneliner-parts-strip { background: var(--card-bg); backdrop-filter: blur(16px); -webkit-backdrop-filter: blur(16px); border: 1px solid var(--card-border); border-radius: var(--radius-lg); padding: 10px 14px; margin: 0; width: 100%; display: flex; align-items: center; justify-content: space-between; gap: 10px; flex-wrap: wrap; box-shadow: var(--glass-shadow); box-sizing: border-box; }
            .oneliner-parts-label { font-size: 0.78rem; font-weight: 800; color: var(--text-main); display: inline-flex; align-items: center; gap: 7px; }
            .oneliner-parts-label i { color: var(--primary); display: inline-block; width: 14px; text-align: center; flex-shrink: 0; }
            .oneliner-parts-btns { display: flex; align-items: center; gap: 6px; flex-wrap: wrap; }
            .part-pill-btn { background: var(--input-bg); color: var(--text-main); border: 1px solid var(--card-border); padding: 5px 11px; border-radius: 999px; font-size: 0.72rem; font-weight: 700; text-decoration: none; display: inline-flex; align-items: center; gap: 5px; transition: all 0.18s ease; }
            .part-pill-btn:hover { background: var(--primary); color: #ffffff; border-color: var(--primary); }
            .part-pill-btn.active { background: var(--primary); color: #ffffff; border-color: var(--primary); pointer-events: none; }
            .part-pill-btn.soon { color: var(--text-sec); cursor: default; opacity: 0.9; }
            .part-pill-btn.soon:hover { background: var(--input-bg); color: var(--text-sec); border-color: var(--card-border); }
            .part-pill-btn .soon-tag { font-size: 0.56rem; font-weight: 800; text-transform: uppercase; padding: 1px 6px; border-radius: 999px; background: var(--primary-light); color: var(--primary); border: 1px solid rgba(37, 99, 235, 0.22); letter-spacing: 0.3px; }
            .part-pill-btn.quiz-pill-btn { background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; border-color: #047857; font-weight: 800; box-shadow: 0 3px 10px rgba(5, 150, 105, 0.25); }
            .part-pill-btn.quiz-pill-btn:hover { background: linear-gradient(135deg, #047857 0%, #065f46 100%); color: #ffffff; border-color: #065f46; }
            [data-theme="dark"] .part-pill-btn.quiz-pill-btn { background: linear-gradient(135deg, #10b981 0%, #059669 100%); color: #ffffff; border-color: #34d399; }
            [data-theme="dark"] .part-pill-btn.quiz-pill-btn:hover { background: linear-gradient(135deg, #059669 0%, #047857 100%); color: #ffffff; }
            .section-heading-divider { display: flex; align-items: center; justify-content: center; margin: 10px 0 4px 0; position: relative; text-align: center; width: 100%; }
            .section-heading-divider::before { content: ''; position: absolute; top: 50%; left: 0; right: 0; height: 1px; background: linear-gradient(90deg, transparent, var(--primary), transparent); opacity: 0.3; z-index: 1; }
            .divider-tag-lead { white-space: nowrap; display: inline-flex; align-items: center; gap: 6px; }
            .divider-tag { margin: 0; position: relative; z-index: 2; background: var(--card-bg); border: 1px solid var(--primary); color: var(--primary-dark); padding: 6px 18px; border-radius: 20px; font-size: 0.8rem; font-weight: 800; letter-spacing: 0.4px; box-shadow: 0 4px 12px rgba(37, 99, 235, 0.08); display: inline-block; text-align: center; max-width: 92%; box-sizing: border-box; line-height: 1.4; }
            .divider-tag i { flex-shrink: 0; }
            [data-theme="dark"] .divider-tag { color: #60a5fa; background: #1e293b; border-color: #3b82f6; }
            .faq-grid { display: grid; grid-template-columns: 1fr; gap: 8px; }
            @media (min-width: 680px) { .faq-grid { grid-template-columns: repeat(2, 1fr); } }
            .faq-item { border-radius: var(--radius-lg); padding: 10px 12px; border: 1px solid var(--card-border); }
            .faq-q { font-size: 0.8rem; font-weight: 800; color: var(--text-main); margin-bottom: 3px; display: flex; align-items: flex-start; gap: 6px; line-height: 1.3; }
            .faq-a { font-size: 0.74rem; color: var(--text-sec); line-height: 1.4; margin: 0 0 0 2px; font-weight: 500; }
            .faq-a strong { color: var(--text-main); font-weight: 700; }
            .modal-overlay { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(15, 23, 42, 0.7); backdrop-filter: blur(6px); -webkit-backdrop-filter: blur(6px); z-index: 9999; display: none; align-items: center; justify-content: center; padding: 15px; box-sizing: border-box; }
            .modal-box { width: 100%; max-width: 380px; padding: 22px 18px; text-align: center; border-radius: var(--radius-xl); position: relative; border: 1px solid var(--card-border); box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3); }
            .modal-close { position: absolute; top: 12px; right: 15px; background: transparent; border: none; font-size: 1.2rem; cursor: pointer; color: var(--text-sec); transition: color 0.2s; }
            .modal-close:hover { color: var(--text-main); }
            .modal-icon { font-size: 2.2rem; margin-bottom: 8px; }
            .modal-title { margin: 0 0 5px 0; font-size: 1.1rem; font-weight: 800; color: var(--text-main); }
            .modal-desc { font-size: 0.78rem; color: var(--text-sec); margin-bottom: 16px; line-height: 1.4; font-weight: 500; }
            .modern-google-btn { background: var(--input-bg); color: var(--text-main); border: 1px solid var(--card-border); padding: 9px 14px; border-radius: 30px; font-size: 0.82rem; font-weight: 700; cursor: pointer; display: flex; align-items: center; justify-content: center; gap: 8px; font-family: 'Inter', sans-serif; width: 100%; transition: background 0.2s; }
            .modern-google-btn:hover { background: var(--card-border); }
            @media (max-width: 820px) { .test-list { grid-template-columns: 1fr; } }

            /* SYLLABUS TAB STYLING */
            .syllabus-hero-banner {
                background: linear-gradient(135deg, rgba(37, 99, 235, 0.10), rgba(14, 165, 233, 0.08));
                border: 1px solid rgba(37, 99, 235, 0.22);
                border-radius: 14px;
                padding: 14px 16px;
                margin-bottom: 14px;
                display: flex;
                flex-wrap: wrap;
                align-items: center;
                justify-content: space-between;
                gap: 12px;
            }
            .syllabus-hero-banner > div:first-child { flex: 1 1 340px; min-width: 0; }
            [data-theme="dark"] .syllabus-hero-banner {
                background: linear-gradient(135deg, rgba(37, 99, 235, 0.18), rgba(14, 165, 233, 0.12));
                border-color: rgba(96, 165, 250, 0.28);
            }
            .syllabus-banner-title { font-size: 0.96rem; font-weight: 800; color: var(--text-main); margin: 0 0 3px 0; display: flex; align-items: center; gap: 8px; }
            .syllabus-banner-title i { color: var(--primary); }
            .syllabus-banner-sub { font-size: 0.76rem; color: var(--text-muted); margin: 0; font-weight: 500; line-height: 1.4; }
            .syllabus-badge-row { display: flex; flex-wrap: nowrap; align-items: center; gap: 6px; flex-shrink: 0; }
            .syllabus-meta-pill { font-size: clamp(0.6rem, 2.4vw, 0.68rem); font-weight: 700; padding: 4px 9px; border-radius: 999px; background: var(--card-bg); border: 1px solid var(--card-border); color: var(--text-main); white-space: nowrap; display: inline-flex; align-items: center; gap: 4px; }
            .syllabus-grid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
            .syllabus-card { background: var(--card-bg); border: 1px solid var(--card-border); border-radius: 14px; padding: 14px 16px; box-shadow: 0 2px 8px rgba(15, 23, 42, 0.04); }
            .syllabus-card.full-span { grid-column: 1 / -1; }
            [data-theme="dark"] .syllabus-card { box-shadow: 0 2px 10px rgba(0, 0, 0, 0.22); }
            .syllabus-card-head { display: flex; align-items: center; justify-content: space-between; gap: 8px; margin-bottom: 10px; padding-bottom: 8px; border-bottom: 1px solid var(--card-border); }
            .syllabus-card-title { font-size: 0.9rem; font-weight: 800; color: var(--text-main); margin: 0; display: flex; align-items: center; gap: 8px; }
            .syllabus-card-title i { color: var(--primary); font-size: 0.88rem; }
            .syllabus-part-tag { font-size: 0.64rem; font-weight: 800; text-transform: uppercase; letter-spacing: 0.4px; padding: 3px 8px; border-radius: 999px; background: rgba(37, 99, 235, 0.10); color: var(--primary); white-space: nowrap; }
            [data-theme="dark"] .syllabus-part-tag { background: rgba(96, 165, 250, 0.16); color: #93c5fd; }
            .syllabus-subgrid { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
            .syllabus-subbox { background: rgba(248, 250, 252, 0.75); border: 1px solid var(--card-border); border-radius: 10px; padding: 11px 13px; }
            [data-theme="dark"] .syllabus-subbox { background: rgba(15, 23, 42, 0.45); }
            .syllabus-subhead { font-size: 0.82rem; font-weight: 800; color: var(--primary); margin: 0 0 6px 0; }
            [data-theme="dark"] .syllabus-subhead { color: #93c5fd; }
            .syllabus-minihead { font-size: 0.76rem; font-weight: 700; color: var(--text-main); margin: 8px 0 4px 0; }
            .syllabus-list { margin: 0; padding-left: 17px; font-size: 0.77rem; line-height: 1.55; color: var(--text-main); }
            .syllabus-list li { margin-bottom: 2px; }
            .syllabus-list ul { margin: 2px 0 4px 0; padding-left: 16px; list-style-type: circle; }
            .syllabus-list.two-col { columns: 2; column-gap: 24px; }
            .syllabus-list.two-col li { break-inside: avoid; }

            @media (max-width: 600px) {
                .hero-glass-card, .oneliner-parts-strip, .section-glass-panel, .breadcrumb-list { backdrop-filter: none; -webkit-backdrop-filter: none; }
                main { padding: 8px 12px 24px 12px; gap: 10px; }
                .top-meta-bar { flex-wrap: nowrap; justify-content: space-between; }
                .breadcrumb-nav { height: 18px; }
                .hero-badge { display: none !important; }
                .hero-glass-card { padding: 14px 12px; gap: 8px; }
                .hero-title { font-size: 22px !important; white-space: normal; padding: 0 8px; line-height: 1.2; margin-bottom: 6px; }
                .hero-desc { font-size: 12px !important; line-height: 1.4 !important; max-width: 96%; }
                .stat-pill { font-size: 0.64rem; padding: 3px 8px; }
                .trust-pillars { grid-template-columns: 1fr; gap: 5px; }
                .oneliner-parts-strip { flex-direction: column; align-items: center; text-align: center; padding: 10px 10px; gap: 8px; }
                .oneliner-parts-label { font-size: 0.74rem; justify-content: center; width: 100%; }
                .oneliner-parts-btns { display: grid; grid-template-columns: auto minmax(0, 1fr); width: 100%; gap: 6px; }
                .part-pill-btn { width: 100%; min-width: 0; justify-content: center; box-sizing: border-box; text-align: center; white-space: nowrap; font-size: clamp(0.61rem, 2.7vw, 0.7rem); padding: 6px 8px; gap: 4px; }
                .part-pill-btn .soon-tag { font-size: 0.5rem; padding: 1px 4px; flex-shrink: 0; }
                .part-pill-btn.quiz-pill-btn { width: 100%; justify-content: center; box-sizing: border-box; padding: 7px 12px; font-size: 0.74rem; }
                .section-glass-panel { padding: 12px 10px; gap: 8px; }
                .section-header-box { flex-direction: column; align-items: flex-start; gap: 6px; }
                .toggle-container { width: 100%; display: grid; grid-template-columns: repeat(2, 1fr); gap: 5px; border-radius: 14px; padding: 4px; box-sizing: border-box; }
                .toggle-btn { width: 100%; justify-content: center; font-size: 0.74rem; padding: 6px 8px; border-radius: 10px; }
                #btn-mocks { order: 1; }
                #btn-pyps { order: 2; }
                #btn-shifts { order: 3; grid-column: 1 / -1; }
                .toggle-container.has-syllabus #btn-shifts { order: 2; grid-column: auto; }
                .toggle-container.has-syllabus #btn-pyps { order: 3; }
                .toggle-container.has-syllabus #btn-syllabus { order: 4; }
                .toggle-container.has-syllabus.no-shifts #btn-pyps { order: 2; }
                .toggle-container.has-syllabus.no-shifts #btn-syllabus { order: 3; grid-column: 1 / -1; }
                .toggle-container.has-pdfs #btn-pdfs { order: 4; }
                .toggle-container.has-pdfs.has-syllabus #btn-syllabus { order: 5; grid-column: 1 / -1; }
                .syllabus-grid { grid-template-columns: 1fr !important; }
                .syllabus-subgrid { grid-template-columns: 1fr !important; }
                .syllabus-list.two-col { columns: 1 !important; }
                .test-card { flex-direction: column; align-items: flex-start; gap: 6px; padding: 10px 10px; }
                .tc-left { width: 100%; align-items: flex-start; }
                .tc-action-box { width: 100%; display: flex; align-items: center; gap: 6px; box-sizing: border-box; }
                .tc-action-box .btn-action { flex: 1 1 auto; width: 100%; min-width: 0; min-height: 28px; padding: 5px 8px; font-size: 10.5px; line-height: 1.1; justify-content: center; box-sizing: border-box; }
                .tc-action-box .btn-summary { flex: 7 1 0%; width: auto; }
                .tc-action-box .btn-reattempt { flex: 3 1 0%; width: auto; padding: 5px 5px; }
                .tc-icon { display: none; }
            }
        `;
        document.head.appendChild(styleEl);
    }

    // =========================================================================
    // 2. HTML TEMPLATE BUILDERS
    // =========================================================================
    function buildTestCardHTML(examSlug, item, isPyp) {
        const isFree = Boolean(item.isFree);
        const testUrl = `../../mock-engine/index.html?exam=${encodeURIComponent(examSlug)}&testId=${encodeURIComponent(item.testId)}`;
        const negHtml = item.neg !== undefined ? (item.neg === '0' ? ' <span class="mark-positive">• No Negative</span>' : ` <span class="mark-negative">${item.neg}</span>`) : '';
        const extraTag = item.tag
            ? `<span class="tc-badge-common" style="background:#ef4444; color:#fff; border-color:transparent;">${item.tag}</span>`
            : '';

        const iconStyle = isFree
            ? 'style="color:var(--success);"'
            : (isPyp ? 'style="color:var(--accent);"' : '');
        const iconClass = isFree
            ? 'fa-solid fa-file-signature'
            : (isPyp ? 'fa-solid fa-clock-rotate-left' : 'fa-solid fa-lock');

        const accessBadge = isFree
            ? '<span class="tc-badge-common free-badge">FREE DEMO</span>'
            : '<span class="tc-badge-common pro-badge"><i class="fa-solid fa-crown"></i> PRO</span>';

        const actionBtn = isFree
            ? `<button onclick="handleTestClick('${testUrl}', false)" class="btn-action btn-free">Attempt Free <i class="fa-solid fa-arrow-right"></i></button>`
            : `<button onclick="handleTestClick('${testUrl}', true)" class="btn-action btn-pro">Unlock <i class="fa-solid fa-lock"></i></button>`;

        return `
            <div class="test-card soft-glass" data-testid="${item.testId}" data-isfree="${isFree}">
                <div class="tc-left">
                    <div class="tc-icon" ${iconStyle}><i class="${iconClass}"></i></div>
                    <div class="tc-info">
                        <h3>${item.title}</h3>
                        <div class="tc-meta">${item.qs} Qs • ${item.mins} Mins • <span class="mark-positive">${item.pos}</span>${negHtml}</div>
                        <div class="tc-badges">
                            <span class="tc-badge-common">EN / HI</span>
                            ${extraTag}
                            ${accessBadge}
                        </div>
                    </div>
                </div>
                <div class="tc-action-box">
                    ${actionBtn}
                </div>
            </div>
        `;
    }

    function buildPdfCardHTML(item) {
        return `
            <div class="test-card soft-glass pdf-card" data-pdfpath="${item.storagePath}" data-pdfcat="${item.category || 'shift'}" data-isfree="false">
                <div class="tc-left">
                    <div class="tc-icon" style="color:#ef4444;"><i class="fa-solid fa-file-pdf"></i></div>
                    <div class="tc-info">
                        <h3>${item.title}</h3>
                        <div class="tc-meta">${item.meta}</div>
                        <div class="tc-badges">
                            <span class="tc-badge-common">EN / HI</span>
                            <span class="tc-badge-common" style="background:rgba(239,68,68,0.12); color:#ef4444; border-color:rgba(239,68,68,0.25);">PDF</span>
                            <span class="tc-badge-common pro-badge"><i class="fa-solid fa-crown"></i> PRO</span>
                        </div>
                    </div>
                </div>
                <div class="tc-action-box">
                    <button onclick="handlePdfClick('${item.storagePath}', this)" class="btn-action btn-pro">
                        Unlock PDF <i class="fa-solid fa-lock"></i>
                    </button>
                </div>
            </div>
        `;
    }

    function renderSeriesPage(examSlug, config) {
        const appContainer = document.getElementById('series-app');
        if (!appContainer || !config) return;

        const hasShifts = Array.isArray(config.shifts) && config.shifts.length > 0;
        const allPdfs = [
            ...(Array.isArray(config.mockPdfs) ? config.mockPdfs : []),
            ...(Array.isArray(config.shiftPdfs) ? config.shiftPdfs : []),
            ...(Array.isArray(config.pypPdfs) ? config.pypPdfs : [])
        ];
        const hasPdfs = allPdfs.length > 0;
        const pdfMockCount = allPdfs.filter(x => x.category === 'mock').length;
        const pdfShiftCount = allPdfs.filter(x => x.category === 'shift').length;
        const pdfPypCount = allPdfs.filter(x => x.category === 'pyp').length;
        const mocksHtml = config.mocks.map(m => buildTestCardHTML(examSlug, m, false)).join('');
        const shiftsHtml = hasShifts ? config.shifts.map(s => buildTestCardHTML(examSlug, s, true)).join('') : '';
        const pypsHtml = config.pyps.map(p => buildTestCardHTML(examSlug, p, true)).join('');
        const pdfsHtml = hasPdfs ? allPdfs.map(p => buildPdfCardHTML(p)).join('') : '';
        const syllabusSourceEl = document.getElementById('static-syllabus-source');
        const hasSyllabus = Boolean(syllabusSourceEl);
        const allExamStripItems = [
            { slug: 'hp-patwari-mock', title: 'HP Patwari', comingSoon: false },
            { slug: 'hp-police-constable-mock', title: 'HP Police Constable', comingSoon: false },
            { slug: 'hp-hrtc-conductor-mock', title: 'HP HRTC Conductor', comingSoon: false },
            { slug: 'hp-panchayat-secretary', title: 'HP Panchayat Secretary', comingSoon: false },
            { slug: 'hp-joa-it-mock', title: 'HP JOA IT', comingSoon: false }
        ];
        const relatedItems = (Array.isArray(config.relatedSeries) && config.relatedSeries.length
            ? config.relatedSeries.filter(item => item.slug !== examSlug)
            : allExamStripItems.filter(item => item.slug !== examSlug)
        ).slice(0, 4);
        const relatedHtml = relatedItems.map(item => {
            if (item.comingSoon) {
                return `<span class="part-pill-btn soon">${item.title} <span class="soon-tag">Soon</span></span>`;
            }
            return `<a href="../${item.slug}/" class="part-pill-btn">${item.title}</a>`;
        }).join('');

        appContainer.innerHTML = `
            <main>
                <!-- Top Breadcrumbs Navigation -->
                <div class="top-meta-bar">
                    <nav aria-label="breadcrumb" class="breadcrumb-nav">
                        <ol class="breadcrumb-list soft-glass">
                            <li class="breadcrumb-item"><a href="../../"><i class="fa-solid fa-house"></i> Home</a></li>
                            <li class="breadcrumb-separator"><i class="fa-solid fa-chevron-right"></i></li>
                            <li class="breadcrumb-item"><a href="../">Mock Tests</a></li>
                            <li class="breadcrumb-separator"><i class="fa-solid fa-chevron-right"></i></li>
                            <li class="breadcrumb-item active" aria-current="page">${config.breadcrumbName}</li>
                        </ol>
                    </nav>
                    <span class="hero-badge soft-glass">${config.badgeText}</span>
                </div>

                <!-- HERO GLASS BANNER SECTION -->
                <section class="hero-glass-card soft-glass">
                    <div class="hero-title-wrap">
                        <h1 class="hero-title">${config.heroTitle}</h1>
                        <p class="hero-desc">${config.heroDesc}</p>
                    </div>

                    <div class="hero-stats-row">
                        <div class="stat-pill"><i class="fa-solid fa-list-check"></i> ${config.mocks.length} Full Mock Tests</div>
                        <div class="stat-pill"><i class="fa-solid fa-clock-rotate-left"></i> ${config.pyps.length} Official PYPs</div>
                        ${hasShifts ? `<div class="stat-pill"><i class="fa-solid fa-layer-group"></i> ${config.shifts.length} HPRCA 2026 Shifts</div>` : ''}
                        <div class="stat-pill"><i class="fa-solid fa-clock"></i> ${config.mocks[0].qs} Qs &bull; ${config.mocks[0].mins} Mins</div>
                        <div class="stat-pill"><i class="${config.thirdPill.icon}"></i> ${config.thirdPill.text}</div>
                    </div>

                    <div class="trust-pillars">
                        <div class="trust-pillar-card soft-glass">
                            <div class="trust-pillar-icon"><i class="fa-solid fa-language"></i></div>
                            <div class="trust-pillar-text">
                                <div class="trust-pillar-title">Bilingual Question Engine</div>
                                <p>Switch seamlessly between English &amp; Hindi anytime.</p>
                            </div>
                        </div>
                        <div class="trust-pillar-card soft-glass">
                            <div class="trust-pillar-icon"><i class="fa-solid fa-laptop-code"></i></div>
                            <div class="trust-pillar-text">
                                <div class="trust-pillar-title">CBT Exam Interface</div>
                                <p>${config.simulatorDesc}</p>
                            </div>
                        </div>
                        <div class="trust-pillar-card soft-glass">
                            <div class="trust-pillar-icon"><i class="fa-solid fa-chart-pie"></i></div>
                            <div class="trust-pillar-text">
                                <div class="trust-pillar-title">In-Depth Analytics</div>
                                <p>Subject-wise accuracy breakdown &amp; detailed solutions.</p>
                            </div>
                        </div>
                    </div>

                </section>

                <!-- EXAM SERIES NAVIGATION STRIP (Full Width Below Hero Card) -->
                <div class="oneliner-parts-strip">
                    <span class="oneliner-parts-label">
                        <i class="fa-solid fa-layer-group"></i> Explore HP Exam Series:
                    </span>
                    <div class="oneliner-parts-btns">
                        ${relatedHtml}
                    </div>
                    <a href="../" class="part-pill-btn quiz-pill-btn"><i class="fa-solid fa-compass"></i> All Mock Series</a>
                </div>

                <!-- SECTION HEADING DIVIDER -->
                <div class="section-heading-divider">
                    <h2 class="divider-tag">
                        <span class="divider-tag-lead"><i class="${config.iconClass}"></i> ${config.breadcrumbName.split(' ')[0]}</span> ${config.breadcrumbName.split(' ').slice(1).join(' ')} &mdash; Practice Tests &amp; Papers
                    </h2>
                </div>

                <!-- MAIN TEST COLLECTION SECTION PANEL -->
                <section class="section-glass-panel soft-glass">
                    <div class="section-header-box" style="justify-content: center;">
                        <div class="toggle-container${hasSyllabus ? ' has-syllabus' : ''}${hasShifts ? '' : ' no-shifts'}${hasPdfs ? ' has-pdfs' : ''}">
                            <button id="btn-mocks" class="toggle-btn active" onclick="switchTab('mocks')">
                                Mock Tests <span class="t-count">${config.mocks.length}</span>
                            </button>
                            ${hasShifts ? `
                            <button id="btn-shifts" class="toggle-btn" onclick="switchTab('shifts')">
                                HPRCA 2026 Shifts <span class="t-count">${config.shifts.length}</span>
                            </button>` : ''}
                            <button id="btn-pyps" class="toggle-btn" onclick="switchTab('pyps')">
                                Previous Papers <span class="t-count">${config.pyps.length}</span>
                            </button>
                            ${hasPdfs ? `
                            <button id="btn-pdfs" class="toggle-btn" onclick="switchTab('pdfs')">
                                <i class="fa-solid fa-file-pdf" style="font-size:0.72rem;"></i> Solved PDFs <span class="t-count">${allPdfs.length}</span>
                            </button>` : ''}
                            ${hasSyllabus ? `
                            <button id="btn-syllabus" class="toggle-btn" onclick="switchTab('syllabus')">
                                <i class="fa-solid fa-book-open" style="font-size:0.72rem;"></i> Official Syllabus
                            </button>` : ''}
                        </div>
                    </div>

                    <div id="tab-mocks" class="tab-content active">
                        <div class="test-list">${mocksHtml}</div>
                    </div>

                    ${hasShifts ? `
                    <div id="tab-shifts" class="tab-content">
                        <div style="margin-bottom: 10px;">
                            <input type="text" id="shift-search-input" oninput="filterShifts(this.value)" placeholder="Search HPRCA 2026 shifts (e.g., Shift 1)..." style="width:100%; box-sizing:border-box; padding:8px 12px; border-radius:10px; border:1px solid var(--card-border); background:var(--input-bg); color:var(--text-main); font-size:0.78rem; font-family:'Inter',sans-serif; outline:none;">
                        </div>
                        <div id="shifts-list" class="test-list">${shiftsHtml}</div>
                    </div>` : ''}

                    <div id="tab-pyps" class="tab-content">
                        <div class="test-list">${pypsHtml}</div>
                    </div>
                    ${hasPdfs ? `
                    <div id="tab-pdfs" class="tab-content">
                        <div class="pdf-cat-pills" style="display:flex; flex-wrap:wrap; gap:6px; margin-bottom:10px;">
                            <button type="button" class="toggle-btn active pdf-cat-btn" data-cat="all" onclick="setPdfCategory('all', this)">All <span class="t-count">${allPdfs.length}</span></button>
                            ${pdfMockCount ? `<button type="button" class="toggle-btn pdf-cat-btn" data-cat="mock" onclick="setPdfCategory('mock', this)">Mock Tests <span class="t-count">${pdfMockCount}</span></button>` : ''}
                            ${pdfShiftCount ? `<button type="button" class="toggle-btn pdf-cat-btn" data-cat="shift" onclick="setPdfCategory('shift', this)">2026 Shifts <span class="t-count">${pdfShiftCount}</span></button>` : ''}
                            ${pdfPypCount ? `<button type="button" class="toggle-btn pdf-cat-btn" data-cat="pyp" onclick="setPdfCategory('pyp', this)">PYQs <span class="t-count">${pdfPypCount}</span></button>` : ''}
                        </div>
                        <div style="margin-bottom: 10px;">
                            <input type="text" id="pdf-search-input" oninput="filterPdfs(this.value)" placeholder="Search PDFs (e.g., Mock 1, Shift 1, 2021)..." style="width:100%; box-sizing:border-box; padding:8px 12px; border-radius:10px; border:1px solid var(--card-border); background:var(--input-bg); color:var(--text-main); font-size:0.78rem; font-family:'Inter',sans-serif; outline:none;">
                        </div>
                        <div id="pdfs-list" class="test-list">${pdfsHtml}</div>
                    </div>` : ''}
                    ${hasSyllabus ? `<div id="tab-syllabus" class="tab-content"></div>` : ''}
                </section>

            </main>

            <!-- LOGIN AUTH MODAL -->
            <div id="authModal" class="modal-overlay">
                <div class="modal-box soft-glass">
                    <button onclick="hideAuthModal()" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
                    <div class="modal-icon" style="color: var(--primary);"><i class="fa-solid fa-user-shield"></i></div>
                    <h2 class="modal-title">Login Required</h2>
                    <p class="modal-desc">Please log in securely with Google to attempt tests, save your score history, and unlock all 6,500+ topic MCQs free.</p>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <button onclick="handleLocalLogin()" class="modern-google-btn">
                            <svg width="18" height="18" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
                            </svg>
                            Continue with Google
                        </button>
                    </div>
                </div>
            </div>

            <!-- PASS UPGRADE MODAL -->
            <div id="upgradeModal" class="modal-overlay">
                <div class="modal-box soft-glass">
                    <button onclick="hideUpgradeModal()" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
                    <div class="modal-icon" style="color: var(--warning);"><i class="fa-solid fa-crown"></i></div>
                    <h2 class="modal-title">Unlock Mock Master Pass</h2>
                    <p class="modal-desc">Get unlimited access to all premium full-length mock tests and Official PYPs for HP Patwari, Police, HRTC, and Allied exams.</p>
                    <div style="display: flex; flex-direction: column; gap: 10px;">
                        <a href="../../user/upgrade.html" class="modern-google-btn btn-upgrade" style="text-decoration:none;">
                            Unlock Now (₹89/mo) <i class="fa-solid fa-arrow-right"></i>
                        </a>
                        <button onclick="window.location.href='../../user/dashboard.html'" style="background: transparent; border: none; color: var(--text-sec); font-size: 0.8rem; text-decoration: underline; cursor: pointer;">
                            Go to Dashboard
                        </button>
                    </div>
                </div>
            </div>

            <!-- CUSTOM RE-ATTEMPT CONFIRMATION MODAL -->
            <div id="reattemptModal" class="modal-overlay">
                <div class="modal-box soft-glass">
                    <button onclick="hideReattemptModal()" class="modal-close"><i class="fa-solid fa-xmark"></i></button>
                    <div class="modal-icon" style="color: var(--danger);"><i class="fa-solid fa-rotate-right"></i></div>
                    <h2 class="modal-title">Reset Mock Test?</h2>
                    <p class="modal-desc">Your previous score and saved answers for this test will be cleared so you can attempt it fresh anytime.</p>
                    <div style="display: flex; gap: 10px; justify-content: center;">
                        <button onclick="hideReattemptModal()" class="btn-action" style="background: var(--input-bg); color: var(--text-main); border-color: var(--card-border); flex: 1;">
                            Cancel
                        </button>
                        <button id="confirmReattemptBtn" class="btn-action" style="background: var(--danger); color: #ffffff; flex: 1;">
                            Reset Test
                        </button>
                    </div>
                </div>
            </div>
        `;
    }

    // =========================================================================
    // 3. PASS SYNC SHIMMER, MODALS & AUTH LOGIC
    // =========================================================================
    let passSyncCompleted = false;
    let pendingTestUrl = '';
    let pendingPdfPath = '';
    let pendingIsPremium = false;

    function setCardsSyncingState(isSyncing) {
        document.querySelectorAll('.test-card').forEach(card => {
            if (isSyncing && card.querySelector('.btn-pro') && !card.hasAttribute('data-attempted')) {
                card.classList.add('is-syncing');
            } else {
                card.classList.remove('is-syncing');
                const spinIcon = card.querySelector('.tc-icon i.fa-circle-notch');
                if (spinIcon) spinIcon.className = 'fa-solid fa-lock';
            }
        });
    }

    function isPassActive(passes) {
        if (!passes || typeof passes !== 'object') return false;
        const checkPass = window.HPGK_IsPassValid || (p => {
            if (!p) return false;
            if (p.expiryDate === 'Lifetime' || p.expiryTimestamp === 9999) return true;
            if (p.expiryTimestamp && p.expiryTimestamp !== 9999) return Date.now() < Number(p.expiryTimestamp);
            if (p.expiryDate) {
                const parsed = Date.parse(p.expiryDate);
                if (!isNaN(parsed)) return Date.now() < parsed;
            }
            if (p.timestamp) return Date.now() < (Number(p.timestamp) + 30 * 24 * 60 * 60 * 1000);
            return false;
        });
        return checkPass(passes['mock_master_pass']) ||
               checkPass(passes['vip_lifetime_pass']) ||
               checkPass(passes['mega_combo_pass']);
    }

    function syncSeriesCardsUnlockUI() {
        const user = window.HPGK_User;
        const hasPass = Boolean(user && user.isLoggedIn && isPassActive(user.passes));

        document.querySelectorAll('.test-card').forEach(c => c.classList.remove('is-syncing'));

        if (!hasPass) {
            setCardsSyncingState(false);
            return;
        }

        document.querySelectorAll('.test-card:not([data-attempted="true"])').forEach(card => {
            card.classList.remove('is-syncing');
            const isPdfCard = card.classList.contains('pdf-card');
            const btnPro = card.querySelector('.btn-pro');
            if (btnPro) {
                btnPro.classList.remove('btn-pro');
                btnPro.classList.add('btn-free');
                btnPro.innerHTML = isPdfCard
                    ? 'Download PDF <i class="fa-solid fa-download"></i>'
                    : 'Attempt Free <i class="fa-solid fa-arrow-right"></i>';
            }
            const iconEl = card.querySelector('.tc-icon i');
            if (iconEl && !iconEl.classList.contains('fa-circle-check')) {
                if (isPdfCard) {
                    iconEl.className = 'fa-solid fa-file-pdf';
                    const tcIcon = card.querySelector('.tc-icon');
                    if (tcIcon) tcIcon.style.color = '#ef4444';
                } else {
                    const isPypCard = (card.getAttribute('data-testid') || '').includes('-pyp-') || (card.getAttribute('data-testid') || '').includes('previous-year');
                    iconEl.className = isPypCard ? 'fa-solid fa-clock-rotate-left' : 'fa-solid fa-file-signature';
                    const tcIcon = card.querySelector('.tc-icon');
                    if (tcIcon) tcIcon.style.color = isPypCard ? 'var(--accent)' : 'var(--primary)';
                }
            }
            const proBadge = card.querySelector('.pro-badge');
            if (proBadge) {
                proBadge.classList.remove('pro-badge');
                proBadge.classList.add('free-badge', 'unlocked');
                proBadge.innerHTML = '<i class="fa-solid fa-unlock"></i> UNLOCKED';
            }
        });
    }
    window.HPGK_AutoUnlockPremiumUI = syncSeriesCardsUnlockUI;

    window.switchTab = function(tabId) {
        ['mocks', 'shifts', 'pyps', 'pdfs', 'syllabus'].forEach(id => {
            const btn = document.getElementById('btn-' + id);
            const tab = document.getElementById('tab-' + id);
            if (btn) btn.classList.remove('active');
            if (tab) tab.classList.remove('active');
        });

        const activeBtn = document.getElementById('btn-' + tabId);
        const activeTab = document.getElementById('tab-' + tabId);

        if (activeBtn) activeBtn.classList.add('active');
        if (activeTab) activeTab.classList.add('active');
    };

    window.filterShifts = function(query) {
        const list = document.getElementById('shifts-list');
        if (!list) return;
        const q = (query || '').trim().toLowerCase();
        list.querySelectorAll('.test-card').forEach(card => {
            const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
            card.style.display = (!q || title.includes(q)) ? '' : 'none';
        });
    };

    let activePdfCategory = 'all';
    window.setPdfCategory = function(cat, btnEl) {
        activePdfCategory = cat || 'all';
        document.querySelectorAll('.pdf-cat-btn').forEach(b => b.classList.remove('active'));
        if (btnEl) btnEl.classList.add('active');
        const input = document.getElementById('pdf-search-input');
        window.filterPdfs(input ? input.value : '');
    };
    window.filterPdfs = function(query) {
        const list = document.getElementById('pdfs-list');
        if (!list) return;
        const q = (query || '').trim().toLowerCase();
        list.querySelectorAll('.test-card').forEach(card => {
            const title = (card.querySelector('h3')?.textContent || '').toLowerCase();
            const cat = card.getAttribute('data-pdfcat') || 'shift';
            const matchCat = (activePdfCategory === 'all' || cat === activePdfCategory);
            const matchQ = (!q || title.includes(q));
            card.style.display = (matchCat && matchQ) ? '' : 'none';
        });
    };

    window.handleTestClick = function(url, isPremium) {
        pendingPdfPath = '';
        if (window.HPGK_User && window.HPGK_User.isLoggedIn) {
            window.checkAccessAndRedirect(url, isPremium);
        } else {
            pendingTestUrl = url;
            pendingIsPremium = isPremium;
            document.getElementById('authModal').style.display = 'flex';
        }
    };

    window.handlePdfClick = async function(storagePath, btn) {
        const user = window.HPGK_User;
        if (!user || !user.isLoggedIn) {
            pendingTestUrl = '';
            pendingPdfPath = storagePath;
            pendingIsPremium = true;
            document.getElementById('authModal').style.display = 'flex';
            return;
        }
        const hasPass = Boolean(isPassActive(user.passes));
        if (!hasPass) {
            document.getElementById('upgradeModal').style.display = 'flex';
            return;
        }
        if (!window._hpgkStorage || !window._hpgkStorageRef) {
            if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
                window.HPGK_Layout.showToast('PDF storage is loading, please try again in a moment.');
            }
            return;
        }
        const origHtml = btn ? btn.innerHTML : '';
        if (btn) {
            btn.disabled = true;
            btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Opening...';
        }
        const DAILY_PDF_LIMIT = 5;
        const getIstDateKey = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Kolkata' }).format(new Date());
        const showToastMsg = (msg) => {
            if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
                window.HPGK_Layout.showToast(msg);
            }
        };

        try {
            let quotaRemaining = null;
            let isReopen = false;

            const isAdminUser = Boolean(
                user.email && user.email.toLowerCase() === 'amanrana7350@gmail.com' && user.emailVerified !== false
            );

            // Enforce 5 unique PDF downloads/day per user (resets 12:00 AM IST; same PDF re-open is free; unlimited for Admin)
            if (!isAdminUser && window._hpgkDb && window._hpgkFs && user.uid) {
                const { doc: fsDoc, getDoc: fsGetDoc, setDoc: fsSetDoc, serverTimestamp: fsTs } = window._hpgkFs;
                const dateKey = getIstDateKey();
                const quotaRef = fsDoc(window._hpgkDb, 'artifacts', 'hpgk-quiz', 'users', user.uid, 'pdf_quota', dateKey);
                const quotaSnap = await fsGetDoc(quotaRef);
                const existingPaths = (quotaSnap.exists() && Array.isArray(quotaSnap.data().paths))
                    ? quotaSnap.data().paths
                    : [];

                if (existingPaths.includes(storagePath)) {
                    isReopen = true;
                    quotaRemaining = Math.max(0, DAILY_PDF_LIMIT - existingPaths.length);
                } else {
                    if (existingPaths.length >= DAILY_PDF_LIMIT) {
                        showToastMsg(`Daily limit reached (${DAILY_PDF_LIMIT}/${DAILY_PDF_LIMIT} PDFs today). Resets at 12:00 AM IST.`);
                        return;
                    }
                    const updatedPaths = [...existingPaths, storagePath];
                    await fsSetDoc(quotaRef, {
                        date: dateKey,
                        paths: updatedPaths,
                        count: updatedPaths.length,
                        updatedAt: fsTs()
                    }, { merge: true });
                    quotaRemaining = Math.max(0, DAILY_PDF_LIMIT - updatedPaths.length);
                }
            }

            const { ref, getDownloadURL } = window._hpgkStorageRef;
            const fileRef = ref(window._hpgkStorage, storagePath);
            const downloadUrl = await getDownloadURL(fileRef);
            window.open(downloadUrl, '_blank', 'noopener,noreferrer');

            if (quotaRemaining !== null) {
                if (isReopen) {
                    showToastMsg(`Re-opened for free! (${quotaRemaining}/${DAILY_PDF_LIMIT} new PDF downloads left today)`);
                } else {
                    showToastMsg(`PDF opened! (${quotaRemaining}/${DAILY_PDF_LIMIT} daily downloads left today)`);
                }
            }
        } catch (err) {
            console.error('PDF download error:', err);
            if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
                const code = err && err.code ? err.code : '';
                if (code === 'storage/object-not-found') {
                    window.HPGK_Layout.showToast('PDF not uploaded yet. Coming soon!');
                } else if (code === 'storage/unauthorized') {
                    window.HPGK_Layout.showToast('Access denied (storage/unauthorized). Please check login/rules.');
                } else {
                    window.HPGK_Layout.showToast('Unable to fetch PDF right now. Please try again.');
                }
            }
        } finally {
            if (btn) {
                btn.disabled = false;
                btn.innerHTML = origHtml;
            }
        }
    };

    window.checkAccessAndRedirect = function(url, isPremium) {
        if (!isPremium) {
            window.location.href = url;
            return;
        }
        const user = window.HPGK_User;
        const hasPass = Boolean(user && user.isLoggedIn && isPassActive(user.passes));

        if (hasPass) {
            window.location.href = url;
        } else if (!user || !user.isLoggedIn) {
            pendingTestUrl = url;
            pendingIsPremium = isPremium;
            document.getElementById('authModal').style.display = 'flex';
        } else {
            document.getElementById('upgradeModal').style.display = 'flex';
        }
    };

    window.handleLocalLogin = async function() {
        try {
            if (typeof window.loginWithGoogle === 'function') {
                await window.loginWithGoogle();
                setTimeout(() => {
                    const user = window.HPGK_User;
                    if (user && user.isLoggedIn) {
                        window.hideAuthModal();
                        syncSeriesCardsUnlockUI();

                        const hasPass = isPassActive(user.passes);
                        if (hasPass && pendingPdfPath) {
                            const path = pendingPdfPath;
                            pendingPdfPath = '';
                            const targetBtn = document.querySelector(`.pdf-card[data-pdfpath="${path}"] .btn-action`);
                            window.handlePdfClick(path, targetBtn);
                        } else if (!pendingIsPremium && pendingTestUrl) {
                            window.location.href = pendingTestUrl;
                        } else if (hasPass && pendingTestUrl) {
                            window.location.href = pendingTestUrl;
                        } else if (!hasPass && pendingIsPremium) {
                            document.getElementById('upgradeModal').style.display = 'flex';
                        }
                    }
                }, 800);
            }
        } catch (error) {
            console.error('Login Error:', error);
        }
    };

    window.hideAuthModal = function() {
        const el = document.getElementById('authModal');
        if (el) el.style.display = 'none';
    };
    window.hideUpgradeModal = function() {
        const el = document.getElementById('upgradeModal');
        if (el) el.style.display = 'none';
    };
    window.hideReattemptModal = function() {
        const el = document.getElementById('reattemptModal');
        if (el) el.style.display = 'none';
    };

    window.addEventListener('click', (event) => {
        if (event.target === document.getElementById('upgradeModal')) window.hideUpgradeModal();
        if (event.target === document.getElementById('authModal')) window.hideAuthModal();
        if (event.target === document.getElementById('reattemptModal')) window.hideReattemptModal();
    });

    // =========================================================================
    // 4. FIREBASE REAL-TIME PASS & SCORE STATE SYNC
    // =========================================================================
    async function initFirebaseSync(examSlug) {
        try {
            const { initializeApp, getApps, getApp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-app.js");
            const { getFirestore, collection, query, where, onSnapshot, getDocs, deleteDoc, doc, getDoc, setDoc, serverTimestamp } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-firestore.js");
            const { getAuth, onAuthStateChanged } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-auth.js");
            const { getStorage, ref, getDownloadURL } = await import("https://www.gstatic.com/firebasejs/10.10.0/firebase-storage.js");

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
            window._hpgkDb = db;
            window._hpgkFs = { doc, getDoc, setDoc, serverTimestamp };
            window._hpgkStorage = getStorage(app, "gs://hpgk-quiz.firebasestorage.app");
            window._hpgkStorageRef = { ref, getDownloadURL };

            window.userMockDocs = {};
            let attemptUnsubscribe = null;
            let userPassesUnsubscribe = null;

            function watchUserPasses(uid) {
                if (userPassesUnsubscribe) {
                    userPassesUnsubscribe();
                    userPassesUnsubscribe = null;
                }
                const userDocRef = doc(db, 'artifacts', 'hpgk-quiz', 'users', uid);
                userPassesUnsubscribe = onSnapshot(userDocRef, (snap) => {
                    passSyncCompleted = true;
                    window.HPGK_User = window.HPGK_User || {};
                    window.HPGK_User.isLoggedIn = true;
                    window.HPGK_User.uid = uid;
                    window.HPGK_User.passes = (snap.exists() && snap.data().passes) ? snap.data().passes : {};
                    syncSeriesCardsUnlockUI();
                }, () => {
                    passSyncCompleted = true;
                    setCardsSyncingState(false);
                });
            }

            function fetchAndApplyTestStates(uid) {
                const scoresRef = collection(db, 'artifacts', 'hpgk-quiz', 'users', uid, 'scores');
                const q = query(scoresRef, where("category", "==", examSlug));

                attemptUnsubscribe = onSnapshot(q, (snap) => {
                    const scoresData = {};
                    window.userMockDocs = {};

                    snap.forEach(docSnap => {
                        const data = docSnap.data();
                        if (!scoresData[data.testId] || scoresData[data.testId].timestamp < data.timestamp) {
                            scoresData[data.testId] = data;
                            window.userMockDocs[data.testId] = docSnap.id;
                        } else if (testId && !scoresData[testId] && card.getAttribute('data-attempted') === 'true') {
                            resetCardToFreshState(card);
                        }
                    });

                    document.querySelectorAll('.test-card').forEach(card => {
                        const testId = card.getAttribute('data-testid');
                        const actionBox = card.querySelector('.tc-action-box');
                        const isFreeCard = card.getAttribute('data-isfree') === 'true';

                        if (testId && scoresData[testId] && actionBox) {
                            const data = scoresData[testId];
                            card.setAttribute('data-attempted', 'true');
                            card.classList.remove('is-syncing');

                            const tcIcon = card.querySelector('.tc-icon');
                            if (tcIcon) {
                                tcIcon.style.color = 'var(--success)';
                                tcIcon.innerHTML = '<i class="fa-solid fa-circle-check"></i>';
                            }

                            const badgeContainer = card.querySelector('.tc-badges');
                            if (badgeContainer) {
                                const existingBadge = badgeContainer.querySelector('.score-badge-added');
                                if (existingBadge) {
                                    existingBadge.innerHTML = `Score: ${data.score}/${data.total}`;
                                } else {
                                    badgeContainer.innerHTML += `<span class="tc-badge-common score-badge-added" style="background:var(--success); color:white; border:none; box-shadow:0 2px 5px rgba(16,185,129,0.3);">Score: ${data.score}/${data.total}</span>`;
                                }
                            }

                            const testUrl = `../../mock-engine/index.html?exam=${encodeURIComponent(examSlug)}&testId=${encodeURIComponent(testId)}`;
                            const isPremium = !isFreeCard;

                            actionBox.innerHTML = `
                                <button onclick="checkAccessAndRedirect('${testUrl}&mode=summary', ${isPremium})" class="btn-action btn-summary" title="View Score Summary">
                                    Summary <i class="fa-solid fa-chart-pie"></i>
                                </button>
                                <button onclick="reAttemptTest('${testId}', '${testUrl}', ${isPremium})" class="btn-action btn-reattempt" title="Reset Test">
                                    <i class="fa-solid fa-rotate-right"></i> Reset
                                </button>
                            `;
                        }
                    });

                    syncSeriesCardsUnlockUI();
                });
            }

            onAuthStateChanged(auth, (user) => {
                if (attemptUnsubscribe) { attemptUnsubscribe(); attemptUnsubscribe = null; }
                if (userPassesUnsubscribe) { userPassesUnsubscribe(); userPassesUnsubscribe = null; }

                if (user && !user.isAnonymous) {
                    window.HPGK_User = window.HPGK_User || {};
                    window.HPGK_User.isLoggedIn = true;
                    window.HPGK_User.uid = user.uid;
                    window.HPGK_User.email = user.email || '';
                    window.HPGK_User.emailVerified = Boolean(user.emailVerified);
                    watchUserPasses(user.uid);
                    fetchAndApplyTestStates(user.uid);
                } else {
                    passSyncCompleted = true;
                    if (window.HPGK_User) window.HPGK_User.passes = {};
                    setCardsSyncingState(false);
                }
            });

            function resetCardToFreshState(card) {
                if (!card) return;
                const testId = card.getAttribute('data-testid');
                const isFreeCard = card.getAttribute('data-isfree') === 'true';
                const testUrl = `../../mock-engine/index.html?exam=${encodeURIComponent(examSlug)}&testId=${encodeURIComponent(testId)}`;
                card.removeAttribute('data-attempted');
                card.classList.remove('is-syncing');

                const badgeContainer = card.querySelector('.tc-badges');
                if (badgeContainer) {
                    const existingBadge = badgeContainer.querySelector('.score-badge-added');
                    if (existingBadge) existingBadge.remove();
                }

                const tcIcon = card.querySelector('.tc-icon');
                if (tcIcon) {
                    tcIcon.style.color = isFreeCard ? 'var(--primary)' : 'var(--text-sec)';
                    tcIcon.innerHTML = isFreeCard
                        ? '<i class="fa-solid fa-file-signature"></i>'
                        : '<i class="fa-solid fa-lock"></i>';
                }

                const actionBox = card.querySelector('.tc-action-box');
                if (actionBox) {
                    const hasPass = Boolean(window.HPGK_User && window.HPGK_User.isLoggedIn && isPassActive(window.HPGK_User.passes));
                    if (isFreeCard) {
                        actionBox.innerHTML = `<button onclick="handleTestClick('${testUrl}', false)" class="btn-action btn-free">Attempt Free <i class="fa-solid fa-arrow-right"></i></button>`;
                    } else if (hasPass) {
                        actionBox.innerHTML = `<button onclick="handleTestClick('${testUrl}', true)" class="btn-action btn-free">Start Test <i class="fa-solid fa-arrow-right"></i></button>`;
                    } else {
                        actionBox.innerHTML = `<button onclick="handleTestClick('${testUrl}', true)" class="btn-action btn-pro">Unlock <i class="fa-solid fa-lock"></i></button>`;
                    }
                }
                syncSeriesCardsUnlockUI();
            }

            window.reAttemptTest = function(testId, url, isPremium) {
                const user = window.HPGK_User;
                if (!user || !user.isLoggedIn) {
                    pendingTestUrl = url;
                    pendingIsPremium = isPremium;
                    document.getElementById('authModal').style.display = 'flex';
                    return;
                }

                const modal = document.getElementById('reattemptModal');
                const confirmBtn = document.getElementById('confirmReattemptBtn');
                if (!modal || !confirmBtn) return;

                modal.style.display = 'flex';
                confirmBtn.onclick = async () => {
                    confirmBtn.disabled = true;
                    confirmBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Resetting...';
                    try {
                        const scoresRef = collection(db, 'artifacts', 'hpgk-quiz', 'users', user.uid, 'scores');
                        const q = query(scoresRef, where("testId", "==", testId));
                        const snap = await getDocs(q);

                        const deletePromises = [];
                        snap.forEach(d => {
                            deletePromises.push(deleteDoc(doc(db, 'artifacts', 'hpgk-quiz', 'users', user.uid, 'scores', d.id)));
                        });
                        await Promise.all(deletePromises);

                        localStorage.removeItem(`mock_history_${testId}`);
                        const targetCard = document.querySelector(`.test-card[data-testid="${testId}"]`);
                        resetCardToFreshState(targetCard);
                        window.hideReattemptModal();
                        if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
                            window.HPGK_Layout.showToast("Test reset! You can attempt it fresh anytime.");
                        }
                    } catch (error) {
                        console.error(error);
                        if (window.HPGK_Layout && typeof window.HPGK_Layout.showToast === 'function') {
                            window.HPGK_Layout.showToast("Error resetting test. Please try again.");
                        }
                    } finally {
                        confirmBtn.disabled = false;
                        confirmBtn.innerHTML = 'Reset Test';
                    }
                };
            };
        } catch (err) {
            passSyncCompleted = true;
            setCardsSyncingState(false);
            console.error("Mock Series Engine Firebase init failed:", err);
        }
    }

    // =========================================================================
    // 5. BOOTSTRAP ON PAGE LOAD
    // =========================================================================
    // 5. BOOTSTRAP ON PAGE LOAD (Inject CSS immediately in <head> to prevent FOUC)
    // =========================================================================
    ensureSeriesStyles();

    function initMockSeriesPage() {
        const appContainer = document.getElementById('series-app');
        if (!appContainer) return;

        const examSlug = appContainer.getAttribute('data-series');
        const config = SERIES_REGISTRY[examSlug];
        if (!config) return;

        if (typeof renderHeader === 'function') {
            renderHeader({
                title: config.headerTitle,
                subtitle: 'Mock Series',
                iconClass: config.iconClass,
                link: '../../',
                rootPath: '../..'
            });
        }
        if (typeof renderFooter === 'function') {
            renderFooter('../..');
        }

        const syllabusSourceEl = document.getElementById('static-syllabus-source');
        renderSeriesPage(examSlug, config);
        if (syllabusSourceEl) {
            const syllabusTab = document.getElementById('tab-syllabus');
            if (syllabusTab) {
                syllabusSourceEl.style.display = 'block';
                syllabusTab.appendChild(syllabusSourceEl);
            }
        }
        const staticFaqWrap = document.querySelector('.static-faq-wrap');
        if (staticFaqWrap) staticFaqWrap.style.display = 'block';

        if (!passSyncCompleted) {
            setCardsSyncingState(true);
            setTimeout(() => {
                if (!passSyncCompleted) {
                    passSyncCompleted = true;
                    setCardsSyncingState(false);
                }
            }, 2500);
        }

        initFirebaseSync(examSlug);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initMockSeriesPage);
    } else {
        initMockSeriesPage();
    }
})();
