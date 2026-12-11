(function () {
  const BAKU_CENTER = [40.3777, 49.8920];
  const STORAGE_KEY = 'parktap_state_v1';

  const baseFacilities = [
    {
      id: 'port-baku',
      name: 'Port Baku Tower',
      addressEn: '153 Neftchilar Ave, Nasimi, Baku',
      addressAz: 'Neftçilər pr. 153, Nəsimi, Bakı',
      lat: 40.3765,
      lng: 49.8602,
      totalSpots: 420,
      occupancyPct: 82,
      baseRate: 2.0,
      distanceKm: 0.8
    },
    {
      id: 'azure',
      name: 'Azure Business Center',
      addressEn: '15 Nobel Ave, Khatai, Baku',
      addressAz: 'Nobel pr. 15, Xətai, Bakı',
      lat: 40.3812,
      lng: 49.8695,
      totalSpots: 310,
      occupancyPct: 71,
      baseRate: 1.8,
      distanceKm: 1.4
    },
    {
      id: 'demirchi',
      name: 'Demirchi Tower',
      addressEn: '37 Khojaly Ave, Khatai, Baku',
      addressAz: 'Xocalı pr. 37, Xətai, Bakı',
      lat: 40.3835,
      lng: 49.8732,
      totalSpots: 260,
      occupancyPct: 64,
      baseRate: 1.5,
      distanceKm: 1.9
    },
    {
      id: 'winter-park',
      name: 'Winter Park Plaza',
      addressEn: '75 Rasul Rza St, Sabail, Baku',
      addressAz: 'Rəsul Rza küç. 75, Səbail, Bakı',
      lat: 40.3772,
      lng: 49.8408,
      totalSpots: 190,
      occupancyPct: 88,
      baseRate: 2.2,
      distanceKm: 2.5
    },
    {
      id: 'isr-plaza',
      name: 'ISR Plaza',
      addressEn: '69 Nizami St, Sabail, Baku',
      addressAz: 'Nizami küç. 69, Səbail, Bakı',
      lat: 40.3725,
      lng: 49.8398,
      totalSpots: 160,
      occupancyPct: 79,
      baseRate: 2.5,
      distanceKm: 2.8
    }
  ];

  const defaultLedger = [
    { plate: '99-AA-412', gate: 'Gate B1', method: '1-Tap QR', amount: 5.20, facilityId: 'port-baku' },
    { plate: '10-PT-808', gate: 'VIP East', method: 'Apple Pay', amount: 7.80, facilityId: 'port-baku' },
    { plate: '77-BX-305', gate: 'Gate A2', method: '1-Tap Card', amount: 3.60, facilityId: 'azure' },
    { plate: '90-ZK-119', gate: 'Gate B1', method: '1-Tap QR', amount: 4.50, facilityId: 'demirchi' }
  ];

  const translations = {
    en: {
      brandTag: 'Baku Smart Parking',
      navHome: 'Home',
      navMap: 'Live Map & Book',
      navDashboard: 'B2B Dashboard',
      navVrio: 'VRIO Advantage',
      navAbout: 'About Us',
      navPlans: 'Partner Plans',
      navActivePass: 'My Active Pass',
      navCta: 'Launch MVP',
      heroEyebrow: 'Baku Class-A Smart Parking Network',
      heroTitle: 'Smart B2B Parking Platform for Baku’s Business Centers',
      heroSubtitle: 'Eliminate barrier queues, capture 100% digital payments, and lift tower parking revenue by up to +30% with real-time dynamic tariffs and zero hardware investment.',
      heroPill1: 'Class-A Towers Connected',
      heroPill2: 'Upfront Hardware Cost',
      heroPill3: 'Cashless Barrier Flow',
      labelSearchCenter: 'Search Tower or District',
      searchPlaceholder: 'Port Baku, Khatai, Nizami...',
      labelSelectCenter: 'Select Business Center',
      labelCheckin: 'Check-in Time',
      labelCheckout: 'Check-out Time',
      labelEstTotal: 'Estimated Total:',
      btnClearFilter: 'Clear filter',
      btnBookNow: 'Book Now',
      feat1Title: '1-Tap Barrier Access',
      feat1Desc: 'Drivers reserve ahead and open partner parking barriers via instant digital QR pass and cashless 1-tap settlement.',
      feat2Title: 'Transparent B2B Analytics',
      feat2Desc: 'Eliminate cash leakage with real-time entry logs, hourly bay occupancy telemetry, and auditable daily AZN reporting.',
      feat3Title: 'Dynamic Surge Pricing',
      feat3Desc: 'Localized Baku rush-hour yield engine adjusts hourly tariffs automatically above 75% occupancy for +30% revenue lift.',
      mapEyebrow: 'Live Baku Network & B2C Booking',
      mapTitle: 'Class-A Business Center Parking Across Baku',
      mapSubtitle: 'Inspect live bay availability, compare base vs. dynamic hourly AZN tariffs, reserve in one tap, or navigate directly via Google Maps and Waze.',
      sortAll: 'All Towers',
      sortPrice: 'Lowest Rate',
      sortSpots: 'Most Available',
      btnRecenter: 'Recenter Baku',
      legendStandard: 'Standard Tariff',
      legendSurge: 'Dynamic Surge (>75% Occ.)',
      b2bEyebrow: 'Interactive B2B Partner Dashboard',
      b2bTitle: 'Real-Time Revenue & Dynamic Pricing Simulator',
      b2bSubtitle: 'Simulate Baku business-hour demand for any partner tower. Crossing 75% occupancy activates the Dynamic Pricing Engine to boost hourly yield automatically.',
      b2bFacilityLabel: 'Facility',
      btnAnprCam: 'ANPR Live Cam',
      btnExportReport: 'Download PDF/Excel',
      sliderLabel: 'Peak Hour / Occupancy Simulator',
      sliderThreshold: '(Triggers Dynamic Pricing above 75%)',
      presetOffPeak: 'Off-Peak (40%)',
      presetMidday: 'Midday (68%)',
      presetRush: 'Baku Rush Hour (86%)',
      presetPeak: 'Peak Capacity (96%)',
      kpiRevenue: 'Daily Revenue (AZN)',
      kpiOccupancy: 'Live Occupancy (%)',
      kpiLeakage: 'Cash Leakage',
      kpiVerified: 'Verified',
      kpiLeakageSub: '0 AZN - 100% Digital',
      kpiRate: 'Current Hourly Rate',
      chartTitle: 'Hourly Revenue Curve: Static vs. ParkTap Dynamic',
      chartSub: 'Live projection across Baku business hours (08:00 – 20:00)',
      chartStatic: 'Static Tariff',
      chartDynamic: 'ParkTap Active',
      feedTitle: 'Live Cashless Gate Ledger',
      feedBadge: 'Real-Time Sync',
      colPlate: 'Plate',
      colGate: 'Gate',
      colMethod: 'Method',
      colAmount: 'AZN',
      feedFooterNote: 'Automated daily bank payout · Pasha / Kapital Bank',
      feedZeroCash: '0% Cash Handling',
      vrioEyebrow: 'Strategic Moats & VRIO Framework',
      vrioTitle: 'ParkTap’s Competitive Advantage in Baku',
      vrioSubtitle: 'Evaluated across Value, Rarity, Inimitability, and Organization to build durable leadership in Azerbaijan’s commercial parking sector.',
      vrio1Badge: 'Sustainable Advantage',
      vrio1Title: 'Dynamic Pricing Engine',
      vrio1Desc: 'Calibrated on Baku rush-hour traffic patterns and Class-A business center occupancy curves to drive up to +30% partner revenue boost.',
      vrioCore: 'Core Moat',
      vrio2Badge: 'Near-Sustainable Advantage',
      vrio2Title: 'B2B Management Dashboard',
      vrio2Desc: 'Real-time occupancy monitoring, live gate transparency, and 100% digital AZN reconciliation built specifically for commercial tower operators.',
      vrioRetention: 'B2B Stickiness',
      vrio3Badge: 'Temporary Advantage',
      vrio3Title: '$0 Upfront Investment (SaaS)',
      vrio3Desc: 'Removes hardware capital barriers for Baku business centers, accelerating pilot adoption in days instead of months of procurement.',
      vrioSpeed: 'Fast Entry',
      vrio4Badge: 'Competitive Parity',
      vrio4Title: 'B2C Mobile App & Functional Logo',
      vrio4Desc: 'High-recognition amber [P] wayfinding identity and frictionless driver booking establish immediate street-level trust and parity.',
      vrioParity: 'Brand Parity',
      aboutEyebrow: 'About ParkTap & Market Validation',
      aboutTitle: 'Digitizing Baku’s Commercial Parking Infrastructure With Zero CapEx',
      aboutDesc1: 'ParkTap partners directly with Class-A business centers across Baku to replace manual paper tickets and cash-heavy barrier operations with cloud-native reservations, live telemetry, and automated dynamic pricing—requiring $0 upfront hardware cost.',
      aboutDesc2: 'Our platform architecture and commercial model are grounded in primary Baku commuter driver surveys, comprehensive SWOT/TOWS strategic modeling, and direct discovery interviews with B2B facility managers across Khatai, Nasimi, and Sabail business districts.',
      valTag1: 'Baku Driver Surveys',
      valTag2: 'SWOT / TOWS Strategic Validation',
      valTag3: 'B2B Facility Interviews',
      metric1Title: '0 AZN Upfront Cost',
      metric1Desc: 'Software-first onboarding over existing tower barriers.',
      metric2Title: '+30% Partner Revenue Boost',
      metric2Desc: 'Captured through peak-hour dynamic tariff optimization.',
      metric3Title: '100% Cashless Transparency',
      metric3Desc: 'Every entry, duration, and AZN payment logged in real time.',
      teamTitle: 'Founding Team',
      teamLocation: 'Baku, Azerbaijan',
      team1Role: 'Technical Lead',
      team1Bio: "Leads ParkTap's platform architecture, real-time B2B analytics dashboard, barrier integration, and localized Baku Dynamic Pricing algorithms.",
      team2Role: 'Business Lead',
      team2Bio: 'Leads B2B business center partnerships, market validation, commercial strategy, and investor relations in Baku.',
      plansEyebrow: 'B2B Partnership Tiers',
      plansTitle: 'Start Risk-Free With Zero Hardware Capital',
      plansSubtitle: "Choose a deployment model tailored to your tower's parking capacity and commercial goals.",
      planRecommended: 'Recommended',
      plan1Title: '2-Month Free Pilot',
      plan1Cycle: '/ 60 days full access',
      plan1Desc: 'Validate digital gate throughput and dynamic revenue uplift in your Baku tower with zero commitment.',
      plan1F1: 'Full B2B Real-Time Dashboard',
      plan1F2: 'Dynamic Surge Engine (>75% Occ.)',
      plan1F3: '1-Tap QR Barrier Access Live',
      plan1F4: '0 AZN Hardware Installation',
      plan1Btn: 'Request Free Pilot',
      plan2Title: 'Standard SaaS Partnership',
      plan2Price: '0 AZN Upfront / Revenue Share',
      plan2Desc: 'Aligned commercial model where ParkTap grows strictly alongside your incremental digital parking revenue.',
      plan2F1: 'All Pilot Capabilities Included',
      plan2F2: 'Automated Daily Bank Settlement',
      plan2F3: 'Priority Baku Map Placement',
      plan2F4: 'Tenant & Visitor Pass Controls',
      plan2Btn: 'Choose Standard Plan',
      plan3Title: 'Enterprise Multi-Tower',
      plan3Price: 'Custom',
      plan3Cycle: '/ Portfolio Licensing',
      plan3Desc: 'Unified command console for property groups managing multiple business centers and mixed-use garages in Azerbaijan.',
      plan3F1: 'Cross-Tower Portfolio Analytics',
      plan3F2: 'ERP & ANPR Camera API Webhooks',
      plan3F3: 'Custom Surge & Corporate Rules',
      plan3F4: 'Dedicated 24/7 Baku Account SLA',
      plan3Btn: 'Contact Enterprise Sales',
      onboardEyebrow: 'Partner Onboarding',
      onboardTitle: 'Request a 2-Month Free Pilot',
      onboardDesc: 'Share your business center details and our Baku engineering and commercial team will schedule an on-site barrier audit within 24 hours.',
      onboardStep1: '15-minute remote or on-site gate assessment',
      onboardStep2: '48-hour software setup with 0 AZN hardware spend',
      onboardStep3: 'Go live on ParkTap Baku Map & B2B Dashboard',
      formName: 'Full Name',
      formCenter: 'Business Center Name',
      formEmail: 'Work Email',
      formPhone: 'Phone Number',
      formPlan: 'Partnership Tier',
      formBays: 'Approx. Parking Bays',
      formNotes: 'Barrier Hardware / Operational Notes',
      formSubmit: 'Request 2-Month Free Pilot',
      confirmTitle: 'Pilot Request Confirmed',
      confirmAnother: 'Submit Another Request',
      footerTagline: 'Smart B2B SaaS parking operations, cashless barrier access, and dynamic revenue optimization for Class-A business centers in Baku.',
      footerNavTitle: 'Platform',
      footerLegalTitle: 'Partners & Rules',
      footerPilot: '2-Month Free Pilot',
      footerTariffRules: 'Tariff Rules & SLA',
      footerBottomNote: '100% Cashless B2B Smart Parking · Baku',
      modalBookingTitle: 'ParkTap Digital Reservation',
      modalWindow: 'Parking Window',
      modalRateType: 'Active Hourly Rate',
      modalPlateLabel: 'Vehicle License Plate',
      btnAddCard: '+ Add New Bank Card',
      modalTotalDue: 'Total Cashless Due',
      btnOneTapPay: '1-Tap Cashless Payment',
      barrierOpen: 'Barrier Status: OPEN',
      barrierClosed: 'Barrier Status: CLOSED (Ready)',
      barrierSub: '1-Tap Cashless Payment Verified · Gate Ready',
      btnTestGate: 'Cycle Gate',
      passIdLabel: 'Active Digital Pass ID',
      countdownLabel: 'Expires in:',
      btnGoogleMaps: 'Google Maps',
      btnWaze: 'Waze',
      btnExtendHour: 'Extend (+1 Hour)',
      btnEndParking: 'End Parking',
      drawerTitle: 'My Passes & History',
      drawerSubtitle: 'Saved locally in your browser',
      tariffModalTitle: 'ParkTap Tariff & Settlement Rules',
      rule1Title: '1. Base & Dynamic Rush-Hour Tariffs',
      rule1Body: 'Standard base tariffs range from 1.50 to 2.50 AZN/hr across Baku Class-A towers. When occupancy exceeds 75%, dynamic pricing automatically applies a +20% to +30% yield adjustment.',
      rule2Title: '2. 10-Minute Grace Window',
      rule2Body: 'Drivers receive a 10-minute grace window prior to check-in and after checkout to clear the partner barrier without extra charges.',
      rule3Title: '3. 100% Digital B2B Reconciliation',
      rule3Body: 'All transactions settle electronically in AZN with zero physical cash handling and automated daily payouts to the partner tower.',
      spotsOpen: 'spots open',
      baseLabel: 'Base',
      liveLabel: 'Live',
      tripEstLabel: 'Trip est.',
      surgeTag: 'Dynamic',
      standardTag: 'Standard',
      hrsLabel: 'hrs',
      surgeBadgeActive: 'Dynamic Pricing Active (+{pct}% Revenue Boost)',
      standardBadgeActive: 'Standard Tariff Mode (<=75% Occupancy)',
      staticBaselinePrefix: 'Static baseline:',
      baseTariffPrefix: 'Base tariff:',
      baseRatePill: 'Base Rate',
      surgeRatePill: '+{pct}% Surge',
      surgeNoteApplied: 'Dynamic surge tariff (+{pct}%) applied',
      standardNoteApplied: 'Standard hourly tariff applied',
      filterCountText: '{shown} / {total} Baku centers',
      noMatchesTitle: 'No matching business centers found',
      noMatchesSub: 'Try searching Port Baku, Azure, Demirchi, Winter Park, or ISR Plaza.',
      comingSoonTitle: 'Coming Soon — Launching in Next Release',
      comingSoonSub: '{feature} integration is scheduled for the next live Baku release.',
      toastExtendedTitle: 'Pass Extended (+1 Hour)',
      toastExtendedSub: 'Added 1 hour to {id}. Spot remains reserved.',
      toastEndedTitle: 'Parking Session Ended',
      toastEndedSub: '1 spot restored at {tower}.',
      drawerNoActive: 'No active parking pass right now. Reserve any Baku tower to generate a live QR gate pass.',
      drawerActiveHeading: 'Active Digital Pass',
      drawerHistoryHeading: 'Recent Booking History',
      drawerOpenModalBtn: 'Open Gate Pass',
      statusActive: 'Active',
      statusCompleted: 'Completed'
    },
    az: {
      brandTag: 'Bakı Ağıllı Parkinq',
      navHome: 'Əsas',
      navMap: 'Canlı Xəritə və Bron',
      navDashboard: 'B2B Panel',
      navVrio: 'VRIO Üstünlüyü',
      navAbout: 'Haqqımızda',
      navPlans: 'Tərəfdaşlıq Planları',
      navActivePass: 'Aktiv Keçidim',
      navCta: 'MVP-ni Başlat',
      heroEyebrow: 'Bakının A-Sinif Ağıllı Parkinq Şəbəkəsi',
      heroTitle: 'Bakının Biznes Mərkəzləri üçün Ağıllı B2B Parkinq Platforması',
      heroSubtitle: 'Şlaqbaum növbələrini aradan qaldırın, 100% rəqəmsal ödəniş əldə edin və sıfır avadanlıq xərci ilə dinamik tariflər sayəsində gəliri +30%-dək artırın.',
      heroPill1: 'A-Sinif Biznes Mərkəzi',
      heroPill2: 'İlkin Avadanlıq Xərci',
      heroPill3: 'Nağdsız Şlaqbaum Keçidi',
      labelSearchCenter: 'Mərkəz və ya Rayon Axtar',
      searchPlaceholder: 'Port Baku, Xətai, Nizami...',
      labelSelectCenter: 'Biznes Mərkəzini Seçin',
      labelCheckin: 'Giriş Vaxtı',
      labelCheckout: 'Çıxış Vaxtı',
      labelEstTotal: 'Təxmini Məbləğ:',
      btnClearFilter: 'Filtri təmizlə',
      btnBookNow: 'İndi Bron Et',
      feat1Title: '1-Toxunuşla Şlaqbaum Keçidi',
      feat1Desc: 'Sürücülər öncədən yer bron edir və şlaqbaumu ani rəqəmsal QR keçid və nağdsız 1-toxunuş ödənişi ilə açır.',
      feat2Title: 'Şəffaf B2B Analitika',
      feat2Desc: 'Real vaxt giriş jurnalları, saatlıq doluluq telemetriyası və gündəlik AZN hesabatları ilə nağd itkiləri sıfırlayın.',
      feat3Title: 'Dinamik Pik Tariflər',
      feat3Desc: 'Bakının pik saatlarına uyğunlaşdırılmış alqoritm 75%-dən yuxarı doluluqda tarifləri avtomatik tənzimləyərək gəliri +30% artırır.',
      mapEyebrow: 'Canlı Bakı Şəbəkəsi və B2C Bron',
      mapTitle: 'Bakı üzrə A-Sinif Biznes Mərkəzi Parkinqləri',
      mapSubtitle: 'Canlı boş yerləri izləyin, baza və dinamik saatlıq AZN tariflərini müqayisə edin, 1 toxunuşla bron edin və ya Google Maps və Waze ilə istiqamət alın.',
      sortAll: 'Bütün Mərkəzlər',
      sortPrice: 'Ən Aşağı Tarif',
      sortSpots: 'Ən Çox Boş Yer',
      btnRecenter: 'Bakını Mərkəzlə',
      legendStandard: 'Standart Tarif',
      legendSurge: 'Dinamik Tarif (>75% Doluluq)',
      b2bEyebrow: 'İnteraktiv B2B Tərəfdaş Paneli',
      b2bTitle: 'Real Vaxt Gəlir və Dinamik Qiymət Simulyatoru',
      b2bSubtitle: 'İstənilən tərəfdaş mərkəz üçün Bakı iş saatı tələbini simulyasiya edin. 75% doluluğu keçdikdə Dinamik Qiymət Mühərriki avtomatik aktivləşir.',
      b2bFacilityLabel: 'Mərkəz',
      btnAnprCam: 'ANPR Canlı Kamera',
      btnExportReport: 'PDF/Excel Yüklə',
      sliderLabel: 'Pik Saat / Doluluq Simulyatoru',
      sliderThreshold: '(75%-dən yuxarı Dinamik Tarifi aktivləşdirir)',
      presetOffPeak: 'Sakit Saat (40%)',
      presetMidday: 'Günorta (68%)',
      presetRush: 'Bakı Pik Saatı (86%)',
      presetPeak: 'Maksimum Yüklənmə (96%)',
      kpiRevenue: 'Gündəlik Gəlir (AZN)',
      kpiOccupancy: 'Canlı Doluluq (%)',
      kpiLeakage: 'Nağd İtkisi',
      kpiVerified: 'Təsdiqlənib',
      kpiLeakageSub: '0 AZN - 100% Rəqəmsal',
      kpiRate: 'Cari Saatlıq Tarif',
      chartTitle: 'Saatlıq Gəlir Əyrisi: Statik vs. ParkTap Dinamik',
      chartSub: 'Bakı iş saatları üzrə canlı proqnoz (08:00 – 20:00)',
      chartStatic: 'Statik Tarif',
      chartDynamic: 'ParkTap Aktiv',
      feedTitle: 'Canlı Nağdsız Şlaqbaum Jurnalı',
      feedBadge: 'Real Vaxt Sinxron',
      colPlate: 'Nömrə',
      colGate: 'Qapı',
      colMethod: 'Üsul',
      colAmount: 'AZN',
      feedFooterNote: 'Avtomatik gündəlik bank köçürməsi · Paşa / Kapital Bank',
      feedZeroCash: '0% Nağd Əməliyyat',
      vrioEyebrow: 'Strateji Üstünlük və VRIO Çərçivəsi',
      vrioTitle: 'ParkTap-ın Bakıda Rəqabət Üstünlüyü',
      vrioSubtitle: 'Azərbaycanın kommersiya parkinq bazarında davamlı liderlik üçün Dəyər, Nadirlik, Təqlidə Davamlılıq və Təşkilatçılıq üzrə qiymətləndirilib.',
      vrio1Badge: 'Davamlı Üstünlük',
      vrio1Title: 'Dinamik Qiymət Mühərriki',
      vrio1Desc: 'Bakının pik saat trafiki və A-sinif biznes mərkəzi doluluq əyriləri əsasında kalibrlənərək tərəfdaş gəlirini +30%-dək artırır.',
      vrioCore: 'Əsas Mühərrik',
      vrio2Badge: 'Yaxın-Davamlı Üstünlük',
      vrio2Title: 'B2B İdarəetmə Paneli',
      vrio2Desc: 'Kommersiya mərkəzi operatorları üçün xüsusi hazırlanmış real vaxt doluluq nəzarəti, şlaqbaum şəffaflığı və 100% rəqəmsal AZN uçotu.',
      vrioRetention: 'B2B Bağlılığı',
      vrio3Badge: 'Müvəqqəti Üstünlük',
      vrio3Title: '0 $ İlkin İnvestisiya (SaaS)',
      vrio3Desc: 'Bakı biznes mərkəzləri üçün avadanlıq kapitalı baryerini aradan qaldırır və pilot qoşulmanı aylar əvəzinə günlərə endirir.',
      vrioSpeed: 'Sürətli Qoşulma',
      vrio4Badge: 'Bazar Pariteti',
      vrio4Title: 'B2C Mobil Tətbiq və Funksional Loqo',
      vrio4Desc: 'Yüksək tanınan sarı [P] nişanı və rahat sürücü bron axını küçə səviyyəsində dərhal etibar və paritet yaradır.',
      vrioParity: 'Brend Pariteti',
      aboutEyebrow: 'ParkTap Haqqında və Bazar Təsdiqi',
      aboutTitle: 'Bakının Kommersiya Parkinq İnfrastrukturunu Sıfır Kapital Xərci ilə Rəqəmsallaşdırırıq',
      aboutDesc1: 'ParkTap Bakının A-sinif biznes mərkəzləri ilə birbaşa tərəfdaşlıq edərək kağız biletləri və nağd əsaslı şlaqbaum əməliyyatlarını 0 $ ilkin avadanlıq xərci ilə bulud əsaslı bron, canlı telemetriya və dinamik qiymətləndirmə ilə əvəz edir.',
      aboutDesc2: 'Platforma arxitekturası və kommersiya modeli real Bakı sürücü sorğuları, əhatəli SWOT/TOWS strateji təhlili və Xətai, Nəsimi və Səbail rayonlarındakı B2B obyekt menecerləri ilə müsahibələrə əsaslanır.',
      valTag1: 'Bakı Sürücü Sorğuları',
      valTag2: 'SWOT / TOWS Strateji Təhlil',
      valTag3: 'B2B Obyekt Müsahibələri',
      metric1Title: '0 AZN İlkin Xərc',
      metric1Desc: 'Mövcud şlaqbaumlar üzərindən proqram təminatı ilə sürətli inteqrasiya.',
      metric2Title: '+30% Tərəfdaş Gəlir Artımı',
      metric2Desc: 'Pik saat dinamik tarif optimallaşdırılması hesabına əldə edilir.',
      metric3Title: '100% Nağdsız Şəffaflıq',
      metric3Desc: 'Hər giriş, müddət və AZN ödənişi real vaxt rejimində qeydə alınır.',
      teamTitle: 'Təsisçi Komanda',
      teamLocation: 'Bakı, Azərbaycan',
      team1Role: 'Texniki Rəhbər',
      team1Bio: 'ParkTap-ın platforma arxitekturasına, real vaxt B2B analitika panelinə, şlaqbaum inteqrasiyasına və Bakı Dinamik Qiymət alqoritmlərinə rəhbərlik edir.',
      team2Role: 'Biznes Rəhbəri',
      team2Bio: 'Bakıda B2B biznes mərkəzi tərəfdaşlıqlarına, bazar validasiyasına, kommersiya strategiyasına və investor əlaqələrinə rəhbərlik edir.',
      plansEyebrow: 'B2B Tərəfdaşlıq Paketləri',
      plansTitle: 'Sıfır Avadanlıq Kapitalı ilə Risksiz Başlayın',
      plansSubtitle: 'Biznes mərkəzinizin parkinq tutumuna və kommersiya hədəflərinə uyğun modeli seçin.',
      planRecommended: 'Tövsiyə Edilir',
      plan1Title: '2 Aylıq Pulsuz Pilot',
      plan1Cycle: '/ 60 gün tam çıxış',
      plan1Desc: 'Heç bir öhdəlik olmadan Bakıdakı mərkəzinizdə rəqəmsal keçid sürətini və dinamik gəlir artımını yoxlayın.',
      plan1F1: 'Tam B2B Real Vaxt Paneli',
      plan1F2: 'Dinamik Tarif Mühərriki (>75% Doluluq)',
      plan1F3: '1-Toxunuşlu QR Şlaqbaum Keçidi',
      plan1F4: '0 AZN Avadanlıq Quraşdırılması',
      plan1Btn: 'Pulsuz Pilot Sifariş Et',
      plan2Title: 'Standart SaaS Tərəfdaşlığı',
      plan2Price: '0 AZN İlkin / Gəlir Payı',
      plan2Desc: 'ParkTap-ın yalnız sizin əlavə rəqəmsal parkinq gəlirinizlə birlikdə qazandığı uzlaşdırılmış kommersiya modeli.',
      plan2F1: 'Bütün Pilot İmkanları Daxildir',
      plan2F2: 'Avtomatik Gündəlik Bank Köçürməsi',
      plan2F3: 'Bakı Xəritəsində Prioritet Yer',
      plan2F4: 'İcarəçi və Qonaq Keçid Nəzarəti',
      plan2Btn: 'Standart Planı Seç',
      plan3Title: 'Korporativ Çox-Mərkəzli',
      plan3Price: 'Fərdi',
      plan3Cycle: '/ Portfel Lisenziyası',
      plan3Desc: 'Azərbaycanda bir neçə biznes mərkəzini və qarışıq qarajları idarə edən əmlak qrupları üçün vahid idarəetmə konsolu.',
      plan3F1: 'Mərkəzlərarası Portfel Analitikası',
      plan3F2: 'ERP və ANPR Kamera API İnteqrasiyası',
      plan3F3: 'Fərdi Pik və Korporativ Qaydalar',
      plan3F4: '24/7 Bakı Dəstək SLA',
      plan3Btn: 'Korporativ Satışla Əlaqə',
      onboardEyebrow: 'Tərəfdaş Qoşulması',
      onboardTitle: '2 Aylıq Pulsuz Pilot Tələb Edin',
      onboardDesc: 'Biznes mərkəzinizin məlumatlarını paylaşın, Bakıdakı mühəndis və kommersiya komandamız 24 saat ərzində yerində şlaqbaum auditi təyin etsin.',
      onboardStep1: '15 dəqiqəlik uzaqdan və ya yerində qapı qiymətləndirməsi',
      onboardStep2: '0 AZN avadanlıq xərci ilə 48 saatlıq proqram quraşdırılması',
      onboardStep3: 'ParkTap Bakı Xəritəsi və B2B Panelində canlı yayım',
      formName: 'Ad və Soyad',
      formCenter: 'Biznes Mərkəzinin Adı',
      formEmail: 'İş E-poçtu',
      formPhone: 'Telefon Nömrəsi',
      formPlan: 'Tərəfdaşlıq Paketi',
      formBays: 'Təxmini Parkinq Yeri Sayı',
      formNotes: 'Şlaqbaum Avadanlığı / Əməliyyat Qeydləri',
      formSubmit: '2 Aylıq Pulsuz Pilot Tələb Et',
      confirmTitle: 'Pilot Sorğunuz Təsdiqləndi',
      confirmAnother: 'Yeni Sorğu Göndər',
      footerTagline: 'Bakının A-sinif biznes mərkəzləri üçün ağıllı B2B SaaS parkinq idarəetməsi, nağdsız şlaqbaum keçidi və dinamik gəlir optimallaşdırılması.',
      footerNavTitle: 'Platforma',
      footerLegalTitle: 'Tərəfdaşlar və Qaydalar',
      footerPilot: '2 Aylıq Pulsuz Pilot',
      footerTariffRules: 'Tarif Qaydaları və SLA',
      footerBottomNote: '100% Nağdsız B2B Ağıllı Parkinq · Bakı',
      modalBookingTitle: 'ParkTap Rəqəmsal Rezervasiya',
      modalWindow: 'Parkinq Müddəti',
      modalRateType: 'Aktiv Saatlıq Tarif',
      modalPlateLabel: 'Avtomobilin Dövlət Qeydiyyat Nişanı',
      btnAddCard: '+ Yeni Bank Kartı Əlavə Et',
      modalTotalDue: 'Cəmi Nağdsız Ödəniş',
      btnOneTapPay: '1-Toxunuşla Nağdsız Ödəniş',
      barrierOpen: 'Şlaqbaum Statusu: AÇIQ',
      barrierClosed: 'Şlaqbaum Statusu: BAĞLI (Hazır)',
      barrierSub: '1-Toxunuşla Ödəniş Təsdiqləndi · Keçid Hazırdır',
      btnTestGate: 'Qapını Yoxla',
      passIdLabel: 'Aktiv Rəqəmsal Keçid ID',
      countdownLabel: 'Bitmə vaxtı:',
      btnGoogleMaps: 'Google Maps',
      btnWaze: 'Waze',
      btnExtendHour: 'Uzat (+1 Saat)',
      btnEndParking: 'Parkinqi Bitir',
      drawerTitle: 'Keçidlərim və Tarixçə',
      drawerSubtitle: 'Brauzer yaddaşında saxlanılır',
      tariffModalTitle: 'ParkTap Tarif və Hesablaşma Qaydaları',
      rule1Title: '1. Baza və Dinamik Pik Saat Tarifləri',
      rule1Body: 'Bakının A-sinif mərkəzlərində standart baza tarifləri 1.50 – 2.50 AZN/saat təşkil edir. Doluluq 75%-i keçdikdə dinamik qiymət mühərriki +20% – +30% tənzimləmə tətbiq edir.',
      rule2Title: '2. 10 Dəqiqəlik Güzəşt Müddəti',
      rule2Body: 'Sürücülərə girişdən əvvəl və çıxışdan sonra əlavə ödənişsiz şlaqbaumdan keçmək üçün 10 dəqiqəlik güzəşt vaxtı verilir.',
      rule3Title: '3. 100% Rəqəmsal B2B Hesablaşma',
      rule3Body: 'Bütün əməliyyatlar nağdsız şəkildə AZN ilə aparılır və tərəfdaş biznes mərkəzinə gündəlik avtomatik köçürülür.',
      spotsOpen: 'boş yer',
      baseLabel: 'Baza',
      liveLabel: 'Canlı',
      tripEstLabel: 'Hesab',
      surgeTag: 'Dinamik',
      standardTag: 'Standart',
      hrsLabel: 'saat',
      surgeBadgeActive: 'Dinamik Qiymət Aktiv (+{pct}% Gəlir Artımı)',
      standardBadgeActive: 'Standart Tarif Rejimi (<=75% Doluluq)',
      staticBaselinePrefix: 'Statik baza:',
      baseTariffPrefix: 'Baza tarif:',
      baseRatePill: 'Baza Tarif',
      surgeRatePill: '+{pct}% Pik',
      surgeNoteApplied: 'Dinamik pik tarifi (+{pct}%) tətbiq edildi',
      standardNoteApplied: 'Standart saatlıq tarif tətbiq edildi',
      filterCountText: '{shown} / {total} Bakı mərkəzi',
      noMatchesTitle: 'Uyğun biznes mərkəzi tapılmadı',
      noMatchesSub: 'Port Baku, Azure, Demirchi, Winter Park və ya ISR Plaza axtarışını yoxlayın.',
      comingSoonTitle: 'Tezliklə — Növbəti yeniləmədə aktiv olacaq',
      comingSoonSub: '{feature} inteqrasiyası növbəti Bakı buraxılışında istifadəyə veriləcək.',
      toastExtendedTitle: 'Müddət Uzadıldı (+1 Saat)',
      toastExtendedSub: '{id} keçidinə 1 saat əlavə edildi. Yer rezervasiyası qalır.',
      toastEndedTitle: 'Parkinq Sessiyası Bitdi',
      toastEndedSub: '{tower} mərkəzində 1 yer geri bərpa olundu.',
      drawerNoActive: 'Hazırda aktiv parkinq keçidiniz yoxdur. Canlı QR keçid yaratmaq üçün Bakı mərkəzlərindən birini bron edin.',
      drawerActiveHeading: 'Aktiv Rəqəmsal Keçid',
      drawerHistoryHeading: 'Son Bron Tarixçəsi',
      drawerOpenModalBtn: 'Keçidi Aç',
      statusActive: 'Aktiv',
      statusCompleted: 'Tamamlandı'
    }
  };

  let facilities = baseFacilities.map(function (f) {
    return Object.assign({}, f, { bookedDelta: 0, extraRevenueAzn: 0 });
  });
  let ledgerEntries = defaultLedger.slice();
  let activePass = null;
  let bookingHistory = [];
  let pilotLeads = [];

  let currentLang = 'en';
  let currentSort = 'all';
  let searchQuery = '';
  let activeFacilityId = 'port-baku';
  let b2bFacilityId = 'port-baku';
  let mapInstance = null;
  let markersById = {};
  let countdownInterval = null;
  let toastTimeout = null;
  let audioCtx = null;
  let pendingBooking = null;

  function loadPersistedState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);

      if (parsed.lang === 'az' || parsed.lang === 'en') {
        currentLang = parsed.lang;
      }

      if (parsed.facilityStats && typeof parsed.facilityStats === 'object') {
        facilities.forEach(function (f) {
          const saved = parsed.facilityStats[f.id];
          if (saved) {
            if (typeof saved.occupancyPct === 'number') f.occupancyPct = saved.occupancyPct;
            if (typeof saved.bookedDelta === 'number') f.bookedDelta = Math.max(0, saved.bookedDelta);
            if (typeof saved.extraRevenueAzn === 'number') f.extraRevenueAzn = Math.max(0, saved.extraRevenueAzn);
          }
        });
      }

      if (Array.isArray(parsed.ledgerEntries) && parsed.ledgerEntries.length > 0) {
        ledgerEntries = parsed.ledgerEntries;
      }

      if (parsed.activePass && parsed.activePass.expiresAtMs > Date.now()) {
        activePass = parsed.activePass;
      } else {
        activePass = null;
      }

      if (Array.isArray(parsed.bookingHistory)) {
        bookingHistory = parsed.bookingHistory;
      }

      if (Array.isArray(parsed.pilotLeads)) {
        pilotLeads = parsed.pilotLeads;
      }
    } catch (err) {
      facilities = baseFacilities.map(function (f) {
        return Object.assign({}, f, { bookedDelta: 0, extraRevenueAzn: 0 });
      });
    }
  }

  function savePersistedState() {
    try {
      const facilityStats = {};
      facilities.forEach(function (f) {
        facilityStats[f.id] = {
          occupancyPct: f.occupancyPct,
          bookedDelta: f.bookedDelta,
          extraRevenueAzn: f.extraRevenueAzn
        };
      });

      const payload = {
        lang: currentLang,
        facilityStats: facilityStats,
        ledgerEntries: ledgerEntries.slice(0, 25),
        activePass: activePass,
        bookingHistory: bookingHistory.slice(0, 20),
        pilotLeads: pilotLeads.slice(0, 20)
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch (err) {
      return;
    }
  }

  function t(key) {
    return (translations[currentLang] && translations[currentLang][key]) || translations.en[key] || key;
  }

  function beepBeep() {
    try {
      const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextCtor) return;
      if (!audioCtx) {
        audioCtx = new AudioContextCtor();
      }
      if (audioCtx.state === 'suspended') {
        audioCtx.resume();
      }
      const now = audioCtx.currentTime;
      const tones = [
        { start: 0, freq: 880, dur: 0.085 },
        { start: 0.13, freq: 1046.5, dur: 0.10 }
      ];
      tones.forEach(function (tone) {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(tone.freq, now + tone.start);
        gain.gain.setValueAtTime(0.001, now + tone.start);
        gain.gain.exponentialRampToValueAtTime(0.09, now + tone.start + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.001, now + tone.start + tone.dur);
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.start(now + tone.start);
        osc.stop(now + tone.start + tone.dur + 0.01);
      });
    } catch (err) {
      return;
    }
  }

  function showToast(titleText, subtitleText) {
    const toast = document.getElementById('parktap-toast');
    const titleEl = document.getElementById('toast-title');
    const subEl = document.getElementById('toast-subtitle');
    if (!toast || !titleEl || !subEl) return;

    titleEl.textContent = titleText;
    subEl.textContent = subtitleText || '';
    toast.classList.remove('hidden', 'toast-enter');
    void toast.offsetWidth;
    toast.classList.add('toast-enter');

    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(function () {
      toast.classList.add('hidden');
    }, 3600);
  }

  function triggerComingSoon(featureLabel) {
    beepBeep();
    showToast(
      t('comingSoonTitle'),
      t('comingSoonSub').replace('{feature}', featureLabel || 'Module')
    );
  }

  function getSurgeInfo(occupancyPct) {
    if (occupancyPct > 75) {
      const boostPct = occupancyPct >= 85 ? 30 : 20;
      return {
        isSurge: true,
        boostPct: boostPct,
        multiplier: 1 + boostPct / 100
      };
    }
    return {
      isSurge: false,
      boostPct: 0,
      multiplier: 1
    };
  }

  function getFacilityMetrics(facility) {
    const baseOccupied = Math.round((facility.totalSpots * facility.occupancyPct) / 100);
    const occupiedSpots = Math.min(facility.totalSpots, baseOccupied + (facility.bookedDelta || 0));
    const effectiveOccPct = Math.min(100, Math.round((occupiedSpots / facility.totalSpots) * 100));
    const surge = getSurgeInfo(effectiveOccPct);
    const liveRate = Number((facility.baseRate * surge.multiplier).toFixed(2));
    const availableSpots = Math.max(0, facility.totalSpots - occupiedSpots);
    return {
      surge: surge,
      liveRate: liveRate,
      occupiedSpots: occupiedSpots,
      availableSpots: availableSpots,
      effectiveOccPct: effectiveOccPct
    };
  }

  function getGoogleMapsUrl(lat, lng) {
    return 'https://www.google.com/maps/dir/?api=1&destination=' + lat + ',' + lng;
  }

  function getWazeUrl(lat, lng) {
    return 'https://waze.com/ul?ll=' + lat + ',' + lng + '&navigate=yes';
  }

  function calculateDurationHours(checkinStr, checkoutStr) {
    if (!checkinStr || !checkoutStr) return 3;
    const inParts = checkinStr.split(':').map(Number);
    const outParts = checkoutStr.split(':').map(Number);
    let inMins = inParts[0] * 60 + inParts[1];
    let outMins = outParts[0] * 60 + outParts[1];
    if (outMins <= inMins) {
      outMins += 24 * 60;
    }
    const diffHours = Math.max(1, (outMins - inMins) / 60);
    return Number(diffHours.toFixed(1));
  }

  function findFacility(id) {
    return facilities.find(function (f) { return f.id === id; }) || facilities[0];
  }

  function getSelectedWindowHours() {
    const checkinEl = document.getElementById('hero-checkin');
    const checkoutEl = document.getElementById('hero-checkout');
    const checkin = (checkinEl && checkinEl.value) || '09:00';
    const checkout = (checkoutEl && checkoutEl.value) || '12:00';
    return {
      checkin: checkin,
      checkout: checkout,
      hours: calculateDurationHours(checkin, checkout)
    };
  }

  function getFilteredFacilities() {
    const q = searchQuery.trim().toLowerCase();
    return facilities.filter(function (f) {
      if (!q) return true;
      return (
        f.name.toLowerCase().indexOf(q) !== -1 ||
        f.addressEn.toLowerCase().indexOf(q) !== -1 ||
        f.addressAz.toLowerCase().indexOf(q) !== -1
      );
    });
  }

  function updateHeroEstimate() {
    const selectEl = document.getElementById('hero-center-select');
    const estimateEl = document.getElementById('hero-estimate-text');
    const countEl = document.getElementById('hero-filter-count');
    const clearBtn = document.getElementById('clear-search-btn');
    if (!selectEl || !estimateEl) return;

    const filtered = getFilteredFacilities();
    if (countEl) {
      countEl.textContent = t('filterCountText')
        .replace('{shown}', String(filtered.length))
        .replace('{total}', String(facilities.length));
    }
    if (clearBtn) {
      if (searchQuery.trim().length > 0) {
        clearBtn.classList.remove('hidden');
      } else {
        clearBtn.classList.add('hidden');
      }
    }

    const facility = findFacility(selectEl.value);
    const metrics = getFacilityMetrics(facility);
    const win = getSelectedWindowHours();
    const total = (win.hours * metrics.liveRate).toFixed(2);
    estimateEl.textContent = win.hours.toFixed(1) + ' ' + t('hrsLabel') + ' · ' + total + ' AZN';
  }

  function renderFacilityList() {
    const listEl = document.getElementById('facility-list');
    if (!listEl) return;

    const items = getFilteredFacilities().slice();
    if (currentSort === 'price') {
      items.sort(function (a, b) {
        return getFacilityMetrics(a).liveRate - getFacilityMetrics(b).liveRate;
      });
    } else if (currentSort === 'spots') {
      items.sort(function (a, b) {
        return getFacilityMetrics(b).availableSpots - getFacilityMetrics(a).availableSpots;
      });
    }

    if (items.length === 0) {
      listEl.innerHTML =
        '<div class="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-8 text-center">' +
          '<div class="text-sm font-extrabold text-[#0F172A] mb-1">' + t('noMatchesTitle') + '</div>' +
          '<p class="text-xs text-slate-500 mb-4">' + t('noMatchesSub') + '</p>' +
          '<button type="button" id="empty-clear-search" class="px-4 py-2 rounded-xl bg-[#0066CC] text-white text-xs font-bold cursor-pointer">' + t('btnClearFilter') + '</button>' +
        '</div>';
      const emptyBtn = document.getElementById('empty-clear-search');
      if (emptyBtn) {
        emptyBtn.addEventListener('click', function () {
          const input = document.getElementById('hero-search-input');
          if (input) input.value = '';
          searchQuery = '';
          updateHeroEstimate();
          renderFacilityList();
          refreshMapMarkers();
        });
      }
      return;
    }

    const win = getSelectedWindowHours();

    listEl.innerHTML = items.map(function (facility) {
      const m = getFacilityMetrics(facility);
      const isSelected = facility.id === activeFacilityId;
      const address = currentLang === 'az' ? facility.addressAz : facility.addressEn;
      const gmapsUrl = getGoogleMapsUrl(facility.lat, facility.lng);
      const wazeUrl = getWazeUrl(facility.lat, facility.lng);
      const tripEst = (win.hours * m.liveRate).toFixed(2);

      const rateBadge = m.surge.isSurge
        ? '<span class="px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900 border border-amber-300">' + t('surgeTag') + ' +' + m.surge.boostPct + '%</span>'
        : '<span class="px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-50 text-[#0066CC]">' + t('standardTag') + '</span>';

      return (
        '<article data-facility-id="' + facility.id + '" class="facility-card cursor-pointer rounded-2xl p-4 sm:p-5 bg-white border transition-all ' +
        (isSelected ? 'border-[#0066CC] ring-2 ring-[#0066CC]/15 shadow-md' : 'border-slate-200 hover:border-slate-300 shadow-sm') +
        '">' +
          '<div class="flex items-start justify-between gap-3 mb-2.5">' +
            '<div>' +
              '<h3 class="text-base font-extrabold text-[#0F172A]">' + facility.name + '</h3>' +
              '<p class="text-xs text-slate-500 mt-0.5">' + address + ' · ' + facility.distanceKm.toFixed(1) + ' km</p>' +
            '</div>' +
            '<span class="shrink-0 px-2.5 py-1 rounded-xl text-xs font-extrabold ' +
            (m.availableSpots < 40 ? 'bg-amber-50 text-amber-800 border border-amber-200' : 'bg-emerald-50 text-emerald-700 border border-emerald-200') +
            '">' + m.availableSpots + ' ' + t('spotsOpen') + '</span>' +
          '</div>' +

          '<div class="flex flex-wrap items-center justify-between gap-2 py-2.5 px-3 rounded-xl bg-[#F4F7FA] mb-3">' +
            '<div class="flex flex-wrap items-center gap-2.5 text-xs">' +
              '<div><span class="text-slate-500 font-semibold">' + t('baseLabel') + ':</span> <span class="font-bold text-slate-700">' + facility.baseRate.toFixed(2) + ' AZN</span></div>' +
              '<div class="text-slate-300">|</div>' +
              '<div><span class="text-slate-500 font-semibold">' + t('liveLabel') + ':</span> <span class="font-extrabold text-[#0066CC] text-sm">' + m.liveRate.toFixed(2) + ' AZN/hr</span></div>' +
              '<div class="text-slate-300">|</div>' +
              '<div><span class="text-slate-500 font-semibold">' + t('tripEstLabel') + ':</span> <span class="font-extrabold text-[#0F172A]">' + tripEst + ' AZN</span></div>' +
            '</div>' +
            rateBadge +
          '</div>' +

          '<div class="flex flex-wrap items-center gap-2">' +
            '<button type="button" data-book-id="' + facility.id + '" class="book-facility-btn flex-1 min-w-[115px] h-10 rounded-xl bg-[#FACC15] hover:bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold transition-colors cursor-pointer">' +
              t('btnBookNow') +
            '</button>' +
            '<a href="' + gmapsUrl + '" target="_blank" rel="noopener noreferrer" class="nav-ext-link h-10 px-3 rounded-xl bg-[#0066CC] hover:bg-[#1D4ED8] text-white text-xs font-bold inline-flex items-center justify-center transition-colors">' +
              'Google Maps' +
            '</a>' +
            '<a href="' + wazeUrl + '" target="_blank" rel="noopener noreferrer" class="nav-ext-link h-10 px-3 rounded-xl bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 text-[#0F172A] text-xs font-bold inline-flex items-center justify-center transition-colors">' +
              'Waze' +
            '</a>' +
          '</div>' +
        '</article>'
      );
    }).join('');

    listEl.querySelectorAll('.facility-card').forEach(function (card) {
      card.addEventListener('click', function (e) {
        if (e.target.closest('button') || e.target.closest('a')) return;
        const id = card.getAttribute('data-facility-id');
        focusFacilityOnMap(id);
      });
    });

    listEl.querySelectorAll('.book-facility-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const id = btn.getAttribute('data-book-id');
        openBookingModal(id);
      });
    });
  }

  function buildPopupHtml(facility) {
    const m = getFacilityMetrics(facility);
    const gmapsUrl = getGoogleMapsUrl(facility.lat, facility.lng);
    const wazeUrl = getWazeUrl(facility.lat, facility.lng);
    return (
      '<div class="font-sans">' +
        '<div class="text-sm font-extrabold text-[#0F172A] mb-0.5">' + facility.name + '</div>' +
        '<div class="text-xs font-semibold text-emerald-700 mb-2">' + m.availableSpots + ' ' + t('spotsOpen') + ' · ' + m.liveRate.toFixed(2) + ' AZN/hr</div>' +
        '<div class="flex flex-col gap-1.5">' +
          '<button type="button" onclick="window.parkTapBook(\'' + facility.id + '\')" class="w-full py-2 rounded-lg bg-[#FACC15] hover:bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold cursor-pointer">' +
            t('btnBookNow') +
          '</button>' +
          '<div class="grid grid-cols-2 gap-1.5">' +
            '<a href="' + gmapsUrl + '" target="_blank" rel="noopener noreferrer" class="py-1.5 rounded-lg bg-[#0066CC] text-white text-[11px] font-bold text-center no-underline">Google Maps</a>' +
            '<a href="' + wazeUrl + '" target="_blank" rel="noopener noreferrer" class="py-1.5 rounded-lg bg-[#F4F7FA] border border-slate-200 text-[#0F172A] text-[11px] font-bold text-center no-underline">Waze</a>' +
          '</div>' +
        '</div>' +
      '</div>'
    );
  }

  function initMap() {
    if (typeof L === 'undefined') return;
    const mapContainer = document.getElementById('baku-map');
    if (!mapContainer) return;

    mapInstance = L.map('baku-map', {
      center: BAKU_CENTER,
      zoom: 12.5,
      zoomSnap: 0.5,
      scrollWheelZoom: false
    });

    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; OpenStreetMap &copy; CARTO',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(mapInstance);

    facilities.forEach(function (facility) {
      const marker = L.marker([facility.lat, facility.lng], {
        icon: createMarkerIcon(facility)
      }).addTo(mapInstance);

      marker.bindPopup(buildPopupHtml(facility));
      marker.on('click', function () {
        activeFacilityId = facility.id;
        renderFacilityList();
        refreshMapMarkers();
      });
      markersById[facility.id] = marker;
    });
  }

  function createMarkerIcon(facility) {
    const m = getFacilityMetrics(facility);
    const isActive = facility.id === activeFacilityId;
    const classes = ['parktap-pin'];
    if (isActive) classes.push('is-active');
    if (m.surge.isSurge) classes.push('is-surge');

    return L.divIcon({
      className: '',
      html: '<div class="' + classes.join(' ') + '"><span class="parktap-pin-badge">P</span><span>' + m.liveRate.toFixed(2) + ' AZN</span></div>',
      iconSize: [100, 30],
      iconAnchor: [0, 0]
    });
  }

  function refreshMapMarkers() {
    if (!mapInstance || typeof L === 'undefined') return;
    const filteredIds = new Set(getFilteredFacilities().map(function (f) { return f.id; }));
    facilities.forEach(function (facility) {
      const marker = markersById[facility.id];
      if (!marker) return;
      marker.setIcon(createMarkerIcon(facility));
      marker.setPopupContent(buildPopupHtml(facility));
      marker.setOpacity(filteredIds.has(facility.id) ? 1 : 0.35);
    });
  }

  function focusFacilityOnMap(facilityId) {
    activeFacilityId = facilityId;
    const heroSelect = document.getElementById('hero-center-select');
    if (heroSelect) {
      heroSelect.value = facilityId;
      updateHeroEstimate();
    }
    renderFacilityList();
    refreshMapMarkers();
    const facility = findFacility(facilityId);
    if (mapInstance && markersById[facilityId]) {
      mapInstance.flyTo([facility.lat, facility.lng], 15, { duration: 0.65 });
      markersById[facilityId].openPopup();
    }
  }

  function renderRevenueChart(facility, occupancyPct) {
    const container = document.getElementById('revenue-chart-container');
    if (!container) return;

    const hours = ['08', '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '19', '20'];
    const profileWeights = [0.45, 0.78, 0.96, 1.0, 0.94, 0.88, 0.92, 0.95, 0.98, 1.0, 0.85, 0.62, 0.42];
    const surge = getSurgeInfo(occupancyPct);
    const extraPerHour = (facility.extraRevenueAzn || 0) / hours.length;

    const staticValues = [];
    const dynamicValues = [];

    profileWeights.forEach(function (w) {
      const hourOcc = Math.min(100, Math.round(occupancyPct * w));
      const parkedCars = (facility.totalSpots * hourOcc) / 100;
      const staticRev = parkedCars * facility.baseRate * 0.42;
      const hourSurge = hourOcc > 75 || occupancyPct > 75 ? surge.multiplier : 1;
      const dynRev = staticRev * hourSurge + extraPerHour;
      staticValues.push(staticRev);
      dynamicValues.push(dynRev);
    });

    const maxVal = Math.max.apply(null, dynamicValues.concat([100]));
    const width = 620;
    const height = 210;
    const padLeft = 36;
    const padRight = 14;
    const padTop = 18;
    const padBottom = 28;
    const chartW = width - padLeft - padRight;
    const chartH = height - padTop - padBottom;
    const groupW = chartW / hours.length;
    const barW = Math.max(8, groupW * 0.34);

    let svg = '<svg viewBox="0 0 ' + width + ' ' + height + '" class="w-full h-full" preserveAspectRatio="none">';

    for (let g = 0; g <= 3; g++) {
      const y = padTop + (chartH * g) / 3;
      const labelVal = Math.round(maxVal * (1 - g / 3));
      svg += '<line x1="' + padLeft + '" y1="' + y + '" x2="' + (width - padRight) + '" y2="' + y + '" stroke="#E2E8F0" stroke-dasharray="3 3" stroke-width="1" />';
      svg += '<text x="' + (padLeft - 6) + '" y="' + (y + 3) + '" text-anchor="end" font-size="9" font-weight="600" fill="#64748B">' + labelVal + '</text>';
    }

    hours.forEach(function (hr, idx) {
      const xCenter = padLeft + idx * groupW + groupW / 2;
      const sH = Math.max(4, (staticValues[idx] / maxVal) * chartH);
      const dH = Math.max(4, (dynamicValues[idx] / maxVal) * chartH);
      const sY = padTop + chartH - sH;
      const dY = padTop + chartH - dH;
      const dynFill = surge.isSurge ? '#F59E0B' : '#0066CC';

      svg += '<rect x="' + (xCenter - barW - 1) + '" y="' + sY + '" width="' + barW + '" height="' + sH + '" rx="3" fill="#CBD5E1" />';
      svg += '<rect x="' + (xCenter + 1) + '" y="' + dY + '" width="' + barW + '" height="' + dH + '" rx="3" fill="' + dynFill + '" />';
      svg += '<text x="' + xCenter + '" y="' + (height - 8) + '" text-anchor="middle" font-size="9.5" font-weight="700" fill="#475569">' + hr + ':00</text>';
    });

    svg += '</svg>';
    container.innerHTML = svg;
  }

  function renderGateLedger() {
    const tbody = document.getElementById('gate-ledger-body');
    if (!tbody) return;

    tbody.innerHTML = ledgerEntries.slice(0, 6).map(function (row) {
      return (
        '<tr>' +
          '<td class="py-2.5 text-[#0F172A] font-extrabold">' + row.plate + '</td>' +
          '<td class="py-2.5 text-slate-500">' + row.gate + '</td>' +
          '<td class="py-2.5"><span class="px-2 py-0.5 rounded-md bg-blue-50 text-[#0066CC] text-[11px] font-bold">' + row.method + '</span></td>' +
          '<td class="py-2.5 text-right font-extrabold text-emerald-600">' + Number(row.amount).toFixed(2) + '</td>' +
        '</tr>'
      );
    }).join('');
  }

  function updateB2BDashboard() {
    const facility = findFacility(b2bFacilityId);
    const sliderEl = document.getElementById('occupancy-slider');
    if (!sliderEl) return;

    const occ = Number(sliderEl.value);
    facility.occupancyPct = occ;
    const metrics = getFacilityMetrics(facility);
    const surge = metrics.surge;

    const staticDaily = Math.round(metrics.occupiedSpots * facility.baseRate * 7.2);
    const dynamicDaily = Math.round(staticDaily * surge.multiplier + (facility.extraRevenueAzn || 0));

    const pillEl = document.getElementById('slider-value-pill');
    const badgeEl = document.getElementById('dynamic-status-badge');
    const revEl = document.getElementById('kpi-daily-revenue');
    const revDeltaEl = document.getElementById('kpi-rev-delta');
    const revSubEl = document.getElementById('kpi-rev-sub');
    const occValEl = document.getElementById('kpi-occupancy-val');
    const occBaysEl = document.getElementById('kpi-occupied-bays');
    const occBarEl = document.getElementById('kpi-occupancy-bar');
    const rateEl = document.getElementById('kpi-hourly-rate');
    const rateSubEl = document.getElementById('kpi-rate-sub');
    const surgePillEl = document.getElementById('kpi-surge-pill');
    const chartDotEl = document.getElementById('chart-dynamic-dot');

    if (pillEl) pillEl.textContent = occ + '%';

    if (surge.isSurge) {
      sliderEl.classList.add('surge-active');
      if (badgeEl) {
        badgeEl.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-amber-100 text-amber-900 border border-amber-300';
        badgeEl.textContent = t('surgeBadgeActive').replace('{pct}', String(surge.boostPct));
      }
      if (occBarEl) occBarEl.className = 'h-full rounded-full bg-[#F59E0B] transition-all duration-200';
      if (surgePillEl) {
        surgePillEl.className = 'px-2 py-0.5 rounded-full text-[11px] font-extrabold bg-amber-100 text-amber-900';
        surgePillEl.textContent = t('surgeRatePill').replace('{pct}', String(surge.boostPct));
      }
      if (chartDotEl) chartDotEl.className = 'w-3 h-3 rounded bg-[#F59E0B] inline-block';
      if (revDeltaEl) {
        revDeltaEl.className = 'text-xs font-extrabold text-[#F59E0B]';
        revDeltaEl.textContent = '+' + surge.boostPct + '%';
      }
    } else {
      sliderEl.classList.remove('surge-active');
      if (badgeEl) {
        badgeEl.className = 'inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-50 text-[#0066CC] border border-blue-200';
        badgeEl.textContent = t('standardBadgeActive');
      }
      if (occBarEl) occBarEl.className = 'h-full rounded-full bg-[#0066CC] transition-all duration-200';
      if (surgePillEl) {
        surgePillEl.className = 'px-2 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-[#0066CC]';
        surgePillEl.textContent = t('baseRatePill');
      }
      if (chartDotEl) chartDotEl.className = 'w-3 h-3 rounded bg-[#0066CC] inline-block';
      if (revDeltaEl) {
        revDeltaEl.className = 'text-xs font-bold text-emerald-600';
        revDeltaEl.textContent = facility.extraRevenueAzn > 0 ? '+Live' : '+0%';
      }
    }

    if (revEl) revEl.textContent = dynamicDaily.toLocaleString('en-US') + ' AZN';
    if (revSubEl) revSubEl.textContent = t('staticBaselinePrefix') + ' ' + staticDaily.toLocaleString('en-US') + ' AZN';
    if (occValEl) occValEl.textContent = metrics.effectiveOccPct + '%';
    if (occBaysEl) occBaysEl.textContent = metrics.occupiedSpots + ' / ' + facility.totalSpots;
    if (occBarEl) occBarEl.style.width = metrics.effectiveOccPct + '%';
    if (rateEl) rateEl.textContent = metrics.liveRate.toFixed(2) + ' AZN/hr';
    if (rateSubEl) rateSubEl.textContent = t('baseTariffPrefix') + ' ' + facility.baseRate.toFixed(2) + ' AZN/hr';

    savePersistedState();
    renderRevenueChart(facility, metrics.effectiveOccPct);
    renderFacilityList();
    refreshMapMarkers();
    updateHeroEstimate();
  }

  function buildQrSvg(seedStr) {
    const size = 9;
    let hash = 7;
    for (let i = 0; i < seedStr.length; i++) {
      hash = (hash * 31 + seedStr.charCodeAt(i)) % 99991;
    }
    let cells = '';
    for (let r = 0; r < size; r++) {
      for (let c = 0; c < size; c++) {
        const isFinder = (r < 3 && c < 3) || (r < 3 && c >= size - 3) || (r >= size - 3 && c < 3);
        const bit = isFinder || ((hash + r * 17 + c * 29) % 3 !== 0);
        if (bit) {
          cells += '<rect x="' + (c * 10) + '" y="' + (r * 10) + '" width="8.5" height="8.5" rx="1.5" fill="#0F172A" />';
        }
      }
    }
    return '<svg viewBox="0 0 90 90" class="w-full h-full">' + cells + '</svg>';
  }

  function formatCountdown(totalSecs) {
    const safeSecs = Math.max(0, totalSecs);
    const hrs = Math.floor(safeSecs / 3600);
    const mins = Math.floor((safeSecs % 3600) / 60);
    const secs = safeSecs % 60;
    return [hrs, mins, secs].map(function (v) {
      return String(v).padStart(2, '0');
    }).join(':');
  }

  function updateCountdownDisplays() {
    if (!activePass) return;
    const remSecs = Math.max(0, Math.floor((activePass.expiresAtMs - Date.now()) / 1000));
    const formatted = formatCountdown(remSecs);
    const modalCountdownEl = document.getElementById('pass-countdown');
    const drawerCountdownEl = document.getElementById('drawer-pass-countdown');
    if (modalCountdownEl) modalCountdownEl.textContent = formatted;
    if (drawerCountdownEl) drawerCountdownEl.textContent = formatted;
  }

  function ensureCountdownRunning() {
    if (countdownInterval) clearInterval(countdownInterval);
    if (!activePass) return;
    updateCountdownDisplays();
    countdownInterval = setInterval(function () {
      if (!activePass) {
        clearInterval(countdownInterval);
        return;
      }
      updateCountdownDisplays();
    }, 1000);
  }

  function syncActivePassBadge() {
    const navBtn = document.getElementById('my-pass-nav-btn');
    const mobileBtn = document.getElementById('mobile-pass-btn');
    const navDot = document.getElementById('my-pass-nav-dot');

    if (activePass || bookingHistory.length > 0) {
      if (navBtn) {
        navBtn.classList.remove('hidden');
        navBtn.classList.add('inline-flex');
        if (activePass) {
          navBtn.className = 'inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 text-xs font-extrabold transition-all cursor-pointer';
          if (navDot) navDot.className = 'w-2 h-2 rounded-full bg-emerald-500 barrier-pulse';
        } else {
          navBtn.className = 'inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[#F4F7FA] hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-bold transition-all cursor-pointer';
          if (navDot) navDot.className = 'w-2 h-2 rounded-full bg-slate-400';
        }
      }
      if (mobileBtn) {
        mobileBtn.classList.remove('hidden');
      }
    } else {
      if (navBtn) {
        navBtn.classList.add('hidden');
        navBtn.classList.remove('inline-flex');
      }
      if (mobileBtn) {
        mobileBtn.classList.add('hidden');
      }
    }
  }

  function renderActivePassInModal() {
    if (!activePass) return;
    const fac = findFacility(activePass.facilityId);
    document.getElementById('modal-tower-subtitle').textContent = activePass.facilityName;
    document.getElementById('barrier-status-text').textContent = activePass.gateIsOpen ? t('barrierOpen') : t('barrierClosed');
    document.getElementById('pass-id-value').textContent = activePass.passId;
    document.getElementById('pass-plate-value').textContent = activePass.plate;
    document.getElementById('pass-paid-value').textContent = Number(activePass.totalAzn).toFixed(2) + ' AZN';
    document.getElementById('qr-svg-container').innerHTML = buildQrSvg(activePass.passId + activePass.plate);
    document.getElementById('pass-gmaps-link').href = getGoogleMapsUrl(fac.lat, fac.lng);
    document.getElementById('pass-waze-link').href = getWazeUrl(fac.lat, fac.lng);

    document.getElementById('booking-step-checkout').classList.add('hidden');
    document.getElementById('booking-step-pass').classList.remove('hidden');
    ensureCountdownRunning();
  }

  function openBookingModal(facilityId) {
    const modal = document.getElementById('booking-modal');
    if (!modal) return;

    const id = facilityId || (document.getElementById('hero-center-select') ? document.getElementById('hero-center-select').value : 'port-baku');
    const facility = findFacility(id);
    const metrics = getFacilityMetrics(facility);
    const win = getSelectedWindowHours();
    const totalAzn = Number((win.hours * metrics.liveRate).toFixed(2));

    pendingBooking = {
      facility: facility,
      metrics: metrics,
      checkin: win.checkin,
      checkout: win.checkout,
      hours: win.hours,
      totalAzn: totalAzn
    };

    document.getElementById('modal-tower-subtitle').textContent = facility.name;
    document.getElementById('modal-time-window').textContent = win.checkin + ' – ' + win.checkout + ' (' + win.hours.toFixed(1) + ' ' + t('hrsLabel') + ')';
    document.getElementById('modal-hourly-rate').textContent = metrics.liveRate.toFixed(2) + ' AZN/hr';
    document.getElementById('modal-total-azn').textContent = totalAzn.toFixed(2) + ' AZN';
    document.getElementById('modal-surge-note').textContent = metrics.surge.isSurge
      ? t('surgeNoteApplied').replace('{pct}', String(metrics.surge.boostPct))
      : t('standardNoteApplied');

    document.getElementById('booking-step-checkout').classList.remove('hidden');
    document.getElementById('booking-step-pass').classList.add('hidden');
    modal.classList.remove('hidden');
  }

  window.parkTapBook = openBookingModal;

  function confirmCashlessPayment() {
    if (!pendingBooking) return;
    const plateInput = document.getElementById('modal-plate-input');
    const plate = ((plateInput && plateInput.value) || '99-PT-707').trim().toUpperCase();
    const passId = 'PT-BKU-' + Math.floor(1000 + Math.random() * 9000);
    const fac = findFacility(pendingBooking.facility.id);

    if (activePass) {
      const prevFac = findFacility(activePass.facilityId);
      prevFac.bookedDelta = Math.max(0, (prevFac.bookedDelta || 1) - 1);
      const prevHist = bookingHistory.find(function (b) { return b.passId === activePass.passId; });
      if (prevHist) prevHist.status = 'completed';
    }

    fac.bookedDelta = (fac.bookedDelta || 0) + 1;
    fac.extraRevenueAzn = Number(((fac.extraRevenueAzn || 0) + pendingBooking.totalAzn).toFixed(2));

    activePass = {
      passId: passId,
      facilityId: fac.id,
      facilityName: fac.name,
      plate: plate,
      checkin: pendingBooking.checkin,
      checkout: pendingBooking.checkout,
      hours: pendingBooking.hours,
      hourlyRate: pendingBooking.metrics.liveRate,
      totalAzn: pendingBooking.totalAzn,
      expiresAtMs: Date.now() + Math.round(pendingBooking.hours * 3600 * 1000),
      gateIsOpen: true
    };

    bookingHistory.unshift({
      passId: passId,
      facilityId: fac.id,
      facilityName: fac.name,
      plate: plate,
      hours: pendingBooking.hours,
      totalAzn: pendingBooking.totalAzn,
      status: 'active',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });

    ledgerEntries.unshift({
      plate: plate,
      gate: 'Gate A1',
      method: '1-Tap QR',
      amount: pendingBooking.totalAzn,
      facilityId: fac.id
    });

    b2bFacilityId = fac.id;
    const b2bSelect = document.getElementById('b2b-tower-select');
    const occSlider = document.getElementById('occupancy-slider');
    if (b2bSelect) b2bSelect.value = fac.id;
    if (occSlider) occSlider.value = String(fac.occupancyPct);

    savePersistedState();
    renderGateLedger();
    updateB2BDashboard();
    syncActivePassBadge();
    renderPassesDrawer();
    renderActivePassInModal();
  }

  function extendActivePass() {
    if (!activePass) return;
    const fac = findFacility(activePass.facilityId);
    const addAzn = Number(activePass.hourlyRate || getFacilityMetrics(fac).liveRate);

    activePass.hours = Number((activePass.hours + 1).toFixed(1));
    activePass.totalAzn = Number((activePass.totalAzn + addAzn).toFixed(2));
    activePass.expiresAtMs = Math.max(Date.now(), activePass.expiresAtMs) + 3600 * 1000;

    fac.extraRevenueAzn = Number(((fac.extraRevenueAzn || 0) + addAzn).toFixed(2));

    const histItem = bookingHistory.find(function (b) { return b.passId === activePass.passId; });
    if (histItem) {
      histItem.hours = activePass.hours;
      histItem.totalAzn = activePass.totalAzn;
    }

    ledgerEntries.unshift({
      plate: activePass.plate,
      gate: 'Extend +1h',
      method: '1-Tap QR',
      amount: addAzn,
      facilityId: fac.id
    });

    savePersistedState();
    renderGateLedger();
    updateB2BDashboard();
    renderPassesDrawer();
    if (!document.getElementById('booking-modal').classList.contains('hidden')) {
      renderActivePassInModal();
    }
    ensureCountdownRunning();
    showToast(
      t('toastExtendedTitle'),
      t('toastExtendedSub').replace('{id}', activePass.passId)
    );
  }

  function endActiveParking() {
    if (!activePass) return;
    const fac = findFacility(activePass.facilityId);
    fac.bookedDelta = Math.max(0, (fac.bookedDelta || 1) - 1);

    const endedTowerName = activePass.facilityName;
    const histItem = bookingHistory.find(function (b) { return b.passId === activePass.passId; });
    if (histItem) {
      histItem.status = 'completed';
    }

    activePass = null;
    if (countdownInterval) clearInterval(countdownInterval);

    savePersistedState();
    syncActivePassBadge();
    updateB2BDashboard();
    renderPassesDrawer();
    document.getElementById('booking-modal').classList.add('hidden');
    showToast(
      t('toastEndedTitle'),
      t('toastEndedSub').replace('{tower}', endedTowerName)
    );
  }

  function renderPassesDrawer() {
    const body = document.getElementById('passes-drawer-body');
    if (!body) return;

    let html = '';

    if (activePass) {
      const fac = findFacility(activePass.facilityId);
      const remSecs = Math.max(0, Math.floor((activePass.expiresAtMs - Date.now()) / 1000));
      html +=
        '<div class="rounded-2xl border-2 border-emerald-300 bg-emerald-50/40 p-4 space-y-3">' +
          '<div class="flex items-center justify-between">' +
            '<span class="text-xs font-extrabold uppercase tracking-wider text-emerald-700">' + t('drawerActiveHeading') + '</span>' +
            '<span class="px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 text-[11px] font-bold">' + t('statusActive') + '</span>' +
          '</div>' +
          '<div class="flex items-center gap-3.5 bg-white rounded-xl p-3 border border-slate-200">' +
            '<div class="w-16 h-16 shrink-0">' + buildQrSvg(activePass.passId + activePass.plate) + '</div>' +
            '<div class="min-w-0 flex-1">' +
              '<div class="text-sm font-extrabold text-[#0F172A] truncate">' + activePass.facilityName + '</div>' +
              '<div class="text-xs font-bold text-[#0066CC]">' + activePass.passId + ' · ' + activePass.plate + '</div>' +
              '<div class="text-xs font-semibold text-slate-600 mt-1">' + Number(activePass.totalAzn).toFixed(2) + ' AZN · <span id="drawer-pass-countdown" class="font-extrabold text-[#0F172A]">' + formatCountdown(remSecs) + '</span></div>' +
            '</div>' +
          '</div>' +
          '<div class="grid grid-cols-2 gap-2">' +
            '<button type="button" id="drawer-extend-btn" class="h-9 rounded-xl bg-[#FACC15] hover:bg-[#F59E0B] text-[#0F172A] text-xs font-extrabold cursor-pointer">' + t('btnExtendHour') + '</button>' +
            '<button type="button" id="drawer-end-btn" class="h-9 rounded-xl bg-rose-50 hover:bg-rose-100 border border-rose-200 text-rose-700 text-xs font-extrabold cursor-pointer">' + t('btnEndParking') + '</button>' +
          '</div>' +
          '<div class="grid grid-cols-3 gap-2">' +
            '<button type="button" id="drawer-open-qr-btn" class="h-9 rounded-xl bg-white border border-slate-200 hover:bg-slate-50 text-[#0F172A] text-xs font-bold cursor-pointer">' + t('drawerOpenModalBtn') + '</button>' +
            '<a href="' + getGoogleMapsUrl(fac.lat, fac.lng) + '" target="_blank" rel="noopener noreferrer" class="h-9 rounded-xl bg-[#0066CC] text-white text-xs font-bold flex items-center justify-center">' + t('btnGoogleMaps') + '</a>' +
            '<a href="' + getWazeUrl(fac.lat, fac.lng) + '" target="_blank" rel="noopener noreferrer" class="h-9 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-xs font-bold flex items-center justify-center">' + t('btnWaze') + '</a>' +
          '</div>' +
        '</div>';
    } else {
      html +=
        '<div class="rounded-2xl bg-[#F4F7FA] border border-slate-200 p-4 text-xs font-medium text-slate-600 leading-relaxed">' +
          t('drawerNoActive') +
        '</div>';
    }

    if (bookingHistory.length > 0) {
      html += '<div><h4 class="text-xs font-extrabold uppercase tracking-wider text-slate-500 mb-2.5">' + t('drawerHistoryHeading') + '</h4><div class="space-y-2">';
      html += bookingHistory.slice(0, 8).map(function (item) {
        const isAct = item.status === 'active';
        return (
          '<div class="rounded-xl border border-slate-200 bg-white p-3 flex items-center justify-between gap-3">' +
            '<div class="min-w-0">' +
              '<div class="text-xs font-extrabold text-[#0F172A] truncate">' + item.facilityName + '</div>' +
              '<div class="text-[11px] font-semibold text-slate-500">' + item.passId + ' · ' + item.plate + ' · ' + item.hours + ' ' + t('hrsLabel') + '</div>' +
            '</div>' +
            '<div class="text-right shrink-0">' +
              '<div class="text-xs font-extrabold text-[#0066CC]">' + Number(item.totalAzn).toFixed(2) + ' AZN</div>' +
              '<span class="inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ' + (isAct ? 'bg-emerald-100 text-emerald-700' : 'bg-slate-100 text-slate-600') + '">' + (isAct ? t('statusActive') : t('statusCompleted')) + '</span>' +
            '</div>' +
          '</div>'
        );
      }).join('');
      html += '</div></div>';
    }

    body.innerHTML = html;

    const extBtn = document.getElementById('drawer-extend-btn');
    const endBtn = document.getElementById('drawer-end-btn');
    const openQrBtn = document.getElementById('drawer-open-qr-btn');
    if (extBtn) extBtn.addEventListener('click', extendActivePass);
    if (endBtn) endBtn.addEventListener('click', endActiveParking);
    if (openQrBtn) {
      openQrBtn.addEventListener('click', function () {
        document.getElementById('passes-drawer').classList.add('hidden');
        document.getElementById('booking-modal').classList.remove('hidden');
        renderActivePassInModal();
      });
    }
  }

  function openPassesDrawer() {
    renderPassesDrawer();
    const drawer = document.getElementById('passes-drawer');
    if (drawer) drawer.classList.remove('hidden');
  }

  function applyLanguage(lang) {
    currentLang = lang === 'az' ? 'az' : 'en';
    document.documentElement.lang = currentLang;

    const enBtn = document.getElementById('lang-en');
    const azBtn = document.getElementById('lang-az');
    if (enBtn && azBtn) {
      if (currentLang === 'en') {
        enBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all bg-[#0066CC] text-white shadow-sm';
        azBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all text-slate-600 hover:text-[#0F172A]';
      } else {
        azBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all bg-[#0066CC] text-white shadow-sm';
        enBtn.className = 'px-2.5 py-1 text-xs font-bold rounded-lg transition-all text-slate-600 hover:text-[#0F172A]';
      }
    }

    const searchInput = document.getElementById('hero-search-input');
    if (searchInput) searchInput.placeholder = t('searchPlaceholder');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      const key = el.getAttribute('data-i18n');
      if (translations[currentLang][key]) {
        el.textContent = translations[currentLang][key];
      }
    });

    updateHeroEstimate();
    renderFacilityList();
    refreshMapMarkers();
    updateB2BDashboard();
    renderPassesDrawer();
    if (activePass) {
      const barrierTextEl = document.getElementById('barrier-status-text');
      if (barrierTextEl) {
        barrierTextEl.textContent = activePass.gateIsOpen ? t('barrierOpen') : t('barrierClosed');
      }
    }
  }

  function bindEvents() {
    const langEnBtn = document.getElementById('lang-en');
    const langAzBtn = document.getElementById('lang-az');
    if (langEnBtn) langEnBtn.addEventListener('click', function () { applyLanguage('en'); });
    if (langAzBtn) langAzBtn.addEventListener('click', function () { applyLanguage('az'); });

    const mobileBtn = document.getElementById('mobile-menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    if (mobileBtn && mobileMenu) {
      mobileBtn.addEventListener('click', function () {
        mobileMenu.classList.toggle('hidden');
      });
      mobileMenu.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
          mobileMenu.classList.add('hidden');
        });
      });
    }

    const launchBtn = document.getElementById('launch-mvp-btn');
    const mobileLaunchBtn = document.getElementById('mobile-launch-btn');
    function handleLaunchMvp() {
      const mapSection = document.getElementById('live-map');
      if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth' });
      openBookingModal(activeFacilityId);
    }
    if (launchBtn) launchBtn.addEventListener('click', handleLaunchMvp);
    if (mobileLaunchBtn) mobileLaunchBtn.addEventListener('click', handleLaunchMvp);

    const myPassNavBtn = document.getElementById('my-pass-nav-btn');
    const mobilePassBtn = document.getElementById('mobile-pass-btn');
    if (myPassNavBtn) myPassNavBtn.addEventListener('click', openPassesDrawer);
    if (mobilePassBtn) {
      mobilePassBtn.addEventListener('click', function () {
        if (mobileMenu) mobileMenu.classList.add('hidden');
        openPassesDrawer();
      });
    }

    const passesDrawer = document.getElementById('passes-drawer');
    const closeDrawerBtn = document.getElementById('close-passes-drawer');
    if (closeDrawerBtn && passesDrawer) {
      closeDrawerBtn.addEventListener('click', function () {
        passesDrawer.classList.add('hidden');
      });
      passesDrawer.addEventListener('click', function (e) {
        if (e.target === passesDrawer) passesDrawer.classList.add('hidden');
      });
    }

    const searchInput = document.getElementById('hero-search-input');
    const clearSearchBtn = document.getElementById('clear-search-btn');
    const heroSelect = document.getElementById('hero-center-select');
    const heroIn = document.getElementById('hero-checkin');
    const heroOut = document.getElementById('hero-checkout');
    const heroForm = document.getElementById('hero-booking-form');

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        searchQuery = searchInput.value;
        const matches = getFilteredFacilities();
        if (matches.length > 0 && heroSelect) {
          const stillMatches = matches.some(function (f) { return f.id === heroSelect.value; });
          if (!stillMatches) {
            heroSelect.value = matches[0].id;
            activeFacilityId = matches[0].id;
          }
        }
        updateHeroEstimate();
        renderFacilityList();
        refreshMapMarkers();
      });
    }

    if (clearSearchBtn && searchInput) {
      clearSearchBtn.addEventListener('click', function () {
        searchInput.value = '';
        searchQuery = '';
        updateHeroEstimate();
        renderFacilityList();
        refreshMapMarkers();
      });
    }

    if (heroSelect) {
      heroSelect.addEventListener('change', function () {
        activeFacilityId = heroSelect.value;
        updateHeroEstimate();
        renderFacilityList();
        refreshMapMarkers();
      });
    }

    function handleTimeChange() {
      updateHeroEstimate();
      renderFacilityList();
    }
    if (heroIn) heroIn.addEventListener('change', handleTimeChange);
    if (heroOut) heroOut.addEventListener('change', handleTimeChange);

    if (heroForm) {
      heroForm.addEventListener('submit', function (e) {
        e.preventDefault();
        openBookingModal(heroSelect ? heroSelect.value : 'port-baku');
      });
    }

    document.querySelectorAll('.sort-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentSort = btn.getAttribute('data-sort') || 'all';
        document.querySelectorAll('.sort-btn').forEach(function (b) {
          b.className = 'sort-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-[#F4F7FA] text-slate-700 hover:bg-slate-200/70 transition-all';
        });
        btn.className = 'sort-btn px-3.5 py-2 rounded-xl text-xs font-bold bg-[#0066CC] text-white transition-all';
        renderFacilityList();
      });
    });

    const recenterBtn = document.getElementById('recenter-map-btn');
    if (recenterBtn) {
      recenterBtn.addEventListener('click', function () {
        if (!mapInstance) return;
        mapInstance.setView(BAKU_CENTER, 12.5);
      });
    }

    const b2bSelect = document.getElementById('b2b-tower-select');
    const occSlider = document.getElementById('occupancy-slider');
    if (b2bSelect && occSlider) {
      b2bSelect.addEventListener('change', function () {
        b2bFacilityId = b2bSelect.value;
        const fac = findFacility(b2bFacilityId);
        occSlider.value = String(fac.occupancyPct);
        updateB2BDashboard();
      });
      occSlider.addEventListener('input', updateB2BDashboard);
    }

    document.querySelectorAll('.preset-occ').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const val = btn.getAttribute('data-occ');
        if (occSlider && val) {
          occSlider.value = val;
          updateB2BDashboard();
        }
      });
    });

    const closeBookingBtn = document.getElementById('close-booking-modal');
    const bookingModal = document.getElementById('booking-modal');
    if (closeBookingBtn && bookingModal) {
      closeBookingBtn.addEventListener('click', function () {
        bookingModal.classList.add('hidden');
      });
      bookingModal.addEventListener('click', function (e) {
        if (e.target === bookingModal) bookingModal.classList.add('hidden');
      });
    }

    const payBtn = document.getElementById('confirm-cashless-pay-btn');
    if (payBtn) payBtn.addEventListener('click', confirmCashlessPayment);

    const toggleBarrierBtn = document.getElementById('toggle-barrier-btn');
    if (toggleBarrierBtn) {
      toggleBarrierBtn.addEventListener('click', function () {
        if (!activePass) return;
        activePass.gateIsOpen = !activePass.gateIsOpen;
        savePersistedState();
        const statusEl = document.getElementById('barrier-status-text');
        if (statusEl) {
          statusEl.textContent = activePass.gateIsOpen ? t('barrierOpen') : t('barrierClosed');
        }
      });
    }

    const modalExtendBtn = document.getElementById('modal-extend-pass-btn');
    const modalEndBtn = document.getElementById('modal-end-pass-btn');
    if (modalExtendBtn) modalExtendBtn.addEventListener('click', extendActivePass);
    if (modalEndBtn) modalEndBtn.addEventListener('click', endActiveParking);

    document.querySelectorAll('.select-plan-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const chosenPlan = btn.getAttribute('data-plan');
        const planSelect = document.getElementById('onboard-plan');
        if (planSelect && chosenPlan) {
          planSelect.value = chosenPlan;
        }
        const formSection = document.getElementById('contact-onboarding');
        if (formSection) formSection.scrollIntoView({ behavior: 'smooth' });
      });
    });

    const pilotForm = document.getElementById('pilot-onboarding-form');
    const pilotConfirm = document.getElementById('pilot-confirmation');
    const confirmSummary = document.getElementById('confirm-summary');
    const confirmRefBadge = document.getElementById('confirm-ref-badge');
    const resetPilotBtn = document.getElementById('reset-pilot-btn');

    if (pilotForm && pilotConfirm && confirmSummary) {
      pilotForm.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('onboard-name').value.trim();
        const company = document.getElementById('onboard-company').value.trim();
        const email = document.getElementById('onboard-email').value.trim();
        const phone = document.getElementById('onboard-phone').value.trim();
        const plan = document.getElementById('onboard-plan').value;
        const bays = Number(document.getElementById('onboard-bays').value || 0);
        const notes = document.getElementById('onboard-notes').value.trim();
        const refNumber = 'PT-PLT-' + Math.floor(100000 + Math.random() * 900000);

        pilotLeads.unshift({
          refNumber: refNumber,
          name: name,
          company: company,
          email: email,
          phone: phone,
          plan: plan,
          bays: bays,
          notes: notes,
          submittedAt: new Date().toISOString()
        });
        savePersistedState();

        if (confirmRefBadge) {
          confirmRefBadge.textContent = 'REF: ' + refNumber;
        }
        confirmSummary.textContent = currentLang === 'az'
          ? name + ' (' + company + ') üçün "' + plan + '" sorğusu ' + refNumber + ' nömrəsi ilə qeydə alındı. Bakı komandamız 24 saat ərzində əlaqə saxlayacaq.'
          : 'Thank you, ' + name + '. Your "' + plan + '" request for ' + company + ' is saved under ' + refNumber + '. Our Baku onboarding team will reach out within 24 hours.';

        pilotForm.reset();
        pilotForm.classList.add('hidden');
        pilotConfirm.classList.remove('hidden');
      });
    }

    if (resetPilotBtn && pilotForm && pilotConfirm) {
      resetPilotBtn.addEventListener('click', function () {
        pilotForm.reset();
        pilotConfirm.classList.add('hidden');
        pilotForm.classList.remove('hidden');
      });
    }

    const openTariffBtn = document.getElementById('open-tariff-modal-btn');
    const closeTariffBtn = document.getElementById('close-tariff-modal');
    const tariffModal = document.getElementById('tariff-modal');
    if (openTariffBtn && tariffModal) {
      openTariffBtn.addEventListener('click', function () {
        tariffModal.classList.remove('hidden');
      });
    }
    if (closeTariffBtn && tariffModal) {
      closeTariffBtn.addEventListener('click', function () {
        tariffModal.classList.add('hidden');
      });
      tariffModal.addEventListener('click', function (e) {
        if (e.target === tariffModal) tariffModal.classList.add('hidden');
      });
    }

    document.querySelectorAll('.coming-soon-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        const label = currentLang === 'az'
          ? (btn.getAttribute('data-feature-az') || btn.textContent.trim())
          : (btn.getAttribute('data-feature-en') || btn.textContent.trim());
        triggerComingSoon(label);
      });
    });

    const closeToastBtn = document.getElementById('close-toast-btn');
    const toastEl = document.getElementById('parktap-toast');
    if (closeToastBtn && toastEl) {
      closeToastBtn.addEventListener('click', function () {
        toastEl.classList.add('hidden');
      });
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    loadPersistedState();

    const initialFacility = findFacility(b2bFacilityId);
    const slider = document.getElementById('occupancy-slider');
    if (slider) slider.value = String(initialFacility.occupancyPct);

    bindEvents();
    initMap();
    renderGateLedger();
    syncActivePassBadge();
    if (activePass) {
      ensureCountdownRunning();
    }
    applyLanguage(currentLang);
  });
})();
