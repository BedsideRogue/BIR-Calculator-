// services-data.js
// Static service catalog, SKUs, pricing tables, and SOW text for Services Calc
window.SERVICES_DATA = {
    meta: {
        brandLabel: 'Services Calc',
        headerTitle: 'Services Portfolio Builder',
        cardSubtitle: 'Automatic Parent/Add-On SKU resolution. All selections persist & sync to BIR Calc.',
        clearButtonLabel: 'Clear All Services',
        precinctNotice: 'In-Store Services Only (RWB): Performed in-store (FOP/BOP). Apple Note: Mac hardware cannot be upgraded or repaired in-store (software only).',
        advBundleSoundbarNote: 'Soundbar setup & mounting is already included with the Advanced TV & Soundbar Bundle. You can still add soundbars below for additional TVs.',
        advBundleDemoNote: 'Video Device Configuration & Demo is already included with the Advanced TV & Soundbar Bundle ($499.99). You can still add extra quantities below for additional TVs.',
        inHomeOnlyToggleTitle: 'Show In-Home Only Add-On SKUs',
        inHomeOnlyToggleSub: 'Reveals Agent-only IWPE (6621699) & Mount Upgrade (6681504)',
        precinctCommonTitle: 'Common Floor Services',
        precinctCommonSub: 'PC Setup, Device Setup, Shields, Data Backup/Transfer, AI & Family Safety',
        precinctShowAllTitle: 'Show All In-Store Services',
        precinctShowAllSub: 'Reveal all 6 In-Store Services categories (collapsed by default)'
    },

    guardrails: {
        iwpeRegions: 'IWPE wire concealment is unavailable in NYC proper, WA, and Cook County (Chicago), IL. IWPE hardware sold separately.',
        iwpeRegionsShort: 'IWPE wire concealment is unavailable in NYC proper, WA, and Cook County (Chicago), IL.',
        iwpeInHomeOnly: 'SKU 6621699 (Basic Wire Concealment / IWPE) is In-Home ONLY and unavailable in NYC proper, WA, & Cook County, IL.',
        advBundleDemoIncluded: 'Reminder: Video Device Configuration & Demo is already included with the Advanced TV & Soundbar Bundle ($499.99) — keep Add-On 6646164 only for additional TVs.',
        appleMacHardware: 'Apple Exception: Mac computers cannot be upgraded or repaired in-store (software services only).',
        osConflict: 'Conflict: Do not combine Operating System Install (2569303) with Operating System Repair (6549547).',
        swConflict: 'Conflict: Do not combine Software Install/Repair (1478804) with Software Repair Only (6549550).',
        consoleStandalone: 'Standalone Rule: Gaming Console Cleaning & Troubleshoot (6671783) cannot be combined with other In-Store Services.',
        buildDataPairing: 'Add-On PC Build Data Transfer (6648877) must be paired with PC Build Service or Motherboard Replacement.',
        buildMutualConflict: 'Conflict: Motherboard Replacement (6648875) and PC Build Service (6648876) cannot be combined on the same work order.',
        buildCategoryConflict: 'RWB Rule: Custom PC Build services cannot be combined on the same work order with Counter, New Setup, OS/Repair, Data, or Hardware Upgrade services.',
        tuneupConflict: 'Conflict: PC Tune-Up and Cleaning (6671781) cannot be combined with Diagnostic, Operating System Install, or Operating System Repair.',
        counterConflict: 'RWB Rule: Counter Services (Quick Assist, Password Reset, Family Safety) cannot be combined on the same work order with OS/Repair, Data, Hardware Upgrades, PC Setup, or Device Setup.',
        pcSetupConflict: 'RWB Rule: PC Setup (8789297) cannot be combined on the same work order with OS/Repair services (except Software Install) or Android Data Transfer.',
        deviceSetupConflict: 'RWB Rule: Device Setup (9131012) cannot be combined on the same work order with OS/Repair, Data Backup/Transfer, or Hardware Upgrade services.',
        shieldConflict: 'RWB Rule: Shield Installs cannot be combined on the same work order with OS/Repair (and Mobile Shield cannot combine with Hardware Upgrades or Data Backup/Transfer).',
        androidDataConflict: 'RWB Rule: Android Device Data Transfer (6671788) cannot be combined on the same work order with OS/Repair, Data Backup/Transfer, or Hardware Upgrade services.',
        shStarlinkScope: 'Starlink Setup & Mounting (6562508): Exterior home wall only — no roofs, RVs/boats, apartments/condos, cable burying, or interior concealment. Use Add-On Custom Device Mounting (6300279) for brick/stucco.',
        shGolfStdScope: 'Standard Golf Sim Install (6579561): Applies only to Optishot & Foresight packages purchased through Best Buy.',
        shGolfAdvScope: 'Advanced Golf Sim Install (6583777): Applies only to Optishot & Foresight (Best Buy) and Uneekor (bestbuy.com) packages.',
        shVacScope: 'Smart Vacuum Setup (6509344): Eligible only for ECOVACS models equipped with Laser Mapping technology.',
        shCameraScope: 'Camera SOW Note: Floodlight Cams require Smart Floodlight Install (6103000). Exterior Wi-Fi camera power requires an exterior outlet. In Montana, Geek Squad cannot fulfill DVR-connected cameras sold by an IHA.',
        pcDataTransferScope: 'In-Home Data Transfer covers up to 500 GB only (no software apps or data recovery). Transfers over 500 GB must be performed In-Store.',
        pcWifiScope: 'Home Wi-Fi Setup (6929147): Requires an active modem/gateway (add Home Modem Setup 6317722 if needed). Network wire runs/terminations are in Home Theater.',
        pcPrinterScope: 'Printer SOW Note: Covers 1 printer on up to 2 devices (use Add-On Printer Setup 6040500 for 3+ devices). 3D printers require Add-On Onsite Time with Agent (9355823).'
    },

    tvSectionMeta: {
        id: 'ht-tv',
        icon: '📺',
        title: '1. TV & Video Installation',
        sub: 'Unboxing, Mounting, IWPE Wire Concealment, Advanced Bundle & Relocate',
        open: true
    },

    tvSizes: [
        { key: '55',    label: '55" & Under',  shortLabel: '≤55"' },
        { key: '56-90', label: '56" – 90"',    shortLabel: '56"–90"' },
        { key: '91',    label: '91" & Larger', shortLabel: '91"+' }
    ],

    tvNoneTier: {
        key: 'none',
        label: 'No Primary TV Install',
        sub: 'Audio-only, projector, PC, Smart Home, or standalone service',
        priceDisplay: '$0'
    },

    tvMatrix: {
        unbox: {
            label: 'Basic TV Unboxing & Assembly',
            sub: 'Attach OEM pedestal, place on furniture, power test',
            '55':    { pSku: '6621710', pPrice: 119.99, aSku: '6621717', aPrice: 99.99,  mins: 15,  crew: '1p', name: '55" & Smaller Basic TV Unboxing & Assembly' },
            '56-90': { pSku: '6621700', pPrice: 119.99, aSku: '6621719', aPrice: 99.99,  mins: 15,  crew: '2p', name: '56" to 90" Basic TV Unboxing & Assembly' },
            '91':    { pSku: '6621723', pPrice: 269.99, aSku: '6621724', aPrice: 249.99, mins: 15,  crew: '2p', name: '91" & Larger Basic TV Unboxing & Assembly' }
        },
        mount: {
            label: 'Basic TV Mounting',
            sub: 'Standard drywall mount, connect existing cables (no conceal)',
            '55':    { pSku: '6629013', pPrice: 179.99, aSku: '6629039', aPrice: 159.99, mins: 40,  crew: '1p', name: '55" & Smaller Basic TV Mounting' },
            '56-90': { pSku: '6629018', pPrice: 179.99, aSku: '6629040', aPrice: 159.99, mins: 35,  crew: '2p', name: '56" to 90" Basic TV Mounting' },
            '91':    { pSku: '6629025', pPrice: 329.99, aSku: '6629101', aPrice: 309.99, mins: 45,  crew: '2p', name: '91" & Larger Basic TV Mounting' }
        },
        iwpe: {
            label: 'Basic TV Mounting & Wire Concealment',
            sub: 'Drywall mount + single stud-bay cable conceal & IWPE kit install',
            badge: 'INCLUDES IWPE',
            '55':    { pSku: '6621707', pPrice: 269.99, aSku: '6629102', aPrice: 249.99, mins: 50,  crew: '1p', name: '55" & Smaller Basic TV Mounting & Wire Concealment' },
            '56-90': { pSku: '6621708', pPrice: 269.99, aSku: '6629224', aPrice: 249.99, mins: 45,  crew: '2p', name: '56" to 90" Basic TV Mounting & Wire Concealment' },
            '91':    { pSku: '6621725', pPrice: 419.99, aSku: '6629226', aPrice: 419.99, mins: 55,  crew: '2p', name: '91" & Larger Basic TV Mounting & Wire Concealment' }
        },
        adv: {
            label: 'Advanced TV & Soundbar Install Bundle',
            sub: 'Any surface mount, backbox/IWPE, soundbar, Wi-Fi, 5 apps & demo',
            badge: 'ALL-IN-ONE',
            '55':    { pSku: '6629229', pPrice: 499.99, aSku: '6629241', aPrice: 479.99, mins: 150, crew: '1p', name: '55" & Smaller Advanced TV & Soundbar Install Bundle' },
            '56-90': { pSku: '6629236', pPrice: 499.99, aSku: '6629243', aPrice: 479.99, mins: 145, crew: '2p', name: '56" to 90" Advanced TV & Soundbar Install Bundle' },
            '91':    { pSku: '6629238', pPrice: 499.99, aSku: '6629245', aPrice: 479.99, mins: 155, crew: '2p', name: '91" & Larger Advanced TV & Soundbar Install Bundle' }
        }
    },

    tvAddons: [
        {
            id: 'ht-demo',
            name: 'Video Device Configuration & Demo',
            sub: 'Parent $119.99 / Add-On $90.00 • Smart TV setup, Wi-Fi, 5 apps/devices',
            pSku: '6646159', pPrice: 119.99, pMins: 55,
            aSku: '6646164', aPrice: 90.00,  aMins: 24,
            crew: '1p', mode: 'flex', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3
        },
        {
            id: 'ht-spec',
            name: 'Add-On Specialized Surface / Mount',
            basketName: 'Add-On Specialized Surfaces / Mount',
            sub: 'SKU 6462887 • $99.99 (Max 1 per order) • Brick, stone, tile, ceiling, MantelMount, motorized',
            aSku: '6462887', aPrice: 99.99, aMins: 35,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht'
        },
        {
            id: 'ht-reloc',
            name: 'Add-On Existing TV Relocate',
            sub: 'SKU 6678256 • $99.99 ea • Place existing TV on stand in another room',
            aSku: '6678256', aPrice: 99.99, aMins: 15,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3
        },
        {
            id: 'ht-exmnt',
            name: 'Add-On Existing TV Mounting',
            sub: 'SKU 6678305 • $159.99 ea • Mount existing TV in another room',
            aSku: '6678305', aPrice: 159.99, aMins: 30,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3
        },
        {
            id: 'ht-encl',
            name: 'Add-On Enclosure / Furniture Mounting',
            sub: 'SKU 6433404 • $49.99 ea • Recessed box or aftermarket stand bracket',
            aSku: '6433404', aPrice: 49.99, aMins: 30,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3
        },
        {
            id: 'ht-haul',
            name: 'Haul Away Old TV (w/ Install)',
            sub: 'SKU 5314600 (≤55") / 5314501 (56"+) • $49.99 ea',
            mode: 'haul_tv', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3,
            small: { sku: '5314600', name: 'Haul Away TV (55" & Under)', price: 49.99, mins: 5, crew: '1p' },
            large: { sku: '5314501', name: 'Haul Away TV (56"+)',        price: 49.99, mins: 5, crew: '2p' }
        }
    ],

    tvInHomeOnlyAddons: [
        {
            id: 'ht-iwpe-addon',
            name: 'Add-On Basic Wire Concealment / IWPE (In-Home Only)',
            sub: 'SKU 6621699 • $90.00 ea • Single stud bay / IWPE kit install',
            aSku: '6621699', aPrice: 90.00, aMins: 10,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3,
            guardrailKey: 'iwpeInHomeOnly'
        },
        {
            id: 'ht-mnt-inhome',
            name: 'Add-On Basic TV Mounting Upgrade (In-Home Only)',
            sub: 'SKU 6681504 • $59.99 ea • Upgrade Unboxing to Mounting onsite',
            aSku: '6681504', aPrice: 59.99, aMins: 20,
            crew: '1p', mode: 'addon', team: 'ht_sh', dept: 'ht', multiQty: true, maxQty: 3
        }
    ],

    tvAdditionalSteppers: [
        { key: 'addUnbox', tier: 'unbox', title: "Add'l Basic TV Unboxing",             maxQty: 3 },
        { key: 'addMount', tier: 'mount', title: "Add'l Basic TV Mounting",             maxQty: 3 },
        { key: 'addIwpe',  tier: 'iwpe',  title: "Add'l Mounting & Wire Concealment",   maxQty: 3 },
        { key: 'addAdv',   tier: 'adv',   title: "Add'l Advanced TV & Soundbar Bundle", maxQty: 3 }
    ],

    soundbarItems: [
        {
            key: 'sbBasic',
            name: 'Soundbar Setup (On Stand)',
            sub: 'Parent $99.99 / Add-On $49.99 • Placed on furniture',
            parent: { sku: '5554100', name: 'Soundbar Setup', price: 99.99, mins: 40, crew: '1p' },
            addon:  { sku: '8912061', name: 'Add-On Soundbar Setup', price: 49.99, mins: 20, crew: '1p' },
            prio: 4
        },
        {
            key: 'sbBasicMount',
            name: 'Soundbar Setup & Mounting',
            sub: 'Parent $169.99 / Add-On $99.99 • Wall-mounted',
            parent: { sku: '6433395', name: 'Soundbar Setup & Mounting', price: 169.99, mins: 40, crew: '2p' },
            addon:  { sku: '6686360', name: 'Add-On Advanced Soundbar Installation', price: 99.99, mins: 39, crew: '1p' },
            prio: 2
        },
        {
            key: 'sbAdv',
            name: 'Advanced Soundbar Setup (Sonos / Networked)',
            sub: 'Parent $149.99 / Add-On $99.99 • Placed on furniture',
            parent: { sku: '6599020', name: 'Advanced Soundbar Setup', price: 149.99, mins: 60, crew: '1p' },
            addon:  { sku: '6686360', name: 'Add-On Advanced Soundbar Installation', price: 99.99, mins: 39, crew: '1p' },
            prio: 3
        },
        {
            key: 'sbAdvMount',
            name: 'Advanced Soundbar Setup & Mounting',
            sub: 'Parent $219.99 / Add-On $99.99 • Wall-mounted Sonos / Networked',
            parent: { sku: '6599025', name: 'Advanced Soundbar Setup & Mounting', price: 219.99, mins: 60, crew: '2p' },
            addon:  { sku: '6686360', name: 'Add-On Advanced Soundbar Installation', price: 99.99, mins: 39, crew: '1p' },
            prio: 1
        }
    ],

    atmosPresets: [
        { label: '5.1.2', spk5: 1, spk2: 1 },
        { label: '5.1.4', spk5: 1, spk2: 2 },
        { label: '7.2.2', spk5: 1, spk2: 2 },
        { label: '7.2.4', spk5: 1, spk2: 3 }
    ],

    speakerConcealment: {
        spk5: {
            key: 'spk5',
            title: '5-Speaker Concealment',
            sub: '$599.99 Parent / $449.99 Add-On • 250ft wire',
            parent: { sku: '6416039', name: '5-Speaker Concealment',        price: 599.99, mins: 210, crew: '2p' },
            addon:  { sku: '9261826', name: 'Add-On 5-Speaker Concealment', price: 449.99, mins: 195, crew: '2p' },
            team: 'ht_sh', dept: 'ht', maxQty: 3
        },
        spk2: {
            key: 'spk2',
            title: '2-Speaker Concealment',
            sub: '$299.99 Parent / $199.99 Add-On • 100ft wire',
            parent: { sku: '6405045', name: '2-Speaker Concealment',        price: 299.99, mins: 90, crew: '2p' },
            addon:  { sku: '9261791', name: 'Add-On 2-Speaker Concealment', price: 199.99, mins: 75, crew: '2p' },
            team: 'ht_sh', dept: 'ht', maxQty: 3
        }
    },

    projectorOptions: [
        { value: 'none',  label: 'None' },
        { value: 'setup', label: 'Projector Setup (6537304 • $199.99 Parent)',            sku: '6537304', name: 'Projector Setup',            price: 199.99, mins: 50, crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'ht' },
        { value: 'mount', label: 'Projector Setup & Mounting (2055289 • $299.99 Parent)', sku: '2055289', name: 'Projector Setup & Mounting', price: 299.99, mins: 75, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'ht' }
    ],

    htUninstallOptions: [
        { value: 'none',  label: 'None' },
        { value: 'setup', label: 'TV Setup Uninstall (3057099 • $129.99)',               sku: '3057099', name: 'TV Setup Uninstall',                 price: 129.99, mins: 75, crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'ht' },
        { value: 'mnt55', label: 'TV Mounting Uninstall 55" & Under (3057105 • $149.99)', sku: '3057105', name: 'TV Mounting Uninstall (55" & Under)', price: 149.99, mins: 35, crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'ht' },
        { value: 'mnt56', label: 'TV Mounting Uninstall 56"+ (3058034 • $149.99)',        sku: '3058034', name: 'TV Mounting Uninstall (56"+)',        price: 149.99, mins: 30, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'ht' }
    ],

    pcDataTransferOptions: [
        { value: 'none', label: 'None' },
        { value: '100',  label: 'Up to 100 GB (6474884 • $174.99 • 100m)', sku: '6474884', name: 'In-Home Data Transfer (Up to 100 GB)', price: 174.99, mins: 100, crew: '1p', role: 'Parent', team: 'pc', dept: 'pc' },
        { value: '200',  label: 'Up to 200 GB (6474886 • $229.99 • 145m)', sku: '6474886', name: 'In-Home Data Transfer (Up to 200 GB)', price: 229.99, mins: 145, crew: '1p', role: 'Parent', team: 'pc', dept: 'pc' },
        { value: '300',  label: 'Up to 300 GB (6474891 • $289.99 • 190m)', sku: '6474891', name: 'In-Home Data Transfer (Up to 300 GB)', price: 289.99, mins: 190, crew: '1p', role: 'Parent', team: 'pc', dept: 'pc' },
        { value: '400',  label: 'Up to 400 GB (6474897 • $344.99 • 235m)', sku: '6474897', name: 'In-Home Data Transfer (Up to 400 GB)', price: 344.99, mins: 235, crew: '1p', role: 'Parent', team: 'pc', dept: 'pc' },
        { value: '500',  label: 'Up to 500 GB (6474898 • $404.99 • 280m)', sku: '6474898', name: 'In-Home Data Transfer (Up to 500 GB)', price: 404.99, mins: 280, crew: '1p', role: 'Parent', team: 'pc', dept: 'pc' }
    ],

    shWifiCamOptions: [
        { value: 'none', label: 'None' },
        { value: '2',    label: 'Up to 2 Wi-Fi Cameras (6912592 • $129.99)', sku: '6912592', name: 'Wi-Fi Camera Install (Up to 2)', price: 129.99, mins: 80,  crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'sh' },
        { value: '4',    label: 'Up to 4 Wi-Fi Cameras (5808418 • $179.99)', sku: '5808418', name: 'Wi-Fi Camera Install (Up to 4)', price: 179.99, mins: 110, crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'sh' },
        { value: '8',    label: 'Up to 8 Wi-Fi Cameras (5808421 • $229.99)', sku: '5808421', name: 'Wi-Fi Camera Install (Up to 8)', price: 229.99, mins: 130, crew: '1p', role: 'Parent', team: 'ht_sh', dept: 'sh' }
    ],

    shPoeCamOptions: [
        { value: 'none', label: 'None' },
        { value: '1',    label: 'Single DVR/POE Camera (6102900 • $349.99)',   sku: '6102900', name: 'Single DVR/POE Camera Install', price: 349.99,  mins: 115, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'sh' },
        { value: '2',    label: '2 DVR/POE Cameras (6912708 • $399.99)',       sku: '6912708', name: '2 DVR/POE Cameras Install',     price: 399.99,  mins: 125, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'sh' },
        { value: '4',    label: '4 DVR/POE Cameras (5808503 • $649.99)',       sku: '5808503', name: '4 DVR/POE Cameras Install',     price: 649.99,  mins: 240, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'sh' },
        { value: '8',    label: '8 DVR/POE Cameras (5809015 • $1,299.99)',     sku: '5809015', name: '8 DVR/POE Cameras Install',     price: 1299.99, mins: 445, crew: '2p', role: 'Parent', team: 'ht_sh', dept: 'sh' }
    ],

    shUninstallOptions: [
        { value: 'none',    label: 'None' },
        { value: '6350669', label: 'Smart Door Lock Uninstall (6350669)',           sku: '6350669', name: 'Smart Door Lock Uninstall',                  price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6350671', label: 'Video Doorbell Uninstall (6350671)',            sku: '6350671', name: 'Video Doorbell Uninstall',                   price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6350672', label: 'Security Sensor Uninstall (6350672)',           sku: '6350672', name: 'Home Security Sensor Uninstall',             price: 0.00, mins: 45, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6350674', label: 'Smart Thermostat Uninstall (6350674)',          sku: '6350674', name: 'Smart Thermostat Uninstall',                 price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6350675', label: 'Wireless Camera Uninstall (6350675)',           sku: '6350675', name: 'Smart Wireless Camera Uninstall',            price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6350677', label: 'Wired Camera Uninstall (6350677)',              sku: '6350677', name: 'Smart Wired Camera Uninstall',               price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6354320', label: 'Voice/Plug/Garage Uninstall (6354320)',         sku: '6354320', name: 'Smart Voice/Plug/Sprinkler/Garage Uninstall', price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'ht_sh',       dept: 'sh' },
        { value: '6354322', label: 'Electrical Service Uninstall (6354322)',        sku: '6354322', name: 'Electrical Service Uninstall',               price: 0.00, mins: 60, crew: '1p', role: 'Parent', team: 'third_party', dept: 'sh' }
    ],

    steppers: {
        wireRun:   { key: 'wireRun',   title: 'Add-On Advanced Wire Run/Termination',  sub: 'SKU 1083642 • $149.99 ea • Up to 100ft',                   sku: '1083642', name: 'Add-On Advanced Wire Run/Termination',  price: 149.99, mins: 60, crew: '2p', role: 'Add-On', team: 'ht_sh', dept: 'ht', maxQty: 3 },
        pcHw:      { key: 'pcHw',      title: 'Add-On Hardware Install',               sub: 'SKU 7857571 • $49.99 ea • RAM/SSD/GPU/Peripheral',         sku: '7857571', name: 'Add-On Hardware Install',               price: 49.99,  mins: 15, crew: '1p', role: 'Add-On', team: 'pc',    dept: 'pc' },
        pcNetExt:  { key: 'pcNetExt',  title: 'Add-On Network Extension',              sub: 'SKU 6918638 • $49.99 ea • 2 mesh nodes or 1 extender',     sku: '6918638', name: 'Add-On Network Extension',              price: 49.99,  mins: 15, crew: '1p', role: 'Add-On', team: 'pc',    dept: 'pc' },
        pcSw:      { key: 'pcSw',      title: 'Add-On Software Install',               sub: 'SKU 6436797 • $29.99 ea • Single app install/config',      sku: '6436797', name: 'Add-On Software Install',               price: 29.99,  mins: 15, crew: '1p', role: 'Add-On', team: 'pc',    dept: 'pc' },
        pcTime:    { key: 'pcTime',    title: 'Add-On Onsite Time with Agent (30m)',   sub: 'SKU 9355823 • $59.99 ea • Additional 30m block',           sku: '9355823', name: 'Add-On Onsite Time with Agent (30m)',   price: 59.99,  mins: 30, crew: '1p', role: 'Add-On', team: 'pc',    dept: 'pc' },
        shWifiAdd: { key: 'shWifiAdd', title: 'Add-On Single Wi-Fi Camera',            sub: 'SKU 6912699 • $69.99 ea',                                  sku: '6912699', name: 'Add-On Single Wi-Fi Camera',            price: 69.99,  mins: 55, crew: '1p', role: 'Add-On', team: 'ht_sh', dept: 'sh' },
        shPoeAdd:  { key: 'shPoeAdd',  title: 'Add-On Single DVR/POE Camera',          sub: 'SKU 6912717 • $199.99 ea',                                 sku: '6912717', name: 'Add-On Single DVR/POE Camera',          price: 199.99, mins: 80, crew: '2p', role: 'Add-On', team: 'ht_sh', dept: 'sh' }
    },

    htSections: [
        {
            id: 'ht-audio',
            icon: '🔊',
            title: '2. Audio, Soundbars & Speakers',
            sub: 'Soundbars, AVRs, Networked Audio, Atmos Concealment & Outdoor',
            open: false,
            controls: [
                { type: 'advBundleSoundbarNote' },
                { type: 'soundbarBox', label: 'Soundbar Installations (Mix & Match • Max 3)', maxTotal: 3 },
                { type: 'atmosBox', label: 'Dolby Atmos Presets', stepperKeys: ['spk5', 'spk2'] }
            ],
            items: [
                { id: 'ht-avr',      name: 'AV Receiver / Processor / Amp Setup', sub: 'Parent $129.99 / Add-On $69.99 • Exposed wire',            pSku: '6433396', pPrice: 129.99, pMins: 60,  aSku: '6433400', aPrice: 69.99,  aMins: 30, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-netaudio', name: 'Networked Audio Device Setup',        sub: 'Sonos/HEOS 1 device • Parent $129.99 / Add-On $49.99',     pSku: '4996085', pPrice: 129.99, pMins: 50,  aSku: '3391013', aPrice: 49.99,  aMins: 21, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-out20',    name: 'Outdoor Audio: 2.0 System',           sub: 'Parent $299.99 / Add-On $149.99 • 100ft burial wire',      pSku: '6290550', pPrice: 299.99, pMins: 105, aSku: '6290551', aPrice: 149.99, aMins: 80, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-outland',  name: 'Outdoor Audio: Landscape System',     sub: 'Parent $799.99 ea • Up to 8 spk + 1 sub',                  pSku: '6290717', pPrice: 799.99, pMins: 300, crew: '1p', mode: 'parent', team: 'ht_sh', multiQty: true, maxQty: 3 }
            ]
        },
        {
            id: 'ht-proj',
            icon: '📽️',
            title: '3. Projectors & Screens',
            sub: 'Projector Setup/Mount, Screen Assembly & Screen Mounting',
            open: false,
            controls: [
                { type: 'select', stateKey: 'projector', label: 'Projector Service', optionsKey: 'projectorOptions' }
            ],
            items: [
                { id: 'ht-scrasm', name: 'Add-On Screen Assembly', sub: '$149.99 • Fixed or motorized screen assembly',                    aSku: '6537305', aPrice: 149.99, aMins: 60, crew: '2p', mode: 'addon', team: 'ht_sh' },
                { id: 'ht-scrmnt', name: 'Add-On Screen Mounting', sub: '$129.99 • Mount screen (Add Specialized Surface if soffit)',      aSku: '2055298', aPrice: 129.99, aMins: 30, crew: '2p', mode: 'addon', team: 'ht_sh' }
            ]
        },
        {
            id: 'ht-other',
            icon: '🛠️',
            title: '4. Assembly, Remotes, Wire Runs & Other',
            sub: 'Furniture, Universal Remotes, Custom Wire Runs, Uninstall & Survey',
            open: false,
            controls: [
                { type: 'stepper', stepperKey: 'wireRun' },
                { type: 'select', stateKey: 'htUninstall', label: 'TV Uninstall Service (Optional)', optionsKey: 'htUninstallOptions' }
            ],
            items: [
                { id: 'ht-stand',   name: 'Stand & Office Furniture Assembly',      sub: 'Parent $249.99 / Add-On $129.99',                              pSku: '7983346', pPrice: 249.99, pMins: 70, aSku: '1741079', aPrice: 129.99, aMins: 55, crew: '2p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-seating', name: 'Home Theater Seating Setup',             sub: 'Parent $249.99 ea • Up to 4 chairs (add SKU for 5+)',          pSku: '4611131', pPrice: 249.99, pMins: 45, crew: '2p', mode: 'parent', team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-arcade',  name: 'Arcade Assembly',                        sub: 'Parent $249.99 / Add-On $99.99',                               pSku: '6527705', pPrice: 249.99, pMins: 70, aSku: '6527708', aPrice: 99.99,  aMins: 55, crew: '2p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-harmony', name: 'Harmony Remote Programming',             sub: 'Parent $149.99 / Add-On $99.99',                               pSku: '7983578', pPrice: 149.99, pMins: 70, aSku: '9330173', aPrice: 99.99,  aMins: 50, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-advrem',  name: 'Advanced Remote Programming (1 Zone)',   sub: 'Parent $199.99 / Add-On $149.99',                              pSku: '1889038', pPrice: 199.99, pMins: 60, aSku: '5710115', aPrice: 149.99, aMins: 45, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-rembase', name: 'Add-On Remote Base Station Setup',       sub: '$99.99 ea • Per RF base station',                             aSku: '5709023', aPrice: 99.99,  aMins: 25, crew: '1p', mode: 'addon',  team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'ht-ts',      name: 'Home Theater Troubleshooting',           sub: 'Parent $129.99 • 60m diagnostic',                              pSku: '7716527', pPrice: 129.99, pMins: 60, crew: '1p', mode: 'parent', team: 'ht_sh' },
                { id: 'ht-survey',  name: 'Home Theater / Smart Home Site Survey',  sub: 'Parent $99.99 • Pre-install assessment',                       pSku: '8603022', pPrice: 99.99,  pMins: 60, crew: '1p', mode: 'parent', team: 'ht_sh' },
                { id: 'ht-recycle', name: 'Add-On Recycling Tracking',              sub: '$0.00 • Cables/A/V/Networking (No TVs/batteries)',             aSku: '5877402', aPrice: 0.00,   aMins: 5,  crew: '1p', mode: 'addon',  team: 'ht_sh', crossTeam: true }
            ]
        }
    ],

    pcSections: [
        {
            id: 'pc-setup',
            icon: '🖥️',
            title: '1. PC Setup, Data Transfer & Printers',
            sub: 'New PC Setup, In-Home Data Transfer, Backups, Printers & Hardware',
            open: true,
            controls: [
                { type: 'select', stateKey: 'pcData', label: 'In-Home Data Transfer (Parent SKU — auto-discounts New PC Setup)', optionsKey: 'pcDataTransferOptions' },
                { type: 'stepper', stepperKey: 'pcHw' }
            ],
            items: [
                { id: 'pc-new',    name: 'New PC Setup Only',                     sub: 'Parent $174.99 / Add-On $99.99 • 1 PC (1 printer + 1 app) or 1 tablet/mobile', pSku: '6474846', pPrice: 174.99, pMins: 90, aSku: '6474873', aPrice: 99.99, aMins: 60, crew: '1p', mode: 'flex',  team: 'pc', prio: 3, multiQty: true, maxQty: 3 },
                { id: 'pc-backup', name: 'Add-On Online/Automated Data Backup',   sub: '$59.99 ea • Cloud, local, or NAS backup config',                               aSku: '9888734', aPrice: 59.99,  aMins: 30, crew: '1p', mode: 'addon', team: 'pc', multiQty: true, maxQty: 3 },
                { id: 'pc-prnset', name: 'Printer Setup',                         sub: 'Parent $124.99 / Add-On $59.99 • Up to 2 devices (Add-On for 3+)',             pSku: '6040400', pPrice: 124.99, pMins: 50, aSku: '6040500', aPrice: 59.99, aMins: 30, crew: '1p', mode: 'flex',  team: 'pc', prio: 2, multiQty: true, maxQty: 3, guardrailKey: 'pcPrinterScope' },
                { id: 'pc-prnts',  name: 'Printer Troubleshoot',                  sub: 'Parent $124.99 / Add-On $59.99 • Up to 2 devices',                             pSku: '6517830', pPrice: 124.99, pMins: 50, aSku: '6517832', aPrice: 59.99, aMins: 30, crew: '1p', mode: 'flex',  team: 'pc', prio: 2, multiQty: true, maxQty: 3, guardrailKey: 'pcPrinterScope' }
            ]
        },
        {
            id: 'pc-net',
            icon: '📡',
            title: '2. Home Wi-Fi & Networking',
            sub: 'Router/Mesh Setup, Modem Activation & Range Extenders',
            open: false,
            controls: [
                { type: 'stepper', stepperKey: 'pcNetExt' }
            ],
            items: [
                { id: 'pc-wifi',  name: 'Home Wi-Fi Setup (HWS)', sub: 'Parent $174.99 / Add-On $114.99 • Router + up to 2 nodes', pSku: '6929147', pPrice: 174.99, pMins: 85, aSku: '6930018', aPrice: 114.99, aMins: 70, crew: '1p', mode: 'flex', team: 'pc', prio: 1, multiQty: true, maxQty: 3, guardrailKey: 'pcWifiScope' },
                { id: 'pc-modem', name: 'Home Modem Setup',       sub: 'Parent $174.99 / Add-On $114.99 • Existing active line',   pSku: '6317722', pPrice: 174.99, pMins: 45, aSku: '6317724', aPrice: 114.99, aMins: 30, crew: '1p', mode: 'flex', team: 'pc', prio: 1, multiQty: true, maxQty: 3 }
            ]
        },
        {
            id: 'pc-repair',
            icon: '🩺',
            title: '3. Software, Repair, Admin & Optimization',
            sub: 'Virus Removal, Device Support, Email, Tune-Up, Onsite Time & Admin',
            open: false,
            controls: [
                { type: 'stepper', stepperKey: 'pcSw' },
                { type: 'stepper', stepperKey: 'pcTime' }
            ],
            sharedItemIds: ['ht-recycle'],
            items: [
                { id: 'pc-virus',  name: 'Virus Removal & Repair',           sub: 'Parent $174.99 / Add-On $99.99 • Malware + OS repair',                    pSku: '7857401', pPrice: 174.99, pMins: 75, aSku: '7857893', aPrice: 99.99, aMins: 50, crew: '1p', mode: 'flex',   team: 'pc', prio: 3, multiQty: true, maxQty: 3 },
                { id: 'pc-simple', name: 'Device Support & Simple Repair',   sub: 'Parent $149.99 • Single issue troubleshoot',                              pSku: '7857287', pPrice: 149.99, pMins: 65, crew: '1p', mode: 'parent', team: 'pc' },
                { id: 'pc-email',  name: 'Email Setup / Troubleshoot',       sub: 'Parent $124.99 / Add-On $59.99 • 1–2 accounts (Add-On for 3+ / multi)',   pSku: '6040703', pPrice: 124.99, pMins: 55, aSku: '6040807', aPrice: 59.99, aMins: 35, crew: '1p', mode: 'flex',   team: 'pc', prio: 2, multiQty: true, maxQty: 3 },
                { id: 'pc-tuneup', name: 'Add-On Quick Tune Up',             sub: '$59.99 ea • Customizer, updates & security reg',                          aSku: '7857544', aPrice: 59.99,  aMins: 30, crew: '1p', mode: 'addon',  team: 'pc', multiQty: true, maxQty: 3 },
                { id: 'pc-os',     name: 'Add-On Operating System Install',  sub: '$174.99 ea • 90m • Client supplies OS media',                             aSku: '7857759', aPrice: 174.99, aMins: 90, crew: '1p', mode: 'addon',  team: 'pc', multiQty: true, maxQty: 3 },
                { id: 'pc-redo',   name: 'Redo Tracking (PC Only)',          sub: 'Parent $0.00 • 60m • Workmanship Warranty SOP redo tracking',             pSku: '2834359', pPrice: 0.00,   pMins: 60, crew: '1p', mode: 'parent', team: 'pc' }
            ]
        }
    ],

    shSections: [
        {
            id: 'sh-cams',
            icon: '📷',
            title: '1. Security Cameras & Doorbells',
            sub: 'Wi-Fi, DVR/POE Cameras, Doorbells & Custom Mounting',
            open: true,
            controls: [
                { type: 'select', stateKey: 'shWifiCam', label: 'Wi-Fi Camera Install Package (Parent)', optionsKey: 'shWifiCamOptions' },
                { type: 'stepper', stepperKey: 'shWifiAdd' },
                { type: 'select', stateKey: 'shPoeCam', label: 'DVR & POE Wired Camera Package (Parent)', optionsKey: 'shPoeCamOptions' },
                { type: 'stepper', stepperKey: 'shPoeAdd' }
            ],
            items: [
                { id: 'sh-doorbell', name: 'Video Doorbell Install',       sub: 'Parent $149.99 / Add-On $99.99',                               pSku: '5732321', pPrice: 149.99, pMins: 65, aSku: '5732329', aPrice: 99.99, aMins: 40, crew: '1p', mode: 'flex',  team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-custmnt',  name: 'Add-On Custom Device Mounting', sub: '$99.99 • Stone, brick, or stucco (up to 8 devices)',           aSku: '6300279', aPrice: 99.99,  aMins: 60, crew: '1p', mode: 'addon', team: 'ht_sh', unlockIds: ['sh-starlink'] }
            ]
        },
        {
            id: 'sh-gen',
            icon: '🏡',
            title: '2. General Smart Home & Automation',
            sub: 'Thermostats, Locks, Lighting, Voice, Hubs & Golf Sim',
            open: false,
            items: [
                { id: 'sh-custom',  name: 'Smart Home Customization',                 sub: 'Parent $99.99 / Add-On $49.99 • Up to 2 devices & 4 routines', pSku: '6253932', pPrice: 99.99,   pMins: 45,  aSku: '6253963', aPrice: 49.99, aMins: 30, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-aihub',   name: 'AI Smart Hub Setup',                       sub: 'Parent $119.99 • 1 AI Hub + automation',                       pSku: '6693093', pPrice: 119.99,  pMins: 45,  crew: '1p', mode: 'parent', team: 'ht_sh' },
                { id: 'sh-thermo',  name: 'Smart Thermostat Install',                 sub: 'Parent $129.99 / Add-On $69.99 • C-Wire required',             pSku: '9525109', pPrice: 129.99,  pMins: 65,  aSku: '6923116', aPrice: 69.99, aMins: 45, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-light',   name: 'Smart Lighting Setup & Customization',     sub: 'Parent $149.99 / Add-On $99.99 • 8 bulbs or 50ft strip',       pSku: '9525127', pPrice: 149.99,  pMins: 85,  aSku: '6927112', aPrice: 99.99, aMins: 55, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-plug',    name: 'Smart Plug Setup',                         sub: 'Parent $99.99 / Add-On $49.99 • Up to 3 plugs',                pSku: '9526108', pPrice: 99.99,   pMins: 45,  aSku: '5577867', aPrice: 49.99, aMins: 15, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-voice',   name: 'Voice Control or Smart Calendar Setup',    sub: 'Parent $149.99 / Add-On $69.99',                               pSku: '5803202', pPrice: 149.99,  pMins: 45,  aSku: '5803205', aPrice: 69.99, aMins: 30, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-sensor',  name: 'Home Security Sensor & Device Install',    sub: 'Parent $129.99 / Add-On $69.99 • Hub + up to 10 sensors',      pSku: '5947128', pPrice: 129.99,  pMins: 80,  aSku: '5947132', aPrice: 69.99, aMins: 45, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-lock',    name: 'Smart Door Lock Install',                  sub: 'Parent $149.99 / Add-On $99.99',                               pSku: '5577861', pPrice: 149.99,  pMins: 85,  aSku: '6925114', aPrice: 99.99, aMins: 40, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-garage',  name: 'Smart Garage Door Kit Setup',              sub: 'Parent $129.99 / Add-On $49.99',                               pSku: '5577844', pPrice: 129.99,  pMins: 60,  aSku: '6926113', aPrice: 49.99, aMins: 30, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-vac',     name: 'Smart Vacuum Setup',                       sub: 'Parent $129.99 / Add-On $79.99 • ECOVACS w/ Laser Mapping',    pSku: '6509344', pPrice: 129.99,  pMins: 45,  aSku: '6509348', aPrice: 79.99, aMins: 30, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3, guardrailKey: 'shVacScope' },
                { id: 'sh-reset',   name: 'Technology Reset',                         sub: 'Parent $149.99 / Add-On $99.99 • Up to 10 devices (No PCs)',   pSku: '6457663', pPrice: 149.99,  pMins: 60,  aSku: '6457690', aPrice: 99.99, aMins: 50, crew: '1p', mode: 'flex',   team: 'ht_sh', multiQty: true, maxQty: 3 },
                { id: 'sh-golfstd', name: 'Standard Golf Sim Install (No Mounting)',  sub: 'Parent $1,199.99 • 330m • 2p • Optishot/Foresight (BBY)',      pSku: '6579561', pPrice: 1199.99, pMins: 330, crew: '2p', mode: 'parent', team: 'ht_sh', guardrailKey: 'shGolfStdScope' },
                { id: 'sh-golfadv', name: 'Advanced Golf Sim Install (w/ Mounting)',  sub: 'Parent $1,499.99 • 435m • 2p • Optishot/Foresight/Uneekor',    pSku: '6583777', pPrice: 1499.99, pMins: 435, crew: '2p', mode: 'parent', team: 'ht_sh', guardrailKey: 'shGolfAdvScope' }
            ]
        },
        {
            id: 'sh-elec',
            icon: '⚡',
            title: '3. Electrical, Starlink, Survey & Uninstalls',
            sub: 'Electrical Outlets, Switches, Lighting, Starlink, Survey & Uninstalls',
            open: false,
            controls: [
                { type: 'select', stateKey: 'shUninstall', label: 'Smart Home Uninstall ($0.00 Parent)', optionsKey: 'shUninstallOptions' }
            ],
            sharedItemIds: ['ht-survey', 'ht-recycle'],
            items: [
                { id: 'sh-outnew',   name: 'New Electrical Outlet (Same Stud Bay)*',       sub: '$199.99 ea • Authorized Service Provider', pSku: '6138108', pPrice: 199.99, pMins: 45, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-outrep',   name: 'Electrical Outlet Replacement/Install*',       sub: '$129.99 ea • Authorized Service Provider', pSku: '6138157', pPrice: 129.99, pMins: 30, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-switch',   name: 'Smart Light Switch Replacement (Up to 3)*',    sub: '$169.99 ea • Authorized Service Provider', pSku: '6138114', pPrice: 169.99, pMins: 60, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-fixture',  name: 'Light Fixture Replacement/Install*',           sub: '$169.99 ea • Authorized Service Provider', pSku: '6138131', pPrice: 169.99, pMins: 60, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-flood',    name: 'Smart Floodlight Replacement Install*',        sub: '$169.99 ea • Authorized Service Provider', pSku: '6103000', pPrice: 169.99, pMins: 60, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-smoke',    name: 'Smart Smoke Detector Install*',                sub: '$169.99 ea • Authorized Service Provider', pSku: '6138106', pPrice: 169.99, pMins: 30, crew: '1p', mode: 'parent', team: 'third_party', note: 'Auth. Provider', multiQty: true, maxQty: 3 },
                { id: 'sh-starlink', name: 'Starlink Setup & Mounting*',                   sub: '$279.00 • Service Partner Only • Exterior wall only', pSku: '6562508', pPrice: 279.00, pMins: 80, crew: '1p', mode: 'parent', team: 'third_party', note: 'Service Partner', guardrailKey: 'shStarlinkScope' }
            ]
        }
    ],

    precinctCommonIds: [
        'pr-pcsetup',
        'pr-devsetup',
        'pr-mobshld',
        'pr-tabshld',
        'pr-databup',
        'pr-ai',
        'pr-famsafe'
    ],

    precinctSections: [
        {
            id: 'pr-setup',
            icon: '✨',
            title: '1. New Setup & Shields (FOP)',
            sub: 'In-Store New Device Setups & Screen Protectors',
            open: false,
            items: [
                { id: 'pr-pcsetup',  name: 'PC Setup (In-Store)',              sub: '$39.99 • FOP 45m • Total: Included • New/Open-Box Win/Mac',        sku: '8789297', price: 39.99, mins: 45, loc: 'FOP 45m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-devsetup', name: 'Device Setup (Non-Computing)',     sub: '$39.99 • FOP 20m • Total: Included • Phone/Watch/Health/Gaming',   sku: '9131012', price: 39.99, mins: 20, loc: 'FOP 20m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-mobshld',  name: 'Mobile Shield Install',            sub: '$7.99 • FOP 9m • Total: Included • BBY-purchased shield',          sku: '3567024', price: 7.99,  mins: 9,  loc: 'FOP 9m',  perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-tabshld',  name: 'Tablet / Laptop Shield Install',   sub: '$14.99 • FOP 9m • Total: Included',                                sku: '1414789', price: 14.99, mins: 9,  loc: 'FOP 9m',  perk: 'Total: Included', team: 'precinct' }
            ]
        },
        {
            id: 'pr-counter',
            icon: '🤝',
            title: '2. Counter Services (FOP)',
            sub: '20–25m Side-by-Side Consultations & Configs',
            open: false,
            items: [
                { id: 'pr-quick',   name: 'Quick Assist',                         sub: '$29.99 • FOP 25m • Total: Included • Simple fixes',                  sku: '6671779', price: 29.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-pwreset', name: 'User Account Password Reset',          sub: '$29.99 • FOP 25m • Total: Included • Local/Web accounts',            sku: '6671780', price: 29.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-ai',      name: 'AI Personalization',                   sub: '$29.99 • FOP 25m • Total: Included • Copilot/Gemini/ChatGPT/Claude', sku: '6585562', price: 29.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-famsafe', name: 'Family Safety (Up to 3 Devices)',      sub: '$29.99 • FOP 25m • Total: Included',                                 sku: '6692842', price: 29.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-famadd',  name: 'Add-On Family Safety (+3 Devices)',    sub: '$29.99 • FOP 25m • Total: Included • Pairs w/ 6692842',              sku: '6692844', price: 29.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included', team: 'precinct', role: 'Add-On', requiresAny: ['pr-famsafe'] }
            ]
        },
        {
            id: 'pr-os',
            icon: '🩺',
            title: '3. OS, Repair & Maintenance (BOP)',
            sub: 'Diagnostics, OS Install/Repair, Software & Tune-Up',
            open: false,
            items: [
                { id: 'pr-diag',    name: 'Diagnostic',                             sub: '$99.99 • FOP 34m / BOP 25m • Total: Included • Win/Mac',           sku: '1856593', price: 99.99,  mins: 59, fopMins: 34, loc: 'BOP 25m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-osinst',  name: 'Operating System Install',               sub: '$99.99 • FOP 34m / BOP 20m • Total: Included',                     sku: '2569303', price: 99.99,  mins: 54, fopMins: 34, loc: 'BOP 20m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-osrep',   name: 'Operating System Repair',                sub: '$149.99 • FOP 34m / BOP 49m • Total: Included • Includes malware', sku: '6549547', price: 149.99, mins: 83, fopMins: 34, loc: 'BOP 49m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-swinst',  name: 'Software Install or Repair',             sub: '$39.99 • FOP 34m / BOP 12m • Total: Included • Up to 5 apps',      sku: '1478804', price: 39.99,  mins: 46, fopMins: 34, loc: 'BOP 12m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-swrep',   name: 'Software Repair Only',                   sub: '$39.99 • FOP 34m / BOP 12m • Total: Included',                     sku: '6549550', price: 39.99,  mins: 46, fopMins: 34, loc: 'BOP 12m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-tuneup',  name: 'PC Tune-Up and Cleaning',                sub: '$49.99 • FOP 34m / BOP 35m • Total: Included • Win/Mac/ChromeOS',  sku: '6671781', price: 49.99,  mins: 69, fopMins: 34, loc: 'BOP 35m', perk: 'Total: Included', team: 'precinct' },
                { id: 'pr-console', name: 'Gaming Console Cleaning & Troubleshoot', sub: '$49.99 • FOP 34m / BOP 25m • Total: Included • Standalone',        sku: '6671783', price: 49.99,  mins: 59, fopMins: 34, loc: 'BOP 25m', perk: 'Total: Included', team: 'precinct' }
            ]
        },
        {
            id: 'pr-data',
            icon: '💾',
            title: '4. Data Services (FOP / BOP / GSC)',
            sub: 'Backup/Transfer, Android Transfer & Data Recovery Eval',
            open: false,
            items: [
                { id: 'pr-databup', name: 'Data Backup / Transfer (BOP)',               sub: '$99.99 • FOP 34m / BOP 54m • Total: Included • Win/Mac',               sku: '9244711', price: 99.99, mins: 88, fopMins: 34, loc: 'BOP 54m', perk: 'Total: Included',           team: 'precinct' },
                { id: 'pr-android', name: 'Android Device Data Transfer (FOP)',         sub: '$39.99 • FOP 25m • Total: Included • Side-by-side',                    sku: '6671788', price: 39.99, mins: 25, loc: 'FOP 25m', perk: 'Total: Included',           team: 'precinct' },
                { id: 'pr-datarec', name: 'Data Recovery Evaluation (GSC Out-of-Store)', sub: '$49.99 Est. Fee • FOP 20m • Total: Est. & Lvl 1 Incl / 20% Off Lvl 2+', sku: '6640683', price: 49.99, mins: 20, loc: 'FOP 20m', perk: 'Total: Est. Incl / 20% Off', team: 'precinct' }
            ]
        },
        {
            id: 'pr-hw',
            icon: '🔧',
            title: '5. Hardware Upgrades (BOP — No Macs)',
            sub: 'RAM, SSD/HDD, GPU, PSU, CPU & Internal Battery',
            open: false,
            items: [
                { id: 'pr-ram',  name: 'Memory (RAM) Install',             sub: '$39.99 • FOP 34m / BOP 10m • Total: Included', sku: '8789741', price: 39.99, mins: 44, fopMins: 34, loc: 'BOP 10m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-hdd',  name: 'Hard Drive / SSD Install',         sub: '$39.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549551', price: 39.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-psu',  name: 'Power Supply (PSU) Install',       sub: '$39.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549552', price: 39.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-gpu',  name: 'Video Card (GPU) Install',         sub: '$39.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549554', price: 39.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-opt',  name: 'Optical Drive Install',            sub: '$39.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549555', price: 39.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-bat',  name: 'Complex Battery Install',          sub: '$59.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549557', price: 59.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-cpu',  name: 'Computer Processor (CPU) Install', sub: '$59.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549560', price: 59.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true },
                { id: 'pr-misc', name: 'Misc Internal Part Install',       sub: '$59.99 • FOP 34m / BOP 18m • Total: Included', sku: '6549556', price: 59.99, mins: 52, fopMins: 34, loc: 'BOP 18m', perk: 'Total: Included', team: 'precinct', hw: true }
            ]
        },
        {
            id: 'pr-build',
            icon: '🏗️',
            title: '6. Custom PC Build Services (BOP)',
            sub: 'Motherboard Replacement, Full PC Build & Build Data Add-On',
            open: false,
            items: [
                { id: 'pr-mobo',    name: 'Motherboard Replacement',                   sub: '$129.99 • FOP 34m / BOP 95m • Total: 20% Off ($103.99)',       sku: '6648875', price: 129.99, mins: 129, fopMins: 34, loc: 'BOP 95m',  perk: 'Total: 20% Off',  team: 'precinct', hw: true },
                { id: 'pr-pcbuild', name: 'PC Build Service (Full Build / Case Swap)', sub: '$249.99 • FOP 34m / BOP 145m • Total: 20% Off ($199.99)',      sku: '6648876', price: 249.99, mins: 179, fopMins: 34, loc: 'BOP 145m', perk: 'Total: 20% Off',  team: 'precinct', hw: true },
                { id: 'pr-blddata', name: 'Add-On PC Build Data Transfer',             sub: '$50.00 • BOP 30m • Total: Included • Requires Build/Mobo',     sku: '6648877', price: 50.00,  mins: 30,               loc: 'BOP 30m',  perk: 'Total: Included', team: 'precinct', role: 'Add-On', requiresAny: ['pr-mobo', 'pr-pcbuild'] }
            ]
        }
    ]
};