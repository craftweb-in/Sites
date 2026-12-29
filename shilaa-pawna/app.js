(() => {
  "use strict";

  const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  const isPortraitMobile = () => window.innerWidth <= 768 && window.innerHeight > window.innerWidth;

  /* =========================================================
     1. DATA — 5 RIDGE RESIDENCES (CONSISTENT ARCHITECTURAL SPEC)
     ========================================================= */
  const VILLAS = {
    V01: {
      code: "RESIDENCE V01",
      name: "The Crest Monolith",
      status: "AVAILABLE",
      price: "₹28.50 Cr",
      area: "9,400 sq.ft.",
      plot: "1.45 Acres",
      elev: "+840 m · West-Southwest",
      config: "5 Suites · Pavilion · Wine Vault",
      desc: "Perched on the highest basalt spur with a 16-metre cantilevered black infinity pool, sunken monsoon courtyard, and 270° unbroken views over Pawna Lake.",
      pin: { left: "58%", top: "44%" },
      crop: { scale: 1.02, x: "0%", y: "0%" },
      elevShort: "+840 M RIDGE CREST",
    },
    V02: {
      code: "RESIDENCE V02",
      name: "The Mist Cantilever",
      status: "AVAILABLE",
      price: "₹24.20 Cr",
      area: "8,250 sq.ft.",
      plot: "1.20 Acres",
      elev: "+824 m · Due West",
      config: "4 Suites · Tea Deck · Lap Pool",
      desc: "Anchored directly into a dramatic basalt ledge where valley clouds drift under the timber soffit each morning during the Western Ghats monsoon.",
      pin: { left: "44%", top: "53%" },
      crop: { scale: 1.08, x: "3%", y: "-2%" },
      elevShort: "+824 M WEST SPUR",
    },
    V03: {
      code: "RESIDENCE V03",
      name: "The Teak Courtyard",
      status: "RESERVED",
      price: "₹19.80 Cr",
      area: "7,100 sq.ft.",
      plot: "1.05 Acres",
      elev: "+810 m · Southwest",
      config: "4 Suites · Louvered Atrium",
      desc: "Framed by double-height motorized Burma teak screens that open the entire living pavilion to the valley breeze and golden twilight reflection pool.",
      pin: { left: "72%", top: "46%" },
      crop: { scale: 1.09, x: "-4%", y: "1%" },
      elevShort: "+810 M UPPER TERRACE",
    },
    V04: {
      code: "RESIDENCE V04",
      name: "The Valley Pavilion",
      status: "AVAILABLE",
      price: "₹16.90 Cr",
      area: "6,350 sq.ft.",
      plot: "0.92 Acres",
      elev: "+795 m · West-Northwest",
      config: "4 Suites · Sunken Hearth",
      desc: "An intimate single-level monolith hovering above terraced silver-oak groves with frameless corner glazing and a black basalt reflection court.",
      pin: { left: "51%", top: "39%" },
      crop: { scale: 1.06, x: "1%", y: "3%" },
      elevShort: "+795 M OAK LEDGE",
    },
    V05: {
      code: "RESIDENCE V05",
      name: "The Basalt Sanctuary",
      status: "PRIVATE HOLD",
      price: "₹14.80 Cr",
      area: "5,600 sq.ft.",
      plot: "0.80 Acres",
      elev: "+782 m · Southwest",
      config: "3 Suites · Studio · Plunge Pool",
      desc: "Carved quietly into the lower volcanic ridge for unhurried weekend retreats—featuring an acoustic library and cantilevered sunset deck.",
      pin: { left: "64%", top: "52%" },
      crop: { scale: 1.05, x: "-2%", y: "-3%" },
      elevShort: "+782 M LOWER RIDGE",
    },
  };

  let activeVillaKey = "V01";
  let activeLightMode = "twilight";

  /* =========================================================
     2. WALKTHROUGH FRAME ENGINE (DUAL-ORIENTATION + ImageBitmap)
     ========================================================= */
  const TOTAL_FRAMES = 56;
  const PRELOAD_COUNT = 18;
  const frameMode = isPortraitMobile() ? "mobile" : "desktop";
  const frameDir = frameMode === "mobile" ? "./assets/frames-mobile" : "./assets/frames-desktop";
  const frameBitmaps = new Array(TOTAL_FRAMES).fill(null);

  const pad3 = (n) => String(n).padStart(3, "0");

  async function loadFrame(index) {
    if (frameBitmaps[index]) return frameBitmaps[index];
    const url = `${frameDir}/f_${pad3(index + 1)}.webp`;
    try {
      const resp = await fetch(url);
      if (!resp.ok) return null;
      const blob = await resp.blob();
      const bmp = await createImageBitmap(blob);
      frameBitmaps[index] = bmp;
      return bmp;
    } catch {
      return null;
    }
  }

  /* =========================================================
     3. ACT 0 — THE DOOR LAW PRELOADER + NO-CUT PORTAL ZOOM
     ========================================================= */
  const portalIntro = document.getElementById("portal-intro");
  const portalVoid = document.getElementById("portal-void");
  const portalMask = document.getElementById("portal-mask");
  const portalPercent = document.getElementById("portal-percent");
  const portalBarFill = document.getElementById("portal-bar-fill");
  const loaderUI = document.querySelector(".portal-loader-ui");

  document.body.classList.add("is-locked");

  function preloadImage(src) {
    return new Promise((resolve) => {
      const im = new Image();
      im.onload = () => resolve(true);
      im.onerror = () => resolve(false);
      im.src = src;
    });
  }

  async function runPreloader() {
    const heroSrc = frameMode === "mobile" ? "./assets/hero-mobile.webp" : "./assets/hero-desktop.webp";
    const heroFgSrc = frameMode === "mobile" ? "./assets/hero-fg-mobile.webp" : "./assets/hero-fg-desktop.webp";
    const criticalAssets = [
      () => preloadImage("./assets/portal-mask.webp"),
      () => preloadImage(heroSrc),
      () => preloadImage(heroFgSrc),
      ...Array.from({ length: PRELOAD_COUNT }, (_, i) => () => loadFrame(i)),
    ];

    let done = 0;
    const total = criticalAssets.length;
    const updatePct = () => {
      done++;
      const pct = Math.min(100, Math.round((done / total) * 100));
      portalPercent.textContent = `${pad3(pct)}%`;
      portalBarFill.style.width = `${pct}%`;
    };

    // Load in batches of 6 for crisp progress feel
    for (let i = 0; i < criticalAssets.length; i += 6) {
      const chunk = criticalAssets.slice(i, i + 6);
      await Promise.all(chunk.map((fn) => fn().then(updatePct)));
    }

    // Render frame 0 onto walkthrough canvas immediately
    drawGlideFrame(0);

    // Stream remaining frames silently in background
    (async () => {
      for (let i = PRELOAD_COUNT; i < TOTAL_FRAMES; i += 6) {
        const batch = [];
        for (let j = i; j < Math.min(i + 6, TOTAL_FRAMES); j++) {
          batch.push(loadFrame(j));
        }
        await Promise.all(batch);
      }
    })();

    // Execute The Door Law: seamless zoom straight through the basalt doorway!
    const tl = gsap.timeline({
      onComplete: () => {
        portalIntro.style.display = "none";
        document.body.classList.remove("is-locked");
        if (window.ScrollTrigger) ScrollTrigger.refresh();
      },
    });

    tl.to(loaderUI, { opacity: 0, y: -14, duration: 0.35, ease: "power2.in" })
      .to(
        portalMask,
        {
          scale: 5.8,
          duration: 1.3,
          ease: "expo.inOut",
        },
        "-=0.12"
      )
      .to(
        portalVoid,
        {
          opacity: 0,
          duration: 0.78,
          ease: "power2.out",
        },
        "-=0.98"
      )
      .to(
        portalMask,
        {
          opacity: 0,
          duration: 0.35,
          ease: "power2.out",
        },
        "-=0.35"
      )
      .fromTo(
        "#hero-wordmark",
        { y: 38, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.05, ease: "power3.out" },
        "-=0.72"
      )
      .fromTo(
        ".hero-hud",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.85, ease: "power3.out" },
        "-=0.78"
      );
  }

  /* =========================================================
     4. LIVE THREE.JS ATMOSPHERE (HERO MIST, DUST & HORIZON SHIMMER)
     ========================================================= */
  let heroInView = true;

  function initHeroWebGL() {
    const canvas = document.getElementById("hero-webgl");
    if (!canvas || !window.THREE) return;

    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.1;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(
      48,
      canvas.clientWidth / Math.max(1, canvas.clientHeight),
      0.1,
      100
    );
    camera.position.set(0, 0, 10);

    // Golden twilight dust motes + valley mist particles (custom GLSL bokeh shader)
    const count = isTouch ? 120 : 240;
    const positions = new Float32Array(count * 3);
    const scales = new Float32Array(count);
    const speeds = new Float32Array(count);
    const phases = new Float32Array(count);

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 18;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 10;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 8;
      scales[i] = 10 + Math.random() * 34;
      speeds[i] = 0.15 + Math.random() * 0.45;
      phases[i] = Math.random() * Math.PI * 2;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    geo.setAttribute("aScale", new THREE.BufferAttribute(scales, 1));
    geo.setAttribute("aSpeed", new THREE.BufferAttribute(speeds, 1));
    geo.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));

    const mat = new THREE.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uTime: { value: 0 },
        uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 2) },
        uColorAmber: { value: new THREE.Color(0xdfb67c) },
        uColorMist: { value: new THREE.Color(0x9fb3c8) },
      },
      vertexShader: `
        attribute float aScale;
        attribute float aSpeed;
        attribute float aPhase;
        uniform float uTime;
        uniform float uPixelRatio;
        varying float vAlpha;
        varying float vMix;
        void main() {
          vec3 p = position;
          p.x += sin(uTime * aSpeed * 0.45 + aPhase) * 0.65 + uTime * 0.06;
          p.x = mod(p.x + 9.0, 18.0) - 9.0;
          p.y += cos(uTime * aSpeed * 0.35 + aPhase) * 0.32;
          vec4 mvPosition = modelViewMatrix * vec4(p, 1.0);
          gl_PointSize = aScale * uPixelRatio * (1.0 / -mvPosition.z);
          gl_Position = projectionMatrix * mvPosition;
          vAlpha = 0.16 + 0.22 * sin(uTime * aSpeed + aPhase);
          vMix = smoothstep(-3.0, 3.0, p.y);
        }
      `,
      fragmentShader: `
        uniform vec3 uColorAmber;
        uniform vec3 uColorMist;
        varying float vAlpha;
        varying float vMix;
        void main() {
          float d = length(gl_PointCoord - vec2(0.5));
          if (d > 0.5) discard;
          float soft = pow(1.0 - d * 2.0, 2.2);
          vec3 col = mix(uColorMist, uColorAmber, 0.55 - vMix * 0.25);
          gl_FragColor = vec4(col, soft * vAlpha);
        }
      `,
    });

    const points = new THREE.Points(geo, mat);
    scene.add(points);

    // Subtle mouse parallax on Three.js camera + Hero layered depth
    let targetMouseX = 0;
    let targetMouseY = 0;
    let curMouseX = 0;
    let curMouseY = 0;

    const heroBgImg = document.getElementById("hero-bg-img");
    const heroFgImg = document.getElementById("hero-fg-img");
    const heroWordmark = document.getElementById("hero-wordmark");

    if (!isTouch) {
      window.addEventListener(
        "pointermove",
        (e) => {
          targetMouseX = (e.clientX / window.innerWidth - 0.5) * 2;
          targetMouseY = (e.clientY / window.innerHeight - 0.5) * 2;
        },
        { passive: true }
      );
    }

    const onResize = () => {
      const w = canvas.clientWidth || window.innerWidth;
      const h = canvas.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      mat.uniforms.uPixelRatio.value = Math.min(window.devicePixelRatio || 1, 2);
    };
    window.addEventListener("resize", onResize);

    const clock = new THREE.Clock();
    function tick() {
      requestAnimationFrame(tick);
      if (!heroInView) return;

      const t = clock.getElapsedTime();
      mat.uniforms.uTime.value = t;

      curMouseX += (targetMouseX - curMouseX) * 0.06;
      curMouseY += (targetMouseY - curMouseY) * 0.06;

      camera.position.x = curMouseX * 0.45;
      camera.position.y = -curMouseY * 0.25;
      camera.lookAt(0, 0, 0);

      if (!isTouch && heroBgImg && heroFgImg && heroWordmark) {
        heroBgImg.style.transform = `translate3d(${-curMouseX * 8}px, ${-curMouseY * 5}px, 0) scale(1.03)`;
        heroWordmark.style.transform = `translate3d(${-curMouseX * 15}px, ${-curMouseY * 8}px, 0)`;
        heroFgImg.style.transform = `translate3d(${-curMouseX * 22}px, ${-curMouseY * 11}px, 0) scale(1.03)`;
      }

      renderer.render(scene, camera);
    }
    tick();
  }

  /* =========================================================
     5. ACT 2 — WALKTHROUGH CANVAS RENDERER (DPR-CAPPED + LERP)
     ========================================================= */
  const glideSection = document.getElementById("glide");
  const glideCanvas = document.getElementById("glide-canvas");
  const glideCtx = glideCanvas.getContext("2d", { alpha: false });
  const glideStopNum = document.getElementById("glide-stop-num");
  const glideStopTitle = document.getElementById("glide-stop-title");
  const glideMeter = document.getElementById("glide-meter");
  const glideCaption = document.getElementById("glide-caption");
  const glideProgressBar = document.getElementById("glide-progress-bar");

  const GLIDE_STOPS = [
    {
      at: 0,
      num: "01",
      title: "THE CANTILEVER",
      caption: "A twelve-metre post-tensioned black basalt roof floats weightlessly over the cliff face.",
    },
    {
      at: 0.38,
      num: "02",
      title: "INFINITY WATER COURT",
      caption: "Mirror-still dark stone reflects the Sahyadri twilight right to the edge of the 840m drop.",
    },
    {
      at: 0.72,
      num: "03",
      title: "THE GLASS PAVILION",
      caption: "Frameless glazing dissolves inside and out—oiled Burma teak louvers warm the evening horizon.",
    },
  ];

  let lastStopIdx = 0;
  let targetFrameF = 0;
  let currentFrameF = 0;
  let lastDrawnIdx = -1;

  function resizeGlideCanvas() {
    const rect = glideCanvas.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.max(1, Math.round(rect.width * dpr));
    const h = Math.max(1, Math.round(rect.height * dpr));
    if (glideCanvas.width !== w || glideCanvas.height !== h) {
      glideCanvas.width = w;
      glideCanvas.height = h;
      lastDrawnIdx = -1;
      drawGlideFrame(Math.round(currentFrameF));
    }
  }

  function drawGlideFrame(idx) {
    const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, idx));
    let bmp = frameBitmaps[clamped];
    if (!bmp) {
      // Find nearest loaded frame
      for (let d = 1; d < TOTAL_FRAMES; d++) {
        if (frameBitmaps[clamped - d]) { bmp = frameBitmaps[clamped - d]; break; }
        if (frameBitmaps[clamped + d]) { bmp = frameBitmaps[clamped + d]; break; }
      }
    }
    if (!bmp) return;

    const cw = glideCanvas.width;
    const ch = glideCanvas.height;
    const iw = bmp.width;
    const ih = bmp.height;
    const scale = Math.max(cw / iw, ch / ih);
    const dw = iw * scale;
    const dh = ih * scale;
    const dx = (cw - dw) * 0.5;
    const dy = (ch - dh) * 0.5;

    glideCtx.imageSmoothingEnabled = true;
    glideCtx.imageSmoothingQuality = "high";
    glideCtx.drawImage(bmp, dx, dy, dw, dh);
    lastDrawnIdx = clamped;
  }

  function updateGlideLoop() {
    requestAnimationFrame(updateGlideLoop);

    const rect = glideSection.getBoundingClientRect();
    const scrollable = Math.max(1, glideSection.offsetHeight - window.innerHeight);
    const rawP = Math.max(0, Math.min(1, -rect.top / scrollable));

    heroInView = window.scrollY < window.innerHeight * 1.15;

    targetFrameF = rawP * (TOTAL_FRAMES - 1);
    const lerpFactor = isTouch ? 0.14 : 0.18;
    currentFrameF += (targetFrameF - currentFrameF) * lerpFactor;

    const rounded = Math.round(currentFrameF);
    if (rounded !== lastDrawnIdx) {
      drawGlideFrame(rounded);
    }

    const smoothP = currentFrameF / (TOTAL_FRAMES - 1);
    glideProgressBar.style.width = `${(smoothP * 100).toFixed(2)}%`;
    glideMeter.textContent = `${(smoothP * 28.0).toFixed(1).padStart(4, "0")} M`;

    let stopIdx = 0;
    for (let i = GLIDE_STOPS.length - 1; i >= 0; i--) {
      if (smoothP >= GLIDE_STOPS[i].at) { stopIdx = i; break; }
    }
    if (stopIdx !== lastStopIdx) {
      lastStopIdx = stopIdx;
      const st = GLIDE_STOPS[stopIdx];
      glideStopNum.textContent = st.num;
      glideStopTitle.textContent = st.title;
      glideCaption.style.opacity = "0";
      glideCaption.style.transform = "translateY(8px)";
      setTimeout(() => {
        glideCaption.textContent = st.caption;
        glideCaption.style.opacity = "1";
        glideCaption.style.transform = "translateY(0)";
      }, 170);
    }
  }

  /* =========================================================
     6. ACT 3 — INTERACTIVE RESIDENCES + LIGHT-OF-DAY TOGGLE
     ========================================================= */
  const resImgTwilight = document.getElementById("res-img-twilight");
  const resImgDawn = document.getElementById("res-img-dawn");
  const resPin = document.getElementById("res-pin");
  const resPinTag = document.getElementById("res-pin-tag");
  const resLightCaption = document.getElementById("res-light-caption");
  const resElevCaption = document.getElementById("res-elev-caption");

  const specCode = document.getElementById("spec-code");
  const specStatus = document.getElementById("spec-status");
  const specName = document.getElementById("spec-name");
  const specDesc = document.getElementById("spec-desc");
  const specPrice = document.getElementById("spec-price");
  const specArea = document.getElementById("spec-area");
  const specPlot = document.getElementById("spec-plot");
  const specElev = document.getElementById("spec-elev");
  const specConfig = document.getElementById("spec-config");
  const specEnquireBtn = document.getElementById("spec-enquire-btn");
  const ledgerBody = document.getElementById("ledger-body");

  function renderLedger() {
    ledgerBody.innerHTML = Object.entries(VILLAS)
      .map(([key, v]) => `
        <tr data-villa="${key}" class="${key === activeVillaKey ? "is-active" : ""}">
          <td class="num"><strong>${key}</strong></td>
          <td>${v.name}</td>
          <td class="num">${v.area}</td>
          <td class="num">${v.plot}</td>
          <td class="num"><strong>${v.price}</strong></td>
          <td>${v.status}</td>
          <td style="text-align:right;">
            <button type="button" class="ledger-action" data-enquire="${key}">Enquire</button>
          </td>
        </tr>
      `)
      .join("");
  }

  function selectVilla(key) {
    const v = VILLAS[key];
    if (!v) return;
    activeVillaKey = key;

    document.querySelectorAll(".villa-btn").forEach((btn) => {
      const on = btn.dataset.villa === key;
      btn.classList.toggle("is-active", on);
      btn.setAttribute("aria-selected", String(on));
    });

    resPin.style.left = v.pin.left;
    resPin.style.top = v.pin.top;
    resPinTag.textContent = `${key} · ${v.price}`;
    resElevCaption.textContent = v.elevShort;

    const transformStr = `scale(${v.crop.scale}) translate(${v.crop.x}, ${v.crop.y})`;
    resImgTwilight.style.transform = transformStr;
    resImgDawn.style.transform = transformStr;

    specCode.textContent = v.code;
    specStatus.textContent = v.status;
    specName.textContent = v.name;
    specDesc.textContent = v.desc;
    specPrice.textContent = v.price;
    specArea.textContent = v.area;
    specPlot.textContent = v.plot;
    specElev.textContent = v.elev;
    specConfig.textContent = v.config;
    specEnquireBtn.querySelector("span").textContent = `Enquire on Residence ${key}`;

    renderLedger();
  }

  document.querySelectorAll(".villa-btn").forEach((btn) => {
    btn.addEventListener("click", () => selectVilla(btn.dataset.villa));
  });

  ledgerBody.addEventListener("click", (e) => {
    const enqBtn = e.target.closest("[data-enquire]");
    if (enqBtn) {
      e.stopPropagation();
      openDrawer(enqBtn.dataset.enquire);
      return;
    }
    const row = e.target.closest("tr[data-villa]");
    if (row) selectVilla(row.dataset.villa);
  });

  document.querySelectorAll(".light-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeLightMode = btn.dataset.light;
      document.querySelectorAll(".light-btn").forEach((b) => {
        const on = b.dataset.light === activeLightMode;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", String(on));
      });
      resImgTwilight.classList.toggle("is-visible", activeLightMode === "twilight");
      resImgDawn.classList.toggle("is-visible", activeLightMode === "dawn");
      resLightCaption.textContent =
        activeLightMode === "twilight"
          ? "BLUE-HOUR TWILIGHT · 18:45 IST"
          : "MONSOON DAWN · 06:40 IST";
    });
  });

  /* =========================================================
     7. AUTO-ADAPTING NAVBAR + SMOOTH SCROLL (LENIS DESKTOP ONLY)
     ========================================================= */
  let lenis = null;
  if (!isTouch && window.Lenis) {
    lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      smoothTouch: false,
    });
    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    if (window.ScrollTrigger) {
      lenis.on("scroll", ScrollTrigger.update);
    }
  }

  const siteNav = document.getElementById("site-nav");
  const themedSections = Array.from(document.querySelectorAll("section[data-nav-theme]"));
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  function updateNavState() {
    const sy = window.scrollY;
    siteNav.classList.toggle("is-scrolled", sy > 40);

    const probeY = 82;
    let theme = "dark";
    let activeId = "hero";

    const atBottom = window.innerHeight + sy >= document.documentElement.scrollHeight - 48;
    if (atBottom) {
      theme = "dark";
      activeId = "viewing";
    } else {
      for (const sec of themedSections) {
        const r = sec.getBoundingClientRect();
        if (r.top <= probeY && r.bottom > probeY) {
          theme = sec.dataset.navTheme || "dark";
          activeId = sec.id;
          break;
        }
      }
    }

    siteNav.setAttribute("data-theme", theme);
    navLinks.forEach((lnk) => {
      lnk.classList.toggle("is-active", lnk.dataset.section === activeId);
    });
  }

  window.addEventListener("scroll", updateNavState, { passive: true });

  document.querySelectorAll("[data-scroll-to]").forEach((el) => {
    el.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(el.getAttribute("data-scroll-to"));
      if (!target) return;
      if (lenis) {
        lenis.scrollTo(target, { offset: 0, duration: 1.2 });
      } else {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  /* =========================================================
     8. GSAP CAUSE-AND-EFFECT & CAST-SHADOW PARALLAX
     ========================================================= */
  function initGSAPMotion() {
    if (!window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    // Sculptural basalt cutout traveling asymmetrically across Craft typography
    gsap.fromTo(
      "#craft-sculpt-wrap",
      { yPercent: 10, rotate: -3 },
      {
        yPercent: -14,
        rotate: 3,
        ease: "none",
        scrollTrigger: {
          trigger: "#craft",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      }
    );

    // Cause-and-effect editorial reveals
    gsap.utils.toArray(".craft-note").forEach((note, i) => {
      gsap.from(note, {
        y: 28,
        opacity: 0,
        duration: 0.85,
        delay: i * 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".craft-notes",
          start: "top 86%",
          once: true,
        },
      });
    });

    gsap.from(".res-header", {
      y: 26,
      opacity: 0,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: "#residences",
        start: "top 82%",
        once: true,
      },
    });
  }

  /* =========================================================
     9. BOOKING DRAWER + WHATSAPP CLICK-TO-CHAT CONVERSION
     ========================================================= */
  const drawer = document.getElementById("booking-drawer");
  const drawerBackdrop = document.getElementById("drawer-backdrop");
  const drawerClose = document.getElementById("drawer-close");
  const navBookBtn = document.getElementById("nav-book-btn");
  const drawerVillaSel = document.getElementById("drawer-villa");
  const inlineVillaSel = document.getElementById("inline-villa");

  // Default date = tomorrow
  const tomorrow = new Date(Date.now() + 86400000).toISOString().split("T")[0];
  document.getElementById("drawer-date").value = tomorrow;
  document.getElementById("inline-date").value = tomorrow;

  function setSelectByVillaKey(sel, key) {
    if (!sel || !key) return;
    for (const opt of sel.options) {
      if (opt.value.startsWith(key)) {
        sel.value = opt.value;
        break;
      }
    }
  }

  function openDrawer(villaKey) {
    if (villaKey) setSelectByVillaKey(drawerVillaSel, villaKey);
    drawerBackdrop.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.classList.add("is-locked");
  }

  function closeDrawer() {
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    drawerBackdrop.hidden = true;
    document.body.classList.remove("is-locked");
  }

  navBookBtn.addEventListener("click", () => openDrawer(activeVillaKey));
  specEnquireBtn.addEventListener("click", () => openDrawer(activeVillaKey));
  drawerClose.addEventListener("click", closeDrawer);
  drawerBackdrop.addEventListener("click", closeDrawer);
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) closeDrawer();
  });

  function wireBookingForm(formId, confirmId) {
    const form = document.getElementById(formId);
    const box = document.getElementById(confirmId);
    if (!form || !box) return;

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fd = new FormData(form);
      const villa = String(fd.get("villa") || "V01 — The Crest Monolith");
      const date = String(fd.get("date") || tomorrow);
      const slot = String(fd.get("slot") || "Twilight Slot (17:00 IST)");
      const name = String(fd.get("name") || "").trim() || "Private Guest";
      const phone = String(fd.get("phone") || "").trim() || "Not provided";

      const msg =
        `Hello SHILAA Private Desk, I would like to schedule a private site viewing at Pawna Ridge.\n` +
        `• Residence: ${villa}\n` +
        `• Date & Slot: ${date} — ${slot}\n` +
        `• Name: ${name}\n` +
        `• Phone: ${phone}`;

      const waUrl = `https://wa.me/919820000000?text=${encodeURIComponent(msg)}`;

      box.hidden = false;
      box.innerHTML =
        `<strong>Private Viewing Ready for ${name}</strong><br />` +
        `${villa} · ${date} (${slot})<br />` +
        `<a href="${waUrl}" target="_blank" rel="noopener noreferrer">Open WhatsApp Concierge ➔</a>`;
    });
  }

  wireBookingForm("inline-booking-form", "inline-confirm");
  wireBookingForm("drawer-booking-form", "drawer-confirm");

  /* =========================================================
     10. BOOT
     ========================================================= */
  selectVilla("V01");
  resizeGlideCanvas();
  window.addEventListener("resize", resizeGlideCanvas);
  initHeroWebGL();
  initGSAPMotion();
  updateNavState();
  updateGlideLoop();
  runPreloader();
})();
