(() => {
  'use strict';

  const STORAGE_KEYS = {
    city: 'dronevejr_city',
    setup: 'dronevejr_setup',
    recent: 'dronevejr_recent',
    alerts: 'dronevejr_alerts',
  };

  const DEFAULT_CITY = {
    name: 'København',
    admin1: 'Region Hovedstaden',
    country: 'Danmark',
    lat: 55.6761,
    lon: 12.5683,
    isGps: false,
  };

  const POPULAR_CITIES = [
    DEFAULT_CITY,
    { name: 'Aarhus', admin1: 'Region Midtjylland', country: 'Danmark', lat: 56.1567, lon: 10.2108 },
    { name: 'Odense', admin1: 'Region Syddanmark', country: 'Danmark', lat: 55.4038, lon: 10.4024 },
    { name: 'Aalborg', admin1: 'Region Nordjylland', country: 'Danmark', lat: 57.0488, lon: 9.9217 },
    { name: 'Esbjerg', admin1: 'Region Syddanmark', country: 'Danmark', lat: 55.4667, lon: 8.45 },
  ];

  const DRONE_PRESETS = {
    'dji-neo': { id: 'dji-neo', brand: 'DJI', name: 'DJI Neo', weightGrams: 135, maxSpecMs: 8.0, hasPropGuards: true, isFpv: false, hasGps: true },
    'dji-flip': { id: 'dji-flip', brand: 'DJI', name: 'DJI Flip', weightGrams: 249, maxSpecMs: 10.7, hasPropGuards: true, isFpv: false, hasGps: true },
    'dji-mini2': { id: 'dji-mini2', brand: 'DJI', name: 'DJI Mini 2 / SE / 4K', weightGrams: 246, maxSpecMs: 10.7, hasPropGuards: false, isFpv: false, hasGps: true },
    'dji-mini4': { id: 'dji-mini4', brand: 'DJI', name: 'DJI Mini 3 / 4 Pro', weightGrams: 249, maxSpecMs: 10.7, hasPropGuards: false, isFpv: false, hasGps: true },
    'dji-avata2': { id: 'dji-avata2', brand: 'DJI', name: 'DJI Avata 2', weightGrams: 377, maxSpecMs: 10.7, hasPropGuards: true, isFpv: false, hasGps: true },
    'dji-air3': { id: 'dji-air3', brand: 'DJI', name: 'DJI Air 3 / 3S', weightGrams: 720, maxSpecMs: 12.0, hasPropGuards: false, isFpv: false, hasGps: true },
    'dji-mavic3': { id: 'dji-mavic3', brand: 'DJI', name: 'DJI Mavic 3 / 3 Pro', weightGrams: 958, maxSpecMs: 12.0, hasPropGuards: false, isFpv: false, hasGps: true },
    'dji-matrice': { id: 'dji-matrice', brand: 'DJI', name: 'DJI Matrice 30 / 350', weightGrams: 3770, maxSpecMs: 12.0, hasPropGuards: false, isFpv: false, hasGps: true },
    'denver-dcw3520': { id: 'denver-dcw3520', brand: 'Denver', name: 'Denver DCW-3520', weightGrams: 167, maxSpecMs: 6.0, hasPropGuards: false, isFpv: false, hasGps: false, maxRangeM: 90, isEstimatedSpec: true },
    'denver-dro': { id: 'denver-dro', brand: 'Denver', name: 'Denver DRO-170 / 171', weightGrams: 125, maxSpecMs: 4.5, hasPropGuards: true, isFpv: false, hasGps: false, maxRangeM: 50, isEstimatedSpec: true },
    'denver-dch': { id: 'denver-dch', brand: 'Denver', name: 'Denver DCH-340 / 350', weightGrams: 150, maxSpecMs: 5.0, hasPropGuards: true, isFpv: false, hasGps: false, maxRangeM: 80, isEstimatedSpec: true },
    'denver-dcw': { id: 'denver-dcw', brand: 'Denver', name: 'Denver DCW-360 / 380', weightGrams: 180, maxSpecMs: 5.5, hasPropGuards: true, isFpv: false, hasGps: false, maxRangeM: 80, isEstimatedSpec: true },
    'denver-dcg3572': { id: 'denver-dcg3572', brand: 'Denver', name: 'Denver DCG-3572 (GPS)', weightGrams: 400, maxSpecMs: 8.5, hasPropGuards: false, isFpv: false, hasGps: true, isEstimatedSpec: true },
    'autel-nano': { id: 'autel-nano', brand: 'Autel Robotics', name: 'Autel EVO Nano / Nano+', weightGrams: 249, maxSpecMs: 10.7, hasPropGuards: false, isFpv: false, hasGps: true },
    'autel-lite': { id: 'autel-lite', brand: 'Autel Robotics', name: 'Autel EVO Lite / Lite+', weightGrams: 835, maxSpecMs: 12.0, hasPropGuards: false, isFpv: false, hasGps: true },
    'hoverair-x1': { id: 'hoverair-x1', brand: 'HOVERAir', name: 'HOVERAir X1 / PRO', weightGrams: 150, maxSpecMs: 8.5, hasPropGuards: true, isFpv: false, hasGps: false, maxRangeM: 100 },
    'potensic-atom': { id: 'potensic-atom', brand: 'Potensic', name: 'Potensic ATOM', weightGrams: 249, maxSpecMs: 10.7, hasPropGuards: false, isFpv: false, hasGps: true },
    'parrot-anafi': { id: 'parrot-anafi', brand: 'Parrot', name: 'Parrot Anafi Ai', weightGrams: 898, maxSpecMs: 14.0, hasPropGuards: false, isFpv: false, hasGps: true },
    'fpv-whoop': { id: 'fpv-whoop', brand: 'FPV', name: 'Tinywhoop / 2–3" Cinewhoop', weightGrams: 150, maxSpecMs: 7.5, hasPropGuards: true, isFpv: true, hasGps: false },
    'fpv-5inch': { id: 'fpv-5inch', brand: 'FPV', name: '5" Freestyle FPV', weightGrams: 650, maxSpecMs: 15.0, hasPropGuards: false, isFpv: true, hasGps: false },
  };

  const DEFAULT_SETUP = {
    presetId: 'denver-dcw3520',
    customName: '',
    weightGrams: 167,
    maxSpecMs: null,
    hasPropGuards: false,
    altitudeM: 30,
  };

  const LEVEL_RANK = { good: 0, caution: 1, bad: 2 };
  const LEVEL_LABELS = {
    good: 'Godt dronevejr',
    caution: 'Flyv med omtanke',
    bad: 'Ikke dronevejr',
  };
  const LEVEL_BADGES = {
    good: 'Klar til takeoff',
    caution: 'Begrænset vindue',
    bad: 'Bliv på jorden',
  };

  const WMO_INFO = {
    0: { label: 'Klart vejr', icon: 'sun' },
    1: { label: 'Mest klart', icon: 'partly' },
    2: { label: 'Delvist skyet', icon: 'partly' },
    3: { label: 'Overskyet', icon: 'cloud' },
    45: { label: 'Tåge', icon: 'fog' },
    48: { label: 'Rimtåge', icon: 'fog' },
    51: { label: 'Let finregn', icon: 'drizzle' },
    53: { label: 'Finregn', icon: 'drizzle' },
    55: { label: 'Tæt finregn', icon: 'rain' },
    56: { label: 'Let isslag', icon: 'sleet' },
    57: { label: 'Kraftigt isslag', icon: 'sleet' },
    61: { label: 'Let regn', icon: 'rain' },
    63: { label: 'Regn', icon: 'rain' },
    65: { label: 'Kraftig regn', icon: 'rain' },
    66: { label: 'Let underkølet regn', icon: 'sleet' },
    67: { label: 'Underkølet regn', icon: 'sleet' },
    71: { label: 'Let sne', icon: 'snow' },
    73: { label: 'Snefald', icon: 'snow' },
    75: { label: 'Kraftig sne', icon: 'snow' },
    77: { label: 'Snekorn', icon: 'snow' },
    80: { label: 'Lette byger', icon: 'rain' },
    81: { label: 'Regnbyger', icon: 'rain' },
    82: { label: 'Kraftige byger', icon: 'rain' },
    85: { label: 'Lette snebyger', icon: 'snow' },
    86: { label: 'Kraftige snebyger', icon: 'snow' },
    95: { label: 'Tordenvejr', icon: 'thunder' },
    96: { label: 'Torden og hagl', icon: 'thunder' },
    99: { label: 'Kraftigt tordenvejr', icon: 'thunder' },
  };

  const SEVERE_CODES = new Set([55, 57, 63, 65, 66, 67, 75, 82, 86, 95, 96, 99]);
  const PRECIP_CODES = new Set([51, 53, 56, 61, 71, 73, 77, 80, 81, 85]);
  const THUNDER_CODES = new Set([95, 96, 99]);
  const FREEZING_RAIN_CODES = new Set([56, 57, 66, 67]);

  const COMPASS_DA = ['N', 'NØ', 'Ø', 'SØ', 'S', 'SV', 'V', 'NV'];

  const daNumber1 = new Intl.NumberFormat('da-DK', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const daNumber0 = new Intl.NumberFormat('da-DK', { maximumFractionDigits: 0 });

  const state = {
    city: loadSavedCity() || DEFAULT_CITY,
    setup: loadSavedSetup(),
    alerts: loadSavedAlerts(),
    recentCities: loadRecentCities(),
    weatherData: null,
    kpData: null,
    hourlyEvaluations: [],
    bestWindow: null,
    currentEval: null,
    selectedHourIdx: 0,
    swRegistration: null,
    alertTimer: null,
    fetchAbortController: null,
    searchDebounceTimer: null,
    searchAbortController: null,
  };

  const els = {
    lastUpdated: document.getElementById('last-updated'),
    refreshBtn: document.getElementById('refresh-btn'),
    citySearch: document.getElementById('city-search'),
    clearSearchBtn: document.getElementById('clear-search-btn'),
    searchResults: document.getElementById('search-results'),
    gpsBtn: document.getElementById('gps-btn'),
    cityChips: document.getElementById('city-chips'),
    dronePreset: document.getElementById('drone-preset'),
    droneSpecSummary: document.getElementById('drone-spec-summary'),
    customDroneFields: document.getElementById('custom-drone-fields'),
    customDroneName: document.getElementById('custom-drone-name'),
    customWeight: document.getElementById('custom-weight'),
    customMaxWind: document.getElementById('custom-max-wind'),
    weightChips: document.getElementById('weight-chips'),
    customPropguards: document.getElementById('custom-propguards'),
    altitudeSlider: document.getElementById('altitude-slider'),
    altitudeReadout: document.getElementById('altitude-readout'),
    altitudeChips: document.getElementById('altitude-chips'),
    noticeBanner: document.getElementById('notice-banner'),
    heroCard: document.getElementById('hero-card'),
    heroBadgeText: document.getElementById('hero-badge-text'),
    heroProfileTag: document.getElementById('hero-profile-tag'),
    heroTitle: document.getElementById('hero-title'),
    heroCity: document.getElementById('hero-city'),
    heroRegion: document.getElementById('hero-region'),
    heroWeatherIcon: document.getElementById('hero-weather-icon'),
    heroTemp: document.getElementById('hero-temp'),
    heroWeatherLabel: document.getElementById('hero-weather-label'),
    heroSubtitle: document.getElementById('hero-subtitle'),
    reasonList: document.getElementById('reason-list'),
    bestWindowPill: document.getElementById('best-window-pill'),
    hourlyStrip: document.getElementById('hourly-strip'),
    hourDetailCard: document.getElementById('hour-detail-card'),
    metricsCityTime: document.getElementById('metrics-city-time'),
    metricsGrid: document.getElementById('metrics-grid'),
    setupSection: document.getElementById('setup-section'),
    alertStatusPill: document.getElementById('alert-status-pill'),
    icsReminderBtn: document.getElementById('ics-reminder-btn'),
    icsReminderLabel: document.getElementById('ics-reminder-label'),
    alertThreshold: document.getElementById('alert-threshold'),
    notifyToggleBtn: document.getElementById('notify-toggle-btn'),
    notifyTestBtn: document.getElementById('notify-test-btn'),
    alertIosHint: document.getElementById('alert-ios-hint'),
  };

  // --- Formatting & math helpers ---

  function clamp(val, min, max) {
    return Math.min(max, Math.max(min, val));
  }

  function round1(val) {
    return Math.round(val * 10) / 10;
  }

  function getEuClassLabel(weightGrams) {
    if (weightGrams < 250) return 'C0';
    if (weightGrams < 900) return 'C1';
    if (weightGrams < 4000) return 'C2';
    return 'C3/C4';
  }

  function estimateMaxSpecFromWeight(weightGrams, hasPropGuards) {
    let base;
    if (weightGrams < 100) base = 5.5;
    else if (weightGrams < 180) base = 7.5;
    else if (weightGrams <= 255) base = 10.0;
    else if (weightGrams < 600) base = 10.7;
    else if (weightGrams <= 1500) base = 12.0;
    else base = 12.5;
    return hasPropGuards ? base * 0.85 : base;
  }

  function getActiveDroneConfig() {
    const s = state.setup;
    if (s.presetId !== 'custom' && DRONE_PRESETS[s.presetId]) {
      return { ...DRONE_PRESETS[s.presetId], isCustom: false, isManualMax: true };
    }
    const weightGrams = clamp(Number.isFinite(Number(s.weightGrams)) && Number(s.weightGrams) > 0 ? Number(s.weightGrams) : 249, 20, 25000);
    const hasPropGuards = Boolean(s.hasPropGuards);
    const manualMax = Number(s.maxSpecMs);
    const isManualMax = s.maxSpecMs !== null && s.maxSpecMs !== '' && Number.isFinite(manualMax) && manualMax > 0;
    const rawSpec = isManualMax ? manualMax : estimateMaxSpecFromWeight(weightGrams, hasPropGuards);
    const maxSpecMs = clamp(rawSpec, 4.5, 18.0);
    const customLabel = (s.customName || '').trim();
    return {
      id: 'custom',
      brand: 'Egen',
      name: customLabel || `Egen drone (${fmt0(weightGrams)} g)`,
      weightGrams,
      maxSpecMs,
      hasPropGuards,
      isFpv: false,
      isCustom: true,
      isManualMax,
    };
  }

  function deriveDroneLimits(cfg) {
    const specMax = clamp(cfg.maxSpecMs, 4.5, 18.0);
    const hasGps = cfg.hasGps !== false;
    const isNonGpsNonFpv = !hasGps && !cfg.isFpv;

    const windMax = round1(specMax * (cfg.isFpv ? 0.80 : isNonGpsNonFpv ? 0.65 : 0.68));
    const windWarn = round1(specMax * (cfg.isFpv ? 0.62 : isNonGpsNonFpv ? 0.48 : 0.52));
    const gustMax = round1(specMax * (
      isNonGpsNonFpv
        ? (cfg.hasPropGuards ? 0.80 : 0.88)
        : (cfg.hasPropGuards ? 0.85 : 0.92)
    ));
    const gustWarn = round1(specMax * (
      isNonGpsNonFpv
        ? (cfg.hasPropGuards ? 0.65 : 0.72)
        : (cfg.hasPropGuards ? 0.70 : 0.76)
    ));

    let spreadWarn;
    let spreadBad;
    if (isNonGpsNonFpv) {
      spreadWarn = 3.0;
      spreadBad = 5.0;
    } else if (cfg.weightGrams <= 260 || cfg.hasPropGuards) {
      spreadWarn = 4.0;
      spreadBad = 6.5;
    } else if (cfg.weightGrams <= 1000 && !cfg.isFpv) {
      spreadWarn = 5.0;
      spreadBad = 8.0;
    } else {
      spreadWarn = 6.0;
      spreadBad = 9.5;
    }

    return {
      label: cfg.name,
      euClass: getEuClassLabel(cfg.weightGrams),
      weightGrams: cfg.weightGrams,
      hasPropGuards: cfg.hasPropGuards,
      isFpv: cfg.isFpv,
      hasGps,
      maxRangeM: Number.isFinite(cfg.maxRangeM) ? cfg.maxRangeM : null,
      specMax: round1(specMax),
      windWarn,
      windMax,
      gustWarn,
      gustMax,
      spreadWarn,
      spreadBad,
    };
  }

  function estimateWindAtAltitude(snap, altitudeM) {
    const h = clamp(Number.isFinite(Number(altitudeM)) ? Number(altitudeM) : 50, 10, 120);
    const wind10 = Number.isFinite(snap.wind10) ? snap.wind10 : 0;
    const gust10 = Number.isFinite(snap.gust10) ? snap.gust10 : wind10;

    let windAtAlt;
    if (h <= 10) {
      windAtAlt = wind10;
    } else if (h <= 80) {
      if (Number.isFinite(snap.wind80)) {
        windAtAlt = wind10 + (Math.log(h / 10) / Math.log(80 / 10)) * (snap.wind80 - wind10);
      } else {
        windAtAlt = wind10 * Math.pow(h / 10, 0.16);
      }
    } else if (Number.isFinite(snap.wind80) && Number.isFinite(snap.wind120)) {
      windAtAlt = snap.wind80 + (Math.log(h / 80) / Math.log(120 / 80)) * (snap.wind120 - snap.wind80);
    } else if (Number.isFinite(snap.wind80)) {
      windAtAlt = snap.wind80 * Math.pow(h / 80, 0.16);
    } else {
      windAtAlt = wind10 * Math.pow(h / 10, 0.16);
    }
    windAtAlt = Math.max(0, windAtAlt);

    const excess10 = Math.max(0, gust10 - wind10);
    const decay = Math.max(0.65, 1 - 0.0025 * (h - 10));
    const gustAtAlt = Math.max(windAtAlt, windAtAlt + excess10 * decay);

    return {
      altitudeM: h,
      wind10,
      gust10,
      windAtAlt,
      gustAtAlt,
      effectiveWind: Math.max(wind10, windAtAlt),
      effectiveGust: Math.max(gust10, gustAtAlt),
      gustSpread: excess10,
    };
  }

  function fmt1(val) {
    return Number.isFinite(val) ? daNumber1.format(val) : '—';
  }

  function fmt0(val) {
    return Number.isFinite(val) ? daNumber0.format(val) : '—';
  }

  function fmtMs(val) {
    return Number.isFinite(val) ? `${fmt1(val)} m/s` : '—';
  }

  function fmtVisibility(meters) {
    if (!Number.isFinite(meters)) return '—';
    if (meters >= 1000) return `${fmt1(meters / 1000)} km`;
    return `${fmt0(meters)} m`;
  }

  function compassFromDeg(deg) {
    if (!Number.isFinite(deg)) return '—';
    const idx = Math.round(((deg % 360) + 360) % 360 / 45) % 8;
    return COMPASS_DA[idx];
  }

  function extractHourPart(isoStr) {
    if (typeof isoStr !== 'string' || isoStr.length < 16) return '—';
    return isoStr.slice(11, 16);
  }

  function extractDatePart(isoStr) {
    if (typeof isoStr !== 'string' || isoStr.length < 10) return '';
    return isoStr.slice(0, 10);
  }

  function extractHourKey(isoStr) {
    if (typeof isoStr !== 'string' || isoStr.length < 13) return '';
    return isoStr.slice(0, 13);
  }

  function getWmoInfo(code) {
    return WMO_INFO[code] || { label: 'Skiftende vejr', icon: 'cloud' };
  }

  function weatherSvg(iconType, isDay = 1) {
    const stroke = 'currentColor';
    switch (iconType) {
      case 'sun':
        if (isDay === 0) {
          return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
        }
        return `<svg viewBox="0 0 24 24" fill="none" stroke="#fbbf24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`;
      case 'partly':
        if (isDay === 0) {
          return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M13 4a5 5 0 0 0 5.5 6.8"/><path d="M7.5 19h9a4 4 0 0 0 .5-7.97A5.5 5.5 0 0 0 6.2 12.5 3.5 3.5 0 0 0 7.5 19z"/></svg>`;
        }
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="9" cy="8" r="3" stroke="#fbbf24"/><path d="M9 2v1M3 8h1M4.8 3.8l.7.7M13.2 3.8l-.7.7" stroke="#fbbf24"/><path d="M8 19h9a4 4 0 0 0 .4-7.98A5.5 5.5 0 0 0 7.2 12.5 3.5 3.5 0 0 0 8 19z"/></svg>`;
      case 'cloud':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 19h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 10.6 3.5 3.5 0 0 0 6.5 19z"/></svg>`;
      case 'fog':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6 12h12a3.5 3.5 0 0 0 .4-6.97A5 5 0 0 0 8.5 6.5 3 3 0 0 0 6 12z"/><line x1="4" y1="15.5" x2="20" y2="15.5"/><line x1="6" y1="19" x2="18" y2="19"/></svg>`;
      case 'drizzle':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6.5 15h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 7.8 3.2 3.2 0 0 0 6.5 15z"/><path d="M9 18l-1 2M13 18l-1 2M17 18l-1 2" stroke="#38bdf8"/></svg>`;
      case 'rain':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6.5 14h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 6.8 3.2 3.2 0 0 0 6.5 14z"/><path d="M8.5 17l-1.5 4M12.5 17l-1.5 4M16.5 17l-1.5 4" stroke="#38bdf8"/></svg>`;
      case 'sleet':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6.5 14h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 6.8 3.2 3.2 0 0 0 6.5 14z"/><path d="M8.5 17l-1 3.5M16.5 17l-1 3.5" stroke="#38bdf8"/><circle cx="12.5" cy="19" r="1" fill="#e2e8f0" stroke="none"/></svg>`;
      case 'snow':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M6.5 14h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 6.8 3.2 3.2 0 0 0 6.5 14z"/><circle cx="9" cy="18.5" r="1.2" fill="#e2e8f0" stroke="none"/><circle cx="13" cy="20" r="1.2" fill="#e2e8f0" stroke="none"/><circle cx="16.5" cy="18" r="1.2" fill="#e2e8f0" stroke="none"/></svg>`;
      case 'thunder':
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 14h11a3.5 3.5 0 0 0 .5-6.96A5 5 0 0 0 8.2 6.8 3.2 3.2 0 0 0 6.5 14z"/><polygon points="13 13 9 18 12.2 18 11 22 15.5 16.5 12.3 16.5 13 13" fill="#fbbf24" stroke="#fbbf24"/></svg>`;
      default:
        return `<svg viewBox="0 0 24 24" fill="none" stroke="${stroke}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6.5 19h11a4 4 0 0 0 .6-7.95A5.5 5.5 0 0 0 7.4 10.6 3.5 3.5 0 0 0 6.5 19z"/></svg>`;
    }
  }

  function maxLevel(a, b) {
    return LEVEL_RANK[b] > LEVEL_RANK[a] ? b : a;
  }

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined) el.textContent = text;
    return el;
  }

  // --- Storage ---

  function loadSavedCity() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.city);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed.name === 'string' && Number.isFinite(parsed.lat) && Number.isFinite(parsed.lon)) {
        return parsed;
      }
    } catch {
      // Ignore storage errors
    }
    return null;
  }

  function saveCity(city) {
    try {
      localStorage.setItem(STORAGE_KEYS.city, JSON.stringify(city));
    } catch {
      // Ignore storage errors
    }
  }

  function loadSavedSetup() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.setup);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          const presetId = parsed.presetId === 'custom' || DRONE_PRESETS[parsed.presetId]
            ? parsed.presetId
            : DEFAULT_SETUP.presetId;
          const weightNum = Number(parsed.weightGrams);
          const maxNum = parsed.maxSpecMs === null || parsed.maxSpecMs === '' ? null : Number(parsed.maxSpecMs);
          const altNum = Number(parsed.altitudeM);
          return {
            presetId,
            customName: typeof parsed.customName === 'string' ? parsed.customName.slice(0, 40) : '',
            weightGrams: Number.isFinite(weightNum) && weightNum >= 20 ? clamp(weightNum, 20, 25000) : DEFAULT_SETUP.weightGrams,
            maxSpecMs: Number.isFinite(maxNum) && maxNum >= 4 && maxNum <= 20 ? maxNum : null,
            hasPropGuards: Boolean(parsed.hasPropGuards),
            altitudeM: Number.isFinite(altNum) ? clamp(Math.round(altNum / 5) * 5, 10, 120) : DEFAULT_SETUP.altitudeM,
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return { ...DEFAULT_SETUP };
  }

  function loadSavedAlerts() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.alerts);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === 'object') {
          return {
            enabled: Boolean(parsed.enabled),
            minLevel: parsed.minLevel === 'caution' ? 'caution' : 'good',
            lastNotifiedKey: typeof parsed.lastNotifiedKey === 'string' ? parsed.lastNotifiedKey : '',
          };
        }
      }
    } catch {
      // Ignore storage errors
    }
    return { enabled: false, minLevel: 'good', lastNotifiedKey: '' };
  }

  function saveAlerts() {
    try {
      localStorage.setItem(STORAGE_KEYS.alerts, JSON.stringify(state.alerts));
    } catch {
      // Ignore storage errors
    }
  }

  function isIosDevice() {
    const ua = navigator.userAgent || '';
    return /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  }

  function isStandalonePwa() {
    return window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone === true;
  }

  function saveSetup() {
    try {
      localStorage.setItem(STORAGE_KEYS.setup, JSON.stringify(state.setup));
    } catch {
      // Ignore storage errors
    }
  }

  function loadRecentCities() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.recent);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter((c) => c && typeof c.name === 'string' && Number.isFinite(c.lat) && Number.isFinite(c.lon)).slice(0, 6);
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  }

  function addRecentCity(city) {
    const key = `${city.name.toLowerCase()}|${city.lat.toFixed(2)}|${city.lon.toFixed(2)}`;
    const next = [city, ...state.recentCities.filter((c) => `${c.name.toLowerCase()}|${c.lat.toFixed(2)}|${c.lon.toFixed(2)}` !== key)].slice(0, 6);
    state.recentCities = next;
    try {
      localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  }

  // --- Notices ---

  function showNotice(message, type = 'info') {
    if (!message) {
      els.noticeBanner.hidden = true;
      els.noticeBanner.textContent = '';
      els.noticeBanner.className = 'notice-banner';
      return;
    }
    els.noticeBanner.textContent = message;
    els.noticeBanner.className = `notice-banner${type === 'info' ? '' : ` ${type}`}`;
    els.noticeBanner.hidden = false;
  }

  // --- Weather & Kp APIs ---

  async function fetchWithTimeout(url, options = {}, timeoutMs = 8000) {
    const controller = new AbortController();
    const externalSignal = options.signal;
    const onExternalAbort = () => controller.abort();
    if (externalSignal) {
      if (externalSignal.aborted) {
        controller.abort();
      } else {
        externalSignal.addEventListener('abort', onExternalAbort, { once: true });
      }
    }
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      return await fetch(url, { ...options, signal: controller.signal });
    } finally {
      clearTimeout(timer);
      if (externalSignal) externalSignal.removeEventListener('abort', onExternalAbort);
    }
  }

  async function fetchForecast(lat, lon, signal) {
    const url = new URL('https://api.open-meteo.com/v1/forecast');
    url.searchParams.set('latitude', lat.toFixed(4));
    url.searchParams.set('longitude', lon.toFixed(4));
    url.searchParams.set(
      'current',
      'temperature_2m,apparent_temperature,precipitation,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m,wind_gusts_10m,is_day'
    );
    url.searchParams.set(
      'hourly',
      'temperature_2m,precipitation_probability,precipitation,weather_code,wind_speed_10m,wind_gusts_10m,wind_speed_80m,wind_speed_120m,visibility,cloud_cover,is_day'
    );
    url.searchParams.set('daily', 'sunrise,sunset');
    url.searchParams.set('wind_speed_unit', 'ms');
    url.searchParams.set('timezone', 'auto');
    url.searchParams.set('forecast_days', '2');

    const res = await fetchWithTimeout(url.toString(), { signal }, 10000);
    if (!res.ok) throw new Error(`Vejr-API svarede med HTTP ${res.status}`);
    return res.json();
  }

  async function fetchKpIndex() {
    const res = await fetchWithTimeout('https://services.swpc.noaa.gov/products/noaa-planetary-k-index.json', {}, 5000);
    if (!res.ok) throw new Error(`Kp-API HTTP ${res.status}`);
    const data = await res.json();
    if (!Array.isArray(data) || data.length === 0) return null;

    for (let i = data.length - 1; i >= 0; i--) {
      const entry = data[i];
      if (entry && typeof entry === 'object' && !Array.isArray(entry)) {
        const kp = Number(entry.Kp);
        if (Number.isFinite(kp)) {
          return { kp, timeTag: entry.time_tag || '' };
        }
      } else if (Array.isArray(entry) && i > 0) {
        const kp = Number(entry[1]);
        if (Number.isFinite(kp)) {
          return { kp, timeTag: String(entry[0] || '') };
        }
      }
    }
    return null;
  }

  async function searchCities(query, signal) {
    const url = new URL('https://geocoding-api.open-meteo.com/v1/search');
    url.searchParams.set('name', query);
    url.searchParams.set('count', '6');
    url.searchParams.set('language', 'da');
    url.searchParams.set('format', 'json');

    const res = await fetchWithTimeout(url.toString(), { signal }, 7000);
    if (!res.ok) throw new Error(`Geocoding HTTP ${res.status}`);
    const data = await res.json();
    return Array.isArray(data.results) ? data.results : [];
  }

  async function reverseGeocode(lat, lon) {
    const url = new URL('https://api.bigdatacloud.net/data/reverse-geocode-client');
    url.searchParams.set('latitude', lat.toFixed(4));
    url.searchParams.set('longitude', lon.toFixed(4));
    url.searchParams.set('localityLanguage', 'da');

    const res = await fetchWithTimeout(url.toString(), {}, 6000);
    if (!res.ok) throw new Error(`Reverse geocode HTTP ${res.status}`);
    const d = await res.json();
    const name = d.city || d.locality || d.principalSubdivision || `${fmt1(lat)}, ${fmt1(lon)}`;
    return {
      name,
      admin1: d.principalSubdivision && d.principalSubdivision !== name ? d.principalSubdivision : '',
      country: d.countryName || '',
      lat,
      lon,
      isGps: true,
    };
  }

  // --- Time Alignment ---

  function findCurrentHourIndex(data) {
    const times = data?.hourly?.time || [];
    if (!times.length) return 0;
    const currentTime = data?.current?.time || '';
    const targetKey = extractHourKey(currentTime);
    if (!targetKey) return 0;

    const exactIdx = times.findIndex((t) => extractHourKey(t) === targetKey);
    if (exactIdx !== -1) return exactIdx;

    const nextIdx = times.findIndex((t) => extractHourKey(t) >= targetKey);
    return nextIdx !== -1 ? nextIdx : 0;
  }

  function extractSnapshotFromHour(data, idx) {
    const h = data.hourly;
    return {
      time: h.time[idx],
      temperature: h.temperature_2m?.[idx],
      apparentTemperature: null,
      precipitation: h.precipitation?.[idx] ?? 0,
      precipProb: h.precipitation_probability?.[idx] ?? null,
      weatherCode: h.weather_code?.[idx] ?? 0,
      cloudCover: h.cloud_cover?.[idx] ?? null,
      wind10: h.wind_speed_10m?.[idx] ?? 0,
      windDir: null,
      gust10: h.wind_gusts_10m?.[idx] ?? 0,
      wind80: h.wind_speed_80m?.[idx] ?? null,
      wind120: h.wind_speed_120m?.[idx] ?? null,
      visibility: h.visibility?.[idx] ?? null,
      isDay: h.is_day?.[idx] ?? 1,
    };
  }

  function extractCurrentSnapshot(data) {
    const c = data.current;
    const hIdx = findCurrentHourIndex(data);
    const h = data.hourly;
    return {
      time: c.time,
      temperature: c.temperature_2m,
      apparentTemperature: c.apparent_temperature,
      precipitation: c.precipitation ?? 0,
      precipProb: h?.precipitation_probability?.[hIdx] ?? null,
      weatherCode: c.weather_code ?? 0,
      cloudCover: c.cloud_cover ?? h?.cloud_cover?.[hIdx] ?? null,
      wind10: c.wind_speed_10m ?? 0,
      windDir: c.wind_direction_10m ?? null,
      gust10: c.wind_gusts_10m ?? 0,
      wind80: h?.wind_speed_80m?.[hIdx] ?? null,
      wind120: h?.wind_speed_120m?.[hIdx] ?? null,
      visibility: h?.visibility?.[hIdx] ?? null,
      isDay: c.is_day ?? h?.is_day?.[hIdx] ?? 1,
      hourIndex: hIdx,
    };
  }

  // --- Evaluation Engine ---

  function evaluateSnapshot(snap, limits, altitudeM, kpIndex = null) {
    let level = 'good';
    const reasons = [];
    const altWind = estimateWindAtAltitude(snap, altitudeM);
    const h = altWind.altitudeM;

    const metricLevels = {
      wind: 'good',
      gust: 'good',
      highWind: 'good',
      precip: 'good',
      visibility: 'good',
      temp: 'good',
      kp: kpIndex === null ? 'unknown' : 'good',
      daylight: 'good',
    };

    const addReason = (lvl, text) => {
      reasons.push({ level: lvl, text });
      level = maxLevel(level, lvl);
    };

    // Precipitation & severe weather codes
    const precip = Number.isFinite(snap.precipitation) ? snap.precipitation : 0;
    const prob = Number.isFinite(snap.precipProb) ? snap.precipProb : null;
    const code = snap.weatherCode;

    if (THUNDER_CODES.has(code)) {
      metricLevels.precip = 'bad';
      addReason('bad', 'Tordenvejr – absolut flyveforbud');
    } else if (FREEZING_RAIN_CODES.has(code)) {
      metricLevels.precip = 'bad';
      addReason('bad', 'Underkølet regn / risiko for is på propeller');
    } else if (precip >= 0.4 || SEVERE_CODES.has(code)) {
      metricLevels.precip = 'bad';
      addReason('bad', `Nedbør (${fmt1(precip)} mm/t – ${getWmoInfo(code).label.toLowerCase()})`);
    } else if (precip >= 0.1 || PRECIP_CODES.has(code)) {
      metricLevels.precip = 'caution';
      addReason('caution', `Let nedbør (${getWmoInfo(code).label.toLowerCase()})`);
    } else if (prob !== null && prob >= 45) {
      metricLevels.precip = 'caution';
      addReason('caution', `Høj risiko for regn (${fmt0(prob)} %)`);
    }

    // Mean wind at chosen altitude (plus ground safety floor)
    const isAltWindHigher = h > 10 && altWind.windAtAlt >= altWind.wind10;
    const windLabelPrefix = isAltWindHigher ? `i ${h} m` : 'ved jorden (10 m)';
    if (altWind.effectiveWind >= limits.windMax) {
      metricLevels.wind = 'bad';
      addReason('bad', `For kraftig vind ${windLabelPrefix} (${fmtMs(altWind.effectiveWind)})`);
    } else if (altWind.effectiveWind >= limits.windWarn) {
      metricLevels.wind = 'caution';
      addReason('caution', `Frisk vind ${windLabelPrefix} (${fmtMs(altWind.effectiveWind)})`);
    }

    // Gusts at chosen altitude (plus ground safety floor)
    const isAltGustHigher = h > 10 && altWind.gustAtAlt > altWind.gust10;
    if (altWind.effectiveGust >= limits.gustMax) {
      metricLevels.gust = 'bad';
      if (isAltGustHigher) {
        addReason('bad', `Kraftige vindstød i ${h} m (est. ${fmtMs(altWind.gustAtAlt)})`);
      } else {
        addReason('bad', `Kraftige vindstød i 10 m (${fmtMs(altWind.gust10)})`);
      }
    } else if (altWind.effectiveGust >= limits.gustWarn) {
      metricLevels.gust = 'caution';
      if (isAltGustHigher) {
        addReason('caution', `Urolige vindstød i ${h} m (est. ${fmtMs(altWind.gustAtAlt)})`);
      } else {
        addReason('caution', `Urolige vindstød i 10 m (${fmtMs(altWind.gust10)})`);
      }
    }

    // Turbulence / gust spread (10m gust minus 10m sustained wind)
    if (altWind.gustSpread >= limits.spreadBad && altWind.effectiveGust >= limits.gustWarn * 0.85) {
      metricLevels.gust = maxLevel(metricLevels.gust, 'bad');
      addReason('bad', `Kraftig turbulens (+${fmt1(altWind.gustSpread)} m/s vindspring)`);
    } else if (altWind.gustSpread >= limits.spreadWarn) {
      metricLevels.gust = maxLevel(metricLevels.gust, 'caution');
      addReason('caution', `Turbulente vindspring (+${fmt1(altWind.gustSpread)} m/s)`);
    }

    // Altitude profile / wind shear comparison
    if (h > 10 && altWind.windAtAlt >= limits.windMax) {
      metricLevels.highWind = 'bad';
      if (altWind.wind10 < limits.windMax) {
        addReason('bad', `Vinden i ${h} m er over grænsen – lavere højde (10–20 m) er roligere`);
      }
    } else if (h > 10 && altWind.windAtAlt >= limits.windWarn) {
      metricLevels.highWind = 'caution';
    } else if (h < 100 && Number.isFinite(snap.wind120) && snap.wind120 >= limits.windMax && snap.wind120 - altWind.windAtAlt >= 2.5) {
      metricLevels.highWind = 'caution';
      addReason('caution', `Markant kraftigere vind i 120 m (${fmtMs(snap.wind120)}) – undgå at stige højt`);
    }

    // Visibility
    if (Number.isFinite(snap.visibility)) {
      if (snap.visibility < 1000) {
        metricLevels.visibility = 'bad';
        addReason('bad', `Meget lav sigtbarhed (${fmtVisibility(snap.visibility)})`);
      } else if (snap.visibility < 3000) {
        metricLevels.visibility = 'caution';
        addReason('caution', `Nedsat sigtbarhed (${fmtVisibility(snap.visibility)})`);
      }
    }

    // Temperature & Battery
    if (Number.isFinite(snap.temperature)) {
      if (snap.temperature < -5 || snap.temperature > 40) {
        metricLevels.temp = 'bad';
        addReason('bad', `Ekstrem temperatur (${fmt1(snap.temperature)} °C)`);
      } else if (snap.temperature < 5) {
        metricLevels.temp = 'caution';
        addReason('caution', `Koldt (${fmt1(snap.temperature)} °C) – forvarm batterier`);
      } else if (snap.temperature > 35) {
        metricLevels.temp = 'caution';
        addReason('caution', `Meget varmt (${fmt1(snap.temperature)} °C) – pas på overophedning`);
      }
    }

    // Range check for short-range drones
    if (Number.isFinite(limits.maxRangeM) && h > limits.maxRangeM * 0.8) {
      if (h > limits.maxRangeM) {
        addReason('bad', `Valgt højde (${h} m) overstiger dronens rækkevidde (~${limits.maxRangeM} m)`);
      } else {
        addReason('caution', `Valgt højde (${h} m) er tæt på dronens rækkevidde (~${limits.maxRangeM} m)`);
      }
    }

    // Kp-index (current conditions only when drone uses GPS and value is numeric)
    if (limits.hasGps === false) {
      metricLevels.kp = 'unknown';
    } else if (kpIndex !== null && Number.isFinite(kpIndex)) {
      if (kpIndex >= 5) {
        metricLevels.kp = 'bad';
        addReason('bad', `Geomagnetisk uro (Kp ${fmt1(kpIndex)}) – ustabil GPS`);
      } else if (kpIndex >= 4) {
        metricLevels.kp = 'caution';
        addReason('caution', `Forhøjet Kp-indeks (Kp ${fmt1(kpIndex)})`);
      }
    }

    // Daylight
    if (snap.isDay === 0) {
      metricLevels.daylight = 'caution';
      addReason('caution', 'Mørke – kræver grønt blinklys og ekstra omtanke');
    }

    // Sort reasons: bad first, then caution
    reasons.sort((a, b) => LEVEL_RANK[b.level] - LEVEL_RANK[a.level]);

    let subtitle;
    if (level === 'good') {
      subtitle = `Stabile forhold for ${limits.label} i ${h} m højde med god RTH-margin.`;
    } else if (level === 'caution') {
      subtitle = `Muligt at flyve med ${limits.label} i ${h} m, men vær ekstra opmærksom på nedenstående.`;
    } else {
      subtitle = `Vejret er for krævende til sikker flyvning med ${limits.label} i ${h} m lige nu.`;
    }

    if (reasons.length === 0) {
      reasons.push({ level: 'good', text: `Rolig vind i ${h} m og lav turbulens` });
      reasons.push({ level: 'good', text: 'Tørvejr, god sigtbarhed og dagslys' });
    }

    return {
      level,
      title: LEVEL_LABELS[level],
      badge: LEVEL_BADGES[level],
      subtitle,
      reasons,
      metrics: metricLevels,
      snapshot: snap,
      altWind,
    };
  }

  function findBestFlightWindow(evaluations) {
    if (!evaluations.length) {
      return { level: 'unknown', text: 'Ingen prognosedata', run: null };
    }

    const findFirstRun = (predicate) => {
      let start = -1;
      for (let i = 0; i < evaluations.length; i++) {
        if (predicate(evaluations[i])) {
          if (start === -1) start = i;
        } else if (start !== -1) {
          return { start, end: i - 1 };
        }
      }
      if (start !== -1) return { start, end: evaluations.length - 1 };
      return null;
    };

    const buildWindow = (level, run, prefix, labelPrefix) => {
      const startItem = evaluations[run.start];
      const endItem = evaluations[run.end];
      const firstDate = extractDatePart(evaluations[0].snapshot.time);
      const startDate = extractDatePart(startItem.snapshot.time);
      const startTime = extractHourPart(startItem.snapshot.time);
      const endHourNum = (parseInt(extractHourPart(endItem.snapshot.time).slice(0, 2), 10) + 1) % 24;
      const endTime = `${String(endHourNum).padStart(2, '0')}:00`;
      const isTomorrow = Boolean(startDate && firstDate && startDate !== firstDate);

      const startLabel = run.start === 0
        ? 'Nu'
        : `${isTomorrow ? 'I morgen ' : ''}${startTime}`;
      const rangeText = run.start === 0
        ? `Nu – ${endTime}`
        : `${isTomorrow ? 'I morgen ' : ''}${startTime} – ${endTime}`;

      const slice = evaluations.slice(run.start, run.end + 1);
      const avgWind = slice.reduce((acc, ev) => acc + ev.altWind.windAtAlt, 0) / slice.length;
      const maxGust = slice.reduce((acc, ev) => Math.max(acc, ev.altWind.gustAtAlt), 0);

      return {
        level,
        text: `${labelPrefix}${prefix}${rangeText}`,
        rangeText,
        startLabel,
        run,
        startIso: startItem.snapshot.time,
        endBaseIso: endItem.snapshot.time,
        avgWind,
        maxGust,
      };
    };

    const goodRun = findFirstRun((ev) => ev.level === 'good');
    if (goodRun) {
      return buildWindow('good', goodRun, '', 'Bedst: ');
    }

    const daylightCautionRun = findFirstRun((ev) => ev.level === 'caution' && ev.snapshot.isDay === 1);
    if (daylightCautionRun) {
      return buildWindow('caution', daylightCautionRun, '', 'Omtanke: ');
    }

    const anyCautionRun = findFirstRun((ev) => ev.level === 'caution');
    if (anyCautionRun) {
      return buildWindow('caution', anyCautionRun, '', 'Omtanke: ');
    }

    return { level: 'bad', text: 'Ingen gode vinduer (24t)', run: null };
  }

  // --- Calendar (.ics) & Notifications ---

  function parseLocalIsoToUtcMs(isoStr, utcOffsetSeconds = 0) {
    if (typeof isoStr !== 'string' || isoStr.length < 16) return NaN;
    const year = Number(isoStr.slice(0, 4));
    const month = Number(isoStr.slice(5, 7));
    const day = Number(isoStr.slice(8, 10));
    const hour = Number(isoStr.slice(11, 13));
    const minute = Number(isoStr.slice(14, 16));
    if (![year, month, day, hour, minute].every(Number.isFinite)) return NaN;
    return Date.UTC(year, month - 1, day, hour, minute, 0) - utcOffsetSeconds * 1000;
  }

  function formatUtcIcsStamp(ms) {
    const d = new Date(ms);
    const pad = (n) => String(n).padStart(2, '0');
    return `${d.getUTCFullYear()}${pad(d.getUTCMonth() + 1)}${pad(d.getUTCDate())}T${pad(d.getUTCHours())}${pad(d.getUTCMinutes())}${pad(d.getUTCSeconds())}Z`;
  }

  function escapeIcsText(text) {
    return String(text || '')
      .replace(/\\/g, '\\\\')
      .replace(/;/g, '\\;')
      .replace(/,/g, '\\,')
      .replace(/\r?\n/g, '\\n');
  }

  function downloadIcsReminder() {
    const win = state.bestWindow;
    if (!win || !win.run || !state.weatherData) return;

    const offsetSec = Number.isFinite(state.weatherData.utc_offset_seconds)
      ? state.weatherData.utc_offset_seconds
      : 0;
    const startMs = parseLocalIsoToUtcMs(win.startIso, offsetSec);
    const endBaseMs = parseLocalIsoToUtcMs(win.endBaseIso, offsetSec);
    if (!Number.isFinite(startMs) || !Number.isFinite(endBaseMs)) return;

    const endMs = endBaseMs + 3600 * 1000;
    const cfg = getActiveDroneConfig();
    const alt = clamp(state.setup.altitudeM, 10, 120);
    const statusLabel = win.level === 'good' ? 'Godt dronevejr' : 'Flyv med omtanke';
    const summary = `DroneVejr: ${statusLabel} i ${state.city.name}`;
    const desc = [
      `Drone: ${cfg.name} (${alt} m højde)`,
      `Vind (est.): ${fmtMs(win.avgWind)} · Stød op til ${fmtMs(win.maxGust)}`,
      `Vindue: ${win.rangeText}`,
      'Husk at tjekke zoner på https://www.droneluftrum.dk/ før takeoff.',
    ].join('\n');

    const uid = `dronevejr-${startMs}-${Math.random().toString(36).slice(2, 8)}@dronevejr.local`;
    const lines = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//DroneVejr//DA',
      'CALSCALE:GREGORIAN',
      'METHOD:PUBLISH',
      'BEGIN:VEVENT',
      `UID:${uid}`,
      `DTSTAMP:${formatUtcIcsStamp(Date.now())}`,
      `DTSTART:${formatUtcIcsStamp(startMs)}`,
      `DTEND:${formatUtcIcsStamp(endMs)}`,
      `SUMMARY:${escapeIcsText(summary)}`,
      `LOCATION:${escapeIcsText(state.city.name)}`,
      `DESCRIPTION:${escapeIcsText(desc)}`,
      'BEGIN:VALARM',
      'ACTION:DISPLAY',
      'DESCRIPTION:Snart flyvevindue ifølge DroneVejr',
      'TRIGGER:-PT15M',
      'END:VALARM',
      'END:VEVENT',
      'END:VCALENDAR',
    ];

    const blob = new Blob([`${lines.join('\r\n')}\r\n`], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const safeCity = state.city.name.toLowerCase().replace(/[^a-z0-9æøå]+/gi, '-').replace(/^-|-$/g, '') || 'by';
    a.href = url;
    a.download = `dronevejr-${safeCity}.ics`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showNotice(`Kalenderpåmindelse klar til ${win.startLabel} (alarm 15 min. før).`);
  }

  async function sendLocalNotification(title, body) {
    if (!('Notification' in window) || Notification.permission !== 'granted') return false;
    const options = {
      body,
      icon: './icon.svg',
      badge: './icon.svg',
      tag: 'dronevejr-alert',
      data: { url: './' },
    };

    try {
      if (state.swRegistration?.showNotification) {
        await state.swRegistration.showNotification(title, options);
        return true;
      }
      new Notification(title, options);
      return true;
    } catch {
      return false;
    }
  }

  function conditionMatchesAlert(ev) {
    if (!ev) return false;
    if (state.alerts.minLevel === 'good') return ev.level === 'good';
    return ev.level === 'good' || (ev.level === 'caution' && ev.snapshot.isDay === 1);
  }

  function maybeTriggerLiveNotification(currentEval) {
    if (!state.alerts.enabled || !currentEval) return;
    if (!('Notification' in window) || Notification.permission !== 'granted') return;
    if (!conditionMatchesAlert(currentEval)) return;

    const datePart = extractDatePart(currentEval.snapshot.time);
    const dedupeKey = `${state.city.name}|${datePart}|${currentEval.level}|${state.setup.presetId}|${state.setup.altitudeM}`;
    if (state.alerts.lastNotifiedKey === dedupeKey) return;

    const cfg = getActiveDroneConfig();
    const title = currentEval.level === 'good'
      ? `Godt dronevejr i ${state.city.name}!`
      : `Flyvevindue (omtanke) i ${state.city.name}`;
    const body = `${cfg.name} (${state.setup.altitudeM} m) · Vind ${fmtMs(currentEval.altWind.windAtAlt)}, stød ${fmtMs(currentEval.altWind.gustAtAlt)}`;

    state.alerts.lastNotifiedKey = dedupeKey;
    saveAlerts();
    sendLocalNotification(title, body);
  }

  function syncAlertPollingTimer() {
    if (state.alertTimer) {
      clearInterval(state.alertTimer);
      state.alertTimer = null;
    }
    if (state.alerts.enabled && 'Notification' in window && Notification.permission === 'granted') {
      state.alertTimer = setInterval(() => {
        loadWeatherForCity(state.city, { silentNotice: true });
      }, 15 * 60 * 1000);
    }
  }

  function renderAlertCard() {
    const win = state.bestWindow;
    if (win && win.run) {
      els.icsReminderBtn.disabled = false;
      els.icsReminderLabel.textContent = `Tilføj iPhone-påmindelse (${win.startLabel})`;
    } else {
      els.icsReminderBtn.disabled = true;
      els.icsReminderLabel.textContent = 'Intet flyvevindue de næste 24t';
    }

    const thresholdBtns = els.alertThreshold.querySelectorAll('.alert-seg-btn');
    for (const btn of thresholdBtns) {
      const active = btn.dataset.level === state.alerts.minLevel;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', String(active));
    }

    const iosTab = isIosDevice() && !isStandalonePwa();
    els.alertIosHint.hidden = !iosTab;

    const hasApi = 'Notification' in window;
    const isPermitted = hasApi && Notification.permission === 'granted';
    const isActive = state.alerts.enabled && isPermitted;

    els.alertStatusPill.textContent = isActive ? 'Aktiv' : 'Slået fra';
    els.alertStatusPill.classList.toggle('active', isActive);
    els.notifyToggleBtn.classList.toggle('active', isActive);
    els.notifyToggleBtn.textContent = isActive ? 'Live notifikation er slået til' : 'Aktivér live notifikation';
    els.notifyTestBtn.hidden = !isActive;
  }

  async function handleToggleNotifications() {
    if (state.alerts.enabled) {
      state.alerts.enabled = false;
      saveAlerts();
      syncAlertPollingTimer();
      renderAlertCard();
      showNotice('Live notifikationer er slået fra.');
      return;
    }

    if (!('Notification' in window)) {
      if (isIosDevice() && !isStandalonePwa()) {
        showNotice('På iPhone skal du først trykke Del → Føj til hjemmeskærm (over HTTPS) for at slå notifikationer til.', 'warning');
      } else {
        showNotice('Din browser understøtter ikke notifikationer. Brug kalenderpåmindelsen ovenfor i stedet.', 'warning');
      }
      return;
    }

    if (Notification.permission === 'denied') {
      showNotice('Notifikationer er blokeret for denne side. Tillad dem i browser-/iPhone-indstillinger.', 'warning');
      return;
    }

    let permission = Notification.permission;
    if (permission === 'default') {
      try {
        permission = await Notification.requestPermission();
      } catch {
        permission = 'denied';
      }
    }

    if (permission !== 'granted') {
      showNotice('Tilladelse til notifikationer blev ikke givet. Brug kalenderpåmindelsen i stedet.', 'warning');
      return;
    }

    state.alerts.enabled = true;
    state.alerts.lastNotifiedKey = '';
    saveAlerts();
    syncAlertPollingTimer();
    renderAlertCard();

    const cfg = getActiveDroneConfig();
    await sendLocalNotification(
      'DroneVejr-varsling aktiv',
      `Du får besked, når det passer til ${cfg.name} i ${state.city.name}.`
    );
    showNotice('Live notifikationer er slået til.');
  }

  async function handleTestNotification() {
    const ev = state.currentEval;
    const cfg = getActiveDroneConfig();
    const verdict = ev ? ev.title : 'Test';
    const windText = ev ? ` · Vind ${fmtMs(ev.altWind.windAtAlt)}` : '';
    const ok = await sendLocalNotification(
      `DroneVejr (test): ${verdict}`,
      `${state.city.name} · ${cfg.name} (${state.setup.altitudeM} m)${windText}`
    );
    if (!ok) {
      showNotice('Kunne ikke sende test-notifikation. Tjek tilladelser i browseren.', 'warning');
    }
  }

  async function registerServiceWorker() {
    if (!('serviceWorker' in navigator)) return;
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') return;
    try {
      state.swRegistration = await navigator.serviceWorker.register('./sw.js');
    } catch {
      // Service worker registration is optional
    }
  }

  // --- Rendering ---

  function renderChips() {
    els.cityChips.textContent = '';
    const seen = new Set();
    const list = [];

    for (const c of [...state.recentCities, ...POPULAR_CITIES]) {
      const key = c.name.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(c);
      if (list.length >= 6) break;
    }

    for (const city of list) {
      const btn = createEl('button', 'city-chip', city.isGps ? `📍 ${city.name}` : city.name);
      btn.type = 'button';
      if (
        city.name.toLowerCase() === state.city.name.toLowerCase() &&
        Math.abs(city.lat - state.city.lat) < 0.08 &&
        Math.abs(city.lon - state.city.lon) < 0.08
      ) {
        btn.classList.add('active');
      }
      btn.addEventListener('click', () => {
        selectCity(city);
      });
      els.cityChips.appendChild(btn);
    }
  }

  function renderSetupControls(currentWindAtAlt = null) {
    const s = state.setup;
    const cfg = getActiveDroneConfig();
    const limits = deriveDroneLimits(cfg);

    if (els.dronePreset.value !== s.presetId) {
      els.dronePreset.value = s.presetId;
    }

    const isCustom = s.presetId === 'custom';
    els.customDroneFields.hidden = !isCustom;

    if (isCustom) {
      if (document.activeElement !== els.customDroneName) {
        els.customDroneName.value = s.customName || '';
      }
      if (document.activeElement !== els.customWeight) {
        els.customWeight.value = String(cfg.weightGrams);
      }
      if (document.activeElement !== els.customMaxWind) {
        els.customMaxWind.value = s.maxSpecMs === null ? '' : String(s.maxSpecMs);
      }
      els.customPropguards.checked = Boolean(s.hasPropGuards);

      const weightBtns = els.weightChips.querySelectorAll('.mini-chip');
      for (const btn of weightBtns) {
        btn.classList.toggle('active', Number(btn.dataset.weight) === Math.round(cfg.weightGrams));
      }
    }

    const guardNote = cfg.hasPropGuards ? ' · Propguards' : '';
    const gpsNote = limits.hasGps === false ? ' · Uden GPS' : '';
    const rangeNote = Number.isFinite(limits.maxRangeM) ? ` · Rækkevidde ~${fmt0(limits.maxRangeM)} m` : '';
    const autoNote = cfg.isEstimatedSpec || (cfg.isCustom && !cfg.isManualMax) ? ' (est.)' : '';
    els.droneSpecSummary.textContent =
      `${fmt0(cfg.weightGrams)} g · ${limits.euClass}${guardNote}${gpsNote}${rangeNote} · Max ${fmt1(limits.specMax)} m/s${autoNote} → Sikker middel ≤ ${fmt1(limits.windMax)} · Stød ≤ ${fmt1(limits.gustMax)} m/s`;

    const alt = clamp(s.altitudeM, 10, 120);
    els.altitudeSlider.value = String(alt);
    els.altitudeSlider.style.setProperty('--alt-pct', `${((alt - 10) / 110) * 100}%`);
    els.altitudeReadout.textContent = Number.isFinite(currentWindAtAlt)
      ? `${alt} m · ${fmtMs(currentWindAtAlt)}`
      : `${alt} m`;

    const altBtns = els.altitudeChips.querySelectorAll('.alt-chip');
    for (const btn of altBtns) {
      btn.classList.toggle('active', Number(btn.dataset.alt) === alt);
    }
  }

  function renderHero(evalResult, limits) {
    const snap = evalResult.snapshot;
    const wmo = getWmoInfo(snap.weatherCode);

    els.heroCard.classList.remove('loading');
    els.heroCard.dataset.level = evalResult.level;
    els.heroBadgeText.textContent = evalResult.badge;
    els.heroProfileTag.textContent = `${limits.label} · ${evalResult.altWind.altitudeM} m`;
    els.heroTitle.textContent = evalResult.title;
    els.heroCity.textContent = state.city.isGps ? `📍 ${state.city.name}` : state.city.name;

    const regionParts = [state.city.admin1, state.city.country].filter(Boolean);
    els.heroRegion.textContent = regionParts.join(', ') || `${fmt1(state.city.lat)}, ${fmt1(state.city.lon)}`;

    els.heroWeatherIcon.innerHTML = weatherSvg(wmo.icon, snap.isDay);
    els.heroTemp.textContent = Number.isFinite(snap.temperature) ? `${fmt1(snap.temperature)}°C` : '—';
    els.heroWeatherLabel.textContent = wmo.label;
    els.heroSubtitle.textContent = evalResult.subtitle;

    els.reasonList.textContent = '';
    for (const reason of evalResult.reasons.slice(0, 6)) {
      const li = createEl('li', 'reason-chip', reason.text);
      li.dataset.level = reason.level;
      els.reasonList.appendChild(li);
    }
  }

  function renderHourlyStrip(evaluations, bestWindow) {
    els.hourlyStrip.textContent = '';
    const firstDate = evaluations[0] ? extractDatePart(evaluations[0].snapshot.time) : '';

    els.bestWindowPill.textContent = bestWindow.text;
    els.bestWindowPill.dataset.level = bestWindow.level;

    evaluations.forEach((ev, idx) => {
      const snap = ev.snapshot;
      const aw = ev.altWind;
      const wmo = getWmoInfo(snap.weatherCode);
      const isTomorrow = firstDate && extractDatePart(snap.time) !== firstDate;

      const card = createEl('button', 'hour-card');
      card.type = 'button';
      card.role = 'option';
      card.dataset.level = ev.level;
      card.setAttribute('aria-selected', String(idx === state.selectedHourIdx));
      if (idx === state.selectedHourIdx) card.classList.add('selected');

      const timeText = idx === 0 ? 'Nu' : extractHourPart(snap.time);
      card.appendChild(createEl('span', 'hour-time', timeText));
      if (isTomorrow && (idx === 0 || extractHourPart(snap.time) === '00:00')) {
        card.appendChild(createEl('span', 'hour-day-tag', 'I morgen'));
      }

      card.appendChild(createEl('span', 'hour-dot'));

      const iconWrap = createEl('span', 'hour-icon');
      iconWrap.innerHTML = weatherSvg(wmo.icon, snap.isDay);
      card.appendChild(iconWrap);

      card.appendChild(createEl('span', 'hour-wind', fmtMs(aw.windAtAlt)));
      card.appendChild(createEl('span', 'hour-gust', `stød ${fmt0(aw.gustAtAlt)}`));

      const rainVal = Number.isFinite(snap.precipProb) ? `${fmt0(snap.precipProb)}% regn` : `${fmt1(snap.precipitation)} mm`;
      card.appendChild(createEl('span', 'hour-rain', rainVal));
      card.appendChild(createEl('span', 'hour-temp', Number.isFinite(snap.temperature) ? `${fmt0(snap.temperature)}°` : '—'));

      card.addEventListener('click', () => {
        state.selectedHourIdx = idx;
        updateSelectedHourUI();
      });

      els.hourlyStrip.appendChild(card);
    });

    renderHourDetail();
  }

  function updateSelectedHourUI() {
    const cards = els.hourlyStrip.querySelectorAll('.hour-card');
    cards.forEach((card, idx) => {
      const selected = idx === state.selectedHourIdx;
      card.classList.toggle('selected', selected);
      card.setAttribute('aria-selected', String(selected));
    });
    renderHourDetail();
  }

  function renderHourDetail() {
    const ev = state.hourlyEvaluations[state.selectedHourIdx];
    if (!ev) {
      els.hourDetailCard.hidden = true;
      return;
    }

    const snap = ev.snapshot;
    const aw = ev.altWind;
    const h = aw.altitudeM;
    const firstDate = state.hourlyEvaluations[0] ? extractDatePart(state.hourlyEvaluations[0].snapshot.time) : '';
    const isTomorrow = firstDate && extractDatePart(snap.time) !== firstDate;
    const timeLabel = `${isTomorrow ? 'I morgen ' : 'Kl. '}${extractHourPart(snap.time)}`;

    els.hourDetailCard.textContent = '';
    els.hourDetailCard.hidden = false;

    const head = createEl('div', 'hour-detail-head');
    head.appendChild(createEl('p', 'hour-detail-title', `${timeLabel} · ${getWmoInfo(snap.weatherCode).label}`));
    const badge = createEl('span', 'window-pill', ev.title);
    badge.dataset.level = ev.level;
    head.appendChild(badge);
    els.hourDetailCard.appendChild(head);

    const grid = createEl('div', 'hour-detail-grid');
    const items = [
      [`Vind (${h} m)`, fmtMs(aw.windAtAlt)],
      [h > 10 ? `Est. stød (${h} m)` : 'Vindstød (10 m)', fmtMs(aw.gustAtAlt)],
      ['10 / 80 / 120 m', `${fmt0(aw.wind10)} / ${fmt0(snap.wind80)} / ${fmt0(snap.wind120)}`],
      ['Nedbør', `${fmt1(snap.precipitation)} mm`],
      ['Regnchance', Number.isFinite(snap.precipProb) ? `${fmt0(snap.precipProb)} %` : '—'],
      ['Sigtbarhed', fmtVisibility(snap.visibility)],
    ];

    for (const [label, value] of items) {
      const box = createEl('div', 'hd-item');
      box.appendChild(createEl('span', 'hd-label', label));
      box.appendChild(createEl('span', 'hd-val', value));
      grid.appendChild(box);
    }
    els.hourDetailCard.appendChild(grid);

    const reasonsList = createEl('ul', 'hd-reasons');
    for (const reason of ev.reasons.slice(0, 5)) {
      const li = createEl('li', 'reason-chip', reason.text);
      li.dataset.level = reason.level;
      reasonsList.appendChild(li);
    }
    els.hourDetailCard.appendChild(reasonsList);
  }

  function renderMetrics(evalResult, limits, data) {
    const snap = evalResult.snapshot;
    const aw = evalResult.altWind;
    const h = aw.altitudeM;
    const ml = evalResult.metrics;
    els.metricsCityTime.textContent = `Lokal tid ${extractHourPart(snap.time)}`;
    els.metricsGrid.textContent = '';

    // 1. Vind at chosen altitude with direction arrow
    const windCard = buildMetricCard(`Vind (${h} m)`, fmtMs(aw.windAtAlt), null, ml.wind);
    const windDirDeg = Number.isFinite(snap.windDir) ? snap.windDir : null;
    if (windDirDeg !== null) {
      const valRow = windCard.querySelector('.metric-value-row');
      const arrow = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
      arrow.setAttribute('viewBox', '0 0 24 24');
      arrow.setAttribute('class', 'wind-arrow');
      arrow.setAttribute('aria-hidden', 'true');
      // Open-Meteo wind direction is "from", so add 180° to point where wind blows toward
      arrow.style.transform = `rotate(${(windDirDeg + 180) % 360}deg)`;
      arrow.innerHTML = '<path fill="currentColor" d="M12 2L6.5 19l5.5-3.2L17.5 19 12 2z"/>';
      valRow.appendChild(arrow);
      const tenMNote = h > 10 ? ` · 10 m: ${fmtMs(aw.wind10)}` : '';
      windCard.appendChild(createEl('p', 'metric-sub', `Fra ${compassFromDeg(windDirDeg)}${tenMNote} · grænse ${fmt1(limits.windMax)} m/s`));
    } else {
      windCard.appendChild(createEl('p', 'metric-sub', `Sikker grænse: ${fmt1(limits.windMax)} m/s`));
    }
    els.metricsGrid.appendChild(windCard);

    // 2. Vindstød at chosen altitude + gust spread (turbulence)
    const gustValText = h > 10 ? `est. ${fmtMs(aw.gustAtAlt)}` : fmtMs(aw.gust10);
    const gustSub = h > 10
      ? `10 m stød: ${fmtMs(aw.gust10)} · spring +${fmt1(aw.gustSpread)} m/s`
      : `Vindspring: +${fmt1(aw.gustSpread)} m/s · grænse ${fmt1(limits.gustMax)} m/s`;
    els.metricsGrid.appendChild(buildMetricCard(`Vindstød (${h} m)`, gustValText, gustSub, ml.gust));

    // 3. Vindprofil (10 / 80 / 120 m)
    const profileVal = `${fmt0(aw.wind10)} / ${fmt0(snap.wind80)} / ${fmt0(snap.wind120)} m/s`;
    const profileSub = `10 m / 80 m / 120 m · valgt: ${h} m`;
    els.metricsGrid.appendChild(buildMetricCard('Vindprofil (højde)', profileVal, profileSub, ml.highWind));

    // 4. Nedbør
    const precipSub = snap.precipProb !== null
      ? `Regnchance næste time: ${fmt0(snap.precipProb)} %`
      : getWmoInfo(snap.weatherCode).label;
    els.metricsGrid.appendChild(buildMetricCard('Nedbør', `${fmt1(snap.precipitation)} mm`, precipSub, ml.precip));

    // 5. Sigtbarhed & Skydække
    const visSub = Number.isFinite(snap.cloudCover)
      ? `Skydække: ${fmt0(snap.cloudCover)} %`
      : 'Sigtbarhed i horisonten';
    els.metricsGrid.appendChild(buildMetricCard('Sigtbarhed', fmtVisibility(snap.visibility), visSub, ml.visibility));

    // 6. Temperatur & Batteri
    let tempSub;
    if (ml.temp === 'bad') {
      tempSub = 'Uden for anbefalet driftstemperatur';
    } else if (Number.isFinite(snap.temperature) && snap.temperature < 5) {
      tempSub = `Føles som ${fmt1(snap.apparentTemperature)} °C · forvarm LiPo`;
    } else if (Number.isFinite(snap.apparentTemperature)) {
      tempSub = `Føles som ${fmt1(snap.apparentTemperature)} °C · fint for batteri`;
    } else {
      tempSub = 'Fin batteritemperatur';
    }
    els.metricsGrid.appendChild(buildMetricCard('Temperatur & batteri', `${fmt1(snap.temperature)} °C`, tempSub, ml.temp));

    // 7. GPS / Kp-indeks
    let kpValue = 'Utilgængelig';
    let kpSub = 'Kunne ikke hente NOAA-data lige nu';
    if (limits.hasGps === false) {
      kpValue = 'Ingen GPS';
      kpSub = state.kpData && Number.isFinite(state.kpData.kp)
        ? `Kp ${fmt1(state.kpData.kp)} (påvirker ikke denne drone)`
        : 'Dronen flyver uden GPS';
    } else if (state.kpData && Number.isFinite(state.kpData.kp)) {
      kpValue = `Kp ${fmt1(state.kpData.kp)}`;
      if (state.kpData.kp >= 5) {
        kpSub = 'Geomagnetisk storm – risiko for GPS-drift';
      } else if (state.kpData.kp >= 4) {
        kpSub = 'Let forhøjet – tjek satellitlås';
      } else {
        kpSub = 'Rolig – god GPS-stabilitet';
      }
    }
    els.metricsGrid.appendChild(buildMetricCard('GPS / Kp-indeks', kpValue, kpSub, ml.kp));

    // 8. Dagslys (Sol op / Sol ned)
    const sunrise = extractHourPart(data?.daily?.sunrise?.[0]);
    const sunset = extractHourPart(data?.daily?.sunset?.[0]);
    const daylightVal = snap.isDay === 1 ? 'Dagslys' : 'Mørke';
    const daylightSub = sunrise && sunset ? `Sol op ${sunrise} · Sol ned ${sunset}` : 'Tjek lysforhold lokalt';
    els.metricsGrid.appendChild(buildMetricCard('Dagslys', daylightVal, daylightSub, ml.daylight));
  }

  function buildMetricCard(label, value, sub, level) {
    const card = createEl('article', 'metric-card');
    if (level && level !== 'unknown') card.dataset.level = level;

    const head = createEl('div', 'metric-head');
    head.appendChild(createEl('span', 'metric-label', label));
    head.appendChild(createEl('span', 'metric-dot'));
    card.appendChild(head);

    const valRow = createEl('div', 'metric-value-row');
    valRow.appendChild(createEl('span', 'metric-value', value));
    card.appendChild(valRow);

    if (sub) card.appendChild(createEl('p', 'metric-sub', sub));
    return card;
  }

  function renderAll() {
    if (!state.weatherData) {
      renderSetupControls(null);
      return;
    }
    const cfg = getActiveDroneConfig();
    const limits = deriveDroneLimits(cfg);
    const altitudeM = clamp(state.setup.altitudeM, 10, 120);
    const currentSnap = extractCurrentSnapshot(state.weatherData);
    const currentKp = state.kpData ? state.kpData.kp : null;
    const currentEval = evaluateSnapshot(currentSnap, limits, altitudeM, currentKp);

    // Next 24 hours aligned to city's local current hour
    const startIdx = currentSnap.hourIndex;
    const totalTimes = state.weatherData.hourly?.time?.length || 0;
    const endIdx = Math.min(startIdx + 24, totalTimes);
    const hourlyEvals = [];

    for (let i = startIdx; i < endIdx; i++) {
      const hSnap = extractSnapshotFromHour(state.weatherData, i);
      hourlyEvals.push(evaluateSnapshot(hSnap, limits, altitudeM, null));
    }

    state.hourlyEvaluations = hourlyEvals;
    state.currentEval = currentEval;
    state.bestWindow = findBestFlightWindow(hourlyEvals);
    if (state.selectedHourIdx >= hourlyEvals.length) state.selectedHourIdx = 0;

    renderSetupControls(currentEval.altWind.windAtAlt);
    renderChips();
    renderHero(currentEval, limits);
    renderHourlyStrip(hourlyEvals, state.bestWindow);
    renderAlertCard();
    renderMetrics(currentEval, limits, state.weatherData);
    maybeTriggerLiveNotification(currentEval);
  }

  // --- Data Loading ---

  async function loadWeatherForCity(city, { silentNotice = false } = {}) {
    if (state.fetchAbortController) {
      state.fetchAbortController.abort();
    }
    const controller = new AbortController();
    state.fetchAbortController = controller;

    els.refreshBtn.classList.add('spinning');
    if (!state.weatherData) {
      els.heroCard.classList.add('loading');
    }
    if (!silentNotice) {
      showNotice('');
    }

    try {
      const [weatherRes, kpRes] = await Promise.allSettled([
        fetchForecast(city.lat, city.lon, controller.signal),
        fetchKpIndex(),
      ]);

      if (controller.signal.aborted) return;

      if (weatherRes.status !== 'fulfilled') {
        throw weatherRes.reason || new Error('Kunne ikke hente vejrdata');
      }

      state.weatherData = weatherRes.value;
      state.kpData = kpRes.status === 'fulfilled' ? kpRes.value : state.kpData;
      state.selectedHourIdx = 0;

      const now = new Date();
      const timeStr = `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
      els.lastUpdated.textContent = `Opdateret kl. ${timeStr}`;

      renderAll();
    } catch (err) {
      if (err?.name === 'AbortError') return;
      els.heroCard.classList.remove('loading');
      showNotice('Kunne ikke hente live vejrdata lige nu. Tjek din internetforbindelse og prøv igen.', 'error');
      els.lastUpdated.textContent = 'Fejl ved opdatering';
    } finally {
      if (state.fetchAbortController === controller) {
        els.refreshBtn.classList.remove('spinning');
        state.fetchAbortController = null;
      }
    }
  }

  function selectCity(city, options = {}) {
    state.city = city;
    saveCity(city);
    addRecentCity(city);
    hideSearchResults();
    els.citySearch.value = '';
    els.clearSearchBtn.hidden = true;
    renderChips();
    loadWeatherForCity(city, options);
  }

  // --- GPS Location ---

  function handleGpsClick() {
    if (!window.isSecureContext && location.hostname !== 'localhost' && location.hostname !== '127.0.0.1') {
      showNotice('GPS kræver HTTPS (eller localhost). Søg efter din by i feltet ovenfor.', 'warning');
      return;
    }

    if (!navigator.geolocation) {
      showNotice('Din browser understøtter ikke GPS-placering. Søg efter din by i stedet.', 'warning');
      return;
    }

    els.gpsBtn.disabled = true;
    showNotice('Finder din placering…');

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const { latitude, longitude } = pos.coords;
        let cityObj;
        try {
          cityObj = await reverseGeocode(latitude, longitude);
        } catch {
          cityObj = {
            name: `${fmt1(latitude)}, ${fmt1(longitude)}`,
            admin1: 'GPS-koordinater',
            country: '',
            lat: latitude,
            lon: longitude,
            isGps: true,
          };
        }
        els.gpsBtn.disabled = false;
        showNotice(`Viser dronevejr for ${cityObj.name}.`);
        selectCity(cityObj, { silentNotice: true });
      },
      (err) => {
        els.gpsBtn.disabled = false;
        if (err.code === err.PERMISSION_DENIED) {
          showNotice('Adgang til placering blev afvist. Giv tilladelse i browseren, eller søg efter din by.', 'warning');
        } else if (err.code === err.TIMEOUT) {
          showNotice('Det tog for lang tid at finde din GPS-placering. Prøv igen, eller søg efter din by.', 'warning');
        } else {
          showNotice('Kunne ikke bestemme din placering lige nu. Søg efter din by i stedet.', 'warning');
        }
      },
      { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 }
    );
  }

  // --- Search Autocomplete ---

  function hideSearchResults() {
    els.searchResults.hidden = true;
    els.searchResults.textContent = '';
    els.citySearch.setAttribute('aria-expanded', 'false');
  }

  function renderSearchResults(results) {
    els.searchResults.textContent = '';
    if (!results.length) {
      els.searchResults.appendChild(createEl('li', 'search-empty', 'Ingen byer fundet. Prøv et andet navn.'));
      els.searchResults.hidden = false;
      els.citySearch.setAttribute('aria-expanded', 'true');
      return;
    }

    for (const item of results) {
      const li = createEl('li');
      li.role = 'option';
      const btn = createEl('button', 'search-result-btn');
      btn.type = 'button';

      btn.appendChild(createEl('span', 'search-result-name', item.name));
      const metaParts = [item.admin1, item.country].filter(Boolean);
      btn.appendChild(createEl('span', 'search-result-meta', metaParts.join(', ')));

      btn.addEventListener('click', () => {
        selectCity({
          name: item.name,
          admin1: item.admin1 || '',
          country: item.country || '',
          lat: item.latitude,
          lon: item.longitude,
          isGps: false,
        });
      });

      li.appendChild(btn);
      els.searchResults.appendChild(li);
    }

    els.searchResults.hidden = false;
    els.citySearch.setAttribute('aria-expanded', 'true');
  }

  function handleSearchInput() {
    const query = els.citySearch.value.trim();
    els.clearSearchBtn.hidden = query.length === 0;

    if (state.searchDebounceTimer) {
      clearTimeout(state.searchDebounceTimer);
      state.searchDebounceTimer = null;
    }
    if (state.searchAbortController) {
      state.searchAbortController.abort();
      state.searchAbortController = null;
    }

    if (query.length < 2) {
      hideSearchResults();
      return;
    }

    state.searchDebounceTimer = setTimeout(async () => {
      const controller = new AbortController();
      state.searchAbortController = controller;
      try {
        const results = await searchCities(query, controller.signal);
        if (controller.signal.aborted) return;
        renderSearchResults(results);
      } catch (err) {
        if (err?.name === 'AbortError') return;
        els.searchResults.textContent = '';
        els.searchResults.appendChild(createEl('li', 'search-empty', 'Søgningen fejlede. Prøv igen.'));
        els.searchResults.hidden = false;
        els.citySearch.setAttribute('aria-expanded', 'true');
      }
    }, 280);
  }

  // --- Event Binding ---

  function bindEvents() {
    els.refreshBtn.addEventListener('click', () => {
      loadWeatherForCity(state.city);
    });

    els.gpsBtn.addEventListener('click', handleGpsClick);

    els.citySearch.addEventListener('input', handleSearchInput);
    els.citySearch.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        hideSearchResults();
        els.citySearch.blur();
      }
    });

    els.clearSearchBtn.addEventListener('click', () => {
      els.citySearch.value = '';
      els.clearSearchBtn.hidden = true;
      hideSearchResults();
      els.citySearch.focus();
    });

    document.addEventListener('click', (e) => {
      if (!els.citySearch.contains(e.target) && !els.searchResults.contains(e.target)) {
        hideSearchResults();
      }
    });

    els.dronePreset.addEventListener('change', () => {
      state.setup.presetId = els.dronePreset.value;
      saveSetup();
      renderAll();
    });

    els.customDroneName.addEventListener('input', () => {
      state.setup.customName = els.customDroneName.value.slice(0, 40);
      saveSetup();
      renderAll();
    });

    els.customWeight.addEventListener('input', () => {
      const val = Number(els.customWeight.value);
      if (Number.isFinite(val) && val >= 20) {
        state.setup.weightGrams = clamp(val, 20, 25000);
        saveSetup();
        renderAll();
      }
    });

    els.customMaxWind.addEventListener('input', () => {
      const raw = els.customMaxWind.value.trim();
      if (raw === '') {
        state.setup.maxSpecMs = null;
        saveSetup();
        renderAll();
        return;
      }
      const val = Number(raw);
      if (Number.isFinite(val) && val >= 4 && val <= 20) {
        state.setup.maxSpecMs = val;
        saveSetup();
        renderAll();
      }
    });

    els.weightChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.mini-chip');
      if (!btn) return;
      const w = Number(btn.dataset.weight);
      if (!Number.isFinite(w)) return;
      state.setup.weightGrams = w;
      els.customWeight.value = String(w);
      saveSetup();
      renderAll();
    });

    els.customPropguards.addEventListener('change', () => {
      state.setup.hasPropGuards = els.customPropguards.checked;
      saveSetup();
      renderAll();
    });

    els.altitudeSlider.addEventListener('input', () => {
      const alt = clamp(Number(els.altitudeSlider.value), 10, 120);
      state.setup.altitudeM = alt;
      saveSetup();
      renderAll();
    });

    els.altitudeChips.addEventListener('click', (e) => {
      const btn = e.target.closest('.alt-chip');
      if (!btn) return;
      const alt = clamp(Number(btn.dataset.alt), 10, 120);
      state.setup.altitudeM = alt;
      saveSetup();
      renderAll();
    });

    els.heroProfileTag.addEventListener('click', () => {
      els.setupSection?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    els.icsReminderBtn.addEventListener('click', downloadIcsReminder);

    els.alertThreshold.addEventListener('click', (e) => {
      const btn = e.target.closest('.alert-seg-btn');
      if (!btn) return;
      const lvl = btn.dataset.level === 'caution' ? 'caution' : 'good';
      if (lvl === state.alerts.minLevel) return;
      state.alerts.minLevel = lvl;
      state.alerts.lastNotifiedKey = '';
      saveAlerts();
      renderAlertCard();
    });

    els.notifyToggleBtn.addEventListener('click', handleToggleNotifications);
    els.notifyTestBtn.addEventListener('click', handleTestNotification);
  }

  // --- Startup ---

  async function init() {
    bindEvents();
    renderSetupControls(null);
    renderAlertCard();
    renderChips();
    registerServiceWorker();
    syncAlertPollingTimer();

    const hasSavedCity = Boolean(loadSavedCity());
    if (!hasSavedCity && navigator.permissions?.query) {
      try {
        const perm = await navigator.permissions.query({ name: 'geolocation' });
        if (perm.state === 'granted') {
          loadWeatherForCity(state.city, { silentNotice: true });
          handleGpsClick();
          return;
        }
      } catch {
        // Ignore Permissions API errors
      }
    }

    loadWeatherForCity(state.city);
  }

  init();
})();
