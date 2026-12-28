(() => {
  "use strict";

  const WHATSAPP_NUMBER = "919820041890";
  const TOTAL_FRAMES = 65;
  const CRITICAL_FRAMES = 20;

  const RESIDENCES = [
    {
      level: "07",
      name: "The Crown Penthouse",
      desc: "Top cantilevered sky residence with private basalt roof court, 14-ft double-height pavilion, and 270° sea panorama.",
      carpet: "5,420 sq.ft.",
      deck: "1,680 sq.ft.",
      view: "270° Arabian Sea, Mandwa Bay & Mumbai Skyline",
      config: "4 Bed + Study · Private Lift · Infinity Pool",
      price: "₹28.50 Cr",
      status: "Last Residence",
      statusKey: "last",
      topPct: 11.2,
      heightPct: 8.6
    },
    {
      level: "06",
      name: "Sky Horizon Residence",
      desc: "Full-floor coastal sanctuary with wrap-around basalt plunge deck, Burma teak soffits, and private lift vestibule.",
      carpet: "4,680 sq.ft.",
      deck: "1,140 sq.ft.",
      view: "West Arabian Sea & Sunset Ridge",
      config: "4 Bed · Private Lift · Plunge Pool",
      price: "₹24.50 Cr",
      status: "Available",
      statusKey: "available",
      topPct: 20.6,
      heightPct: 8.6
    },
    {
      level: "05",
      name: "Horizon Suite",
      desc: "Elevated full-floor residence balanced between canopy privacy and uninterrupted ocean horizon sightlines.",
      carpet: "4,680 sq.ft.",
      deck: "1,080 sq.ft.",
      view: "West Arabian Sea & Kihim Coastline",
      config: "4 Bed · Private Lift · Monsoon Verandah",
      price: "₹22.80 Cr",
      status: "Available",
      statusKey: "available",
      topPct: 30.0,
      heightPct: 8.6
    },
    {
      level: "04",
      name: "Ridge Pavilion",
      desc: "Monolithic basalt hearth lounge opening onto a deep shaded teak deck angled toward the evening sea breeze.",
      carpet: "4,450 sq.ft.",
      deck: "980 sq.ft.",
      view: "Arabian Sea & Sahyadri Coastal Palms",
      config: "4 Bed · Private Lift · Wet Bar",
      price: "₹20.40 Cr",
      status: "Reserved",
      statusKey: "reserved",
      topPct: 39.4,
      heightPct: 8.6
    },
    {
      level: "03",
      name: "Sea Breeze Residence",
      desc: "Cross-ventilated coastal floor plate with frameless low-E glazing and warm travertine living gallery.",
      carpet: "4,320 sq.ft.",
      deck: "940 sq.ft.",
      view: "Arabian Sea & Palm Canopy",
      config: "3.5 Bed · Private Lift · Sunset Deck",
      price: "₹18.60 Cr",
      status: "Available",
      statusKey: "available",
      topPct: 48.8,
      heightPct: 8.6
    },
    {
      level: "02",
      name: "Canopy Residence",
      desc: "Intimate palm-crown level enveloped in coastal foliage with acoustic teak louvers and private library alcove.",
      carpet: "4,180 sq.ft.",
      deck: "890 sq.ft.",
      view: "Coastal Palm Grove & Sea Glimpse",
      config: "3 Bed + Library · Private Lift",
      price: "₹16.90 Cr",
      status: "Available",
      statusKey: "available",
      topPct: 58.2,
      heightPct: 8.6
    },
    {
      level: "01",
      name: "Garden Terrace Residence",
      desc: "Direct private basalt stone garden with reflection lily court, shaded teak verandah, and seamless indoor-outdoor flow.",
      carpet: "4,050 sq.ft.",
      deck: "1,420 sq.ft.",
      view: "Private Basalt Garden & Coastal Ridge",
      config: "3 Bed · Private Garden · Plunge Court",
      price: "₹15.40 Cr",
      status: "Available",
      statusKey: "available",
      topPct: 67.6,
      heightPct: 8.6
    }
  ];

  const CHAPTERS = [
    { num: "01", label: "Arrival", caption: "Across still basalt water at dusk.", start: 0.0, target: 0.16 },
    { num: "02", label: "Threshold", caption: "Frameless glass opens to the ridge.", start: 0.28, target: 0.36 },
    { num: "03", label: "Pavilion", caption: "Deccan basalt, Burma teak, warm hearth.", start: 0.56, target: 0.64 },
    { num: "04", label: "Horizon", caption: "Unbroken Arabian Sea at twilight.", start: 0.80, target: 0.92 }
  ];

  // =========================================================
  // 1. PRELOADER + HIGH-RES FRAME DECODER (createImageBitmap)
  // =========================================================
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPct = document.getElementById("preloader-pct");

  const canvas = document.getElementById("walk-canvas");
  const ctx = canvas.getContext("2d", { alpha: false });

  const isPortraitMobile = () =>
    window.matchMedia("(orientation: portrait)").matches || window.innerWidth < 768;

  const activeSet = isPortraitMobile() ? "frames-mobile" : "frames-desktop";
  const frames = new Array(TOTAL_FRAMES).fill(null);
  let criticalLoaded = 0;
  let preloaderDismissed = false;

  function pad4(n) {
    return String(n).padStart(4, "0");
  }

  function frameUrl(index) {
    return "./assets/" + activeSet + "/frame_" + pad4(index + 1) + ".webp";
  }

  async function decodeFrame(index) {
    const url = frameUrl(index);
    try {
      if (typeof createImageBitmap === "function") {
        const res = await fetch(url);
        if (!res.ok) throw new Error("HTTP " + res.status);
        const blob = await res.blob();
        const bmp = await createImageBitmap(blob);
        frames[index] = bmp;
        return bmp;
      }
    } catch (_) {
      // Fallback to HTMLImageElement below
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.decoding = "async";
      img.onload = () => {
        frames[index] = img;
        resolve(img);
      };
      img.onerror = () => resolve(null);
      img.src = url;
    });
  }

  function updatePreloaderUI() {
    const pct = Math.min(100, Math.round((criticalLoaded / CRITICAL_FRAMES) * 100));
    preloaderBar.style.width = pct + "%";
    preloaderPct.textContent = pct + "%";
    if (pct >= 100) dismissPreloader();
  }

  function dismissPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;
    preloaderBar.style.width = "100%";
    preloaderPct.textContent = "100%";
    drawFrame(0, true);
    requestAnimationFrame(() => {
      preloader.classList.add("is-done");
    });
  }

  async function loadAllFrames() {
    // Safety fallback so preloader never stalls
    const fallbackTimer = setTimeout(dismissPreloader, 4500);

    // Phase 1: load and pre-decode first 20 critical frames immediately
    const criticalPromises = [];
    for (let i = 0; i < CRITICAL_FRAMES; i++) {
      criticalPromises.push(
        decodeFrame(i).then(() => {
          criticalLoaded++;
          if (i === 0) drawFrame(0, true);
          updatePreloaderUI();
        })
      );
    }
    await Promise.all(criticalPromises);
    clearTimeout(fallbackTimer);
    dismissPreloader();

    // Phase 2: progressively stream remaining frames with bounded concurrency (4)
    let nextIdx = CRITICAL_FRAMES;
    const workers = Array.from({ length: 4 }, async () => {
      while (nextIdx < TOTAL_FRAMES) {
        const idx = nextIdx++;
        await decodeFrame(idx);
      }
    });
    await Promise.all(workers);
  }

  // =========================================================
  // 2. CANVAS BACKING RESOLUTION & CRISP COVER DRAW
  // =========================================================
  let lastDrawnIdx = -1;

  function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    drawFrame(Math.max(0, lastDrawnIdx), true);
  }

  function findNearestLoaded(idx) {
    if (frames[idx]) return frames[idx];
    for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
      if (idx - offset >= 0 && frames[idx - offset]) return frames[idx - offset];
      if (idx + offset < TOTAL_FRAMES && frames[idx + offset]) return frames[idx + offset];
    }
    return null;
  }

  function drawFrame(index, force = false) {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
    if (!force && clamped === lastDrawnIdx) return;
    const source = findNearestLoaded(clamped);
    if (!source) return;

    const cw = canvas.width;
    const ch = canvas.height;
    const sw = source.width || source.naturalWidth;
    const sh = source.height || source.naturalHeight;
    if (!sw || !sh || !cw || !ch) return;

    const scale = Math.max(cw / sw, ch / sh);
    const dw = sw * scale;
    const dh = sh * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(source, dx, dy, dw, dh);
    lastDrawnIdx = clamped;
  }

  window.addEventListener("resize", resizeCanvas, { passive: true });
  resizeCanvas();
  loadAllFrames();

  // =========================================================
  // 3. LENIS ON FINE-POINTER DESKTOP ONLY + NATIVE MOBILE LERP
  // =========================================================
  const isFineDesktop =
    window.matchMedia("(pointer: fine)").matches &&
    !(("ontouchstart" in window) && window.innerWidth < 1024);

  let lenis = null;
  if (isFineDesktop && typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.05,
      smoothWheel: true,
      smoothTouch: false,
      touchMultiplier: 1
    });
  }

  // Unified journey scroll state
  const journeyEl = document.getElementById("journey");
  const heroLayer = document.getElementById("hero-layer");
  const walkHud = document.getElementById("walk-hud");
  const walkCornerHud = document.getElementById("walk-corner-hud");
  const walkCaption = document.getElementById("walk-caption");
  const walkProgressFill = document.getElementById("walk-progress-fill");
  const walkProgressBar = walkProgressFill.parentElement;
  const chapterBtns = Array.from(document.querySelectorAll(".walk-ch-btn"));

  let currentFrame = 0;
  let targetFrame = 0;
  let lastCaptionIdx = -1;
  let lastHudText = "";

  // Subtle water ripple animation on hero mirror while hero is visible
  const rippleTurb = document.getElementById("ripple-turb");
  let ripplePhase = 0;

  function computeJourneyProgress() {
    const rect = journeyEl.getBoundingClientRect();
    const scrollable = Math.max(1, journeyEl.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -rect.top / scrollable));
  }

  function tick(time) {
    if (lenis) lenis.raf(time);

    const progress = computeJourneyProgress();

    // Seamless Hero -> Frame 0 transition:
    // Hero fades out smoothly over progress 0.00 -> 0.14 while Frame 0 is already live underneath
    const heroFade = Math.max(0, Math.min(1, 1 - progress / 0.13));
    heroLayer.style.opacity = heroFade.toFixed(3);
    heroLayer.style.transform = "translate3d(0," + (-26 * (1 - heroFade)).toFixed(1) + "px,0)";

    if (rippleTurb && heroFade > 0.02) {
      ripplePhase += 0.015;
      const bfY = (0.05 + Math.sin(ripplePhase) * 0.008).toFixed(4);
      rippleTurb.setAttribute("baseFrequency", "0.012 " + bfY);
    }

    // Walkthrough HUD fades in smoothly once hero lifts
    const showHud = progress > 0.08 && progress < 0.995;
    walkHud.classList.toggle("is-visible", showHud);

    // Frame scrub starts gently right from scroll 0 so there's zero dead stall
    targetFrame = progress * (TOTAL_FRAMES - 1);
    currentFrame += (targetFrame - currentFrame) * 0.14;
    if (Math.abs(targetFrame - currentFrame) < 0.02) {
      currentFrame = targetFrame;
    }

    const rounded = Math.round(currentFrame);
    drawFrame(rounded);

    // Update minimal corner HUD & progress bar
    const meters = (progress * 24.0).toFixed(1);
    let chIdx = 0;
    for (let i = CHAPTERS.length - 1; i >= 0; i--) {
      if (progress >= CHAPTERS[i].start) {
        chIdx = i;
        break;
      }
    }
    const ch = CHAPTERS[chIdx];
    const hudText = ch.num + " · " + ch.label + " — " + meters + " m";
    if (hudText !== lastHudText) {
      walkCornerHud.textContent = hudText;
      lastHudText = hudText;
    }
    if (chIdx !== lastCaptionIdx) {
      walkCaption.textContent = ch.caption;
      chapterBtns.forEach((btn, idx) => btn.classList.toggle("is-active", idx === chIdx));
      lastCaptionIdx = chIdx;
    }

    const pct = Math.round(progress * 100);
    walkProgressFill.style.width = pct + "%";
    walkProgressBar.setAttribute("aria-valuenow", String(pct));

    requestAnimationFrame(tick);
  }

  requestAnimationFrame(tick);

  // Desktop chapter-jump buttons
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const stop = Number(btn.dataset.stop || 0);
      const ch = CHAPTERS[stop] || CHAPTERS[0];
      const scrollable = Math.max(1, journeyEl.offsetHeight - window.innerHeight);
      const destY = journeyEl.offsetTop + ch.target * scrollable;
      if (lenis) {
        lenis.scrollTo(destY, { duration: 1.0 });
      } else {
        window.scrollTo({ top: destY, behavior: "smooth" });
      }
    });
  });

  // =========================================================
  // 4. AUTO-ADAPTING FULL-WIDTH TOP NAVBAR (DARK <-> CREAM)
  // =========================================================
  const siteHeader = document.getElementById("site-header");
  const themedSections = Array.from(document.querySelectorAll("[data-theme]"));

  function updateNavbarTheme() {
    const sy = window.scrollY;
    siteHeader.classList.toggle("is-scrolled", sy > 36);

    const probeY = (siteHeader.offsetHeight || 62) + 8;
    let theme = "dark";
    for (const sec of themedSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= probeY && r.bottom > probeY) {
        theme = sec.dataset.theme || "dark";
        break;
      }
    }
    siteHeader.classList.toggle("is-light", theme === "light");
  }

  window.addEventListener("scroll", updateNavbarTheme, { passive: true });
  window.addEventListener("resize", updateNavbarTheme, { passive: true });
  updateNavbarTheme();

  // =========================================================
  // 5. INTERACTIVE FLOOR PICKER (INSTANT 100% SYNC)
  // =========================================================
  const floorPillsEl = document.getElementById("floor-pills");
  const towerBandsEl = document.getElementById("tower-bands");
  const towerFloatTag = document.getElementById("tower-float-tag");
  const towerFloatLvl = document.getElementById("tower-float-lvl");
  const towerFloatPrice = document.getElementById("tower-float-price");

  const specLevel = document.getElementById("spec-level");
  const specStatus = document.getElementById("spec-status");
  const specName = document.getElementById("spec-name");
  const specDesc = document.getElementById("spec-desc");
  const specCarpet = document.getElementById("spec-carpet");
  const specDeck = document.getElementById("spec-deck");
  const specView = document.getElementById("spec-view");
  const specConfig = document.getElementById("spec-config");
  const specPrice = document.getElementById("spec-price");
  const specEnquireBtn = document.getElementById("spec-enquire-btn");

  let activeFloorIdx = 0;
  const pillEls = [];
  const bandEls = [];

  function selectFloor(idx) {
    activeFloorIdx = idx;
    const r = RESIDENCES[idx];

    pillEls.forEach((el, i) => {
      const active = i === idx;
      el.classList.toggle("is-active", active);
      el.setAttribute("aria-selected", active ? "true" : "false");
    });

    bandEls.forEach((el, i) => {
      el.classList.toggle("is-active", i === idx);
    });

    // Instantaneous sync on floating tower tag
    towerFloatTag.style.top = (r.topPct + 1.0) + "%";
    towerFloatLvl.textContent = "L" + r.level;
    towerFloatPrice.textContent = r.price;

    // Instantaneous sync on Residence Details panel
    specLevel.textContent = "LEVEL " + r.level;
    specStatus.textContent = r.status;
    specStatus.classList.toggle("is-reserved", r.statusKey === "reserved");
    specName.textContent = r.name;
    specDesc.textContent = r.desc;
    specCarpet.textContent = r.carpet;
    specDeck.textContent = r.deck;
    specView.textContent = r.view;
    specConfig.textContent = r.config;
    specPrice.textContent = r.price;
  }

  RESIDENCES.forEach((r, idx) => {
    // Single-row L07-L01 button
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = "floor-pill num";
    pill.setAttribute("role", "tab");
    pill.textContent = "L" + r.level;
    pill.addEventListener("click", () => selectFloor(idx));
    pill.addEventListener("mouseenter", () => {
      if (isFineDesktop) selectFloor(idx);
    });
    floorPillsEl.appendChild(pill);
    pillEls.push(pill);

    // Interactive tower band
    const band = document.createElement("button");
    band.type = "button";
    band.className = "tower-band";
    band.style.top = r.topPct + "%";
    band.style.height = r.heightPct + "%";
    band.setAttribute("aria-label", "Level " + r.level + " " + r.name + " " + r.price);
    band.addEventListener("click", () => selectFloor(idx));
    band.addEventListener("mouseenter", () => {
      if (isFineDesktop) selectFloor(idx);
    });
    towerBandsEl.appendChild(band);
    bandEls.push(band);
  });

  selectFloor(0);

  // =========================================================
  // 6. MIRANTE-STYLE EDITORIAL PRICING TABLE
  // =========================================================
  const pricingTbody = document.getElementById("pricing-tbody");
  const drawerResidence = document.getElementById("drawer-residence");

  RESIDENCES.forEach((r, idx) => {
    // Populate booking drawer select
    const opt = document.createElement("option");
    opt.value = "Level " + r.level + " — " + r.name + " (" + r.price + ")";
    opt.textContent = "L" + r.level + " · " + r.name + " · " + r.price;
    drawerResidence.appendChild(opt);

    const tr = document.createElement("tr");
    tr.innerHTML =
      '<td class="td-lvl pt-lvl num">L' + r.level + "</td>" +
      '<td class="td-name"><span class="pt-lvl-inline num">L' + r.level + '</span><span class="pt-name">' + r.name + "</span></td>" +
      '<td class="td-area pt-area num">' + r.carpet + " / " + r.deck + "</td>" +
      '<td class="td-price pt-price num">' + r.price + "</td>" +
      '<td class="td-right"><div class="pt-status-wrap">' +
        '<span class="pt-status' + (r.statusKey === "last" ? " is-last" : "") + '">' + r.status + "</span>" +
        '<button type="button" class="pt-enquire" data-idx="' + idx + '">Enquire →</button>' +
      "</div></td>";
    pricingTbody.appendChild(tr);
  });

  pricingTbody.addEventListener("click", (e) => {
    const btn = e.target.closest(".pt-enquire");
    if (!btn) return;
    const idx = Number(btn.dataset.idx || 0);
    selectFloor(idx);
    openDrawer(idx);
  });

  specEnquireBtn.addEventListener("click", () => openDrawer(activeFloorIdx));

  // =========================================================
  // 7. ANIMATED 24M SVG FLOORPLAN WALKTHROUGH
  // =========================================================
  const planPath = document.getElementById("plan-path-active");
  const planDot = document.getElementById("plan-dot-group");
  const planMeter = document.getElementById("plan-meter");
  const planReplayBtn = document.getElementById("plan-replay-btn");
  const planSection = document.getElementById("floorplan");

  const pathLen = planPath.getTotalLength();
  planPath.style.strokeDasharray = String(pathLen);
  planPath.style.strokeDashoffset = String(pathLen);

  let planAnimId = null;

  function runPlanAnimation() {
    if (planAnimId) cancelAnimationFrame(planAnimId);
    const duration = 3200;
    const start = performance.now();

    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      // Cubic ease-in-out
      const ease = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      const dist = ease * pathLen;
      planPath.style.strokeDashoffset = String(pathLen - dist);
      const pt = planPath.getPointAtLength(dist);
      planDot.setAttribute("transform", "translate(" + pt.x.toFixed(1) + "," + pt.y.toFixed(1) + ")");
      planMeter.textContent = (ease * 24.0).toFixed(1) + " m / 24.0 m";
      if (t < 1) {
        planAnimId = requestAnimationFrame(step);
      } else {
        planAnimId = null;
      }
    }
    planAnimId = requestAnimationFrame(step);
  }

  let planPlayedOnce = false;
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !planPlayedOnce) {
          planPlayedOnce = true;
          runPlanAnimation();
        }
      },
      { threshold: 0.35 }
    );
    io.observe(planSection);
  } else {
    runPlanAnimation();
  }

  planReplayBtn.addEventListener("click", runPlanAnimation);

  // =========================================================
  // 8. EMBEDDED SITE-VISIT CALENDAR + WHATSAPP DRAWER
  // =========================================================
  const calMonthLabel = document.getElementById("cal-month-label");
  const calGrid = document.getElementById("cal-grid");
  const calPrev = document.getElementById("cal-prev");
  const calNext = document.getElementById("cal-next");
  const calSlots = Array.from(document.querySelectorAll(".slot-btn"));
  const calSummary = document.getElementById("cal-summary");
  const calWhatsappBtn = document.getElementById("cal-whatsapp-btn");

  const MONTHS = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  // Start on January 2027 (next upcoming viewing month)
  let viewYear = 2027;
  let viewMonth = 0;
  let selectedDate = new Date(2027, 0, 9);
  let selectedSlot = "05:45 PM · Twilight Dusk";

  function formatDate(d) {
    return d.getDate() + " " + MONTHS[d.getMonth()] + " " + d.getFullYear();
  }

  function updateCalSummary() {
    const text = formatDate(selectedDate) + " · " + selectedSlot;
    calSummary.textContent = "Selected: " + text;
    document.getElementById("drawer-when").value = text;
  }

  function renderCalendar() {
    calMonthLabel.textContent = MONTHS[viewMonth] + " " + viewYear;
    calGrid.innerHTML = "";

    const firstDay = new Date(viewYear, viewMonth, 1);
    const startOffset = (firstDay.getDay() + 6) % 7; // Monday = 0
    const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
    const minDate = new Date(2026, 11, 29);

    for (let i = 0; i < startOffset; i++) {
      const blank = document.createElement("span");
      calGrid.appendChild(blank);
    }

    for (let day = 1; day <= daysInMonth; day++) {
      const dateObj = new Date(viewYear, viewMonth, day);
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day num";
      btn.textContent = String(day);

      if (dateObj < minDate) {
        btn.disabled = true;
      } else {
        const isSel =
          selectedDate &&
          selectedDate.getFullYear() === viewYear &&
          selectedDate.getMonth() === viewMonth &&
          selectedDate.getDate() === day;
        if (isSel) btn.classList.add("is-selected");

        btn.addEventListener("click", () => {
          selectedDate = dateObj;
          renderCalendar();
          updateCalSummary();
        });
      }
      calGrid.appendChild(btn);
    }
  }

  calPrev.addEventListener("click", () => {
    if (viewYear === 2026 && viewMonth === 11) return;
    viewMonth--;
    if (viewMonth < 0) {
      viewMonth = 11;
      viewYear--;
    }
    renderCalendar();
  });

  calNext.addEventListener("click", () => {
    viewMonth++;
    if (viewMonth > 11) {
      viewMonth = 0;
      viewYear++;
    }
    renderCalendar();
  });

  calSlots.forEach((btn) => {
    btn.addEventListener("click", () => {
      calSlots.forEach((b) => b.classList.remove("is-selected"));
      btn.classList.add("is-selected");
      selectedSlot = btn.dataset.slot || btn.textContent;
      updateCalSummary();
    });
  });

  function launchWhatsApp(name, residenceText) {
    const msg =
      "Hello KAVARA Concierge, I would like to schedule a private viewing at KAVARA (Alibaug)." +
      (name ? "\nName: " + name : "") +
      "\nResidence: " + residenceText +
      "\nPreferred Slot: " + formatDate(selectedDate) + " · " + selectedSlot;
    const url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
    window.open(url, "_blank", "noopener,noreferrer");
  }

  calWhatsappBtn.addEventListener("click", () => {
    const r = RESIDENCES[activeFloorIdx];
    launchWhatsApp("", "Level " + r.level + " — " + r.name + " (" + r.price + ")");
  });

  renderCalendar();
  updateCalSummary();

  // Booking Drawer
  const drawer = document.getElementById("booking-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const openBookingBtn = document.getElementById("open-booking-btn");
  const closeDrawerBtn = document.getElementById("close-drawer-btn");
  const drawerForm = document.getElementById("drawer-form");
  const drawerJumpCal = document.getElementById("drawer-jump-cal");

  function openDrawer(floorIdx = activeFloorIdx) {
    drawerResidence.selectedIndex = floorIdx;
    updateCalSummary();
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
  }

  openBookingBtn.addEventListener("click", () => openDrawer(activeFloorIdx));
  closeDrawerBtn.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  drawerJumpCal.addEventListener("click", closeDrawer);

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });

  drawerForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("drawer-name").value.trim();
    launchWhatsApp(name, drawerResidence.value);
    closeDrawer();
  });
})();
