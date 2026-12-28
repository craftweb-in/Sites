import * as THREE from "three";

/* ==========================================================================
   DATA: 12 RESIDENCE LEVELS + 4 ARCHITECTURAL MATERIALS
   ========================================================================== */
const RESIDENCE_LEVELS = [
  {
    level: "12",
    name: "Crown Sky Penthouse",
    area: "8,400 sq.ft",
    config: "5 BHK Tri-Aspect Penthouse",
    view: "360° Koregaon Park & River",
    ceiling: "16.0 ft",
    deck: "2,100 sq.ft",
    price: "₹32.5 Cr*",
    status: "Last Unit",
    statusKey: "last",
    features: [
      "Private cantilevered lap pool & twilight terrace",
      "Direct dual biometric elevator lobbies",
      "Double-height glass pavilion lounge & wine vault"
    ]
  },
  {
    level: "11",
    name: "Upper Horizon Villa",
    area: "5,650 sq.ft",
    config: "5 BHK Full-Floor Residence",
    view: "East Park & Botanical Canopy",
    ceiling: "14.0 ft",
    deck: "920 sq.ft",
    price: "₹21.4 Cr*",
    status: "Reserved",
    statusKey: "reserved",
    features: [
      "Full-floor private plate with zero shared walls",
      "Wrap-around smoked-oak & travertine gallery",
      "Dedicated staff suite & service elevator core"
    ]
  },
  {
    level: "10",
    name: "Sky Duplex — Upper",
    area: "4,950 sq.ft",
    config: "4 BHK + Mezzanine Study",
    view: "East Park View",
    ceiling: "13.5 ft",
    deck: "760 sq.ft",
    price: "₹18.2 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Double-height living sanctuary with hearth wall",
      "Floating oak-and-bronze mezzanine study",
      "Acoustic triple-laminated low-E curtain glazing"
    ]
  },
  {
    level: "09",
    name: "Canopy Residence",
    area: "4,600 sq.ft",
    config: "4 BHK + Private Library",
    view: "North-East Tree Canopy",
    ceiling: "13.5 ft",
    deck: "710 sq.ft",
    price: "₹16.4 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Private biometric elevator foyer",
      "Italian Tivoli travertine feature gallery",
      "Automated Lutron twilight lighting scenes"
    ]
  },
  {
    level: "08",
    name: "Sky Duplex",
    area: "4,250 sq.ft",
    config: "4 BHK + Double-Height Study",
    view: "East Park View",
    ceiling: "13.5 ft",
    deck: "680 sq.ft",
    price: "₹14.8 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Private biometric elevator foyer",
      "Cantilevered east-facing landscaped terrace",
      "Double-glazed acoustic low-E architectural facade"
    ]
  },
  {
    level: "07",
    name: "Pavilion Residence",
    area: "4,250 sq.ft",
    config: "4 BHK + Media Lounge",
    view: "East Park View",
    ceiling: "13.0 ft",
    deck: "640 sq.ft",
    price: "₹14.2 Cr*",
    status: "Reserved",
    statusKey: "reserved",
    features: [
      "Column-free 42-foot living & dining span",
      "Bespoke brushed-bronze architectural hardware",
      "VRF concealed climate & fresh-air filtration"
    ]
  },
  {
    level: "06",
    name: "Twilight Suite",
    area: "4,250 sq.ft",
    config: "4 BHK + Atelier",
    view: "West Sunset & City Skyline",
    ceiling: "13.0 ft",
    deck: "640 sq.ft",
    price: "₹13.9 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Deep 10-foot cantilevered sunset verandah",
      "Slavonian smoked-oak master suite flooring",
      "Integrated home automation & acoustic isolation"
    ]
  },
  {
    level: "05",
    name: "Terrace Residence",
    area: "4,400 sq.ft",
    config: "4 BHK + Garden Deck",
    view: "East Park & Courtyard",
    ceiling: "13.0 ft",
    deck: "740 sq.ft",
    price: "₹13.6 Cr*",
    status: "Last Unit",
    statusKey: "last",
    features: [
      "Extended planted sky courtyard with uplighting",
      "Private bar & formal entertaining salon",
      "Dual gourmet & wet kitchen configuration"
    ]
  },
  {
    level: "04",
    name: "Verandah Residence",
    area: "4,250 sq.ft",
    config: "4 BHK Full-Floor",
    view: "Canopy & Reflection Pool",
    ceiling: "12.5 ft",
    deck: "620 sq.ft",
    price: "₹12.9 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Direct visual axis over the arrival reflection pool",
      "Full-height teak privacy louvers on west wing",
      "Three reserved EV-ready basement bays"
    ]
  },
  {
    level: "03",
    name: "Botanical Residence",
    area: "4,250 sq.ft",
    config: "4 BHK Full-Floor",
    view: "Rain-Tree Canopy View",
    ceiling: "12.5 ft",
    deck: "620 sq.ft",
    price: "₹12.5 Cr*",
    status: "Reserved",
    statusKey: "reserved",
    features: [
      "Eye-level immersion in mature Koregaon Park foliage",
      "Italian travertine master bath sanctuary",
      "Private foyer with sculptural bronze portal"
    ]
  },
  {
    level: "02",
    name: "Courtyard Residence",
    area: "4,350 sq.ft",
    config: "4 BHK + Private Patio",
    view: "Landscaped Zen Garden",
    ceiling: "12.5 ft",
    deck: "690 sq.ft",
    price: "₹12.2 Cr*",
    status: "Available",
    statusKey: "available",
    features: [
      "Expansive private green deck overlooking arrival court",
      "Quiet acoustic sanctuary with double-glazed perimeter",
      "Direct private lift access to residents' spa"
    ]
  },
  {
    level: "01",
    name: "Garden Villa Duplex",
    area: "5,100 sq.ft",
    config: "4 BHK + Private Lawn",
    view: "Private Basalt Reflection Court",
    ceiling: "14.0 ft",
    deck: "1,150 sq.ft",
    price: "₹15.6 Cr*",
    status: "Last Unit",
    statusKey: "last",
    features: [
      "Private landscaped garden & shallow water court",
      "Independent arrival foyer & double-height living",
      "Seamless indoor-outdoor cantilevered patio"
    ]
  }
];

const MATERIAL_NOTES = {
  travertine:
    "Italian Travertine — Honed Tivoli vein-cut stone slabs used across the double-height hearth, arrival plinth, and private elevator lobbies.",
  oak:
    "Smoked Oak — Wire-brushed Slavonian oak treads, mezzanine study millwork, and warm vertical acoustic slats with matte natural oil finish.",
  glass:
    "Low-E Glass — Double-glazed, thermally broken floor-to-ceiling curtain wall (SHGC 0.24) engineered for Pune's sun and acoustic serenity.",
  bronze:
    "Brushed Bronze — Architectural champagne PVD bronze mullions, entrance portals, floating stair stringers, and bespoke lighting trims."
};

/* ==========================================================================
   PRELOADER CONTROLLER (REAL THREE.LoadingManager + SAFE FALLBACK)
   ========================================================================== */
const preloaderEl = document.getElementById("preloader");
const preloaderPercentEl = document.getElementById("preloader-percent");
const preloaderBarEl = document.getElementById("preloader-bar");
const preloaderStageEl = document.getElementById("preloader-stage");

let preloaderFinished = false;
let displayedPct = 0;

function updatePreloaderUI(pct, stageText) {
  const clamped = Math.max(displayedPct, Math.min(100, Math.round(pct)));
  displayedPct = clamped;
  if (preloaderPercentEl) {
    preloaderPercentEl.textContent = String(clamped).padStart(3, "0") + "%";
  }
  if (preloaderBarEl) {
    preloaderBarEl.style.width = clamped + "%";
  }
  if (stageText && preloaderStageEl) {
    preloaderStageEl.textContent = stageText;
  }
}

function finishPreloader() {
  if (preloaderFinished) return;
  preloaderFinished = true;
  updatePreloaderUI(100, "READY");
  window.setTimeout(() => {
    if (preloaderEl) preloaderEl.classList.add("is-done");
    document.body.classList.remove("is-loading");
  }, 220);
}

// Failsafe timeout so preloader can NEVER stall on any device
const preloaderFailsafe = window.setTimeout(() => {
  finishPreloader();
}, 2400);

/* ==========================================================================
   PROCEDURAL PBR CANVAS TEXTURES (ZERO EXTERNAL .GLB / IMAGE STALLS)
   ========================================================================== */
function createConcreteTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#484d56";
  ctx.fillRect(0, 0, 512, 512);

  // Subtle board-formed horizontal bands
  for (let y = 0; y < 512; y += 64) {
    const shade = 68 + ((y * 17) % 14);
    ctx.fillStyle = `rgb(${shade}, ${shade + 4}, ${shade + 11})`;
    ctx.fillRect(0, y, 512, 62);
    ctx.fillStyle = "rgba(18, 22, 28, 0.35)";
    ctx.fillRect(0, y + 62, 512, 2);
  }

  // Fine mineral grain
  for (let i = 0; i < 4500; i++) {
    const x = (i * 73) % 512;
    const y = (i * 197 + Math.floor(i / 7)) % 512;
    const alpha = (i % 5) * 0.018;
    ctx.fillStyle = i % 2 === 0 ? `rgba(255,255,255,${alpha})` : `rgba(0,0,0,${alpha})`;
    ctx.fillRect(x, y, 2, 2);
  }

  // Architectural formwork tie-rod dots
  ctx.fillStyle = "rgba(22, 25, 31, 0.55)";
  for (let y = 32; y < 512; y += 128) {
    for (let x = 64; x < 512; x += 128) {
      ctx.beginPath();
      ctx.arc(x, y, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTeakTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  ctx.fillStyle = "#5c3e26";
  ctx.fillRect(0, 0, 512, 512);

  // Vertical teak battens with deep shadow grooves
  for (let x = 0; x < 512; x += 32) {
    const grad = ctx.createLinearGradient(x, 0, x + 28, 0);
    grad.addColorStop(0, "#754f30");
    grad.addColorStop(0.55, "#8a5e39");
    grad.addColorStop(1, "#543720");
    ctx.fillStyle = grad;
    ctx.fillRect(x, 0, 26, 512);

    ctx.fillStyle = "#1d120a";
    ctx.fillRect(x + 26, 0, 6, 512);
  }

  // Subtle wood fiber lines
  ctx.strokeStyle = "rgba(255, 224, 185, 0.08)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 160; i++) {
    const x = (i * 29) % 512;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x + ((i % 3) - 1) * 4, 512);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTravertineTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#cfc2ac");
  bg.addColorStop(0.5, "#bcae97");
  bg.addColorStop(1, "#a99981");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // Horizontal sedimentary travertine veining
  for (let y = 0; y < 512; y += 6) {
    const h = 2 + (y % 5);
    const tone = y % 18 === 0 ? "rgba(245, 238, 225, 0.28)" : "rgba(116, 101, 82, 0.16)";
    ctx.fillStyle = tone;
    ctx.fillRect(0, y, 512, h);
  }

  // Stone block seams
  ctx.strokeStyle = "rgba(72, 62, 50, 0.24)";
  ctx.lineWidth = 1.5;
  for (let y = 0; y < 512; y += 128) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(2, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createBronzeTexture() {
  const c = document.createElement("canvas");
  c.width = 256;
  c.height = 256;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 256, 256);
  grad.addColorStop(0, "#7c5e32");
  grad.addColorStop(0.5, "#c99f54");
  grad.addColorStop(1, "#6c5028");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 256, 256);

  for (let y = 0; y < 256; y += 2) {
    ctx.fillStyle = y % 4 === 0 ? "rgba(255,240,210,0.08)" : "rgba(20,14,6,0.08)";
    ctx.fillRect(0, y, 256, 1);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPoolWaterTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 512;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0, "#1d2736");
  grad.addColorStop(0.45, "#0f1824");
  grad.addColorStop(1, "#080d14");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle golden architectural reflection ripples
  for (let i = 0; i < 85; i++) {
    const y = (i * 19) % 512;
    const x = (i * 67) % 420;
    const w = 60 + (i % 5) * 28;
    ctx.fillStyle = i % 3 === 0 ? "rgba(232, 194, 116, 0.14)" : "rgba(130, 178, 224, 0.08)";
    ctx.fillRect(x, y, w, 2);
  }

  const tex = new THREE.CanvasTexture(c);
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 2);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createTwilightSkyTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 512;
  const ctx = c.getContext("2d");

  const grad = ctx.createLinearGradient(0, 0, 0, 512);
  grad.addColorStop(0.0, "#05070b");
  grad.addColorStop(0.38, "#0b111d");
  grad.addColorStop(0.62, "#192338");
  grad.addColorStop(0.76, "#2c2b3a");
  grad.addColorStop(0.86, "#4f3b31");
  grad.addColorStop(1.0, "#080b10");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 512);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createMoteTexture() {
  const c = document.createElement("canvas");
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext("2d");
  const grad = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
  grad.addColorStop(0, "rgba(255, 226, 168, 1)");
  grad.addColorStop(0.4, "rgba(212, 168, 83, 0.55)");
  grad.addColorStop(1, "rgba(212, 168, 83, 0)");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * EASTER EGG: Live-styled THREE.CanvasTexture on the Study laptop screen
 * rendering the AURELIA CREST website itself!
 */
function createLaptopSiteTexture() {
  const c = document.createElement("canvas");
  c.width = 512;
  c.height = 320;
  const ctx = c.getContext("2d");

  // Obsidian browser frame
  const bg = ctx.createLinearGradient(0, 0, 0, 320);
  bg.addColorStop(0, "#080c14");
  bg.addColorStop(0.55, "#111929");
  bg.addColorStop(1, "#07090e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 320);

  // Subtle gold frame border
  ctx.strokeStyle = "rgba(212, 168, 83, 0.5)";
  ctx.lineWidth = 2;
  ctx.strokeRect(8, 8, 496, 304);

  // Mini nav bar
  ctx.fillStyle = "rgba(240, 233, 223, 0.85)";
  ctx.font = "600 11px Inter, sans-serif";
  ctx.fillText("AURELIA CREST", 24, 30);
  ctx.fillStyle = "#d4a853";
  ctx.fillRect(410, 19, 76, 16);
  ctx.fillStyle = "#080b10";
  ctx.font = "700 8px Inter, sans-serif";
  ctx.fillText("VIEWING", 427, 30);

  // Eyebrow
  ctx.fillStyle = "#e8c274";
  ctx.font = "600 9px Inter, sans-serif";
  ctx.textAlign = "center";
  ctx.fillText("KOREGAON PARK ANNEX · PUNE · SKY RESIDENCES", 256, 74);

  // Hero serif title
  ctx.fillStyle = "#f0e9df";
  ctx.font = "500 42px Georgia, serif";
  ctx.fillText("AURELIA CREST", 256, 122);

  // Golden divider rule
  ctx.fillStyle = "#d4a853";
  ctx.fillRect(196, 136, 120, 2);

  // Miniature glowing twilight pavilion graphic inside the laptop screen
  ctx.fillStyle = "#1f2735";
  ctx.fillRect(92, 162, 328, 12); // upper cantilever
  const glow = ctx.createLinearGradient(0, 174, 0, 246);
  glow.addColorStop(0, "rgba(255, 200, 112, 0.92)");
  glow.addColorStop(1, "rgba(212, 168, 83, 0.25)");
  ctx.fillStyle = glow;
  ctx.fillRect(114, 174, 284, 72);
  ctx.fillStyle = "#141a24";
  ctx.fillRect(78, 246, 356, 10); // terrace slab

  // Glass mullions
  ctx.fillStyle = "#0b0f16";
  for (let x = 158; x < 380; x += 48) {
    ctx.fillRect(x, 174, 4, 72);
  }

  // Pool reflection shimmer
  const pool = ctx.createLinearGradient(0, 256, 0, 304);
  pool.addColorStop(0, "rgba(232, 194, 116, 0.32)");
  pool.addColorStop(1, "rgba(7, 9, 13, 0.95)");
  ctx.fillStyle = pool;
  ctx.fillRect(78, 256, 356, 46);

  // Status line
  ctx.fillStyle = "#6ad4ff";
  ctx.font = "600 8px Inter, sans-serif";
  ctx.fillText("LIVE 3D ARCHITECTURAL WALKTHROUGH · LEVEL 01 – 12", 256, 294);

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/* ==========================================================================
   THREE.JS 3D ARCHITECTURAL PAVILION + SMOOTH CAMERA RAIL
   ========================================================================== */
const canvas = document.getElementById("webgl-canvas");
const fallbackEl = document.getElementById("webgl-fallback");
const webglStageEl = document.getElementById("webgl-stage");
const walkthroughEl = document.getElementById("walkthrough");
const chapterCards = Array.from(document.querySelectorAll(".chapter-card"));
const railDots = Array.from(document.querySelectorAll(".rail-dot"));
const blueprintHudEl = document.getElementById("blueprint-hud");

function activateWebGLFallback() {
  if (canvas) canvas.style.display = "none";
  if (fallbackEl) fallbackEl.hidden = false;
  window.addEventListener("pointermove", (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * -18;
    const ny = (e.clientY / window.innerHeight - 0.5) * -12;
    fallbackEl.style.setProperty("--px", nx.toFixed(1) + "px");
    fallbackEl.style.setProperty("--py", ny.toFixed(1) + "px");
  });
  window.clearTimeout(preloaderFailsafe);
  finishPreloader();
}

function getResponsiveFov() {
  return window.innerWidth <= 768 || window.innerHeight > window.innerWidth ? 65 : 45;
}

async function init3DExperience() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: false,
      powerPreference: "high-performance"
    });
  } catch {
    activateWebGLFallback();
    return;
  }

  // Strict mobile performance rule
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.22;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x07090d);
  scene.fog = new THREE.FogExp2(0x07090d, 0.0155);

  const camera = new THREE.PerspectiveCamera(
    getResponsiveFov(),
    window.innerWidth / window.innerHeight,
    0.1,
    180
  );

  // Real THREE.LoadingManager tracking procedural PBR textures & architectural stages
  const loadingManager = new THREE.LoadingManager();
  loadingManager.onProgress = (url, loaded, total) => {
    const pct = total > 0 ? (loaded / total) * 100 : 100;
    updatePreloaderUI(pct, url.replace("proc://", "").toUpperCase());
  };
  loadingManager.onLoad = () => {
    window.clearTimeout(preloaderFailsafe);
    finishPreloader();
  };

  const nextFrame = () => new Promise((r) => requestAnimationFrame(r));

  const stages = [
    "proc://pbr-concrete",
    "proc://pbr-teak-travertine",
    "proc://pbr-bronze-water",
    "proc://laptop-live-canvas",
    "proc://architectural-shell",
    "proc://interior-great-room",
    "proc://blueprint-wireframes"
  ];
  stages.forEach((s) => loadingManager.itemStart(s));

  // Build textures step-by-step so LoadingManager progress ticks authentically 0 -> 100%
  const concreteTex = createConcreteTexture();
  loadingManager.itemEnd(stages[0]);
  await nextFrame();

  const teakTex = createTeakTexture();
  const travertineTex = createTravertineTexture();
  loadingManager.itemEnd(stages[1]);
  await nextFrame();

  const bronzeTex = createBronzeTexture();
  const waterTex = createPoolWaterTexture();
  const skyTex = createTwilightSkyTexture();
  const moteTex = createMoteTexture();
  loadingManager.itemEnd(stages[2]);
  await nextFrame();

  const laptopSiteTex = createLaptopSiteTexture();
  loadingManager.itemEnd(stages[3]);
  await nextFrame();

  // ---- Twilight Sky Dome ----
  const skyDome = new THREE.Mesh(
    new THREE.SphereGeometry(95, 32, 24),
    new THREE.MeshBasicMaterial({ map: skyTex, side: THREE.BackSide, fog: false })
  );
  scene.add(skyDome);

  // ---- Materials Registry (supports smooth Chapter 04 Wireframe Blueprint Morph) ----
  const morphableMaterials = [];
  function registerMaterial(mat, baseOpacity = 1, isGlass = false) {
    mat.userData.baseOpacity = baseOpacity;
    mat.userData.isGlass = isGlass;
    mat.userData.baseEmissiveIntensity = mat.emissiveIntensity || 0;
    mat.transparent = true;
    mat.opacity = baseOpacity;
    morphableMaterials.push(mat);
    return mat;
  }

  const concreteMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: concreteTex,
      color: 0xb6bdc8,
      roughness: 0.78,
      metalness: 0.08
    })
  );

  const darkBasaltMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x171c24,
      roughness: 0.62,
      metalness: 0.16
    })
  );

  const teakMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: teakTex,
      roughness: 0.56,
      metalness: 0.06
    })
  );

  const travertineMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: travertineTex,
      roughness: 0.5,
      metalness: 0.05
    })
  );

  const bronzeMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: bronzeTex,
      color: 0xd9b164,
      roughness: 0.28,
      metalness: 0.85
    })
  );

  const charcoalFabricMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x2a2f3a,
      roughness: 0.9,
      metalness: 0.04
    })
  );

  const glassMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x89b4d6,
      roughness: 0.12,
      metalness: 0.25,
      transparent: true,
      opacity: 0.22,
      depthWrite: false
    }),
    0.22,
    true
  );

  const waterMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: waterTex,
      color: 0x283a50,
      roughness: 0.14,
      metalness: 0.78,
      emissive: 0x291c0d,
      emissiveIntensity: 0.35
    })
  );

  const ledWarmMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xffe4b0,
      emissive: 0xffb85c,
      emissiveIntensity: 2.2,
      roughness: 0.2
    })
  );

  const hearthGlowMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0xffc66d,
      emissive: 0xff7b24,
      emissiveIntensity: 2.8,
      roughness: 0.3
    })
  );

  const laptopBodyMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      color: 0x222732,
      roughness: 0.26,
      metalness: 0.88
    })
  );

  const laptopScreenMat = registerMaterial(
    new THREE.MeshStandardMaterial({
      map: laptopSiteTex,
      emissiveMap: laptopSiteTex,
      emissive: 0xffffff,
      emissiveIntensity: 1.05,
      roughness: 0.18,
      metalness: 0.05
    })
  );

  // Blueprint wireframe line materials (faded in during Chapter 04)
  const blueprintCyanMat = new THREE.LineBasicMaterial({
    color: 0x6ad4ff,
    transparent: true,
    opacity: 0
  });
  const blueprintGoldMat = new THREE.LineBasicMaterial({
    color: 0xe8c274,
    transparent: true,
    opacity: 0
  });

  const pavilionGroup = new THREE.Group();
  const wireframeGroup = new THREE.Group();
  scene.add(pavilionGroup);
  scene.add(wireframeGroup);

  function addArchitecturalBox(w, h, d, mat, x, y, z, wireAccent = false) {
    const geo = new THREE.BoxGeometry(w, h, d);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.position.set(x, y, z);
    pavilionGroup.add(mesh);

    const edges = new THREE.EdgesGeometry(geo, 16);
    const lines = new THREE.LineSegments(edges, wireAccent ? blueprintGoldMat : blueprintCyanMat);
    lines.position.copy(mesh.position);
    wireframeGroup.add(lines);
    return mesh;
  }

  // ---- CHAPTER 01: ARRIVAL, CANTILEVERED FACADE & INFINITY REFLECTION POOL ----
  // Wide twilight ground plane
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(140, 140),
    new THREE.MeshStandardMaterial({ color: 0x090c12, roughness: 0.92, metalness: 0.08 })
  );
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.02;
  scene.add(ground);

  // Basalt plinth & main terrace slab
  addArchitecturalBox(19.0, 0.42, 16.5, darkBasaltMat, 0, 0.21, -0.5);
  addArchitecturalBox(15.6, 0.36, 12.6, concreteMat, 0, 0.56, -0.4, true);

  // Dramatic cantilevered upper roof slab (strong Ardmere/Viga horizontal overhang)
  addArchitecturalBox(18.4, 0.56, 14.8, concreteMat, 0.2, 7.55, 0.6, true);
  // Warm linear soffit LED strips beneath upper cantilever
  addArchitecturalBox(16.8, 0.07, 0.14, ledWarmMat, 0.2, 7.24, 7.2, true);
  addArchitecturalBox(14.8, 0.07, 0.14, ledWarmMat, 0, 7.24, 5.1, true);
  addArchitecturalBox(15.2, 0.06, 0.12, ledWarmMat, 0, 0.38, 5.85, true);

  // Infinity Reflection Pool in front (z: +6.2 to +13.8)
  addArchitecturalBox(17.6, 0.16, 7.6, darkBasaltMat, 0, 0.08, 10.1);
  const poolMesh = new THREE.Mesh(new THREE.PlaneGeometry(17.0, 7.1), waterMat);
  poolMesh.rotation.x = -Math.PI / 2;
  poolMesh.position.set(0, 0.18, 10.1);
  pavilionGroup.add(poolMesh);
  // Glowing perimeter pool edge LED
  addArchitecturalBox(17.0, 0.05, 0.08, ledWarmMat, 0, 0.2, 6.55);

  // Floating concrete stepping stones across reflection pool to entrance
  for (let i = 0; i < 4; i++) {
    addArchitecturalBox(2.2, 0.16, 0.95, concreteMat, 0, 0.24, 12.4 - i * 1.65, true);
  }

  // Structural rear & side concrete shear walls
  addArchitecturalBox(0.55, 6.7, 11.8, concreteMat, -6.9, 4.08, -0.5);
  addArchitecturalBox(0.55, 6.7, 11.8, concreteMat, 6.9, 4.08, -0.5);
  addArchitecturalBox(14.3, 6.7, 0.55, concreteMat, 0, 4.08, -6.35);

  // Left-wing warm teak slatted architectural privacy screen
  addArchitecturalBox(3.8, 6.55, 0.32, teakMat, -5.2, 4.02, 5.45, true);

  // Sculptural brushed-bronze entrance portal (open center so camera glides through!)
  addArchitecturalBox(0.24, 4.8, 0.55, bronzeMat, -1.65, 3.14, 5.55, true);
  addArchitecturalBox(0.24, 4.8, 0.55, bronzeMat, 1.65, 3.14, 5.55, true);
  addArchitecturalBox(3.54, 0.24, 0.65, bronzeMat, 0, 5.54, 5.55, true);

  // Floor-to-ceiling low-E glass facade panels + dark bronze mullions (leaving portal open)
  addArchitecturalBox(2.1, 6.55, 0.08, glassMat, -2.7, 4.02, 5.42);
  addArchitecturalBox(5.1, 6.55, 0.08, glassMat, 4.2, 4.02, 5.42);
  addArchitecturalBox(3.1, 1.72, 0.08, glassMat, 0, 6.42, 5.42);

  [-3.6, -1.75, 1.75, 3.4, 5.1, 6.6].forEach((mx) => {
    addArchitecturalBox(0.09, 6.58, 0.18, bronzeMat, mx, 4.02, 5.42);
  });

  loadingManager.itemEnd(stages[4]);
  await nextFrame();

  // ---- CHAPTER 02: DOUBLE-HEIGHT GREAT ROOM ----
  // Towering Italian Travertine feature wall
  addArchitecturalBox(7.2, 6.45, 0.42, travertineMat, 0.8, 3.98, -5.85, true);

  // Recessed glowing linear hearth / fireplace (zero z-fighting)
  addArchitecturalBox(3.6, 0.72, 0.36, darkBasaltMat, 0.8, 1.15, -5.58);
  addArchitecturalBox(2.85, 0.24, 0.12, hearthGlowMat, 0.8, 1.16, -5.32, true);
  addArchitecturalBox(3.9, 0.12, 0.68, bronzeMat, 0.8, 0.78, -5.46);

  // Recessed linear ceiling cove lights inside Great Room
  addArchitecturalBox(10.6, 0.07, 0.16, ledWarmMat, 0, 7.18, -2.4);
  addArchitecturalBox(10.6, 0.07, 0.16, ledWarmMat, 0, 7.18, 1.8);

  // Cantilevered floating oak-and-bronze staircase along right wall
  for (let s = 0; s < 14; s++) {
    const sy = 0.92 + s * 0.25;
    const sz = 2.8 - s * 0.56;
    addArchitecturalBox(2.15, 0.09, 0.42, teakMat, 5.55, sy, sz, s % 3 === 0);
    addArchitecturalBox(2.0, 0.03, 0.06, ledWarmMat, 5.55, sy - 0.05, sz + 0.16);
  }
  // Staircase bronze stringer & glass balustrade
  addArchitecturalBox(0.12, 3.8, 8.2, glassMat, 4.46, 3.2, -0.8);

  // Sculptural low-profile designer L-sofa + travertine monolith coffee table
  addArchitecturalBox(4.2, 0.46, 1.25, charcoalFabricMat, 0.4, 0.97, -1.35);
  addArchitecturalBox(4.2, 0.56, 0.28, charcoalFabricMat, 0.4, 1.34, -0.86);
  addArchitecturalBox(1.25, 0.46, 2.6, charcoalFabricMat, -1.1, 0.97, -2.45);
  addArchitecturalBox(2.1, 0.34, 1.25, travertineMat, 0.8, 0.91, -3.15, true);
  addArchitecturalBox(0.55, 0.04, 0.35, bronzeMat, 0.9, 1.1, -3.1);

  // Sculptural bronze floor lamp
  addArchitecturalBox(0.06, 2.25, 0.06, bronzeMat, -2.2, 1.86, -1.2);
  addArchitecturalBox(0.45, 0.14, 0.45, ledWarmMat, -2.2, 3.02, -1.2);

  // ---- CHAPTER 03: THE STUDY (MEZZANINE EASTER EGG) ----
  // Cantilevered mezzanine deck overlooking the double-height void
  addArchitecturalBox(5.6, 0.34, 5.4, concreteMat, -3.9, 3.68, -3.35, true);
  addArchitecturalBox(5.4, 0.06, 0.1, ledWarmMat, -3.9, 3.49, -0.7);
  // Glass mezzanine balustrade + bronze top rail
  addArchitecturalBox(5.4, 1.05, 0.07, glassMat, -3.9, 4.38, -0.72);
  addArchitecturalBox(5.5, 0.07, 0.1, bronzeMat, -3.9, 4.92, -0.72, true);
  addArchitecturalBox(0.07, 1.05, 5.2, glassMat, -1.14, 4.38, -3.3);
  addArchitecturalBox(0.1, 0.07, 5.3, bronzeMat, -1.14, 4.92, -3.3, true);

  // Backlit floating teak library shelves on Study rear wall
  for (let sh = 0; sh < 3; sh++) {
    const sy = 4.65 + sh * 0.72;
    addArchitecturalBox(3.6, 0.08, 0.42, teakMat, -4.1, sy, -5.82);
    addArchitecturalBox(3.4, 0.03, 0.05, ledWarmMat, -4.1, sy - 0.05, -5.66);
  }

  // Minimal smoked-oak architectural desk with brushed bronze legs
  addArchitecturalBox(2.3, 0.08, 1.05, teakMat, -3.85, 4.62, -3.05, true);
  addArchitecturalBox(0.07, 0.76, 0.92, bronzeMat, -4.86, 4.22, -3.05);
  addArchitecturalBox(0.07, 0.76, 0.92, bronzeMat, -2.84, 4.22, -3.05);

  // Brushed bronze architectural desk lamp
  addArchitecturalBox(0.24, 0.04, 0.24, bronzeMat, -4.65, 4.68, -3.32);
  addArchitecturalBox(0.04, 0.56, 0.04, bronzeMat, -4.65, 4.98, -3.32);
  addArchitecturalBox(0.36, 0.05, 0.12, ledWarmMat, -4.48, 5.24, -3.26);

  // SLEEK OPEN LAPTOP (EASTER EGG) angled toward Chapter 03 camera
  const laptopGroup = new THREE.Group();
  laptopGroup.position.set(-3.78, 4.67, -3.05);
  laptopGroup.rotation.y = 0.28;

  const laptopBase = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.024, 0.44), laptopBodyMat);
  laptopGroup.add(laptopBase);

  const laptopLidGroup = new THREE.Group();
  laptopLidGroup.position.set(0, 0.014, -0.21);
  laptopLidGroup.rotation.x = -0.22;

  const laptopLidBack = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.44, 0.018), laptopBodyMat);
  laptopLidBack.position.set(0, 0.22, 0);
  laptopLidGroup.add(laptopLidBack);

  const laptopScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.63, 0.39), laptopScreenMat);
  laptopScreen.position.set(0, 0.22, 0.012);
  laptopLidGroup.add(laptopScreen);

  laptopGroup.add(laptopLidGroup);
  pavilionGroup.add(laptopGroup);

  loadingManager.itemEnd(stages[5]);
  await nextFrame();

  // ---- CHAPTER 04: ARCHITECTURAL BLUEPRINT COORDINATE GRID ----
  const blueprintGrid = new THREE.GridHelper(46, 46, 0x6ad4ff, 0x264b68);
  blueprintGrid.position.y = 0.03;
  blueprintGrid.material.transparent = true;
  blueprintGrid.material.opacity = 0;
  scene.add(blueprintGrid);

  // ---- LIGHTING RIG (WARM ARCHITECTURAL TWILIGHT) ----
  const hemiLight = new THREE.HemisphereLight(0x7c97c4, 0x1a1510, 0.85);
  scene.add(hemiLight);

  const moonDirLight = new THREE.DirectionalLight(0x9ab8e6, 0.9);
  moonDirLight.position.set(16, 22, 18);
  scene.add(moonDirLight);

  const greatRoomWarmLight = new THREE.PointLight(0xffb964, 18, 22, 1.5);
  greatRoomWarmLight.position.set(0.4, 5.4, -1.2);
  scene.add(greatRoomWarmLight);

  const entranceWarmLight = new THREE.PointLight(0xffc97a, 14, 18, 1.6);
  entranceWarmLight.position.set(0, 4.4, 4.8);
  scene.add(entranceWarmLight);

  const hearthLight = new THREE.PointLight(0xff7e2e, 14, 14, 1.6);
  hearthLight.position.set(0.8, 1.5, -4.6);
  scene.add(hearthLight);

  const studyLampLight = new THREE.PointLight(0xffd28c, 8, 9, 1.6);
  studyLampLight.position.set(-4.1, 5.35, -3.0);
  scene.add(studyLampLight);

  const poolBounceLight = new THREE.PointLight(0xd4a853, 8, 16, 1.8);
  poolBounceLight.position.set(0, 1.2, 9.2);
  scene.add(poolBounceLight);

  // ---- DRIFTING ATMOSPHERIC GOLDEN DUST / LIGHT MOTES ----
  const moteCount = 210;
  const motePositions = new Float32Array(moteCount * 3);
  const moteSeeds = new Float32Array(moteCount);
  for (let i = 0; i < moteCount; i++) {
    motePositions[i * 3] = (Math.random() - 0.5) * 28;
    motePositions[i * 3 + 1] = 0.6 + Math.random() * 10.5;
    motePositions[i * 3 + 2] = -6 + Math.random() * 24;
    moteSeeds[i] = Math.random() * Math.PI * 2;
  }
  const moteGeo = new THREE.BufferGeometry();
  moteGeo.setAttribute("position", new THREE.BufferAttribute(motePositions, 3));
  const moteMat = new THREE.PointsMaterial({
    size: 0.22,
    map: moteTex,
    transparent: true,
    opacity: 0.68,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });
  const motes = new THREE.Points(moteGeo, moteMat);
  scene.add(motes);

  // ---- SMOOTH CAMERA RAIL (CatmullRomCurve3 — centripetal, zero overshoot) ----
  const cameraCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(9.4, 4.1, 16.8),     // t = 0.00 Hero Twilight Establishing
      new THREE.Vector3(3.8, 2.45, 9.8),     // t = 0.25 Ch 01 Arrival over Reflection Pool
      new THREE.Vector3(-0.9, 2.45, 3.65),   // t = 0.50 Ch 02 Double-Height Great Room
      new THREE.Vector3(-3.38, 5.18, -1.82), // t = 0.75 Ch 03 The Study (Laptop Easter Egg)
      new THREE.Vector3(13.2, 11.4, 15.2)    // t = 1.00 Ch 04 Isometric Wireframe Blueprint
    ],
    false,
    "centripetal"
  );

  const lookAtCurve = new THREE.CatmullRomCurve3(
    [
      new THREE.Vector3(0.0, 3.3, 0.2),      // Hero
      new THREE.Vector3(0.0, 2.8, -1.2),     // Ch 01 Arrival
      new THREE.Vector3(1.6, 2.35, -5.2),    // Ch 02 Great Room (Hearth + Floating Stairs)
      new THREE.Vector3(-3.78, 4.89, -3.08), // Ch 03 Study Laptop Screen
      new THREE.Vector3(0.0, 3.1, -0.4)      // Ch 04 Blueprint Isometric
    ],
    false,
    "centripetal"
  );

  let targetProgress = 0;
  let currentProgress = 0;
  let pointerX = 0;
  let pointerY = 0;
  let smoothPointerX = 0;
  let smoothPointerY = 0;

  function computeScrollProgress() {
    if (!walkthroughEl) return 0;
    const rect = walkthroughEl.getBoundingClientRect();
    const totalScrollable = walkthroughEl.offsetHeight - window.innerHeight;
    if (totalScrollable <= 0) return 0;

    // Start gliding as soon as user leaves top of hero
    const heroH = window.innerHeight;
    const raw = (window.scrollY) / (heroH + totalScrollable);
    return Math.max(0, Math.min(1, raw));
  }

  function updateChapterUI(p) {
    let activeIdx = 0;
    if (p < 0.34) activeIdx = 0;
    else if (p < 0.62) activeIdx = 1;
    else if (p < 0.84) activeIdx = 2;
    else activeIdx = 3;

    chapterCards.forEach((card, i) => {
      card.classList.toggle("is-active", i === activeIdx);
    });
    railDots.forEach((dot, i) => {
      dot.classList.toggle("is-active", i === activeIdx);
    });
    if (blueprintHudEl) {
      blueprintHudEl.classList.toggle("is-visible", p >= 0.78);
    }

    // Dim fixed 3D stage slightly once user scrolls down into solid editorial sections
    if (webglStageEl && walkthroughEl) {
      const rect = walkthroughEl.getBoundingClientRect();
      webglStageEl.classList.toggle("is-dimmed", rect.bottom < window.innerHeight * 0.45);
    }
  }

  window.addEventListener(
    "scroll",
    () => {
      targetProgress = computeScrollProgress();
      const header = document.getElementById("site-header");
      if (header) header.classList.toggle("is-scrolled", window.scrollY > 36);
    },
    { passive: true }
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  // Clickable chapter rail jump buttons
  railDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      const jump = parseFloat(dot.dataset.jump || "0");
      if (!walkthroughEl) return;
      const total = window.innerHeight + (walkthroughEl.offsetHeight - window.innerHeight);
      window.scrollTo({ top: jump * total, behavior: "smooth" });
    });
  });

  // Resize handler (strict FOV + aspect + updateProjectionMatrix)
  window.addEventListener("resize", () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    camera.fov = getResponsiveFov();
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(w, h);
  });

  // Expose debug helper for headless QA verification
  window.__aurelia3D = {
    getProgress: () => currentProgress,
    setProgressImmediate: (p) => {
      targetProgress = Math.max(0, Math.min(1, p));
      currentProgress = targetProgress;
      updateChapterUI(currentProgress);
    }
  };

  loadingManager.itemEnd(stages[6]);

  // Render loop
  const clock = new THREE.Clock();
  const tmpPos = new THREE.Vector3();
  const tmpLook = new THREE.Vector3();

  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();

    // Silky damped scroll lerp
    currentProgress += (targetProgress - currentProgress) * 0.085;
    smoothPointerX += (pointerX - smoothPointerX) * 0.06;
    smoothPointerY += (pointerY - smoothPointerY) * 0.06;

    updateChapterUI(currentProgress);

    // Sample camera rail
    cameraCurve.getPoint(currentProgress, tmpPos);
    lookAtCurve.getPoint(currentProgress, tmpLook);

    // Gentle mouse/touch parallax (stronger on hero, subtle inside Study)
    const parallaxScale = currentProgress > 0.58 && currentProgress < 0.78 ? 0.16 : 0.65;
    tmpPos.x += smoothPointerX * parallaxScale;
    tmpPos.y -= smoothPointerY * (parallaxScale * 0.45);

    camera.position.copy(tmpPos);
    camera.lookAt(tmpLook);

    // Chapter 04 Wireframe Blueprint Morph (smoothly from t = 0.74 -> 0.93)
    const bpRaw = (currentProgress - 0.80) / 0.15;
    const bpMix = Math.max(0, Math.min(1, bpRaw));
    const bpEase = bpMix * bpMix * (3 - 2 * bpMix);

    blueprintCyanMat.opacity = bpEase * 0.92;
    blueprintGoldMat.opacity = bpEase * 0.98;
    blueprintGrid.material.opacity = bpEase * 0.55;

    for (let i = 0; i < morphableMaterials.length; i++) {
      const m = morphableMaterials[i];
      const baseOp = m.userData.baseOpacity;
      const targetOp = m.userData.isGlass ? baseOp * (1 - bpEase * 0.65) : baseOp * (1 - bpEase * 0.86);
      m.opacity = targetOp;
    }

    // Subtle animated pool shimmer
    waterTex.offset.y = t * 0.015;
    waterTex.offset.x = Math.sin(t * 0.25) * 0.02;

    // Warm fireplace flicker
    hearthLight.intensity = 13.5 + Math.sin(t * 7.2) * 1.6 + Math.cos(t * 11.4) * 0.8;

    // Drifting golden atmospheric dust motes
    const posArr = moteGeo.attributes.position.array;
    for (let i = 0; i < moteCount; i++) {
      posArr[i * 3 + 1] += Math.sin(t * 0.45 + moteSeeds[i]) * 0.0028;
    }
    moteGeo.attributes.position.needsUpdate = true;

    renderer.render(scene, camera);
  }

  animate();
}

/* ==========================================================================
   INTERACTIVE TOWER FLOOR PICKER (12 LEVELS)
   ========================================================================== */
const towerLevelsEl = document.getElementById("tower-levels");
const panelLevelTag = document.getElementById("panel-level-tag");
const panelStatus = document.getElementById("panel-status");
const panelTitle = document.getElementById("panel-title");
const panelSummary = document.getElementById("panel-summary");
const panelArea = document.getElementById("panel-area");
const panelConfig = document.getElementById("panel-config");
const panelView = document.getElementById("panel-view");
const panelCeiling = document.getElementById("panel-ceiling");
const panelDeck = document.getElementById("panel-deck");
const panelPrice = document.getElementById("panel-price");
const panelFeatures = document.getElementById("panel-features");
const panelRequestBtn = document.getElementById("panel-request-btn");
const panelWaBtn = document.getElementById("panel-wa-btn");
const inqLevelSelect = document.getElementById("inq-level");

let selectedLevelObj = RESIDENCE_LEVELS.find((l) => l.level === "08") || RESIDENCE_LEVELS[0];

function renderResidencePanel(item) {
  selectedLevelObj = item;
  panelLevelTag.textContent = `LEVEL ${item.level}`;
  panelStatus.textContent = item.status;
  panelStatus.className = `status-badge status-${item.statusKey}`;
  panelTitle.textContent = item.name;
  panelSummary.textContent = `Level ${item.level} · ${item.name} · ${item.area} · ${item.view} · ${item.status}`;
  panelArea.textContent = item.area;
  panelConfig.textContent = item.config;
  panelView.textContent = item.view;
  panelCeiling.textContent = item.ceiling;
  panelDeck.textContent = item.deck;
  panelPrice.textContent = item.price;

  panelFeatures.innerHTML = item.features.map((f) => `<li>${f}</li>`).join("");

  const waMsg = encodeURIComponent(
    `Hello Aurelia Crest Concierge, I am interested in Level ${item.level} (${item.name} · ${item.area}) at Aurelia Crest, Koregaon Park Annex, Pune. Please share the floor plan & dossier.`
  );
  panelWaBtn.href = `https://wa.me/919000000000?text=${waMsg}`;

  if (inqLevelSelect) {
    inqLevelSelect.value = `Level ${item.level} · ${item.name} (${item.area})`;
  }
}

function initTowerPicker() {
  if (!towerLevelsEl) return;

  RESIDENCE_LEVELS.forEach((item) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "level-strip" + (item.level === "08" ? " is-active" : "");
    btn.setAttribute("role", "option");
    btn.setAttribute("aria-selected", item.level === "08" ? "true" : "false");
    btn.dataset.level = item.level;

    btn.innerHTML = `
      <span class="strip-num tabular">LVL ${item.level}</span>
      <span class="strip-name">${item.name}</span>
      <span class="strip-meta">
        <span class="strip-meta-area tabular">${item.area}</span>
        <span class="strip-dot ${item.statusKey}" aria-hidden="true"></span>
      </span>
    `;

    const selectThis = () => {
      towerLevelsEl.querySelectorAll(".level-strip").forEach((el) => {
        const active = el === btn;
        el.classList.toggle("is-active", active);
        el.setAttribute("aria-selected", active ? "true" : "false");
      });
      renderResidencePanel(item);
    };

    btn.addEventListener("click", selectThis);
    btn.addEventListener("mouseenter", () => {
      if (window.matchMedia("(hover: hover)").matches) selectThis();
    });

    towerLevelsEl.appendChild(btn);

    if (inqLevelSelect) {
      const opt = document.createElement("option");
      opt.value = `Level ${item.level} · ${item.name} (${item.area})`;
      opt.textContent = `Level ${item.level} · ${item.name} (${item.area})`;
      inqLevelSelect.appendChild(opt);
    }
  });

  renderResidencePanel(selectedLevelObj);
}

/* ==========================================================================
   SCROLL-LINKED CONSTRUCTION TIMELINE COUNTER (Day 001 -> Day 640)
   ========================================================================== */
function initConstructionCounter() {
  const dayEl = document.getElementById("build-day-number");
  const progressFillEl = document.getElementById("milestone-progress");
  const milestoneItems = Array.from(document.querySelectorAll(".milestone-item"));
  const timelineSection = document.getElementById("timeline");

  if (!dayEl || !timelineSection) return;

  let animated = false;

  function applyDay(val) {
    const day = Math.max(1, Math.min(640, Math.round(val)));
    dayEl.textContent = String(day).padStart(3, "0");
    const pct = (day / 640) * 100;
    if (progressFillEl) progressFillEl.style.width = pct.toFixed(1) + "%";
    milestoneItems.forEach((m) => {
      const threshold = parseInt(m.dataset.threshold || "1", 10);
      m.classList.toggle("is-reached", day >= threshold);
    });
  }

  function runCounterAnimation() {
    if (animated) return;
    animated = true;
    const obj = { day: 1 };
    if (window.gsap) {
      window.gsap.to(obj, {
        day: 640,
        duration: 1.8,
        ease: "power2.out",
        onUpdate: () => applyDay(obj.day)
      });
    } else {
      const start = performance.now();
      const dur = 1600;
      function step(now) {
        const p = Math.min(1, (now - start) / dur);
        const eased = 1 - Math.pow(1 - p, 3);
        applyDay(1 + eased * 639);
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    }
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          runCounterAnimation();
          observer.disconnect();
        }
      });
    },
    { threshold: 0.2 }
  );
  observer.observe(timelineSection);
}

/* ==========================================================================
   CURATED MATERIAL SWATCHES
   ========================================================================== */
function initMaterialSwatches() {
  const noteEl = document.getElementById("material-active-note");
  const cards = Array.from(document.querySelectorAll(".swatch-card"));
  cards.forEach((card) => {
    const activate = () => {
      cards.forEach((c) => c.classList.toggle("is-selected", c === card));
      const key = card.dataset.material;
      if (noteEl && MATERIAL_NOTES[key]) {
        noteEl.textContent = MATERIAL_NOTES[key];
      }
    };
    card.addEventListener("click", activate);
    card.addEventListener("mouseenter", activate);
  });
}

/* ==========================================================================
   INTERACTIVE INQUIRY / PRIVATE SITE VISIT DRAWER
   ========================================================================== */
function initInquiryDrawer() {
  const drawer = document.getElementById("inquiry-drawer");
  const closeBtn = document.getElementById("drawer-close");
  const form = document.getElementById("inquiry-form");
  const confirmBox = document.getElementById("inquiry-confirm");
  const confirmText = document.getElementById("confirm-text");
  const confirmWaLink = document.getElementById("confirm-wa-link");
  const confirmReset = document.getElementById("confirm-reset");

  if (!drawer || !form) return;

  function openDrawer() {
    drawer.hidden = false;
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    if (inqLevelSelect && selectedLevelObj) {
      inqLevelSelect.value = `Level ${selectedLevelObj.level} · ${selectedLevelObj.name} (${selectedLevelObj.area})`;
    }
  }

  function closeDrawer() {
    drawer.hidden = true;
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll("[data-open-drawer]").forEach((btn) => {
    btn.addEventListener("click", openDrawer);
  });

  if (panelRequestBtn) {
    panelRequestBtn.addEventListener("click", openDrawer);
  }

  if (closeBtn) closeBtn.addEventListener("click", closeDrawer);

  drawer.addEventListener("click", (e) => {
    if (e.target === drawer) closeDrawer();
  });

  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !drawer.hidden) closeDrawer();
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("inq-name").value.trim();
    const phone = document.getElementById("inq-phone").value.trim();
    const level = inqLevelSelect.value;
    const visitWindow = document.getElementById("inq-window").value;

    const msg = `Hello Aurelia Crest Concierge, my name is ${name} (${phone}). I would like to schedule a ${visitWindow} and receive the project dossier for ${level} at Aurelia Crest, Koregaon Park Annex, Pune.`;
    confirmWaLink.href = `https://wa.me/919000000000?text=${encodeURIComponent(msg)}`;
    confirmText.textContent = `Thank you, ${name}. Your private viewing & dossier request for ${level} (${visitWindow}) is ready to send via WhatsApp.`;
    form.hidden = true;
    confirmBox.hidden = false;
  });

  if (confirmReset) {
    confirmReset.addEventListener("click", () => {
      confirmBox.hidden = true;
      form.hidden = false;
    });
  }
}

/* ==========================================================================
   BOOT
   ========================================================================== */
initTowerPicker();
initConstructionCounter();
initMaterialSwatches();
initInquiryDrawer();
init3DExperience();
