(() => {
  "use strict";

  const COPENHAGEN_TZ = "Europe/Copenhagen";
  const CACHE_KEY = "gravgaard_elpris_cache_v1";
  const SETTINGS_KEY = "gravgaard_elpris_settings_v5";
  const INSTALL_DISMISSED_KEY = "gravgaard_elpris_install_dismissed_v1";

  // 2026-satser inkl. 25 % moms (kr./kWh)
  const ENERGINET_INCL_VAT = 0.1438; // Systemtarif 9,00 øre + Transmission 5,38 øre
  const ELAFGIFT_INCL_VAT = 0.01;    // 2026–2027 EU-minimumssats: 1,0 øre/kWh inkl. moms

  const APPLIANCE_PROGRAMS = {
    washer: {
      c40: { id: "c40", label: "40°C", duration: 2, kwh: 0.9 },
      c60: { id: "c60", label: "60°C", duration: 2, kwh: 1.3 },
      eco: { id: "eco", label: "Energispare", duration: 3, kwh: 1.1 },
      quick20: { id: "quick20", label: "20 min", duration: 1, kwh: 0.35 }
    },
    dishwasher: {
      eco50: { id: "eco50", label: "Eco 50°", duration: 5, kwh: 0.84 },
      auto: { id: "auto", label: "Auto 45–65°", duration: 2, kwh: 0.95 },
      intensive: { id: "intensive", label: "Intensiv 70°", duration: 2, kwh: 1.2 },
      quick1h: { id: "quick1h", label: "1t 65°", duration: 1, kwh: 1.05 }
    }
  };

  const OK_PLANS = {
    ok_lav: { label: "OK Lavt Forbrug", shortLabel: "OK tillæg", markup: 0.19 },
    ok_lav_vind: { label: "OK Lavt Forbrug + Vind", shortLabel: "OK + vind", markup: 0.25 },
    ok_hoej: { label: "OK Højt Forbrug", shortLabel: "OK (0 kr. tillæg)", markup: 0.00 },
    ok_hoej_vind: { label: "OK Højt Forbrug + Vind", shortLabel: "OK + vind", markup: 0.06 },
    custom: { label: "Eget tillæg", shortLabel: "Tillæg", markup: null }
  };

  const GRID_TARIFFS_2026 = {
    n1: {
      name: "N1 (Aalborg)",
      winter: { low: 0.1098, high: 0.3295, peak: 0.9884 },
      summer: { low: 0.1098, high: 0.1647, peak: 0.4283 }
    },
    nordenergi: {
      name: "Nord Energi Net",
      winter: { low: 0.0914, high: 0.2741, peak: 0.8224 },
      summer: { low: 0.0914, high: 0.1370, peak: 0.3564 }
    }
  };

  const DEFAULT_SETTINGS = {
    priceMode: "total", // "total" | "spot"
    gridCompany: "n1",
    okPlan: "ok_lav",
    supplierMarkup: 0.19,
    wakeStart: 7,
    wakeEnd: 22,
    appliances: {
      washer: { id: "washer", name: "Vask · AEG 74859", emoji: "🧺", duration: 2, kwh: 0.9, programId: "c40", primary: true, alwaysAwake: false },
      oven: { id: "oven", name: "Bagning · VOSS ovn", emoji: "🥐", duration: 1, kwh: 0.9, primary: true, alwaysAwake: true },
      dishwasher: { id: "dishwasher", name: "Opvask · Siemens iQ300", emoji: "🍽️", duration: 5, kwh: 0.84, programId: "eco50", primary: false, alwaysAwake: false }
    }
  };

  const state = {
    settings: loadSettings(),
    timeScope: "awake", // "awake" | "all"
    chartDay: "today",  // "today" | "tomorrow" | "both"
    selectedApplianceId: null,
    inspectedKey: null,
    todayDateStr: "",
    tomorrowDateStr: "",
    todayHours: [],
    tomorrowHours: [],
    tomorrowStatus: "loading", // "loading" | "ready" | "pending" | "error"
    usingCache: false,
    lastUpdatedIso: null,
    lastCheckedHourKey: "",
    isFetching: false,
    forceShowInstallGuide: false
  };

  // DOM-elementer
  const els = {
    currentDatetime: document.getElementById("current-datetime"),
    refreshBtn: document.getElementById("refresh-btn"),
    settingsBtn: document.getElementById("settings-btn"),
    statusBanner: document.getElementById("status-banner"),
    heroCard: document.getElementById("hero-card"),
    heroStatusPill: document.getElementById("hero-status-pill"),
    heroStatusLabel: document.getElementById("hero-status-label"),
    heroTariffBadge: document.getElementById("hero-tariff-badge"),
    heroHeading: document.getElementById("hero-heading"),
    heroPrice: document.getElementById("hero-price"),
    heroHourRange: document.getElementById("hero-hour-range"),
    heroExtremes: document.getElementById("hero-extremes"),
    heroMinBtn: document.getElementById("hero-min-btn"),
    heroMaxBtn: document.getElementById("hero-max-btn"),
    heroNote: document.getElementById("hero-note"),
    modeAwake: document.getElementById("mode-awake"),
    modeAll: document.getElementById("mode-all"),
    modeHint: document.getElementById("mode-hint"),
    primaryAppliances: document.getElementById("primary-appliances"),
    secondaryAppliances: document.getElementById("secondary-appliances"),
    tabTomorrow: document.getElementById("tab-tomorrow"),
    tabBoth: document.getElementById("tab-both"),
    inspectorTime: document.getElementById("inspector-time"),
    inspectorSub: document.getElementById("inspector-sub"),
    inspectorPrice: document.getElementById("inspector-price"),
    inspectorZone: document.getElementById("inspector-zone"),
    inspectorBreakdown: document.getElementById("inspector-breakdown"),
    inspectorAppliances: document.getElementById("inspector-appliances"),
    chartHighlightInfo: document.getElementById("chart-highlight-info"),
    chartHighlightText: document.getElementById("chart-highlight-text"),
    clearHighlightBtn: document.getElementById("clear-highlight-btn"),
    chartPeakStrip: document.getElementById("chart-peak-strip"),
    chartWrap: document.getElementById("chart-wrap"),
    chartBars: document.getElementById("chart-bars"),
    chartAxis: document.getElementById("chart-axis"),
    hourList: document.getElementById("hour-list"),
    installCard: document.getElementById("install-card"),
    dismissInstallBtn: document.getElementById("dismiss-install-btn"),
    showInstallBtn: document.getElementById("show-install-btn"),
    lastUpdated: document.getElementById("last-updated"),
    settingsModal: document.getElementById("settings-modal"),
    closeSettingsBtn: document.getElementById("close-settings-btn"),
    settingPriceMode: document.getElementById("setting-price-mode"),
    settingGrid: document.getElementById("setting-grid"),
    settingOkPlan: document.getElementById("setting-ok-plan"),
    settingMarkup: document.getElementById("setting-markup"),
    settingWakeStart: document.getElementById("setting-wake-start"),
    settingWakeEnd: document.getElementById("setting-wake-end"),
    applianceSettingsList: document.getElementById("appliance-settings-list"),
    resetSettingsBtn: document.getElementById("reset-settings-btn")
  };

  /* ---------- Hjælpefunktioner til dansk tid og formatering ---------- */

  function getCopenhagenParts(date = new Date()) {
    const fmt = new Intl.DateTimeFormat("en-CA", {
      timeZone: COPENHAGEN_TZ,
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
      hour: "2-digit",
      minute: "2-digit",
      hourCycle: "h23"
    });
    const parts = {};
    for (const p of fmt.formatToParts(date)) {
      if (p.type !== "literal") parts[p.type] = p.value;
    }
    return {
      year: Number(parts.year),
      month: Number(parts.month),
      day: Number(parts.day),
      hour: Number(parts.hour),
      minute: Number(parts.minute),
      yearStr: parts.year,
      monthStr: parts.month,
      dayStr: parts.day,
      dateStr: `${parts.year}-${parts.month}-${parts.day}`
    };
  }

  function addDaysToDateStr(dateStr, days) {
    const [y, m, d] = dateStr.split("-").map(Number);
    const utcNoon = new Date(Date.UTC(y, m - 1, d + days, 12, 0, 0));
    const yy = utcNoon.getUTCFullYear();
    const mm = String(utcNoon.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(utcNoon.getUTCDate()).padStart(2, "0");
    return `${yy}-${mm}-${dd}`;
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function formatKr(value, decimals = 2) {
    return value.toLocaleString("da-DK", {
      minimumFractionDigits: decimals,
      maximumFractionDigits: decimals
    });
  }

  function formatHourRange(startHour, durationHours = 1) {
    const endHour = (startHour + durationHours) % 24;
    return `kl. ${pad2(startHour)}–${pad2(endHour)}`;
  }

  function formatDanishNowLabel(date = new Date()) {
    const s = new Intl.DateTimeFormat("da-DK", {
      timeZone: COPENHAGEN_TZ,
      weekday: "long",
      day: "numeric",
      month: "short",
      hour: "2-digit",
      minute: "2-digit"
    }).format(date);
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function makeHourKey(dateStr, hour) {
    return `${dateStr}-${pad2(hour)}`;
  }

  /* ---------- Indstillinger & Cache ---------- */

  function cloneDefaults() {
    return JSON.parse(JSON.stringify(DEFAULT_SETTINGS));
  }

  function loadSettings() {
    const base = cloneDefaults();
    try {
      const raw = localStorage.getItem(SETTINGS_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (parsed.priceMode === "spot" || parsed.priceMode === "total") {
        base.priceMode = parsed.priceMode;
      }
      if (parsed.gridCompany === "n1" || parsed.gridCompany === "nordenergi") {
        base.gridCompany = parsed.gridCompany;
      }
      if (typeof parsed.okPlan === "string" && OK_PLANS[parsed.okPlan]) {
        base.okPlan = parsed.okPlan;
      }
      if (typeof parsed.supplierMarkup === "number" && Number.isFinite(parsed.supplierMarkup)) {
        base.supplierMarkup = Math.max(0, Math.min(2, parsed.supplierMarkup));
      }
      if (Number.isInteger(parsed.wakeStart) && parsed.wakeStart >= 0 && parsed.wakeStart <= 22) {
        base.wakeStart = parsed.wakeStart;
      }
      if (Number.isInteger(parsed.wakeEnd) && parsed.wakeEnd >= 2 && parsed.wakeEnd <= 24) {
        base.wakeEnd = parsed.wakeEnd;
      }
      if (base.wakeEnd <= base.wakeStart) {
        base.wakeStart = 7;
        base.wakeEnd = 22;
      }
      if (parsed.appliances && typeof parsed.appliances === "object") {
        for (const id of Object.keys(base.appliances)) {
          const saved = parsed.appliances[id];
          if (saved) {
            if (Number.isInteger(saved.duration) && saved.duration >= 1 && saved.duration <= 8) {
              base.appliances[id].duration = saved.duration;
            }
            if (typeof saved.kwh === "number" && Number.isFinite(saved.kwh) && saved.kwh >= 0.1 && saved.kwh <= 20) {
              base.appliances[id].kwh = saved.kwh;
            }
            if (APPLIANCE_PROGRAMS[id]) {
              base.appliances[id].programId =
                typeof saved.programId === "string" && APPLIANCE_PROGRAMS[id][saved.programId]
                  ? saved.programId
                  : null;
            }
          }
        }
      }
    } catch {
      // Ignorér ugyldig localStorage
    }
    return base;
  }

  function saveSettings() {
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(state.settings));
    } catch {
      // Ignorér kvote-fejl
    }
  }

  function loadCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCacheDay(dateStr, rawRecords) {
    try {
      const cache = loadCache();
      cache[dateStr] = {
        savedAt: new Date().toISOString(),
        records: rawRecords
      };
      // Behold kun de seneste 4 dage i cache
      const keys = Object.keys(cache).sort();
      while (keys.length > 4) {
        const oldest = keys.shift();
        delete cache[oldest];
      }
      localStorage.setItem(CACHE_KEY, JSON.stringify(cache));
    } catch {
      // Ignorér
    }
  }

  /* ---------- Elpris-beregning (2026 Aalborg) ---------- */

  function getTariffDetails(month, hour, gridCompany) {
    const isWinter = month <= 3 || month >= 10;
    const seasonLabel = isWinter ? "Vinter" : "Sommer";
    const grid = GRID_TARIFFS_2026[gridCompany] || GRID_TARIFFS_2026.n1;
    const seasonRates = isWinter ? grid.winter : grid.summer;

    let zoneKey = "high";
    let zoneLabel = "Højlast";
    if (hour >= 0 && hour < 6) {
      zoneKey = "low";
      zoneLabel = "Lavlast";
    } else if (hour >= 17 && hour < 21) {
      zoneKey = "peak";
      zoneLabel = "Spidslast 17–21";
    }

    return {
      gridName: grid.name,
      seasonLabel,
      zoneKey,
      zoneLabel,
      gridTariff: seasonRates[zoneKey]
    };
  }

  function normalizeDayRecords(rawRecords, expectedDateStr) {
    if (!Array.isArray(rawRecords) || rawRecords.length === 0) return [];

    // Aggregér pr. dansk time (virker både for 24 time-poster og 96 kvarters-poster)
    const buckets = new Map();
    for (const item of rawRecords) {
      if (typeof item.DKK_per_kWh !== "number" || !item.time_start) continue;
      const dt = new Date(item.time_start);
      if (Number.isNaN(dt.getTime())) continue;
      const p = getCopenhagenParts(dt);
      if (expectedDateStr && p.dateStr !== expectedDateStr) continue;
      const key = makeHourKey(p.dateStr, p.hour);
      if (!buckets.has(key)) {
        buckets.set(key, {
          key,
          dateStr: p.dateStr,
          month: p.month,
          hour: p.hour,
          sumDkk: 0,
          count: 0
        });
      }
      const b = buckets.get(key);
      b.sumDkk += item.DKK_per_kWh;
      b.count += 1;
    }

    return Array.from(buckets.values())
      .sort((a, b) => a.hour - b.hour)
      .map((b) => ({
        key: b.key,
        dateStr: b.dateStr,
        month: b.month,
        hour: b.hour,
        spotExclVat: b.sumDkk / b.count
      }));
  }

  function enrichHours(normalizedHours, dayType) {
    return normalizedHours.map((item) => {
      const spotInclVat = item.spotExclVat * 1.25;
      const tariff = getTariffDetails(item.month, item.hour, state.settings.gridCompany);
      const markup = state.settings.supplierMarkup || 0;
      const totalAllIn = spotInclVat + tariff.gridTariff + ENERGINET_INCL_VAT + ELAFGIFT_INCL_VAT + markup;
      const activePrice = state.settings.priceMode === "spot" ? spotInclVat : totalAllIn;

      return {
        ...item,
        dayType, // "today" | "tomorrow"
        spotInclVat,
        tariff,
        energinetInclVat: ENERGINET_INCL_VAT,
        elafgiftInclVat: ELAFGIFT_INCL_VAT,
        markup,
        totalAllIn,
        price: activePrice,
        tone: "yellow"
      };
    });
  }

  function assignTones(allHours) {
    if (!allHours.length) return;
    const sorted = allHours.map((h) => h.price).sort((a, b) => a - b);
    const lowCut = sorted[Math.floor((sorted.length - 1) * 0.33)];
    const highCut = sorted[Math.floor((sorted.length - 1) * 0.67)];
    const spread = sorted[sorted.length - 1] - sorted[0];

    for (const h of allHours) {
      if (h.price <= 1.25) {
        h.tone = "green";
      } else if (h.price >= 3.20) {
        h.tone = "red";
      } else if (spread < 0.08) {
        h.tone = h.price < 2.20 ? "green" : "yellow";
      } else if (h.price <= lowCut) {
        h.tone = "green";
      } else if (h.price >= highCut) {
        h.tone = "red";
      } else {
        h.tone = "yellow";
      }
    }
  }

  function buildEnrichedDataset() {
    const todayEnriched = enrichHours(state.todayHours, "today");
    const tomorrowEnriched = enrichHours(state.tomorrowHours, "tomorrow");
    const combined = [...todayEnriched, ...tomorrowEnriched];
    assignTones(combined);
    return { todayEnriched, tomorrowEnriched, combined };
  }

  /* ---------- API-hentning ---------- */

  function buildApiUrl(dateStr) {
    const [year, month, day] = dateStr.split("-");
    return `https://www.elprisenligenu.dk/api/v1/prices/${year}/${month}-${day}_DK1.json`;
  }

  async function fetchDayFromApi(dateStr) {
    const res = await fetch(buildApiUrl(dateStr), { cache: "no-store" });
    if (res.status === 404) {
      return { status: "not_found", records: [] };
    }
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    const records = await res.json();
    return { status: "ok", records };
  }

  async function refreshPrices({ forceNetwork = true } = {}) {
    if (state.isFetching) return;
    const nowParts = getCopenhagenParts();
    state.todayDateStr = nowParts.dateStr;
    state.tomorrowDateStr = addDaysToDateStr(nowParts.dateStr, 1);
    state.lastCheckedHourKey = makeHourKey(nowParts.dateStr, nowParts.hour);

    // Indlæs cache straks så siden er hurtig på iPhone
    const cache = loadCache();
    if (cache[state.todayDateStr]?.records) {
      state.todayHours = normalizeDayRecords(cache[state.todayDateStr].records, state.todayDateStr);
      state.usingCache = true;
      if (cache[state.todayDateStr].savedAt) {
        state.lastUpdatedIso = cache[state.todayDateStr].savedAt;
      }
    }
    if (cache[state.tomorrowDateStr]?.records) {
      state.tomorrowHours = normalizeDayRecords(cache[state.tomorrowDateStr].records, state.tomorrowDateStr);
      state.tomorrowStatus = "ready";
    }
    renderAll();

    if (!forceNetwork) return;

    state.isFetching = true;
    els.refreshBtn.classList.add("is-spinning");

    try {
      const [todayRes, tomorrowRes] = await Promise.allSettled([
        fetchDayFromApi(state.todayDateStr),
        fetchDayFromApi(state.tomorrowDateStr)
      ]);

      let todayError = false;
      if (todayRes.status === "fulfilled" && todayRes.value.status === "ok") {
        const normalized = normalizeDayRecords(todayRes.value.records, state.todayDateStr);
        if (normalized.length > 0) {
          state.todayHours = normalized;
          saveCacheDay(state.todayDateStr, todayRes.value.records);
          state.usingCache = false;
          state.lastUpdatedIso = new Date().toISOString();
        }
      } else {
        todayError = true;
      }

      if (tomorrowRes.status === "fulfilled") {
        if (tomorrowRes.value.status === "ok") {
          const normalizedTom = normalizeDayRecords(tomorrowRes.value.records, state.tomorrowDateStr);
          if (normalizedTom.length > 0) {
            state.tomorrowHours = normalizedTom;
            saveCacheDay(state.tomorrowDateStr, tomorrowRes.value.records);
            state.tomorrowStatus = "ready";
          } else {
            state.tomorrowHours = [];
            state.tomorrowStatus = "pending";
          }
        } else {
          state.tomorrowHours = [];
          state.tomorrowStatus = "pending";
        }
      } else if (!state.tomorrowHours.length) {
        state.tomorrowStatus = "error";
      }

      if (todayError && state.todayHours.length === 0) {
        showBanner("Kunne ikke hente dagens elpriser. Tjek internetforbindelsen og prøv igen.", true);
      } else if (todayError && state.usingCache) {
        showBanner("Viser gemte priser (kunne ikke opdatere lige nu).", false);
      } else {
        hideBanner();
      }
    } finally {
      state.isFetching = false;
      els.refreshBtn.classList.remove("is-spinning");
      renderAll();
    }
  }

  function showBanner(msg, isError) {
    els.statusBanner.textContent = msg;
    els.statusBanner.classList.toggle("is-error", Boolean(isError));
    els.statusBanner.classList.remove("hidden");
  }

  function hideBanner() {
    els.statusBanner.classList.add("hidden");
  }

  /* ---------- Beregning af bedste tidspunkt til vask & bagning ---------- */

  function isWindowContiguous(slice) {
    for (let i = 1; i < slice.length; i++) {
      const prev = slice[i - 1];
      const curr = slice[i];
      if (curr.dateStr === prev.dateStr && curr.hour === prev.hour + 1) continue;
      if (curr.dateStr === addDaysToDateStr(prev.dateStr, 1) && prev.hour === 23 && curr.hour === 0) continue;
      return false;
    }
    return true;
  }

  function isWindowAwake(slice) {
    const start = state.settings.wakeStart;
    const end = state.settings.wakeEnd;
    if (!slice.length) return false;
    const firstDate = slice[0].dateStr;
    // I vågen tid skal hele opgaven ligge på samme dag inden for [wakeStart, wakeEnd)
    for (const h of slice) {
      if (h.dateStr !== firstDate) return false;
      if (h.hour < start || h.hour >= end) return false;
    }
    return true;
  }

  function describeStartLabel(startItem, durationHours, nowParts) {
    const nowHour = nowParts.hour;
    const isToday = startItem.dateStr === state.todayDateStr;
    const range = formatHourRange(startItem.hour, durationHours);

    if (isToday && startItem.hour === nowHour) {
      return `Start nu! · ${range}`;
    }
    if (isToday) {
      const diff = startItem.hour - nowHour;
      if (diff === 1) return `Om 1 time · ${range}`;
      if (diff === 2) return `Om 2 timer · ${range}`;
      if (startItem.hour >= 21 || startItem.hour < 6) {
        return startItem.hour >= 21 ? `I aften · ${range}` : `I nat · ${range}`;
      }
      return `I dag · ${range}`;
    }
    if (startItem.hour >= 0 && startItem.hour < 6) {
      return `I nat · ${range}`;
    }
    return `I morgen · ${range}`;
  }

  function findBestWindowForAppliance(appliance, remainingHours, nowParts) {
    const dur = appliance.duration;
    const kwh = appliance.kwh;
    if (remainingHours.length === 0) return null;

    // Bagning/ovn holdes som udgangspunkt i vågen tid, medmindre brugeren har valgt "Inkl. nat"
    // Plan: "Bagning / Ovn bruger som udgangspunkt vågen tid (og viser tydelig badge hvis man er i Inkl. nat-visning, eller holder bagning i vågen tid med tydelig mærkat 'Vågen tid')"
    const requireAwake = state.timeScope === "awake" || appliance.alwaysAwake;

    const candidates = [];
    for (let i = 0; i <= remainingHours.length - dur; i++) {
      const slice = remainingHours.slice(i, i + dur);
      if (!isWindowContiguous(slice)) continue;
      if (requireAwake && !isWindowAwake(slice)) continue;
      const avgPrice = slice.reduce((acc, h) => acc + h.price, 0) / dur;
      candidates.push({ slice, avgPrice, cost: avgPrice * kwh });
    }

    let fallbackUsed = false;
    if (candidates.length === 0) {
      // Fallback: hvis dagen næsten er slut og morgenpriser mangler, brug bedste resterende vindue i dag
      fallbackUsed = true;
      for (let i = 0; i <= remainingHours.length - dur; i++) {
        const slice = remainingHours.slice(i, i + dur);
        if (!isWindowContiguous(slice)) continue;
        const avgPrice = slice.reduce((acc, h) => acc + h.price, 0) / dur;
        candidates.push({ slice, avgPrice, cost: avgPrice * kwh });
      }
    }

    // Hvis der stadig er færre timer tilbage end varigheden (fx kl. 23 uden morgendata)
    if (candidates.length === 0) {
      const slice = remainingHours.slice(0);
      const avgPrice = slice.reduce((acc, h) => acc + h.price, 0) / slice.length;
      return {
        best: { slice, avgPrice, cost: avgPrice * kwh },
        now: { slice, avgPrice, cost: avgPrice * kwh },
        savingsKr: 0,
        savingsPct: 0,
        isNowBest: true,
        requireAwake,
        fallbackUsed: true,
        label: describeStartLabel(slice[0], slice.length, nowParts)
      };
    }

    candidates.sort((a, b) => a.avgPrice - b.avgPrice);
    const best = candidates[0];

    // Pris hvis man starter NU
    const nowSlice = remainingHours.slice(0, Math.min(dur, remainingHours.length));
    const nowAvg = nowSlice.reduce((acc, h) => acc + h.price, 0) / nowSlice.length;
    const nowObj = { slice: nowSlice, avgPrice: nowAvg, cost: nowAvg * kwh };

    const savingsKr = Math.max(0, nowObj.cost - best.cost);
    const savingsPct = nowObj.cost > 0 ? Math.round((savingsKr / nowObj.cost) * 100) : 0;
    const isNowBest = best.slice[0].key === remainingHours[0].key || savingsKr < 0.10;

    return {
      best,
      now: nowObj,
      savingsKr,
      savingsPct,
      isNowBest,
      requireAwake,
      fallbackUsed,
      label: isNowBest
        ? `Start nu! · ${formatHourRange(remainingHours[0].hour, dur)}`
        : describeStartLabel(best.slice[0], dur, nowParts)
    };
  }

  /* ---------- Rendering ---------- */

  function renderAll() {
    const nowParts = getCopenhagenParts();
    els.currentDatetime.textContent = formatDanishNowLabel(new Date());

    const { todayEnriched, tomorrowEnriched, combined } = buildEnrichedDataset();
    const currentKey = makeHourKey(nowParts.dateStr, nowParts.hour);
    const currentIdx = combined.findIndex((h) => h.key === currentKey);
    const remainingHours = currentIdx >= 0 ? combined.slice(currentIdx) : combined;
    const currentHourObj = currentIdx >= 0 ? combined[currentIdx] : todayEnriched[0] || null;

    // Opdater dag-faner
    updateDayTabs(tomorrowEnriched.length > 0);

    // 1. Hero-kort
    renderHero(currentHourObj, remainingHours, tomorrowEnriched.length > 0);

    // 2. Apparater (vask & bagning m.m.)
    const applianceResults = renderAppliances(remainingHours, nowParts);

    // 3. Interaktiv graf & inspektør
    renderChart(todayEnriched, tomorrowEnriched, combined, currentKey, applianceResults);

    // 4. Udfoldelig liste
    renderHourList(remainingHours, currentKey);

    // 5. Footer & Install-kort
    renderFooterAndInstall();
  }

  function updateDayTabs(hasTomorrow) {
    if (hasTomorrow) {
      els.tabTomorrow.textContent = "I morgen";
      els.tabTomorrow.classList.remove("is-pending");
      els.tabBoth.classList.remove("hidden");
    } else {
      els.tabTomorrow.textContent = "I morgen (~13)";
      els.tabTomorrow.classList.add("is-pending");
      els.tabBoth.classList.add("hidden");
      if (state.chartDay === "both") {
        state.chartDay = "today";
      }
    }

    document.querySelectorAll(".day-tab").forEach((btn) => {
      const active = btn.dataset.day === state.chartDay;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function renderHero(currentHourObj, remainingHours, hasTomorrow) {
    els.heroCard.classList.remove("tone-green", "tone-yellow", "tone-red");
    els.heroStatusPill.classList.remove("tone-green", "tone-yellow", "tone-red");
    els.heroTariffBadge.classList.remove("is-peak", "is-low");

    if (!currentHourObj) {
      els.heroStatusLabel.textContent = "Venter på data";
      els.heroHeading.textContent = "Henter elpriser for Aalborg…";
      els.heroPrice.textContent = "— kr.";
      els.heroHourRange.textContent = "kl. —";
      els.heroTariffBadge.textContent = "—";
      els.heroExtremes.classList.add("hidden");
      els.heroNote.textContent = "Forbinder til elprisenligenu.dk…";
      return;
    }

    const tone = currentHourObj.tone;
    els.heroCard.classList.add(`tone-${tone}`);
    els.heroStatusPill.classList.add(`tone-${tone}`);

    if (currentHourObj.price >= 5.0) {
      els.heroStatusLabel.textContent = "Ekstremt dyr";
      els.heroHeading.textContent = "Meget dyr spidsbelastning — vent hvis du kan";
    } else if (tone === "green") {
      els.heroStatusLabel.textContent = "Billig strøm";
      els.heroHeading.textContent = "Billig lige nu — sæt bare gang i den";
    } else if (tone === "yellow") {
      els.heroStatusLabel.textContent = "Normal pris";
      els.heroHeading.textContent = "Normal pris — der kommer billigere timer";
    } else {
      els.heroStatusLabel.textContent = "Dyr strøm";
      els.heroHeading.textContent = "Dyr lige nu — vent hvis du kan";
    }

    els.heroPrice.textContent = `${formatKr(currentHourObj.price)} kr.`;
    els.heroHourRange.textContent = formatHourRange(currentHourObj.hour, 1);

    if (state.settings.priceMode === "spot") {
      els.heroTariffBadge.textContent = "Ren spotpris + moms";
    } else {
      els.heroTariffBadge.textContent = `${currentHourObj.tariff.gridName} · ${currentHourObj.tariff.zoneLabel}`;
      if (currentHourObj.tariff.zoneKey === "peak") {
        els.heroTariffBadge.classList.add("is-peak");
      } else if (currentHourObj.tariff.zoneKey === "low") {
        els.heroTariffBadge.classList.add("is-low");
      }
    }

    // Find billigste og dyreste kommende time
    const upcoming = remainingHours.length ? remainingHours : [currentHourObj];
    const cheapest = upcoming.reduce((min, h) => (h.price < min.price ? h : min), upcoming[0]);
    const mostExpensive = upcoming.reduce((max, h) => (h.price > max.price ? h : max), upcoming[0]);

    const cheapestDay = cheapest.dateStr === state.todayDateStr ? "i dag" : "i morgen";
    const expensiveDay = mostExpensive.dateStr === state.todayDateStr ? "i dag" : "i morgen";

    els.heroExtremes.classList.remove("hidden");

    els.heroMinBtn.dataset.key = cheapest.key;
    els.heroMinBtn.dataset.dayType = cheapest.dayType;
    els.heroMinBtn.innerHTML = `
      <span class="hero-extreme-btn-left">
        <span class="hero-extreme-dot" aria-hidden="true"></span>
        <span>Billigst: ${cheapestDay} ${formatHourRange(cheapest.hour, 1)}</span>
      </span>
      <span class="hero-extreme-price">${formatKr(cheapest.price)} kr./kWh</span>
    `;

    const isExtremePeak = mostExpensive.price >= 5.0;
    const peakTitle = isExtremePeak ? "Høj spidsbelastning" : "Dyreste spids";
    els.heroMaxBtn.classList.toggle("is-extreme", isExtremePeak);
    els.heroMaxBtn.dataset.key = mostExpensive.key;
    els.heroMaxBtn.dataset.dayType = mostExpensive.dayType;
    els.heroMaxBtn.innerHTML = `
      <span class="hero-extreme-btn-left">
        <span class="hero-extreme-dot" aria-hidden="true"></span>
        <span>${peakTitle}: ${expensiveDay} ${formatHourRange(mostExpensive.hour, 1)}</span>
      </span>
      <span class="hero-extreme-price">${formatKr(mostExpensive.price)} kr./kWh</span>
    `;

    els.heroNote.textContent = hasTomorrow
      ? "Morgendagens priser er klar."
      : "Morgendagens priser kommer ca. kl. 13.";
  }

  function renderAppliances(remainingHours, nowParts) {
    const startH = pad2(state.settings.wakeStart);
    const endH = pad2(state.settings.wakeEnd);
    els.modeHint.textContent =
      state.timeScope === "awake"
        ? `Finder bedste tidspunkt i vågen tid (kl. ${startH}–${endH}).`
        : "Søger også i nattetimerne (god til vask/opvask med timer).";

    els.modeAwake.classList.toggle("is-active", state.timeScope === "awake");
    els.modeAwake.setAttribute("aria-selected", String(state.timeScope === "awake"));
    els.modeAll.classList.toggle("is-active", state.timeScope === "all");
    els.modeAll.setAttribute("aria-selected", String(state.timeScope === "all"));

    els.primaryAppliances.innerHTML = "";
    els.secondaryAppliances.innerHTML = "";

    const results = {};
    const list = Object.values(state.settings.appliances);

    for (const app of list) {
      const res = findBestWindowForAppliance(app, remainingHours, nowParts);
      results[app.id] = res;

      const card = document.createElement("div");
      card.setAttribute("role", "button");
      card.tabIndex = 0;
      card.className = `appliance-card ${app.primary ? "is-primary" : "is-secondary"} ${
        state.selectedApplianceId === app.id ? "is-selected" : ""
      }`;
      card.dataset.applianceId = app.id;

      let badgeText = "Vent";
      let badgeClass = "is-wait";
      if (res && res.isNowBest) {
        badgeText = "Start nu";
        badgeClass = "is-now";
      } else if (app.alwaysAwake && state.timeScope === "all") {
        badgeText = "Vågen tid";
        badgeClass = "is-awake";
      }

      const bestTimeText = res ? res.label : "Ingen priser endnu";
      const bestCostText = res ? `${formatKr(res.best.cost)} kr.` : "—";

      let saveText = "";
      if (res) {
        if (res.isNowBest) {
          saveText = "Bedste pris lige nu";
        } else if (res.savingsKr >= 0.10) {
          saveText = `Spar ${formatKr(res.savingsKr)} kr. (${res.savingsPct}%)`;
        } else {
          saveText = "Næsten samme pris nu";
        }
      }

      const nowCompareHtml = res
        ? `<div class="app-now-compare">Starter du nu: <strong>${formatKr(res.now.cost)} kr.</strong>${
            res.fallbackUsed ? " · (før kl. 13 vises resten af i dag)" : ""
          }</div>`
        : "";

      const kwhLabel = app.kwh.toLocaleString("da-DK", {
        minimumFractionDigits: 1,
        maximumFractionDigits: 2
      });

      const programs = APPLIANCE_PROGRAMS[app.id];
      const programPillsHtml = programs
        ? `<div class="program-pills" role="group" aria-label="Programmer til ${app.name}">
            ${Object.values(programs)
              .map(
                (prog) =>
                  `<button type="button" class="program-pill ${
                    app.programId === prog.id ? "is-active" : ""
                  }" data-program-id="${prog.id}">${prog.label}</button>`
              )
              .join("")}
          </div>`
        : "";

      card.innerHTML = `
        <div class="app-card-top">
          <div class="app-card-identity">
            <span class="app-emoji" aria-hidden="true">${app.emoji}</span>
            <div>
              <div class="app-name">${app.name}</div>
              <div class="app-meta">${app.duration} ${app.duration === 1 ? "time" : "timer"} · ${kwhLabel} kWh</div>
            </div>
          </div>
          <span class="app-badge ${badgeClass}">${badgeText}</span>
        </div>
        ${programPillsHtml}
        <div class="app-best-time">${bestTimeText}</div>
        <div class="app-cost-row">
          <span class="app-best-cost">Ca. ${bestCostText}</span>
          <span class="app-save-text">${saveText}</span>
        </div>
        ${nowCompareHtml}
      `;

      if (programs) {
        card.querySelectorAll(".program-pill").forEach((pill) => {
          pill.addEventListener("click", (e) => {
            e.stopPropagation();
            const prog = programs[pill.dataset.programId];
            if (!prog) return;
            state.settings.appliances[app.id].duration = prog.duration;
            state.settings.appliances[app.id].kwh = prog.kwh;
            state.settings.appliances[app.id].programId = prog.id;
            saveSettings();
            renderAll();
          });
        });
      }

      const toggleSelectCard = () => {
        const selecting = state.selectedApplianceId !== app.id;
        if (!selecting) {
          state.selectedApplianceId = null;
        } else {
          state.selectedApplianceId = app.id;
          const r = results[app.id];
          if (r && r.best.slice.length > 0) {
            const hasToday = r.best.slice.some((h) => h.dateStr === state.todayDateStr);
            const hasTomorrow = r.best.slice.some((h) => h.dateStr === state.tomorrowDateStr);
            if (hasToday && hasTomorrow) {
              state.chartDay = "both";
            } else if (hasTomorrow) {
              state.chartDay = "tomorrow";
            } else {
              state.chartDay = "today";
            }
            state.inspectedKey = r.best.slice[0].key;
          }
        }
        renderAll();
        if (selecting) {
          const chartEl = els.chartWrap.closest(".chart-card");
          if (chartEl) {
            const rect = chartEl.getBoundingClientRect();
            if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
              chartEl.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        }
      };

      card.addEventListener("click", toggleSelectCard);
      card.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleSelectCard();
        }
      });

      if (app.primary) {
        els.primaryAppliances.appendChild(card);
      } else {
        els.secondaryAppliances.appendChild(card);
      }
    }

    return results;
  }

  function renderChart(todayEnriched, tomorrowEnriched, combined, currentKey, applianceResults) {
    let series = todayEnriched;
    if (state.chartDay === "tomorrow") {
      series = tomorrowEnriched;
    } else if (state.chartDay === "both") {
      series = combined;
    }

    // Highlight-vindue for valgt apparat
    const selectedApp = state.selectedApplianceId ? state.settings.appliances[state.selectedApplianceId] : null;
    const selectedRes = selectedApp ? applianceResults[selectedApp.id] : null;
    const windowKeys = new Set(selectedRes ? selectedRes.best.slice.map((h) => h.key) : []);

    if (selectedApp && selectedRes) {
      els.chartHighlightInfo.classList.remove("hidden");
      els.chartHighlightText.textContent = `${selectedApp.emoji} ${selectedApp.name}: ${selectedRes.label} (${formatKr(selectedRes.best.cost)} kr.)`;
    } else {
      els.chartHighlightInfo.classList.add("hidden");
    }

    els.chartBars.innerHTML = "";
    els.chartAxis.innerHTML = "";

    if (!series.length) {
      els.chartPeakStrip.classList.add("hidden");
      els.chartWrap.classList.remove("has-raised-peak");
      const empty = document.createElement("div");
      empty.style.cssText = "width:100%;text-align:center;align-self:center;color:var(--text-secondary);font-size:0.88rem;padding:24px 8px;";
      empty.textContent =
        state.chartDay === "tomorrow"
          ? "Morgendagens elpriser offentliggøres ca. kl. 13:00."
          : "Ingen prisdata at vise endnu.";
      els.chartBars.appendChild(empty);
      renderInspector(null, combined);
      return;
    }

    // Sørg for en gyldig inspiceret time
    if (!state.inspectedKey || !series.some((h) => h.key === state.inspectedKey)) {
      const nowInSeries = series.find((h) => h.key === currentKey);
      state.inspectedKey = nowInSeries ? nowInSeries.key : series[0].key;
    }

    const peakHour = series.reduce((max, h) => (h.price > max.price ? h : max), series[0]);
    const peakDayLabel = peakHour.dateStr === state.todayDateStr ? "i dag" : "i morgen";
    const isPeakExtreme = peakHour.price >= 5.0;
    els.chartPeakStrip.classList.remove("hidden");
    els.chartPeakStrip.classList.toggle("is-extreme", isPeakExtreme);
    els.chartPeakStrip.dataset.key = peakHour.key;
    els.chartPeakStrip.dataset.dayType = peakHour.dayType;
    els.chartPeakStrip.innerHTML = `
      <span>${isPeakExtreme ? "Høj spidsbelastning" : "Dyreste spidsbelastning"} ${peakDayLabel}: ${formatHourRange(peakHour.hour, 1)}</span>
      <strong>${formatKr(peakHour.price)} kr./kWh</strong>
    `;

    const maxPrice = Math.max(...series.map((h) => h.price), 0.5);
    const minPrice = Math.min(...series.map((h) => h.price), 0);
    const baseline = minPrice < 0 ? minPrice : 0;
    const range = Math.max(maxPrice - baseline, 0.25);

    const nowParts = getCopenhagenParts();
    const nowIdx = series.findIndex((h) => h.key === currentKey);
    const peakIdx = series.findIndex((h) => h.key === peakHour.key);
    const raisePeakTag =
      nowIdx >= 0 && peakIdx >= 0 && peakIdx !== nowIdx && Math.abs(peakIdx - nowIdx) <= 5;
    els.chartWrap.classList.toggle("has-raised-peak", raisePeakTag);

    series.forEach((h, idx) => {
      const col = document.createElement("div");
      col.className = "chart-bar-col";
      col.dataset.key = h.key;

      const isNow = h.key === currentKey;
      const isPeakMax = h.key === peakHour.key;
      const isPast = h.dateStr === state.todayDateStr && h.hour < nowParts.hour;
      const isPeak = h.hour >= 17 && h.hour < 21;
      const isInWindow = windowKeys.has(h.key);
      const isActive = h.key === state.inspectedKey;
      const isDaySplit = state.chartDay === "both" && idx > 0 && h.hour === 0;
      const edgeClass = idx <= 1 ? " is-edge-left" : idx >= series.length - 2 ? " is-edge-right" : "";

      if (isPast) col.classList.add("is-past");
      if (isPeak) col.classList.add("is-peak-hour");
      if (isInWindow) col.classList.add("is-window");
      if (isActive) col.classList.add("is-active");
      if (isDaySplit) col.classList.add("is-day-split");

      if (isNow) {
        const tag = document.createElement("span");
        tag.className = `bar-now-tag${isPeakMax ? " is-peak-max" : ""}${edgeClass}`;
        tag.textContent = isPeakMax ? "NU · TOP" : "NU";
        col.appendChild(tag);
      } else if (isPeakMax) {
        const tag = document.createElement("span");
        tag.className = `bar-peak-tag${raisePeakTag ? " is-raised" : ""}${edgeClass}`;
        tag.textContent = `${formatKr(peakHour.price, 1)} kr`;
        col.appendChild(tag);
      }

      const bar = document.createElement("div");
      bar.className = `chart-bar tone-${h.tone}`;
      const pct = Math.max(8, Math.round(((h.price - baseline) / range) * 100));
      bar.style.height = `${pct}%`;
      col.appendChild(bar);

      els.chartBars.appendChild(col);
    });

    // Akse-labels
    const labels =
      state.chartDay === "both"
        ? ["00", "12", "I morgen", "12", "23"]
        : ["00", "06", "12", "18", "23"];
    for (const lbl of labels) {
      const span = document.createElement("span");
      span.textContent = lbl;
      els.chartAxis.appendChild(span);
    }

    const activeHour = series.find((h) => h.key === state.inspectedKey) || series[0];
    renderInspector(activeHour, combined);
  }

  function renderInspector(hourObj, combined) {
    if (!hourObj) {
      els.inspectorTime.textContent = "Ingen time valgt";
      els.inspectorSub.textContent = "Morgendagens priser er ikke udkommet endnu";
      els.inspectorPrice.textContent = "—";
      els.inspectorZone.textContent = "—";
      els.inspectorBreakdown.innerHTML = "";
      els.inspectorAppliances.innerHTML = "";
      return;
    }

    const dayLabel = hourObj.dateStr === state.todayDateStr ? "I dag" : "I morgen";
    els.inspectorTime.textContent = `${dayLabel} · ${formatHourRange(hourObj.hour, 1)}`;
    els.inspectorPrice.textContent = `${formatKr(hourObj.price)} kr./kWh`;

    if (state.settings.priceMode === "spot") {
      els.inspectorSub.textContent = "Ren spotpris inkl. moms (uden nettarif)";
      els.inspectorZone.textContent = "DK1 Vestdanmark";
      els.inspectorBreakdown.innerHTML = `<span>Spot inkl. moms: <strong>${formatKr(hourObj.spotInclVat)} kr.</strong></span>`;
    } else {
      const plan = OK_PLANS[state.settings.okPlan] || OK_PLANS.custom;
      els.inspectorSub.textContent = `${hourObj.tariff.gridName} (${hourObj.tariff.seasonLabel}) · ${plan.label}`;
      els.inspectorZone.textContent = hourObj.tariff.zoneLabel;
      const parts = [
        `Spot+moms: <strong>${formatKr(hourObj.spotInclVat)} kr.</strong>`,
        `Nettarif: <strong>${formatKr(hourObj.tariff.gridTariff)} kr.</strong>`,
        `Energinet+afgift: <strong>${formatKr(hourObj.energinetInclVat + hourObj.elafgiftInclVat)} kr.</strong>`,
        `${plan.shortLabel}: <strong>${formatKr(hourObj.markup)} kr.</strong>`
      ];
      els.inspectorBreakdown.innerHTML = parts.map((p) => `<span>${p}</span>`).join("");
    }

    // Beregn hvad 1 vask og 1 times bagning koster ved start i denne time
    const idx = combined.findIndex((h) => h.key === hourObj.key);
    const washer = state.settings.appliances.washer;
    const oven = state.settings.appliances.oven;

    const washerSlice = idx >= 0 ? combined.slice(idx, idx + washer.duration) : [hourObj];
    const washerAvg = washerSlice.reduce((s, h) => s + h.price, 0) / washerSlice.length;
    const washerCost = washerAvg * washer.kwh;

    const ovenCost = hourObj.price * oven.kwh;

    els.inspectorAppliances.innerHTML = `
      <span class="inspector-chip">${washer.emoji} 1 vask ved start her: ${formatKr(washerCost)} kr.</span>
      <span class="inspector-chip">${oven.emoji} 1 t bagning her: ${formatKr(ovenCost)} kr.</span>
    `;
  }

  function renderHourList(remainingHours, currentKey) {
    els.hourList.innerHTML = "";
    if (!remainingHours.length) {
      els.hourList.innerHTML = `<div class="hour-row"><span>Ingen timer tilgængelige endnu.</span></div>`;
      return;
    }

    for (const h of remainingHours) {
      const row = document.createElement("div");
      row.className = `hour-row ${h.key === currentKey ? "is-now" : ""}`;
      const dayLabel = h.dateStr === state.todayDateStr ? "I dag" : "I morgen";
      const isPeak = h.tariff.zoneKey === "peak" && state.settings.priceMode === "total";
      const tag = h.key === currentKey
        ? `<span class="hour-tag">Nu</span>`
        : isPeak
          ? `<span class="hour-tag is-peak">Spidslast</span>`
          : "";

      row.innerHTML = `
        <div class="hour-row-left">
          <span class="hour-dot tone-${h.tone}"></span>
          <span>${dayLabel} ${formatHourRange(h.hour, 1)}</span>
          ${tag}
        </div>
        <span class="hour-row-price">${formatKr(h.price)} kr./kWh</span>
      `;
      els.hourList.appendChild(row);
    }
  }

  function renderFooterAndInstall() {
    if (state.lastUpdatedIso) {
      const dt = new Date(state.lastUpdatedIso);
      const timeStr = new Intl.DateTimeFormat("da-DK", {
        timeZone: COPENHAGEN_TZ,
        hour: "2-digit",
        minute: "2-digit"
      }).format(dt);
      els.lastUpdated.textContent = `Opdateret kl. ${timeStr}`;
    }

    const isStandalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      window.navigator.standalone === true;
    const isIOS =
      /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
    const dismissed = localStorage.getItem(INSTALL_DISMISSED_KEY) === "1";

    if (state.forceShowInstallGuide) {
      els.installCard.classList.remove("hidden");
    } else if (!isIOS || isStandalone || dismissed) {
      els.installCard.classList.add("hidden");
    } else {
      els.installCard.classList.remove("hidden");
    }
  }

  /* ---------- Touch scrubbing på søjlegrafen ---------- */

  function inspectBarAtClientX(clientX) {
    const cols = Array.from(els.chartBars.querySelectorAll(".chart-bar-col"));
    if (!cols.length) return;
    const rect = els.chartBars.getBoundingClientRect();
    const relX = Math.max(0, Math.min(rect.width - 1, clientX - rect.left));
    const idx = Math.min(cols.length - 1, Math.floor((relX / rect.width) * cols.length));
    const key = cols[idx]?.dataset.key;
    if (key && key !== state.inspectedKey) {
      state.inspectedKey = key;
      const { combined } = buildEnrichedDataset();
      const target = combined.find((h) => h.key === key);
      cols.forEach((c) => c.classList.toggle("is-active", c.dataset.key === key));
      renderInspector(target, combined);
    }
  }

  function setupChartInteractions() {
    let scrubbing = false;

    els.chartBars.addEventListener("pointerdown", (e) => {
      scrubbing = true;
      inspectBarAtClientX(e.clientX);
    });

    window.addEventListener("pointermove", (e) => {
      if (!scrubbing) return;
      inspectBarAtClientX(e.clientX);
    });

    window.addEventListener("pointerup", () => {
      scrubbing = false;
    });

    window.addEventListener("pointercancel", () => {
      scrubbing = false;
    });
  }

  /* ---------- Indstillinger-modal ---------- */

  function populateHourSelects() {
    els.settingWakeStart.innerHTML = "";
    els.settingWakeEnd.innerHTML = "";
    for (let h = 0; h <= 23; h++) {
      const opt1 = document.createElement("option");
      opt1.value = String(h);
      opt1.textContent = `kl. ${pad2(h)}:00`;
      els.settingWakeStart.appendChild(opt1);
    }
    for (let h = 1; h <= 24; h++) {
      const opt2 = document.createElement("option");
      opt2.value = String(h);
      opt2.textContent = h === 24 ? "kl. 24:00 (midnat)" : `kl. ${pad2(h)}:00`;
      els.settingWakeEnd.appendChild(opt2);
    }
  }

  function openSettings() {
    els.settingPriceMode.value = state.settings.priceMode;
    els.settingGrid.value = state.settings.gridCompany;
    els.settingOkPlan.value = state.settings.okPlan;
    els.settingMarkup.value = state.settings.supplierMarkup.toFixed(2);
    els.settingWakeStart.value = String(state.settings.wakeStart);
    els.settingWakeEnd.value = String(state.settings.wakeEnd);

    els.applianceSettingsList.innerHTML = "";
    for (const app of Object.values(state.settings.appliances)) {
      const row = document.createElement("div");
      row.className = "app-setting-row";
      row.innerHTML = `
        <div class="app-setting-name">${app.emoji} ${app.name}</div>
        <div class="app-setting-fields">
          <div class="app-setting-field">
            <label for="app-dur-${app.id}">Varighed (timer)</label>
            <input id="app-dur-${app.id}" type="number" min="1" max="8" step="1" inputmode="numeric" value="${app.duration}" data-app-id="${app.id}" data-field="duration">
          </div>
          <div class="app-setting-field">
            <label for="app-kwh-${app.id}">Forbrug (kWh)</label>
            <input id="app-kwh-${app.id}" type="number" min="0.1" max="20" step="0.1" inputmode="decimal" value="${app.kwh}" data-app-id="${app.id}" data-field="kwh">
          </div>
        </div>
      `;
      els.applianceSettingsList.appendChild(row);
    }

    els.settingsModal.classList.remove("hidden");
  }

  function applyAndCloseSettings() {
    state.settings.priceMode = els.settingPriceMode.value === "spot" ? "spot" : "total";
    state.settings.gridCompany = els.settingGrid.value === "nordenergi" ? "nordenergi" : "n1";
    state.settings.okPlan = OK_PLANS[els.settingOkPlan.value] ? els.settingOkPlan.value : "custom";

    const markup = parseFloat(String(els.settingMarkup.value).replace(",", "."));
    state.settings.supplierMarkup = Number.isFinite(markup) ? Math.max(0, Math.min(2, markup)) : 0;

    let wakeStart = parseInt(els.settingWakeStart.value, 10);
    let wakeEnd = parseInt(els.settingWakeEnd.value, 10);
    if (!Number.isInteger(wakeStart)) wakeStart = 7;
    if (!Number.isInteger(wakeEnd) || wakeEnd <= wakeStart) wakeEnd = Math.min(24, Math.max(wakeStart + 1, 22));
    state.settings.wakeStart = wakeStart;
    state.settings.wakeEnd = wakeEnd;

    els.applianceSettingsList.querySelectorAll("input").forEach((input) => {
      const id = input.dataset.appId;
      const field = input.dataset.field;
      const app = state.settings.appliances[id];
      if (!app) return;
      if (field === "duration") {
        const val = parseInt(input.value, 10);
        if (Number.isInteger(val) && val >= 1 && val <= 8) app.duration = val;
      } else if (field === "kwh") {
        const val = parseFloat(String(input.value).replace(",", "."));
        if (Number.isFinite(val) && val >= 0.1 && val <= 20) app.kwh = val;
      }
    });

    for (const [id, programs] of Object.entries(APPLIANCE_PROGRAMS)) {
      const app = state.settings.appliances[id];
      if (!app) continue;
      const matchingProg = Object.values(programs).find(
        (p) => p.duration === app.duration && Math.abs(p.kwh - app.kwh) < 0.001
      );
      app.programId = matchingProg ? matchingProg.id : null;
    }

    saveSettings();
    els.settingsModal.classList.add("hidden");
    renderAll();
  }

  /* ---------- Event listeners & Livscyklus ---------- */

  function bindEvents() {
    els.refreshBtn.addEventListener("click", () => {
      refreshPrices({ forceNetwork: true });
    });

    els.modeAwake.addEventListener("click", () => {
      state.timeScope = "awake";
      renderAll();
    });

    els.modeAll.addEventListener("click", () => {
      state.timeScope = "all";
      renderAll();
    });

    document.querySelectorAll(".day-tab").forEach((tab) => {
      tab.addEventListener("click", () => {
        state.chartDay = tab.dataset.day;
        state.inspectedKey = null;
        renderAll();
      });
    });

    els.clearHighlightBtn.addEventListener("click", () => {
      state.selectedApplianceId = null;
      renderAll();
    });

    const focusChartHourFromBtn = (btn) => {
      const key = btn.dataset.key;
      const dayType = btn.dataset.dayType;
      if (!key) return;
      if (dayType && state.chartDay !== "both" && state.chartDay !== dayType) {
        state.chartDay = dayType;
      }
      state.inspectedKey = key;
      renderAll();
      const chartEl = els.chartWrap.closest(".chart-card");
      if (chartEl) {
        const rect = chartEl.getBoundingClientRect();
        if (rect.top < 0 || rect.top > window.innerHeight * 0.55) {
          chartEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }
    };

    els.chartPeakStrip.addEventListener("click", () => focusChartHourFromBtn(els.chartPeakStrip));
    els.heroMinBtn.addEventListener("click", () => focusChartHourFromBtn(els.heroMinBtn));
    els.heroMaxBtn.addEventListener("click", () => focusChartHourFromBtn(els.heroMaxBtn));

    els.dismissInstallBtn.addEventListener("click", () => {
      state.forceShowInstallGuide = false;
      localStorage.setItem(INSTALL_DISMISSED_KEY, "1");
      els.installCard.classList.add("hidden");
    });

    els.showInstallBtn.addEventListener("click", () => {
      state.forceShowInstallGuide = true;
      localStorage.removeItem(INSTALL_DISMISSED_KEY);
      els.installCard.classList.remove("hidden");
      els.installCard.scrollIntoView({ behavior: "smooth", block: "center" });
    });

    els.settingsBtn.addEventListener("click", openSettings);
    els.closeSettingsBtn.addEventListener("click", applyAndCloseSettings);
    els.settingsModal.addEventListener("click", (e) => {
      if (e.target === els.settingsModal) applyAndCloseSettings();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !els.settingsModal.classList.contains("hidden")) {
        applyAndCloseSettings();
      }
    });

    els.settingOkPlan.addEventListener("change", () => {
      const plan = OK_PLANS[els.settingOkPlan.value];
      if (plan && plan.markup !== null) {
        els.settingMarkup.value = plan.markup.toFixed(2);
      }
    });

    els.settingMarkup.addEventListener("input", () => {
      const val = parseFloat(String(els.settingMarkup.value).replace(",", "."));
      const selected = OK_PLANS[els.settingOkPlan.value];
      if (!selected || selected.markup === null || !Number.isFinite(val) || Math.abs(val - selected.markup) > 0.001) {
        els.settingOkPlan.value = "custom";
      }
    });

    els.resetSettingsBtn.addEventListener("click", () => {
      state.settings = cloneDefaults();
      saveSettings();
      openSettings();
      renderAll();
    });

    // Opdater når appen åbnes igen fra iPhone-hjemmeskærmen
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible") {
        checkAutoRefresh();
      }
    });

    // Tjek hvert minut for timeskift eller kl. >13:05 uden morgendata
    setInterval(checkAutoRefresh, 60 * 1000);
  }

  function checkAutoRefresh() {
    const now = getCopenhagenParts();
    const hourKey = makeHourKey(now.dateStr, now.hour);
    const shouldFetchTomorrow =
      state.tomorrowStatus !== "ready" &&
      (now.hour > 13 || (now.hour === 13 && now.minute >= 5));

    if (now.dateStr !== state.todayDateStr || shouldFetchTomorrow) {
      refreshPrices({ forceNetwork: true });
    } else if (hourKey !== state.lastCheckedHourKey) {
      state.lastCheckedHourKey = hourKey;
      renderAll();
    } else {
      els.currentDatetime.textContent = formatDanishNowLabel(new Date());
    }
  }

  function registerServiceWorker() {
    if ("serviceWorker" in navigator) {
      window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js").catch(() => {
          // Ignorér hvis ikke HTTPS / ikke understøttet
        });
      });
    }
  }

  /* ---------- Start ---------- */
  populateHourSelects();
  setupChartInteractions();
  bindEvents();
  registerServiceWorker();
  refreshPrices({ forceNetwork: true });
})();
