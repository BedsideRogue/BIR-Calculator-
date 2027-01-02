// promos-data.js
// Schedule-driven BIR Calculator promotions catalog.
// All timestamps use local store time: 'YYYY-MM-DDTHH:MM' (start is inclusive, end is exclusive).
// Example: A promo running through Jan 6 uses end: '2027-01-07T00:00' (auto-removes at 12:00 AM Jan 7).
// Test any future or past date by opening the app with ?previewDate=YYYY-MM-DD (e.g. ?previewDate=2027-01-08).
window.PROMOS_DATA = {
    meta: {
        // Fallback header title if no scheduled event is active
        defaultEventTitle: 'Best Buy BIR Calculator',
        // Leave null to auto-set the kill switch to the latest scheduled event's end date.
        // Set an explicit 'YYYY-MM-DDTHH:MM' string here only if you want to override it manually.
        killSwitchCutoff: null
    },

    // =========================================================================
    // ALWAYS-ON BASELINE DEFAULTS (Never expire; temporary promos override these)
    // =========================================================================
    defaults: {
        memberBaseRate: 0.01,          // 1% standard Storewide Member earn rate
        cardExistingRate: 0.05,        // 5% Existing Best Buy Credit Card
        cardNewRate: 0.10,             // 10% First-Day New Approved Best Buy Credit Card
        partnerStdPtsPer5: 500,        // 500 pts = $5.00 standard Partner eGift redemption
        partnerTotalBrandCount: 70,    // Shown in Partner footer note
        partnerBrands: [
            { name: 'Amazon',      icon: 'a',  min: 5,  iconBg: 'bg-orange-100 text-amber-700',  txt: 'text-amber-700' },
            { name: 'Walmart',     icon: '✹',  min: 10, iconBg: 'bg-blue-100 text-blue-600',     txt: 'text-blue-600' },
            { name: 'Target',      icon: '◎',  min: 10, iconBg: 'bg-red-100 text-red-600',       txt: 'text-red-600' },
            { name: 'Starbucks',   icon: '☕', min: 5,  iconBg: 'bg-emerald-100 text-emerald-700', txt: 'text-emerald-700' },
            { name: 'Home Depot',  icon: '⌂',  min: 20, iconBg: 'bg-orange-100 text-orange-600', txt: 'text-orange-600' },
            { name: 'DoorDash',    icon: 'DD', min: 15, iconBg: 'bg-red-600 text-white',         txt: 'text-red-700' },
            { name: 'Uber & Eats', icon: 'U',  min: 15, iconBg: 'bg-slate-900 text-white',       txt: 'text-slate-800' },
            { name: 'Disney',      icon: 'D',  min: 15, iconBg: 'bg-blue-600 text-white',        txt: 'text-blue-700' }
        ],
        everydayFinancing: [
            { title: '24 Month Financing on Home Theater Purchases',    min: 999, exp: 'Everyday Offer', tag: 'Standard' },
            { title: '24 Month Financing on Unlocked Phone Purchases',  min: 649, exp: 'Everyday Offer', tag: 'Standard' },
            { title: '18 Month Financing on Appliance Purchases',       min: 599, exp: 'Everyday Offer', tag: 'Standard' },
            { title: '12 Month Financing on Storewide Purchases',       min: 299, exp: 'Everyday Offer', tag: 'Standard' }
        ]
    },

    // =========================================================================
    // 1. SCHEDULED EVENT CYCLES (Controls header title & auto-advancing kill switch)
    // =========================================================================
    events: [
        {
            title: 'New year, new deals on tech',
            start: '2027-01-01T00:00',
            end:   '2027-01-07T00:00'
        }
        // Upcoming cycle example:
        // {
        //     title: 'Winter Tech Savings',
        //     start: '2027-01-07T00:00',
        //     end:   '2027-01-18T00:00'
        // }
    ],

    // =========================================================================
    // 2. TEMPORARY RATE OVERRIDES (Optional: 2% Storewide, 20% New Card, etc.)
    // =========================================================================
    rateOverrides: [
        // Example — Temporary 2% Storewide Member Base:
        // {
        //     type: 'member_base',
        //     rate: 0.02,
        //     badge: '2% MEMBER PROMO',
        //     sub: 'Limited-Time 2% Back in Rewards for Plus & Total Members',
        //     checkInText: '2% Storewide Member Promo (Limited Time).',
        //     start: '2027-01-15T00:00',
        //     end:   '2027-01-19T00:00'
        // },
        // Example — Temporary 20% New Card First-Day Promo:
        // {
        //     type: 'card_new',
        //     rate: 0.20,
        //     pill: '20% New Card Promo • 5% Existing',
        //     checkInText: '20% First-Day New Approved Promo (Limited Time) or 5% Existing.',
        //     start: '2027-01-15T00:00',
        //     end:   '2027-01-19T00:00'
        // }
    ],

    // =========================================================================
    // 3. SCHEDULED INSTANT SAVINGS (Section 1 checkboxes — auto-hide after end)
    // =========================================================================
    instantSavings: [
        {
            id: 'plus-promo',
            badge: '50% OFF PLUS PROMO',
            title: 'Added Protection or AppleCare+?',
            sub: 'Saves 50% ($15.00 off $29.99) on 1st yr My Best Buy Plus™ • No min. purchase • Ends 1/30/27',
            memberBadgeText: '50% OFF PLUS ($15.00 SAVINGS)',
            footerTitle: 'My Best Buy Plus™ Savings:',
            footerDetail: '(50% Off $29.99 • 1st Year)',
            checkInText: '🏷️ 50% Off 1st Yr My Best Buy Plus™ (Ends Jan 30): $15.00 off w/ Protection or AppleCare+.',
            amount: 15.00,
            exclusiveWithTotal: true,
            start: '2026-11-01T00:00',
            end:   '2027-01-31T00:00'
        }
    ],

    // =========================================================================
    // 4. SCHEDULED CATEGORY / DEPARTMENT PROMOS (Empty depts auto-hide!)
    //    Supported themes: 'red', 'indigo', 'emerald', 'blue', 'amber', 'violet'
    // =========================================================================
    departments: [
        {
            id: 'dept-general',
            name: 'Appliances',
            icon: '🧺',
            defaultOpen: true,
            promos: [
                {
                    id: 'appliances',
                    badge: '10% MEMBER PROMO',
                    title: 'Select Electrolux & Frigidaire Laundry',
                    shortLabel: '10% Select Laundry',
                    breakdownLabel: '🧺 Laundry Promo',
                    sub: '10% Back for Plus/Total Members • Activate in App/Online • Dec 3 – Jan 6',
                    deptSummary: '10% Select Electrolux & Frigidaire Laundry (Dec 3 – Jan 6)',
                    checkInText: '🧺 10% Electrolux & Frigidaire Laundry (Dec 3–Jan 6) — Activate in App/Online.',
                    rate: 0.10,
                    theme: 'red',
                    start: '2026-12-03T00:00',
                    end:   '2027-01-07T00:00'
                }
            ]
        },
        {
            id: 'dept-hometheater',
            name: 'Home Theater',
            icon: '🔊',
            defaultOpen: true,
            promos: [
                {
                    id: 'samsung-sb',
                    badge: '5% MEMBER PROMO',
                    title: 'Samsung Soundbars',
                    shortLabel: '5% Samsung Soundbars',
                    breakdownLabel: '🔊 Samsung Soundbars',
                    sub: '5% Back for Plus/Total Members (normally 1%) • Activate in App/Online • Dec 25 – Jan 10',
                    deptSummary: '5% Back on Samsung Soundbars (Dec 25 – Jan 10)',
                    checkInText: '🔊 5% Samsung Soundbars (Dec 25–Jan 10) — Activate in App/Online.',
                    rate: 0.05,
                    theme: 'indigo',
                    start: '2026-12-25T00:00',
                    end:   '2027-01-11T00:00'
                }
            ]
        },
        {
            id: 'dept-gaming',
            name: 'Gaming',
            icon: '🎮',
            defaultOpen: false,
            promos: [
                {
                    id: 'games-5pack',
                    badge: '20% MEMBER PROMO',
                    title: '5 Select Video Games Package',
                    shortLabel: '20% 5-Game Pack',
                    breakdownLabel: '🎮 5-Game Pack',
                    sub: '20% Back when buying 5 qualifying titles • Oct 20 – Jan 31',
                    deptSummary: '20% Back on 5 Select Video Games Package (Oct 20 – Jan 31)',
                    checkInText: '🎮 20% 5 Select Video Games Pack (Oct 20–Jan 31).',
                    rate: 0.20,
                    theme: 'emerald',
                    start: '2026-10-20T00:00',
                    end:   '2027-02-01T00:00'
                }
            ]
        }
    ],

    // =========================================================================
    // 5. OPTIONAL SCHEDULED PARTNER eGIFT PROMOS (Auto-reverts to 500 pts = $5)
    // =========================================================================
    partnerPromos: [
        // Example — 40% Off Select Partner eGift Brands:
        // {
        //     badge: '40% Off Select Brands',
        //     sub: '300 pts = $5.00 promo • 500 pts = $5.00 standard',
        //     valueLabel: 'Promo Value (Up to)',
        //     promoPtsPer5: 300,
        //     promoTag: '40% OFF',
        //     promoBrandNames: ['Starbucks', 'DoorDash', 'Uber & Eats', 'Disney'],
        //     footerTitle: '🎁 40% Off Select Partner eGift Cards!',
        //     footerSub: '300 pts = $5 on featured brands • Promo ends 1/20/27.',
        //     checkInText: '40% Off Partner eGift Cards (Thru Jan 20): 300 pts = $5 on featured brands (500 pts standard).',
        //     start: '2027-01-14T00:00',
        //     end:   '2027-01-21T00:00'
        // }
    ],

    // =========================================================================
    // 6. OPTIONAL LIMITED-TIME 0% FINANCING OFFERS (Merged above Everyday Offers)
    // =========================================================================
    financingPromos: [
        // Example:
        // {
        //     title: '24 Month Financing on Storewide Purchases',
        //     min: 699,
        //     exp: '1/18/27',
        //     tag: 'Limited Time',
        //     start: '2027-01-14T00:00',
        //     end:   '2027-01-19T00:00'
        // }
    ]
};
