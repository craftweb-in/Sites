(() => {
  "use strict";

  const FRAME_COUNT = 75;
  const PRELOAD_INITIAL = 16;
  const MAX_METERS = 24.0;
  const WHATSAPP_NUMBER = "919820041890";

  // Single source of truth for all 7 cantilevered floor residences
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

  const BEAT_KICKERS = [
    "01 / ARRIVAL",
    "02 / THRESHOLD",
    "03 / PAVILION",
    "04 / HORIZON"
  ];

  const framePath = (idx) =>
    "assets/frames/frame_" + String(idx + 1).padStart(4, "0") + ".webp";

  // ===========================
  // 1. REAL PRELOADER + FRAME BUFFER
  // ===========================
  const preloader = document.getElementById("preloader");
  const preloaderBar = document.getElementById("preloader-bar");
  const preloaderPct = document.getElementById("preloader-pct");
  const frames = new Array(FRAME_COUNT).fill(null);

  let loadedInitial = 0;
  const totalInitial = PRELOAD_INITIAL + 1; // +1 for hero image
  let preloaderDismissed = false;

  function updatePreloaderUI(ratio) {
    const pct = Math.min(100, Math.round(ratio * 100));
    if (preloaderBar) preloaderBar.style.width = pct + "%";
    if (preloaderPct) preloaderPct.textContent = pct + "%";
  }

  function finishPreloader() {
    if (preloaderDismissed) return;
    preloaderDismissed = true;
    updatePreloaderUI(1);
    setTimeout(() => {
      document.body.classList.remove("is-loading");
      if (preloader) preloader.classList.add("is-done");
      drawWalkthroughFrame(currentFrameFloat);
    }, 240);
    // Lazily buffer remaining frames in background for Indian 4G/5G speed
    lazyBufferRemainingFrames();
  }

  function markInitialLoaded() {
    loadedInitial += 1;
    updatePreloaderUI(loadedInitial / totalInitial);
    if (loadedInitial >= totalInitial) {
      finishPreloader();
    }
  }

  function loadFrame(index, onDone) {
    if (frames[index]) {
      if (onDone) onDone();
      return;
    }
    const img = new Image();
    img.decoding = "async";
    img.onload = () => {
      frames[index] = img;
      if (index === 0) drawWalkthroughFrame(currentFrameFloat);
      if (onDone) onDone();
    };
    img.onerror = () => {
      if (onDone) onDone();
    };
    img.src = framePath(index);
  }

  function lazyBufferRemainingFrames() {
    // Load every 2nd frame first for instant scrub coverage, then fill in-between
    const queue = [];
    for (let i = PRELOAD_INITIAL; i < FRAME_COUNT; i += 2) queue.push(i);
    for (let i = PRELOAD_INITIAL + 1; i < FRAME_COUNT; i += 2) queue.push(i);

    let cursor = 0;
    const CONCURRENCY = 4;
    function pump() {
      while (cursor < queue.length && active < CONCURRENCY) {
        const idx = queue[cursor++];
        active += 1;
        loadFrame(idx, () => {
          active -= 1;
          pump();
        });
      }
    }
    let active = 0;
    pump();
  }

  // Track hero image
  const heroImg = document.getElementById("hero-img");
  if (heroImg && heroImg.complete && heroImg.naturalWidth > 0) {
    markInitialLoaded();
  } else if (heroImg) {
    heroImg.addEventListener("load", markInitialLoaded, { once: true });
    heroImg.addEventListener("error", markInitialLoaded, { once: true });
  } else {
    markInitialLoaded();
  }

  // Preload initial walkthrough buffer
  for (let i = 0; i < PRELOAD_INITIAL; i++) {
    loadFrame(i, markInitialLoaded);
  }

  // Safe fallback so preloader can never stall
  setTimeout(finishPreloader, 3600);

  // ===========================
  // 2. LENIS SMOOTH SCROLL
  // ===========================
  let lenis = null;
  if (typeof window.Lenis === "function") {
    lenis = new window.Lenis({
      duration: 1.15,
      smoothWheel: true,
      touchMultiplier: 1.4
    });
  }

  function smoothScrollToTarget(target) {
    if (lenis) {
      lenis.scrollTo(target, { duration: 1.1 });
    } else if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (target instanceof Element) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }

  // Anchor smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (e) => {
      const id = anchor.getAttribute("href");
      if (!id || id === "#") return;
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        smoothScrollToTarget(el);
      }
    });
  });

  // ===========================
  // 3. WALKTHROUGH CANVAS + METRE HUD
  // ===========================
  const walkSection = document.getElementById("walkthrough");
  const canvas = document.getElementById("walkthrough-canvas");
  const ctx = canvas ? canvas.getContext("2d", { alpha: false }) : null;
  const distEl = document.getElementById("walk-distance");
  const kickerEl = document.getElementById("walk-chapter-kicker");
  const progressFill = document.getElementById("walk-progress-fill");
  const captions = Array.from(document.querySelectorAll(".walk-caption"));
  const chapterBtns = Array.from(document.querySelectorAll(".chapter-bar__btn"));

  let canvasW = 0;
  let canvasH = 0;
  let targetProgress = 0;
  let smoothProgress = 0;
  let currentFrameFloat = 0;
  let lastDrawnFrame = -1;

  function resizeCanvas() {
    if (!canvas || !ctx) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    canvasW = Math.max(1, Math.round(rect.width * dpr));
    canvasH = Math.max(1, Math.round(rect.height * dpr));
    if (canvas.width !== canvasW || canvas.height !== canvasH) {
      canvas.width = canvasW;
      canvas.height = canvasH;
      lastDrawnFrame = -1;
      drawWalkthroughFrame(currentFrameFloat);
    }
  }

  function findNearestLoadedFrame(idx) {
    if (frames[idx]) return frames[idx];
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      if (idx - offset >= 0 && frames[idx - offset]) return frames[idx - offset];
      if (idx + offset < FRAME_COUNT && frames[idx + offset]) return frames[idx + offset];
    }
    return heroImg && heroImg.naturalWidth > 0 ? heroImg : null;
  }

  function drawWalkthroughFrame(frameFloat) {
    if (!ctx || !canvasW || !canvasH) return;
    const idx = Math.max(0, Math.min(FRAME_COUNT - 1, Math.round(frameFloat)));
    if (idx === lastDrawnFrame && frames[idx]) return;
    const img = findNearestLoadedFrame(idx);
    if (!img || !img.naturalWidth) return;

    // Cover-fit drawing
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const canRatio = canvasW / canvasH;
    let drawW, drawH, dx, dy;
    if (canRatio > imgRatio) {
      drawW = canvasW;
      drawH = canvasW / imgRatio;
      dx = 0;
      dy = (canvasH - drawH) * 0.5;
    } else {
      drawH = canvasH;
      drawW = canvasH * imgRatio;
      dx = (canvasW - drawW) * 0.5;
      dy = 0;
    }

    ctx.fillStyle = "#07090C";
    ctx.fillRect(0, 0, canvasW, canvasH);
    ctx.drawImage(img, dx, dy, drawW, drawH);
    if (frames[idx]) lastDrawnFrame = idx;
  }

  function computeWalkProgress() {
    if (!walkSection) return 0;
    const rect = walkSection.getBoundingClientRect();
    const scrollable = Math.max(1, walkSection.offsetHeight - window.innerHeight);
    return Math.max(0, Math.min(1, -rect.top / scrollable));
  }

  function updateWalkHUD(p) {
    const meters = (p * MAX_METERS).toFixed(1) + " m";
    if (distEl) distEl.textContent = meters;
    if (progressFill) progressFill.style.width = (p * 100).toFixed(2) + "%";

    const beat = p < 0.25 ? 0 : p < 0.54 ? 1 : p < 0.82 ? 2 : 3;
    if (kickerEl) kickerEl.textContent = BEAT_KICKERS[beat];

    captions.forEach((el, i) => el.classList.toggle("is-active", i === beat));
    chapterBtns.forEach((btn, i) => {
      const active = i === beat;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
    });
  }

  // Chapter-jump buttons
  chapterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (!walkSection) return;
      const frac = parseFloat(btn.dataset.jump || "0");
      const sectionTop = walkSection.getBoundingClientRect().top + window.scrollY;
      const scrollable = Math.max(1, walkSection.offsetHeight - window.innerHeight);
      smoothScrollToTarget(sectionTop + frac * scrollable);
    });
  });

  // Water ripple subtle animation (runs only while hero is visible)
  const rippleTurb = document.getElementById("ripple-turbulence");
  const heroSection = document.getElementById("overview");

  // Active nav pill tracking
  const navLinks = Array.from(document.querySelectorAll(".pill-nav__link"));
  const observedSections = ["overview", "walkthrough", "floors", "materials", "pricing", "visit"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  function updateActiveNav() {
    const mid = window.innerHeight * 0.42;
    let activeId = "overview";
    for (const sec of observedSections) {
      const r = sec.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= 80) {
        activeId = sec.id;
      }
    }
    const navTarget = activeId === "visit" ? "pricing" : activeId;
    navLinks.forEach((a) => a.classList.toggle("is-active", a.dataset.section === navTarget));
  }

  function rafLoop(time) {
    if (lenis) lenis.raf(time);

    targetProgress = computeWalkProgress();
    // Snap quickly on large programmatic jumps, smooth lerp on normal scroll
    const delta = targetProgress - smoothProgress;
    smoothProgress = Math.abs(delta) > 0.22 ? targetProgress : smoothProgress + delta * 0.18;
    currentFrameFloat = smoothProgress * (FRAME_COUNT - 1);

    drawWalkthroughFrame(currentFrameFloat);
    updateWalkHUD(smoothProgress);

    if (rippleTurb && heroSection) {
      const hr = heroSection.getBoundingClientRect();
      if (hr.bottom > 0) {
        const bfX = 0.011 + Math.sin(time * 0.0009) * 0.0025;
        const bfY = 0.052 + Math.cos(time * 0.0012) * 0.008;
        rippleTurb.setAttribute("baseFrequency", bfX.toFixed(4) + " " + bfY.toFixed(4));
      }
    }

    requestAnimationFrame(rafLoop);
  }

  window.addEventListener("resize", resizeCanvas);
  window.addEventListener("scroll", () => {
    targetProgress = computeWalkProgress();
    updateActiveNav();
  }, { passive: true });

  resizeCanvas();
  requestAnimationFrame(rafLoop);

  // ===========================
  // 4. INTERACTIVE FLOOR PICKER
  // ===========================
  const towerBandsEl = document.getElementById("tower-bands");
  const floorPillsEl = document.getElementById("floor-pills");
  const specLevelNum = document.getElementById("spec-level-num");
  const specStatus = document.getElementById("spec-status");
  const specName = document.getElementById("spec-name");
  const specDesc = document.getElementById("spec-desc");
  const specCarpet = document.getElementById("spec-carpet");
  const specDeck = document.getElementById("spec-deck");
  const specView = document.getElementById("spec-view");
  const specConfig = document.getElementById("spec-config");
  const specPrice = document.getElementById("spec-price");
  const specEnquireBtn = document.getElementById("spec-enquire-btn");

  let selectedLevel = "06";

  function selectFloor(levelCode) {
    const res = RESIDENCES.find((r) => r.level === levelCode) || RESIDENCES[1];
    selectedLevel = res.level;

    if (specLevelNum) specLevelNum.textContent = res.level;
    if (specName) specName.textContent = res.name;
    if (specDesc) specDesc.textContent = res.desc;
    if (specCarpet) specCarpet.textContent = res.carpet;
    if (specDeck) specDeck.textContent = res.deck;
    if (specView) specView.textContent = res.view;
    if (specConfig) specConfig.textContent = res.config;
    if (specPrice) specPrice.textContent = res.price;

    if (specStatus) {
      specStatus.textContent = res.status;
      specStatus.className = "status-badge status-badge--" + res.statusKey;
    }

    if (specEnquireBtn) {
      const span = specEnquireBtn.querySelector("span");
      if (span) span.textContent = "Inspect / Enquire for Level " + res.level;
    }

    document.querySelectorAll(".floor-band").forEach((b) => {
      b.classList.toggle("is-active", b.dataset.level === res.level);
      b.setAttribute("aria-pressed", b.dataset.level === res.level ? "true" : "false");
    });

    document.querySelectorAll(".floor-pill").forEach((p) => {
      p.classList.toggle("is-active", p.dataset.level === res.level);
      p.setAttribute("aria-selected", p.dataset.level === res.level ? "true" : "false");
    });
  }

  if (towerBandsEl && floorPillsEl) {
    RESIDENCES.forEach((res) => {
      const band = document.createElement("button");
      band.type = "button";
      band.className = "floor-band";
      band.dataset.level = res.level;
      band.style.top = res.topPct + "%";
      band.style.height = res.heightPct + "%";
      band.setAttribute("aria-label", "Select Level " + res.level + " — " + res.name + " (" + res.price + ")");
      band.innerHTML = '<span class="floor-band__tag">L' + res.level + " · " + res.price + "</span>";
      band.addEventListener("mouseenter", () => selectFloor(res.level));
      band.addEventListener("click", () => selectFloor(res.level));
      towerBandsEl.appendChild(band);

      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = "floor-pill";
      pill.dataset.level = res.level;
      pill.setAttribute("role", "tab");
      pill.textContent = "L" + res.level;
      pill.addEventListener("click", () => selectFloor(res.level));
      floorPillsEl.appendChild(pill);
    });
  }

  selectFloor("06");

  // ===========================
  // 5. ANIMATED SVG ARCHITECTURAL PLAN
  // ===========================
  const walkPathActive = document.getElementById("walk-path-active");
  const planMarker = document.getElementById("plan-marker");
  const planMeter = document.getElementById("plan-meter");
  const planRoom = document.getElementById("plan-room");
  const planRange = document.getElementById("plan-range");
  const planReplayBtn = document.getElementById("plan-replay-btn");
  const planBlock = document.getElementById("floorplan");

  let pathLen = 640;
  let planAnimId = null;
  let planHasPlayed = false;

  function setPlanProgress(p) {
    const clamped = Math.max(0, Math.min(1, p));
    if (walkPathActive) {
      pathLen = walkPathActive.getTotalLength();
      walkPathActive.style.strokeDasharray = String(pathLen);
      walkPathActive.style.strokeDashoffset = String(pathLen * (1 - clamped));
      const pt = walkPathActive.getPointAtLength(pathLen * clamped);
      if (planMarker) {
        planMarker.setAttribute("transform", "translate(" + pt.x.toFixed(1) + ", " + pt.y.toFixed(1) + ")");
      }
    }
    if (planMeter) planMeter.textContent = (clamped * MAX_METERS).toFixed(1) + " m";
    if (planRoom) {
      planRoom.textContent =
        clamped < 0.25 ? "Infinity Arrival Court" :
        clamped < 0.45 ? "Deccan Basalt Threshold" :
        clamped < 0.78 ? "Double-Height Living Pavilion" :
        "Cantilevered Sea Terrace";
    }
    if (planRange) planRange.value = String(Math.round(clamped * 100));
  }

  function playPlanWalk() {
    if (planAnimId) cancelAnimationFrame(planAnimId);
    const start = performance.now();
    const duration = 3200;
    function step(now) {
      const t = Math.min(1, (now - start) / duration);
      // Smooth easeInOutCubic
      const eased = t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      setPlanProgress(eased);
      if (t < 1) {
        planAnimId = requestAnimationFrame(step);
      } else {
        planAnimId = null;
      }
    }
    planAnimId = requestAnimationFrame(step);
  }

  setPlanProgress(0.62);

  if (planReplayBtn) {
    planReplayBtn.addEventListener("click", playPlanWalk);
  }
  if (planRange) {
    planRange.addEventListener("input", () => {
      if (planAnimId) cancelAnimationFrame(planAnimId);
      setPlanProgress(Number(planRange.value) / 100);
    });
  }

  if (planBlock && "IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !planHasPlayed) {
        planHasPlayed = true;
        playPlanWalk();
      }
    }, { threshold: 0.35 });
    io.observe(planBlock);
  }

  // ===========================
  // 6. PRICING TABLE + RESIDENCE SELECTS
  // ===========================
  const pricingTbody = document.getElementById("pricing-tbody");
  const calResidence = document.getElementById("cal-residence");
  const drawerResidence = document.getElementById("drawer-residence");

  RESIDENCES.forEach((res) => {
    const label = "Level " + res.level + " · " + res.name + " (" + res.price + ")";
    if (calResidence) {
      const opt = document.createElement("option");
      opt.value = res.level;
      opt.textContent = label;
      if (res.level === "06") opt.selected = true;
      calResidence.appendChild(opt);
    }
    if (drawerResidence) {
      const opt = document.createElement("option");
      opt.value = res.level;
      opt.textContent = label;
      if (res.level === "06") opt.selected = true;
      drawerResidence.appendChild(opt);
    }

    if (pricingTbody) {
      const tr = document.createElement("tr");
      tr.innerHTML =
        '<td class="tabular-nums"><strong>L' + res.level + "</strong></td>" +
        "<td>" + res.name + "</td>" +
        '<td class="tabular-nums">' + res.carpet + " + " + res.deck + "</td>" +
        "<td>" + res.view + "</td>" +
        '<td class="price-cell tabular-nums">' + res.price + "</td>" +
        '<td><span class="table-status table-status--' + res.statusKey + '">' + res.status + "</span></td>" +
        '<td class="col-action"><button type="button" class="table-enquire-btn" data-enquire-level="' + res.level + '">Enquire ➔</button></td>';
      pricingTbody.appendChild(tr);
    }
  });

  // ===========================
  // 7. EMBEDDED SITE-VISIT CALENDAR
  // ===========================
  const MONTHS = [
    { year: 2026, month: 11, label: "December 2026", days: 31, firstMonOffset: 1, minDay: 29 },
    { year: 2027, month: 0,  label: "January 2027",  days: 31, firstMonOffset: 4, minDay: 1 },
    { year: 2027, month: 1,  label: "February 2027", days: 28, firstMonOffset: 0, minDay: 1 }
  ];

  const calMonthLabel = document.getElementById("cal-month-label");
  const calGrid = document.getElementById("cal-grid");
  const calPrev = document.getElementById("cal-prev");
  const calNext = document.getElementById("cal-next");
  const calSlots = Array.from(document.querySelectorAll(".slot-btn"));
  const calName = document.getElementById("cal-name");
  const calSummaryLine = document.getElementById("cal-summary-line");
  const calWhatsappBtn = document.getElementById("cal-whatsapp-btn");
  const calFeedback = document.getElementById("cal-feedback");

  let monthIdx = 1; // January 2027
  let selectedDate = { year: 2027, month: 0, day: 9 };
  let selectedSlot = "4:30 PM · Golden Hour";

  function formatDateHuman(d) {
    const dt = new Date(d.year, d.month, d.day);
    return dt.toLocaleDateString("en-IN", { weekday: "short", day: "numeric", month: "short", year: "numeric" });
  }

  function buildWhatsAppUrl(dateText, slotText, levelCode, guestName) {
    const res = RESIDENCES.find((r) => r.level === levelCode) || RESIDENCES[1];
    const who = guestName && guestName.trim() ? "My name is " + guestName.trim() + ". " : "";
    const msg =
      "Hello Kavara Cliff Concierge, " + who +
      "I would like to schedule a private Alibaug site visit on " + dateText +
      " (" + slotText + ") to inspect Level " + res.level + " — " + res.name + " (" + res.price + ").";
    return "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(msg);
  }

  function updateCalendarSummary() {
    const levelCode = calResidence ? calResidence.value : selectedLevel;
    const dateStr = formatDateHuman(selectedDate);
    if (calSummaryLine) {
      calSummaryLine.textContent = dateStr + " · " + selectedSlot + " · Level " + levelCode;
    }
    if (calWhatsappBtn) {
      calWhatsappBtn.href = buildWhatsAppUrl(dateStr, selectedSlot, levelCode, calName ? calName.value : "");
    }
  }

  function renderCalendar() {
    if (!calGrid) return;
    const m = MONTHS[monthIdx];
    if (calMonthLabel) calMonthLabel.textContent = m.label;
    calGrid.innerHTML = "";

    for (let i = 0; i < m.firstMonOffset; i++) {
      const empty = document.createElement("button");
      empty.type = "button";
      empty.className = "cal-day is-empty";
      empty.disabled = true;
      empty.setAttribute("aria-hidden", "true");
      calGrid.appendChild(empty);
    }

    for (let day = 1; day <= m.days; day++) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "cal-day";
      btn.textContent = String(day);
      const isPast = day < m.minDay;
      if (isPast) btn.disabled = true;

      const isSel =
        selectedDate.year === m.year &&
        selectedDate.month === m.month &&
        selectedDate.day === day;
      if (isSel) btn.classList.add("is-selected");

      btn.setAttribute("aria-label", day + " " + m.label);
      btn.addEventListener("click", () => {
        selectedDate = { year: m.year, month: m.month, day };
        renderCalendar();
        updateCalendarSummary();
        if (calFeedback) calFeedback.textContent = "Viewing date updated to " + formatDateHuman(selectedDate) + ".";
      });
      calGrid.appendChild(btn);
    }
  }

  if (calPrev) {
    calPrev.addEventListener("click", () => {
      monthIdx = Math.max(0, monthIdx - 1);
      renderCalendar();
    });
  }
  if (calNext) {
    calNext.addEventListener("click", () => {
      monthIdx = Math.min(MONTHS.length - 1, monthIdx + 1);
      renderCalendar();
    });
  }

  calSlots.forEach((btn) => {
    btn.addEventListener("click", () => {
      selectedSlot = btn.dataset.slot || selectedSlot;
      calSlots.forEach((b) => b.classList.toggle("is-selected", b === btn));
      updateCalendarSummary();
    });
  });

  if (calResidence) calResidence.addEventListener("change", updateCalendarSummary);
  if (calName) calName.addEventListener("input", updateCalendarSummary);

  renderCalendar();
  updateCalendarSummary();

  // ===========================
  // 8. SLIDE-OVER BOOKING DRAWER
  // ===========================
  const drawer = document.getElementById("booking-drawer");
  const drawerDate = document.getElementById("drawer-date");
  const drawerSlot = document.getElementById("drawer-slot");
  const drawerName = document.getElementById("drawer-name");
  const drawerWhatsappBtn = document.getElementById("drawer-whatsapp-btn");
  const drawerJumpCal = document.getElementById("drawer-jump-cal");

  function syncDrawerLink() {
    if (!drawerWhatsappBtn) return;
    const lvl = drawerResidence ? drawerResidence.value : selectedLevel;
    const dt = drawerDate && drawerDate.value ? drawerDate.value : "2027-01-09";
    const sl = drawerSlot ? drawerSlot.value : "4:30 PM · Golden Hour";
    drawerWhatsappBtn.href = buildWhatsAppUrl(dt, sl, lvl, drawerName ? drawerName.value : "");
  }

  function openDrawer(levelCode) {
    if (levelCode && drawerResidence) drawerResidence.value = levelCode;
    if (levelCode && calResidence) {
      calResidence.value = levelCode;
      updateCalendarSummary();
    }
    syncDrawerLink();
    if (drawer) {
      drawer.classList.add("is-open");
      drawer.setAttribute("aria-hidden", "false");
    }
  }

  function closeDrawer() {
    if (drawer) {
      drawer.classList.remove("is-open");
      drawer.setAttribute("aria-hidden", "true");
    }
  }

  document.querySelectorAll('[data-open-drawer="true"]').forEach((el) => {
    el.addEventListener("click", () => openDrawer(selectedLevel));
  });

  document.querySelectorAll('[data-close-drawer="true"]').forEach((el) => {
    el.addEventListener("click", closeDrawer);
  });

  if (specEnquireBtn) {
    specEnquireBtn.addEventListener("click", () => openDrawer(selectedLevel));
  }

  document.addEventListener("click", (e) => {
    const btn = e.target instanceof Element ? e.target.closest("[data-enquire-level]") : null;
    if (btn) {
      const lvl = btn.getAttribute("data-enquire-level");
      openDrawer(lvl || selectedLevel);
    }
  });

  if (drawerJumpCal) {
    drawerJumpCal.addEventListener("click", () => {
      closeDrawer();
      const visitSec = document.getElementById("visit");
      if (visitSec) smoothScrollToTarget(visitSec);
    });
  }

  [drawerResidence, drawerDate, drawerSlot, drawerName].forEach((el) => {
    if (el) el.addEventListener("input", syncDrawerLink);
    if (el) el.addEventListener("change", syncDrawerLink);
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeDrawer();
  });

  syncDrawerLink();
})();
