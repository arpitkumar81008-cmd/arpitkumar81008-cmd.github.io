/* ==========================================================================
   Arpit Kumar Gupta — Multi-Page Portfolio Router, Apple Floating Top Dock,
   Center-Snapping Single-Card Bento Showcase, Orthogonal Tech-Tree Motion
   Control, Cursor Spotlight & Persistent Drawer/Lightbox Overlays
   ========================================================================== */

const EMAIL = "arpitkumar81008@gmail.com";

const PROJECTS = [
  {
    id: "meridian-proxy",
    title: "Meridian × Proxy",
    category: "web",
    bentoSize: "wide",
    badge: "1st Place · Unprompted",
    aiPill: "✦ Made with AI in Antigravity",
    warmBadge: true,
    year: "2026",
    role: "Meridian Burnout Concept & HTML · Made with AI in Antigravity",
    summary:
      "Dual-product remote collaboration web app—built using HTML fundamentals and AI-assisted coding in Antigravity—pairing Meridian (overtime & late-night meeting burnout tracker) with Proxy (async meeting summaries).",
    preview: {
      type: "image",
      src: "./assets/meridian-preview.png",
      drawerIframe: "./assets/meridian-demo/dashboard.html",
      alt: "Meridian Timezone Equity & Burnout Tracker Dashboard",
    },
    leadMetric: "1st Place · Burnout Tracker · Made with AI in Antigravity",
    stack: ["HTML", "Antigravity (AI)", "CSS", "Tailwind CSS", "JavaScript", "Python", "Git & GitHub"],
    links: [
      {
        label: "Burnout Dashboard Demo",
        url: "./assets/meridian-demo/dashboard.html",
        primary: true,
      },
      {
        label: "Full Product Demo",
        url: "./assets/meridian-demo/index.html",
        primary: false,
      },
    ],
    metrics: [
      { label: "Result", value: "1st Place" },
      { label: "My Module", value: "Meridian Tracker" },
      { label: "Built With", value: "HTML + Antigravity" },
    ],
    architecture: [
      "Team Calendar Logs ──▶ Meridian Burnout Tracker (My Concept)",
      "                                 │ (Flags Overtime & Late-Night Load)",
      "                                 ▼",
      "             Fair Rotation Scheduler   OR  Proxy Async Attendance",
      "                                                 │",
      "                                                 ▼",
      "                              Sunrise Decision & Action Summary",
    ].join("\n"),
    highlights: [
      "Designed the Meridian burnout-tracking concept to monitor how many overtime and late-night meetings a person attends and reduce individual burnout.",
      "Built the multi-screen web interface using my HTML foundation paired with AI-assisted development in Antigravity for CSS, Tailwind, and JavaScript logic.",
      "Collaborated with teammates to connect Meridian with Proxy and pitched our prototype live to win 1st Place at the Unprompted Hackathon.",
    ],
    mediaGallery: {
      photos: [
        {
          src: "./assets/unprompted-team.jpg",
          label: "Team at Unprompted",
          caption: "Arpit and teammates building Meridian × Proxy during the Unprompted Hackathon (IEEE GUSB TEMS) — 1st Place Winners.",
        },
        {
          src: "./assets/unprompted-stage.jpg",
          label: "Unprompted Stage",
          caption: "Unprompted Hackathon main stage at Galgotias University (IEEE GUSB TEMS).",
        },
      ],
    },
  },
  {
    id: "vanshvriksha",
    title: "VanshVriksha (वंश वृक्ष)",
    category: "web",
    bentoSize: "wide",
    badge: "Live Production App",
    aiPill: "✦ Made with AI in Antigravity",
    warmBadge: false,
    year: "2026",
    role: "Solo Product Direction & Kinship UX · Made with AI in Antigravity",
    summary:
      "Bilingual (English & हिन्दी) multi-generational family tree web platform—made with AI in Antigravity—featuring Indian kinship resolution, non-overlapping tree layouts, and private cloud sync.",
    preview: {
      type: "image",
      src: "./assets/vanshvriksha.jpg",
      alt: "VanshVriksha Bilingual Family Tree Platform",
    },
    leadMetric: "Live Web App · EN ↔ हिन्दी · Made with AI in Antigravity",
    stack: ["Antigravity (AI)", "HTML", "React", "Vite", "Firebase", "JavaScript", "CSS", "Git & GitHub"],
    links: [
      {
        label: "Live App",
        url: "https://vanshvriksha.web.app",
        primary: true,
      },
      {
        label: "GitHub Repository",
        url: "https://github.com/arpitkumar81008-cmd/family-tree",
        primary: false,
      },
    ],
    metrics: [
      { label: "Workflow", value: "AI in Antigravity" },
      { label: "Language", value: "EN ↔ हिन्दी" },
      { label: "Sync", value: "Firebase Cloud" },
    ],
    architecture: [
      "Product & Kinship Prompts ──▶ AI-Assisted Build in Antigravity",
      "                                      │",
      "                                      ▼",
      "       Bilingual (EN / हिन्दी) Tree Layout & Indian Kinship Solver",
      "                                      │",
      "                                      ▼",
      "          Private Firebase Sync + Poster & Backup Exports",
    ].join("\n"),
    highlights: [
      "Directed the entire product vision, authentic Indian kinship rules (Tauji, Chacha, Bua, Mama, Mausi, etc.), and bilingual English ↔ हिन्दी experience using Antigravity.",
      "Used AI-assisted coding in Antigravity to build and ship a full React, Vite, and Firebase application beyond my classroom languages (C, C++, Java, HTML).",
      "Iteratively tested, refined, and deployed private family sharing, Hindi name transliteration, and high-res poster exports live at vanshvriksha.web.app.",
    ],
  },
  {
    id: "campus-water-conservation",
    title: "Campus Water Leak Portal",
    category: "web",
    bentoSize: "compact",
    badge: "1st Place · Problem Protocol",
    aiPill: "✦ Made with AI in Antigravity",
    warmBadge: true,
    year: "2026",
    role: "Leak Website & Maps Flow (HTML + AI in Antigravity)",
    summary:
      "Campus water leak reporting website—built with HTML and AI in Antigravity—where people click photos of leaks, upload them with their Google Maps API address, and route reports to a repair team.",
    preview: {
      type: "image",
      src: "./assets/campus-water-preview.png",
      alt: "Campus Water Leak Photo Upload & Google Maps API Dispatch Portal",
    },
    leadMetric: "1st Place · Photo + Maps API · Made with AI in Antigravity",
    stack: ["HTML", "Antigravity (AI)", "CSS", "JavaScript", "Google Maps API", "Git & GitHub"],
    links: [
      {
        label: "GitHub Profile",
        url: "https://github.com/arpitkumar81008-cmd",
        primary: true,
      },
    ],
    metrics: [
      { label: "Result", value: "1st Place" },
      { label: "Built With", value: "HTML + Antigravity" },
      { label: "Routing", value: "Maintenance Crew" },
    ],
    architecture: [
      "Campus Visitor ──▶ Click & Upload Leak Photo on Website",
      "                                │",
      "                                ▼",
      "           Google Maps API Address & Location Pinning",
      "                                │",
      "                                ▼",
      "         Forwarded to Separate Maintenance Team to Fix Leak",
    ].join("\n"),
    highlights: [
      "Worked on the website flow where people on campus click photos of active water leaks and upload them directly through the browser.",
      "Used HTML alongside AI-assisted coding in Antigravity to set up Google Maps API address pinning on each report.",
      "Configured submissions to route directly to a dedicated repair team workflow, winning 1st Place at The Problem Protocol Hackathon.",
    ],
    mediaGallery: {
      photos: [
        {
          src: "./assets/problem-protocol-award.jpg",
          label: "1st Place Award Ceremony",
          caption: "Arpit receiving the 1st Place Certificate from faculty judges at The Problem Protocol Hackathon (IEEE Student Branch, Galgotias University).",
        },
        {
          src: "./assets/problem-protocol-stage.jpg",
          label: "The Problem Protocol",
          caption: "The Problem Protocol Hackathon at Galgotias University (IEEE Student Branch & WIE).",
        },
      ],
    },
  },
  {
    id: "sih-voice-assistant",
    title: "Edge AI Voice Assistant",
    category: "hardware",
    bentoSize: "wide",
    badge: "6th Place · SIH 2026",
    aiPill: "✦ Soldering + AI in Antigravity",
    warmBadge: false,
    year: "2026",
    role: "Hardware Soldering, Compiling onto ESP32 & Pitch · AI in Antigravity",
    summary:
      "Group SIH 2026 ESP32-S3 voice assistant where I soldered the hardware prototype, compiled and flashed teammates' code onto the ESP32-S3 (with backend/tooling built via Antigravity), and pitched live.",
    preview: {
      type: "image",
      src: "./assets/sih-voice-assistant.png",
      alt: "ESP32-S3 and INMP441 hardware schematic",
    },
    leadMetric: "6th Place · Hand-Soldered Rig + Live Pitch · AI-Assisted",
    stack: [
      "C",
      "C++",
      "ESP32-S3",
      "INMP441 I2S",
      "Hardware Soldering",
      "Antigravity (AI)",
      "Python",
      "FastAPI",
      "Faster-Whisper",
      "Silero VAD",
    ],
    links: [
      {
        label: "Hardware Schematic",
        url: "./assets/sih-voice-assistant.png",
        primary: true,
      },
      {
        label: "GitHub Profile",
        url: "https://github.com/arpitkumar81008-cmd",
        primary: false,
      },
    ],
    metrics: [
      { label: "My Focus", value: "Hardware & Pitch" },
      { label: "Latency", value: "~1.5s Demo" },
      { label: "SIH 2026", value: "6th Place" },
    ],
    architecture: [
      "Hand-Soldered INMP441 Mic ──▶ Wired ESP32-S3 Breadboard Prototype",
      "                                        │ (Compiled & Flashed C/C++ Code)",
      "                                        ▼",
      "                   AI-Assisted Python / Whisper Server Pipeline",
      "                                        │",
      "                                        ▼",
      "                     Live Jury Stage Pitch & Wake-Word Demo",
    ].join("\n"),
    highlights: [
      "Worked hands-on on the hardware side: soldering the INMP441 microphone headers and assembling the physical ESP32-S3 breadboard prototype.",
      "Compiled teammates' modules using my C/C++ foundation and AI assistance in Antigravity, flashing the integrated build directly onto the ESP32-S3.",
      "Delivered the live stage pitch and working wake-word hardware demonstration before the SIH 2026 internal jury, placing 6th.",
    ],
    mediaGallery: {
      video: {
        src: "./assets/sih-demo.mp4",
        poster: "./assets/sih-jury-pitch.jpg",
        caption: "Live bench demo: Arpit testing wake-word LED flash & low-latency (~1.5s) voice detection on the ESP32-S3 + INMP441 rig.",
      },
      photos: [
        {
          src: "./assets/sih-jury-pitch.jpg",
          label: "SIH 2026 Jury Evaluation",
          caption: "Presenting the wired ESP32-S3 voice assistant live before the SIH 2026 internal evaluation jury.",
        },
        {
          src: "./assets/sih-esp32-bench.jpg",
          label: "ESP32-S3-N16R8 Bench",
          caption: "ESP32-S3-N16R8 powered on the breadboard running the compiled voice-capture firmware.",
        },
        {
          src: "./assets/sih-inmp441-mic.jpg",
          label: "Soldered INMP441 Mic",
          caption: "Close-up of the 6-pin soldered INMP441 digital I2S MEMS microphone capture setup.",
        },
        {
          src: "./assets/sih-voice-assistant.png",
          label: "Hardware EDA Schematic",
          caption: "Full ESP32-S3 to INMP441 I2S electrical logic schematic & pinout specification.",
        },
      ],
    },
  },
  {
    id: "techfest-mesmerize",
    title: "Mesmerize Line Follower Bot",
    category: "hardware",
    bentoSize: "compact",
    badge: "Techfest IITB Zonals",
    aiPill: "Hardware & Embedded C/C++",
    warmBadge: false,
    year: "2026",
    role: "Robotics Team Build · Techfest IIT Bombay Zonals (SAU Delhi)",
    summary:
      "Autonomous line-following robot built for the Mesmerize category at Techfest IIT Bombay Zonals (South Asian University, Delhi), featuring a 5-channel IR sensor array, Arduino Nano, L298N motor driver, and 3D-printed chassis.",
    preview: {
      type: "image",
      src: "./assets/techfest-bot-top.jpg",
      alt: "Top-down view of Mesmerize line follower robot with Arduino Nano, L298N driver, 5-channel IR array, and 3x 18650 battery pack",
    },
    leadMetric: "Techfest IIT Bombay Zonals · Mesmerize · SAU Delhi",
    stack: ["C", "C++", "Arduino Nano", "L298N Motor Driver", "5-Ch IR Array", "Hardware Soldering"],
    links: [
      {
        label: "GitHub Profile",
        url: "https://github.com/arpitkumar81008-cmd",
        primary: true,
      },
    ],
    metrics: [
      { label: "Competition", value: "Techfest IITB" },
      { label: "Category", value: "Mesmerize" },
      { label: "Venue", value: "SAU, Delhi" },
    ],
    architecture: [
      "5-Channel Front IR Sensor Array ──▶ Arduino Nano (Embedded C/C++)",
      "                                          │ (Line & Turn Tracking)",
      "                                          ▼",
      "                 L298N Dual H-Bridge Motor Driver (3× 18650 Pack)",
      "                                          │",
      "                                          ▼",
      "                  Differential-Drive Line Follower on Competition Track",
    ].join("\n"),
    highlights: [
      "Competed in the Mesmerize line-follower category at the Techfest IIT Bombay Zonals hosted at South Asian University (SAU), Delhi.",
      "Built and wired a custom 3D-printed chassis integrating a 5-sensor front IR array, Arduino Nano on breadboard, L298N motor driver, and 3× 18650 Li-ion power supply.",
      "Handled hands-on bench debugging—testing power continuity with dual multimeters, tuning IR sensor thresholds, and calibrating differential-drive turns with teammates.",
    ],
    mediaGallery: {
      photos: [
        {
          src: "./assets/techfest-team-bot.jpg",
          label: "Team with Line Follower",
          caption: "Arpit and teammates holding our Mesmerize line follower robot at Techfest IIT Bombay Zonals (South Asian University, Delhi).",
        },
        {
          src: "./assets/techfest-bot-top.jpg",
          label: "Top-Down Hardware Layout",
          caption: "Overhead layout showing the 3D-printed chassis, Arduino Nano, L298N motor driver, power switch, and 3× 18650 Li-ion battery pack.",
        },
        {
          src: "./assets/techfest-bot-front.jpg",
          label: "5-Ch IR Sensor Array",
          caption: "Front close-up of the 5-channel infrared sensor bar wired to the breadboard controller for line tracking.",
        },
        {
          src: "./assets/techfest-team-bench.jpg",
          label: "Hardware Debugging Bench",
          caption: "Team at the SAU Delhi workbench with dual digital multimeters, wire strippers, and the assembled robot.",
        },
      ],
    },
  },
  {
    id: "researchmesh",
    title: "ResearchMesh",
    category: "ai",
    bentoSize: "compact",
    badge: "Solo ~1-Hr Sprint · TechnoJam",
    aiPill: "✦ Made with AI in Antigravity",
    warmBadge: false,
    year: "2026",
    role: "Solo ~1-Hour Sprint Build · Made with AI in Antigravity",
    summary:
      "Autonomous web research agent built solo in a ~1-hour online sprint with TechnoJam Club—made with AI in Antigravity to orchestrate web search, extraction, and Gemini report synthesis.",
    preview: {
      type: "image",
      src: "./assets/researchmesh.png",
      alt: "ResearchMesh web application interface",
    },
    leadMetric: "Solo 1-Hr Sprint · Made with AI in Antigravity",
    stack: ["Antigravity (AI)", "Python", "Google Gemini", "TinyFish SDK", "Pydantic", "Streamlit", "Git & GitHub"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/arpitkumar81008-cmd/ResearchMesh",
        primary: true,
      },
    ],
    metrics: [
      { label: "Sprint", value: "Solo (~1 Hr)" },
      { label: "Built With", value: "Antigravity AI" },
      { label: "Export", value: "JSON & MD" },
    ],
    architecture: [
      "User Research Prompt ──▶ AI-Built 4-Stage Pipeline (Antigravity)",
      "                                        │",
      "                                        ▼",
      "             TinyFish Web Search & Extraction ──▶ Gemini Synthesis",
      "                                        │",
      "                                        ▼",
      "                       Structured Streamlit Report (MD / JSON)",
    ].join("\n"),
    highlights: [
      "Built solo during a ~1-hour online hackathon-style sprint with Galgotias University's TechnoJam Club using AI-assisted coding in Antigravity.",
      "Directed the research workflow—combining web discovery, page extraction, Gemini rate-limit fallback, and structured report export.",
      "Tested and shipped the complete repository within the 1-hour sprint window using Antigravity.",
    ],
  },
];

/* Handwritten Core CS Repository shown when filtering by Java */
const SUPPLEMENTAL_SKILL_PROJECTS = [
  {
    id: "java-dsa-suite",
    title: "Java Algorithms & OOP Suite",
    category: "cs",
    bentoSize: "wide",
    badge: "40+ Programs · Handwritten Java",
    aiPill: "Handwritten Core CS",
    warmBadge: false,
    year: "2025 — 2026",
    role: "Handwritten by Me — Java OOP, Matrices, Recursion & Algorithms",
    summary:
      "My personal repository of 40+ handwritten Java programs covering 2D matrices, recursion, string algorithms, sorting, and object-oriented programming across ICSE/ISC and B.Tech CSE.",
    leadMetric: "40+ Handwritten Java Programs · Core CS Foundation",
    stack: ["Java", "Git & GitHub"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/arpitkumar81008-cmd/Arpit-github-all-projects",
        primary: true,
      },
    ],
    metrics: [
      { label: "Programs", value: "40+ Handwritten" },
      { label: "Language", value: "Pure Java" },
      { label: "Foundation", value: "ISC → B.Tech" },
    ],
    architecture: [
      "Problem Specification ──▶ Handwritten Java OOP Class Design",
      "                                      │",
      "                                      ▼",
      "        Matrix / String / Recursive Algorithm Implementation",
      "                                      │",
      "                                      ▼",
      "               CLI & Swing GUI Verification Suites",
    ].join("\n"),
    highlights: [
      "Hand-coded 40+ standalone Java programs covering 2D matrix transposition/rotation, anagram generators, number theory, and custom OOP classes.",
      "Built without AI code generation as my core programming foundation from Little Flower School (ICSE/ISC) into B.Tech CSE.",
    ],
  },
];

const ALL_LOOKUP_PROJECTS = [...PROJECTS, ...SUPPLEMENTAL_SKILL_PROJECTS];

const SKILL_GROUPS = [
  {
    title: "Languages I Know (Hands-On)",
    skills: ["C", "C++", "Java", "HTML"],
  },
  {
    title: "AI Workflow & Hardware",
    skills: ["Antigravity (AI)", "ESP32-S3", "Arduino Nano", "INMP441 I2S", "Hardware Soldering", "Git & GitHub"],
  },
  {
    title: "Web Stacks (Made with Antigravity)",
    skills: ["CSS", "Tailwind CSS", "JavaScript", "React", "Vite", "Firebase", "Google Maps API"],
  },
  {
    title: "AI & Backend (Made with Antigravity)",
    skills: ["Python", "FastAPI", "Google Gemini", "Faster-Whisper", "Silero VAD", "Pydantic", "TinyFish SDK", "Streamlit"],
  },
];

/* ==========================================================================
   1. Persistent Shell References, Utilities & Preference Queries
   ========================================================================== */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function escapeAttr(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

const mainEl = document.getElementById("main-content");
const siteHeader = document.getElementById("site-header");
const progressBar = document.getElementById("scroll-progress-bar");
const backToTopBtn = document.getElementById("back-to-top-btn");
const routeAnnouncer = document.getElementById("route-announcer");
const toastEl = document.getElementById("toast");
const themeToggleBtn = document.getElementById("theme-toggle-btn");
const metaThemeColor = document.getElementById("meta-theme-color");
const toggleMotionBtn = document.getElementById("toggle-motion-btn");

const dockEl = document.querySelector(".apple-dock");
const dockTrack = document.querySelector(".dock-track");
const dockPill = document.querySelector(".dock-active-pill");
const dockItems = Array.from(document.querySelectorAll(".dock-track .dock-item"));

const projectDrawer = document.getElementById("project-drawer");
const drawerKicker = document.getElementById("drawer-kicker");
const drawerTitle = document.getElementById("drawer-title");
const drawerBody = document.getElementById("drawer-body");
const drawerCloseBtn = document.getElementById("drawer-close-btn");
const drawerPrevBtn = document.getElementById("drawer-prev-btn");
const drawerNextBtn = document.getElementById("drawer-next-btn");

const mediaLightbox = document.getElementById("media-lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const lightboxCaption = document.getElementById("lightbox-caption");
const lightboxCounter = document.getElementById("lightbox-counter");
const lightboxPrevBtn = document.getElementById("lightbox-prev-btn");
const lightboxNextBtn = document.getElementById("lightbox-next-btn");

let toastTimer = null;

function showToast(message) {
  if (!toastEl) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastEl.textContent = message;
  toastEl.hidden = false;
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
    toastTimer = null;
  }, 2400);
}

/* ==========================================================================
   2. Editorial Theme Switcher & Orthogonal Tech-Tree Motion Control
   ========================================================================== */

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  if (theme === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
    if (metaThemeColor) metaThemeColor.setAttribute("content", "#161614");
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (metaThemeColor) metaThemeColor.setAttribute("content", "#f4f1ea");
  }
  try {
    localStorage.setItem("arpit-theme", theme);
  } catch {}
}

// Sync meta theme-color immediately with pre-paint <head> script state
if (metaThemeColor) {
  metaThemeColor.setAttribute("content", getCurrentTheme() === "dark" ? "#161614" : "#f4f1ea");
}

themeToggleBtn?.addEventListener("click", () => {
  const next = getCurrentTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "Dark mode" : "Light mode");
});

function readStoredBgMotion() {
  try {
    const val = localStorage.getItem("arpit-bg-motion");
    return val === "paused" || val === "running" ? val : null;
  } catch {
    return null;
  }
}

function isBgMotionRunning() {
  const attr = document.documentElement.getAttribute("data-bg-motion");
  if (attr === "paused") return false;
  if (attr === "running") return true;
  return !prefersReducedMotion();
}

function syncBgMotionButton() {
  if (!toggleMotionBtn) return;
  const running = isBgMotionRunning();
  toggleMotionBtn.textContent = running
    ? "Background motion: On"
    : "Background motion: Paused";
  toggleMotionBtn.setAttribute("aria-pressed", String(running));
}

function initBgMotionControl() {
  const stored = readStoredBgMotion();
  if (stored === "paused" || stored === "running") {
    document.documentElement.setAttribute("data-bg-motion", stored);
  } else {
    document.documentElement.removeAttribute("data-bg-motion");
  }
  syncBgMotionButton();

  toggleMotionBtn?.addEventListener("click", () => {
    const next = isBgMotionRunning() ? "paused" : "running";
    document.documentElement.setAttribute("data-bg-motion", next);
    try {
      localStorage.setItem("arpit-bg-motion", next);
    } catch {}
    syncBgMotionButton();
  });
}

/* ==========================================================================
   3. Lenis Smooth Scroll (Verified Horizontal Trackpad Wheel Pass-Through)
   ========================================================================== */

let lenisInstance = null;
let lenisRafId = null;

function initLenis() {
  if (lenisInstance || typeof window.Lenis !== "function" || prefersReducedMotion()) {
    return;
  }

  lenisInstance = new window.Lenis({
    duration: 1.05,
    smoothWheel: true,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    virtualScroll: ({ deltaX, deltaY, event }) => {
      if (
        event?.type === "wheel" &&
        Math.abs(deltaX) > Math.abs(deltaY) &&
        event.target instanceof Element &&
        event.target.closest(".bento-snap-viewport")
      ) {
        return false;
      }
      return true;
    },
  });

  function rafLenis(time) {
    if (!lenisInstance) return;
    lenisInstance.raf(time);
    lenisRafId = requestAnimationFrame(rafLenis);
  }
  lenisRafId = requestAnimationFrame(rafLenis);
}

function destroyLenis() {
  if (lenisRafId) {
    cancelAnimationFrame(lenisRafId);
    lenisRafId = null;
  }
  if (lenisInstance) {
    lenisInstance.destroy();
    lenisInstance = null;
  }
}

backToTopBtn?.addEventListener("click", () => {
  if (lenisInstance) {
    lenisInstance.scrollTo(0);
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
  }
});

/* ==========================================================================
   4. Apple-Style Top Navigation Dock (Sliding Pill + Proximity Magnification)
   ========================================================================== */

let dockMagnifyRaf = null;
let dockPointerX = 0;

function updateDockPill({ instant = false } = {}) {
  if (!dockTrack || !dockPill) return;
  const activeItem = dockTrack.querySelector('.dock-item[aria-current="page"]');

  if (!activeItem) {
    dockPill.classList.add("is-hidden");
    dockPill.style.width = "0px";
    return;
  }

  const x = activeItem.offsetLeft;
  const w = activeItem.offsetWidth;
  if (w <= 0) return;

  const shouldSnap = instant || !dockTrack.classList.contains("has-pill-ready") || prefersReducedMotion();

  if (shouldSnap) {
    dockPill.style.transition = "none";
    dockPill.classList.remove("is-hidden");
    dockPill.style.width = `${w}px`;
    dockPill.style.transform = `translate3d(${x}px, 0, 0)`;
    void dockPill.offsetWidth;
    dockTrack.classList.add("has-pill-ready");
    dockPill.style.transition = "";
  } else {
    dockPill.classList.remove("is-hidden");
    dockPill.style.width = `${w}px`;
    dockPill.style.transform = `translate3d(${x}px, 0, 0)`;
  }
}

function setActiveDockRoute(pageId, { instant = false } = {}) {
  dockItems.forEach((item) => {
    const isMatch = item.getAttribute("data-route") === pageId;
    item.classList.toggle("is-active", isMatch);
    if (isMatch) {
      item.setAttribute("aria-current", "page");
    } else {
      item.removeAttribute("aria-current");
    }
  });
  updateDockPill({ instant });
}

function resetDockMagnification() {
  if (dockMagnifyRaf) {
    cancelAnimationFrame(dockMagnifyRaf);
    dockMagnifyRaf = null;
  }
  dockItems.forEach((item) => {
    const inner = item.querySelector(".dock-item__inner");
    if (!inner) return;
    inner.style.setProperty("--dock-scale", "1");
    inner.style.setProperty("--dock-lift", "0px");
  });
}

function applyDockMagnificationFrame() {
  dockMagnifyRaf = null;
  if (!finePointerQuery.matches || prefersReducedMotion()) {
    resetDockMagnification();
    return;
  }

  const radius = 115;
  dockItems.forEach((item) => {
    const inner = item.querySelector(".dock-item__inner");
    if (!inner) return;
    const rect = item.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const dist = Math.abs(dockPointerX - centerX);

    if (dist < radius) {
      const influence = Math.cos((Math.PI / 2) * (dist / radius));
      const scale = 1 + 0.12 * influence;
      const lift = -2 * influence;
      inner.style.setProperty("--dock-scale", scale.toFixed(4));
      inner.style.setProperty("--dock-lift", `${lift.toFixed(2)}px`);
    } else {
      inner.style.setProperty("--dock-scale", "1");
      inner.style.setProperty("--dock-lift", "0px");
    }
  });
}

function initAppleDock() {
  updateDockPill({ instant: true });
  requestAnimationFrame(() => updateDockPill({ instant: true }));

  if (dockTrack && typeof ResizeObserver === "function") {
    const dockRo = new ResizeObserver(() => {
      updateDockPill({ instant: true });
    });
    dockRo.observe(dockTrack);
  }

  window.addEventListener("resize", () => updateDockPill({ instant: true }), { passive: true });
  document.fonts?.ready?.then(() => updateDockPill({ instant: true }));

  if (dockEl) {
    dockEl.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !finePointerQuery.matches || prefersReducedMotion()) {
          return;
        }
        dockPointerX = e.clientX;
        if (!dockMagnifyRaf) {
          dockMagnifyRaf = requestAnimationFrame(applyDockMagnificationFrame);
        }
      },
      { passive: true }
    );

    dockEl.addEventListener("pointerleave", resetDockMagnification);
    dockEl.addEventListener("pointercancel", resetDockMagnification);
  }
}

/* ==========================================================================
   5. Route Normalization, Page State & Scroll Progress / Reveal Choreography
   ========================================================================== */

const ROUTE_MAP = {
  "/": "home",
  "/index": "home",
  "/index.html": "home",
  "/work": "work",
  "/work.html": "work",
  "/about": "about",
  "/about.html": "about",
  "/resume": "resume",
  "/resume.html": "resume",
  "/contact": "contact",
  "/contact.html": "contact",
};

const LEGACY_HASH_REDIRECTS = {
  "#work": "./work.html",
  "#hackathons": "./work.html#hackathons",
  "#skills": "./about.html#skills",
  "#education": "./about.html#education",
  "#contact": "./contact.html",
  "#resume": "./resume.html",
};

function normalizePathname(pathname) {
  if (!pathname || pathname === "/") return "/";
  const clean = pathname.length > 1 && pathname.endsWith("/")
    ? pathname.slice(0, -1)
    : pathname;
  return clean.toLowerCase();
}

function getPageIdForPathname(pathname) {
  return ROUTE_MAP[normalizePathname(pathname)] || null;
}

let currentPageId =
  mainEl?.getAttribute("data-page") ||
  document.body.getAttribute("data-active-page") ||
  getPageIdForPathname(window.location.pathname) ||
  "home";
let currentSearch = window.location.search;

function safeHistoryState(overrides = {}) {
  const existing =
    history.state && typeof history.state === "object" ? history.state : {};
  return {
    ...existing,
    pageId: currentPageId,
    scrollY: window.scrollY,
    ...overrides,
  };
}

// Page-scoped DOM references (re-bound per mountPage, cleared on unmountPage)
let pageAbortController = null;
let revealObserver = null;
let projectsShowcase = null;
let activeFilterBar = null;
let activeFilterText = null;
let clearFilterBtn = null;
let skillsGrid = null;
let skillStatus = null;
let ledgerWrap = null;
let ledgerRailFill = null;

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatio = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;

  if (progressBar) progressBar.style.width = `${(scrollRatio * 100).toFixed(2)}%`;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 18);
  if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", scrollTop > 520);

  if (ledgerWrap && ledgerRailFill) {
    const rect = ledgerWrap.getBoundingClientRect();
    const viewH = window.innerHeight;
    const fill = Math.min(
      1,
      Math.max(0, (viewH * 0.72 - rect.top) / Math.max(1, rect.height))
    );
    ledgerRailFill.style.height = `${(fill * 100).toFixed(1)}%`;
  }
}

window.addEventListener("scroll", onScroll, { passive: true });

function initReveals() {
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }
  if (!mainEl) return;

  const nodes = mainEl.querySelectorAll(".reveal");
  if (!nodes.length) return;

  if (prefersReducedMotion() || typeof IntersectionObserver !== "function") {
    nodes.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08 }
  );

  nodes.forEach((el) => revealObserver.observe(el));
}

function scrollToHashTarget(hash, { instant = false } = {}) {
  if (!hash || hash === "#" || hash.startsWith("#project=")) return false;
  let targetEl = null;
  try {
    targetEl = document.querySelector(hash);
  } catch {
    return false;
  }
  if (!targetEl) return false;

  const offset = -96;
  const immediate = instant || prefersReducedMotion();
  if (lenisInstance) {
    lenisInstance.resize();
    lenisInstance.scrollTo(targetEl, { offset, immediate });
  } else {
    const top = Math.max(
      0,
      targetEl.getBoundingClientRect().top + window.scrollY + offset
    );
    window.scrollTo({
      top,
      left: 0,
      behavior: immediate ? "instant" : "smooth",
    });
  }
  return true;
}

/* ==========================================================================
   6. Center-Snapping Single-Card Selected Work Bento Showcase (No Grid Toggle)
   ========================================================================== */

const BENTO_DWELL_MS = 4800;
const BENTO_MANUAL_GRACE_MS = 4000;
const mobilePauseQuery = window.matchMedia("(max-width: 480px)");

let activeFilter = "all";
let activeSkill = null;

let bentoAbortController = null;
let bentoSlideObserver = null;
let bentoAutoTimerId = null;
let bentoResumeTimeoutId = null;
let bentoProgrammaticTimeoutId = null;
let bentoScrollDebounceId = null;
let bentoActiveIndex = 0;
let bentoSlideCount = 0;
let bentoHovered = false;
let bentoFocusInside = false;
let bentoDragging = false;
let bentoManualPaused = false;
let bentoProgrammaticLock = false;
let bentoPendingCounterTarget = null;
let bentoViewportEl = null;
let bentoSlides = [];
let bentoDots = [];
let bentoCounterEl = null;
let suppressCardClickUntil = 0;

function isAnyOverlayOpen() {
  return Boolean(
    (projectDrawer && !projectDrawer.hidden) ||
    (mediaLightbox && !mediaLightbox.hidden)
  );
}

function clearBentoAutoTimer() {
  if (bentoAutoTimerId) {
    clearTimeout(bentoAutoTimerId);
    bentoAutoTimerId = null;
  }
}

function clearBentoResumeTimer() {
  if (bentoResumeTimeoutId) {
    clearTimeout(bentoResumeTimeoutId);
    bentoResumeTimeoutId = null;
  }
}

function stopBentoShowcase() {
  clearBentoAutoTimer();
  clearBentoResumeTimer();
  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  if (bentoScrollDebounceId) {
    clearTimeout(bentoScrollDebounceId);
    bentoScrollDebounceId = null;
  }
  if (bentoSlideObserver) {
    bentoSlideObserver.disconnect();
    bentoSlideObserver = null;
  }
  if (bentoAbortController) {
    bentoAbortController.abort();
    bentoAbortController = null;
  }
  bentoHovered = false;
  bentoFocusInside = false;
  bentoDragging = false;
  bentoProgrammaticLock = false;
  bentoPendingCounterTarget = null;
  bentoViewportEl = null;
  bentoSlides = [];
  bentoDots = [];
  bentoCounterEl = null;
  bentoActiveIndex = 0;
  bentoSlideCount = 0;
}

function shouldPauseBentoAuto() {
  return (
    bentoSlideCount <= 1 ||
    !bentoViewportEl ||
    !bentoViewportEl.isConnected ||
    bentoHovered ||
    bentoFocusInside ||
    bentoDragging ||
    bentoManualPaused ||
    isAnyOverlayOpen() ||
    document.visibilityState === "hidden" ||
    prefersReducedMotion()
  );
}

function scheduleBentoAutoAdvance(delayMs = BENTO_DWELL_MS) {
  clearBentoAutoTimer();
  if (shouldPauseBentoAuto()) return;
  bentoAutoTimerId = setTimeout(() => {
    bentoAutoTimerId = null;
    if (shouldPauseBentoAuto()) return;
    goToSlide(bentoActiveIndex + 1, { manual: false, instant: false });
    scheduleBentoAutoAdvance(BENTO_DWELL_MS);
  }, delayMs);
}

function pauseBentoWithGrace(graceMs = BENTO_MANUAL_GRACE_MS) {
  clearBentoAutoTimer();
  clearBentoResumeTimer();
  if (shouldPauseBentoAuto()) return;
  bentoResumeTimeoutId = setTimeout(() => {
    bentoResumeTimeoutId = null;
    if (!shouldPauseBentoAuto()) {
      scheduleBentoAutoAdvance(BENTO_DWELL_MS);
    }
  }, graceMs);
}

function updateBentoPauseUI() {
  const pauseBtn = projectsShowcase?.querySelector("[data-bento-pause]");
  if (!pauseBtn) return;
  pauseBtn.classList.toggle("is-paused", bentoManualPaused);
  pauseBtn.setAttribute("aria-pressed", String(bentoManualPaused));

  if (mobilePauseQuery.matches) {
    pauseBtn.textContent = bentoManualPaused ? "▶ Resume" : "⏸ Pause";
  } else {
    pauseBtn.textContent = bentoManualPaused
      ? "▶ Paused · Click to resume"
      : "⏸ Auto-advancing · Click to pause";
  }
}

function syncBentoIndicators(index, { manual = false, updateCounter = true } = {}) {
  bentoActiveIndex = index;
  bentoDots.forEach((dot, i) => {
    const isCurrent = i === index;
    dot.classList.toggle("is-active", isCurrent);
    dot.setAttribute("aria-current", isCurrent ? "true" : "false");
  });
  if (updateCounter && bentoCounterEl) {
    bentoCounterEl.setAttribute(
      "aria-live",
      manual || bentoManualPaused ? "polite" : "off"
    );
    bentoCounterEl.textContent = `${index + 1} / ${bentoSlideCount}`;
  }
}

function flushPendingBentoCounter() {
  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  bentoProgrammaticLock = false;
  if (bentoPendingCounterTarget) {
    const { index, manual } = bentoPendingCounterTarget;
    bentoPendingCounterTarget = null;
    if (bentoCounterEl) {
      bentoCounterEl.setAttribute(
        "aria-live",
        manual || bentoManualPaused ? "polite" : "off"
      );
      bentoCounterEl.textContent = `${index + 1} / ${bentoSlideCount}`;
    }
  }
}

function findNearestSlideIndex() {
  if (!bentoViewportEl || !bentoSlides.length) return 0;
  const scrollLeft = bentoViewportEl.scrollLeft;
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < bentoSlides.length; i++) {
    const dist = Math.abs(bentoSlides[i].offsetLeft - scrollLeft);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function goToSlide(targetIdx, { manual = false, instant = false } = {}) {
  if (!bentoViewportEl || !bentoViewportEl.isConnected || bentoSlideCount <= 1) return;
  const nextIdx = ((targetIdx % bentoSlideCount) + bentoSlideCount) % bentoSlideCount;
  const targetSlide = bentoSlides[nextIdx];
  if (!targetSlide) return;

  const targetLeft = targetSlide.offsetLeft;
  const useInstant = instant || prefersReducedMotion();
  const alreadySettled = Math.abs(bentoViewportEl.scrollLeft - targetLeft) <= 1.5;

  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  bentoPendingCounterTarget = null;

  if (useInstant || alreadySettled) {
    bentoProgrammaticLock = false;
    syncBentoIndicators(nextIdx, { manual, updateCounter: true });
    bentoViewportEl.scrollTo({
      left: targetLeft,
      behavior: useInstant ? "instant" : "smooth",
    });
  } else {
    bentoProgrammaticLock = true;
    syncBentoIndicators(nextIdx, { manual, updateCounter: false });
    bentoPendingCounterTarget = { index: nextIdx, manual, targetLeft };

    bentoViewportEl.scrollTo({
      left: targetLeft,
      behavior: "smooth",
    });

    bentoProgrammaticTimeoutId = setTimeout(() => {
      bentoProgrammaticTimeoutId = null;
      if (
        bentoViewportEl?.isConnected &&
        Math.abs(bentoViewportEl.scrollLeft - targetLeft) > 1
      ) {
        bentoViewportEl.scrollTo({ left: targetLeft, behavior: "instant" });
      }
      flushPendingBentoCounter();
    }, 950);
  }

  if (manual) {
    pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
  }
}

function getFilteredProjects() {
  if (activeSkill) {
    const primaryMatches = PROJECTS.filter((p) =>
      p.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase())
    );
    if (primaryMatches.length > 0) return primaryMatches;

    return SUPPLEMENTAL_SKILL_PROJECTS.filter((p) =>
      p.stack.some((s) => s.toLowerCase() === activeSkill.toLowerCase())
    );
  }

  if (activeFilter !== "all") {
    return PROJECTS.filter((p) => p.category === activeFilter);
  }

  return PROJECTS;
}

function buildCardHTML(project, { cardIdx = 0 } = {}) {
  const primaryLink = project.links[0];
  const badgeClass = project.warmBadge ? "project-badge is-warm" : "project-badge";
  const sizeClass =
    project.bentoSize === "wide" ? "project-card--wide" : "project-card--compact";

  const previewMarkup =
    project.preview?.type === "image"
      ? `<div class="project-preview"><img src="${project.preview.src}" alt="${escapeAttr(project.preview.alt)}" loading="eager" decoding="async" draggable="false" /></div>`
      : "";

  const aiPillMarkup = project.aiPill
    ? `<span class="ai-origin-pill">${project.aiPill}</span>`
    : "";

  return `
    <article
      class="project-card ${sizeClass}"
      style="--card-idx: ${cardIdx}"
      data-open-project="${escapeAttr(project.id)}"
      tabindex="0"
      role="button"
      aria-label="Open ${escapeAttr(project.title)} details"
    >
      <div>
        ${previewMarkup}
        <div class="project-top">
          <div class="project-badges-left">
            <span class="${badgeClass}">${project.badge}</span>
            ${aiPillMarkup}
          </div>
          <span class="project-year">${project.year}</span>
        </div>
        <h3 class="project-title">${project.title}</h3>
        <p class="project-role">${project.role}</p>
        <p class="project-summary">${project.summary}</p>
        <div class="project-metric">${project.leadMetric}</div>
        <div class="project-stack">
          ${project.stack
            .map((tech) => {
              const isMatched =
                activeSkill && tech.toLowerCase() === activeSkill.toLowerCase();
              return `<span class="${isMatched ? "is-matched-skill" : ""}">${tech}</span>`;
            })
            .join("")}
        </div>
      </div>

      <div class="project-footer">
        <a href="${primaryLink.url}" target="_blank" rel="noopener noreferrer" class="text-link">
          ${primaryLink.label}
        </a>
        <span class="text-link text-link-muted">Inspect role &amp; flow →</span>
      </div>
    </article>
  `;
}

function updateFilterUI(filteredCount) {
  if (!activeFilterBar || !activeFilterText) return;

  if (activeSkill) {
    activeFilterBar.hidden = false;
    activeFilterText.textContent = `Strictly showing ${filteredCount} project${filteredCount === 1 ? "" : "s"} built with ${activeSkill}`;
  } else if (activeFilter !== "all") {
    const labelMap = { web: "Web", hardware: "Hardware", ai: "AI Systems" };
    activeFilterBar.hidden = false;
    activeFilterText.textContent = `Category: ${labelMap[activeFilter] || activeFilter} — ${filteredCount} project${filteredCount === 1 ? "" : "s"}`;
  } else {
    activeFilterBar.hidden = true;
  }
}

function updateFilterTabs() {
  if (!mainEl) return;
  mainEl.querySelectorAll(".filter-tab").forEach((tab) => {
    const isMatch = tab.getAttribute("data-filter") === activeFilter && !activeSkill;
    tab.classList.toggle("is-active", isMatch);
    tab.setAttribute("aria-selected", String(isMatch));
  });
}

function initBentoShowcase() {
  stopBentoShowcase();
  if (!projectsShowcase) return;

  const stageWrap = projectsShowcase.querySelector(".bento-stage-wrap");
  const viewport = projectsShowcase.querySelector(".bento-snap-viewport");
  const slides = Array.from(viewport?.querySelectorAll(":scope > .bento-slide") || []);
  if (!stageWrap || !viewport || slides.length <= 1) return;

  bentoViewportEl = viewport;
  bentoSlides = slides;
  bentoSlideCount = slides.length;
  bentoActiveIndex = 0;
  bentoDots = Array.from(projectsShowcase.querySelectorAll(".bento-dot"));
  bentoCounterEl = projectsShowcase.querySelector(".bento-counter");

  bentoAbortController = new AbortController();
  const { signal } = bentoAbortController;

  // Hover & focus pause triggers
  let lastControlPointerDownTs = 0;

  projectsShowcase.addEventListener(
    "pointerdown",
    (e) => {
      if (
        e.target instanceof Element &&
        e.target.closest("[data-bento-prev], [data-bento-next], [data-bento-pause], .bento-dot")
      ) {
        lastControlPointerDownTs = performance.now();
      }
    },
    { signal }
  );

  stageWrap.addEventListener(
    "pointerenter",
    (e) => {
      if (e.pointerType !== "touch") {
        bentoHovered = true;
        clearBentoAutoTimer();
      }
    },
    { signal }
  );

  stageWrap.addEventListener(
    "pointerleave",
    () => {
      bentoHovered = false;
      if (!shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
        scheduleBentoAutoAdvance(BENTO_DWELL_MS);
      }
    },
    { signal }
  );

  projectsShowcase.addEventListener(
    "focusin",
    (e) => {
      const fromControlClick =
        performance.now() - lastControlPointerDownTs < 150 &&
        e.target instanceof Element &&
        Boolean(
          e.target.closest("[data-bento-prev], [data-bento-next], [data-bento-pause], .bento-dot")
        );
      if (fromControlClick) return;
      bentoFocusInside = true;
      clearBentoAutoTimer();
    },
    { signal }
  );

  projectsShowcase.addEventListener(
    "focusout",
    (e) => {
      if (!projectsShowcase.contains(e.relatedTarget)) {
        bentoFocusInside = false;
        if (!shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
          scheduleBentoAutoAdvance(BENTO_DWELL_MS);
        }
      }
    },
    { signal }
  );

  // Prev / Next buttons (desktop flanking + mobile controls row)
  projectsShowcase.querySelectorAll("[data-bento-prev]").forEach((btn) => {
    btn.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        goToSlide(bentoActiveIndex - 1, { manual: true });
      },
      { signal }
    );
  });

  projectsShowcase.querySelectorAll("[data-bento-next]").forEach((btn) => {
    btn.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        goToSlide(bentoActiveIndex + 1, { manual: true });
      },
      { signal }
    );
  });

  // Pagination dots
  bentoDots.forEach((dot) => {
    dot.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        const idx = Number(dot.getAttribute("data-slide-index") || 0);
        goToSlide(idx, { manual: true });
      },
      { signal }
    );
  });

  // Pause / Resume pill
  const pauseBtn = projectsShowcase.querySelector("[data-bento-pause]");
  pauseBtn?.addEventListener(
    "click",
    (e) => {
      e.stopPropagation();
      bentoManualPaused = !bentoManualPaused;
      updateBentoPauseUI();
      if (bentoManualPaused) {
        clearBentoAutoTimer();
        clearBentoResumeTimer();
      } else {
        bentoFocusInside = false;
        scheduleBentoAutoAdvance(BENTO_DWELL_MS);
      }
    },
    { signal }
  );

  // Native touch swipe pause & grace resume (never preventDefault)
  viewport.addEventListener(
    "touchstart",
    () => {
      bentoDragging = true;
      clearBentoAutoTimer();
    },
    { passive: true, signal }
  );

  const onTouchRelease = () => {
    bentoDragging = false;
    pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
  };
  viewport.addEventListener("touchend", onTouchRelease, { passive: true, signal });
  viewport.addEventListener("touchcancel", onTouchRelease, { passive: true, signal });

  // Prevent browser ghost-dragging images or links inside the viewport
  viewport.addEventListener("dragstart", (e) => e.preventDefault(), { signal });

  // Suppress accidental clicks right after a mouse drag
  viewport.addEventListener(
    "click",
    (e) => {
      if (performance.now() < suppressCardClickUntil) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    { capture: true, signal }
  );

  // Desktop mouse drag scrubbing (strictly mouse primary button only)
  let isMouseDown = false;
  let hasDragged = false;
  let dragStartX = 0;
  let dragStartScrollLeft = 0;
  let dragStartIndex = 0;

  viewport.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      isMouseDown = true;
      hasDragged = false;
      dragStartX = e.clientX;
      dragStartScrollLeft = viewport.scrollLeft;
      dragStartIndex = bentoActiveIndex;
      clearBentoAutoTimer();
    },
    { signal }
  );

  window.addEventListener(
    "pointermove",
    (e) => {
      if (!isMouseDown) return;
      const dx = e.clientX - dragStartX;
      if (!hasDragged && Math.abs(dx) > 6) {
        hasDragged = true;
        bentoDragging = true;
        viewport.classList.add("is-dragging");
        window.getSelection?.()?.removeAllRanges?.();
      }
      if (hasDragged) {
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollLeft = Math.max(
          0,
          Math.min(maxScroll, dragStartScrollLeft - dx)
        );
      }
    },
    { passive: true, signal }
  );

  function finishMouseDrag(e) {
    if (!isMouseDown) return;
    isMouseDown = false;

    if (!hasDragged) {
      if (!shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
        scheduleBentoAutoAdvance(BENTO_DWELL_MS);
      }
      return;
    }

    hasDragged = false;
    bentoDragging = false;
    viewport.classList.remove("is-dragging");
    suppressCardClickUntil = performance.now() + 280;

    const totalDx = (typeof e.clientX === "number" ? e.clientX : dragStartX) - dragStartX;
    const slideWidth = Math.max(1, viewport.clientWidth);
    let targetIdx = findNearestSlideIndex();

    if (targetIdx === dragStartIndex && Math.abs(totalDx) > slideWidth * 0.25) {
      targetIdx = Math.max(
        0,
        Math.min(bentoSlideCount - 1, dragStartIndex + (totalDx < 0 ? 1 : -1))
      );
    }

    goToSlide(targetIdx, { manual: true, instant: false });
  }

  window.addEventListener("pointerup", finishMouseDrag, { signal });
  window.addEventListener("pointercancel", finishMouseDrag, { signal });

  // Active slide sync: IntersectionObserver + scrollend + debounced scroll fallback
  if (typeof IntersectionObserver === "function") {
    bentoSlideObserver = new IntersectionObserver(
      (entries) => {
        if (bentoProgrammaticLock || bentoDragging) return;
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            const idx = Number(entry.target.getAttribute("data-slide-index"));
            if (!Number.isNaN(idx) && idx !== bentoActiveIndex) {
              syncBentoIndicators(idx, { manual: true });
              pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
            }
          }
        }
      },
      { root: viewport, threshold: 0.6 }
    );
    slides.forEach((slide) => bentoSlideObserver.observe(slide));
  }

  viewport.addEventListener(
    "scrollend",
    () => {
      if (bentoProgrammaticLock) {
        if (
          bentoPendingCounterTarget &&
          Math.abs(viewport.scrollLeft - bentoPendingCounterTarget.targetLeft) > 0.5
        ) {
          viewport.scrollLeft = bentoPendingCounterTarget.targetLeft;
        }
        flushPendingBentoCounter();
        return;
      }
      if (!bentoDragging) {
        const nearest = findNearestSlideIndex();
        if (nearest !== bentoActiveIndex) {
          syncBentoIndicators(nearest, { manual: true });
          pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
        }
      }
    },
    { signal }
  );

  viewport.addEventListener(
    "scroll",
    () => {
      if (bentoProgrammaticLock) {
        if (
          bentoPendingCounterTarget &&
          Math.abs(viewport.scrollLeft - bentoPendingCounterTarget.targetLeft) <= 1
        ) {
          flushPendingBentoCounter();
        }
        return;
      }
      if (bentoDragging) return;
      if (bentoScrollDebounceId) clearTimeout(bentoScrollDebounceId);
      bentoScrollDebounceId = setTimeout(() => {
        bentoScrollDebounceId = null;
        if (bentoProgrammaticLock || bentoDragging) return;
        const nearest = findNearestSlideIndex();
        if (nearest !== bentoActiveIndex) {
          syncBentoIndicators(nearest, { manual: true });
          pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
        }
      }, 150);
    },
    { passive: true, signal }
  );

  mobilePauseQuery.addEventListener?.("change", updateBentoPauseUI, { signal });

  // Instant re-centering and responsive Pause label sync on resize / orientation change
  window.addEventListener(
    "resize",
    () => {
      updateBentoPauseUI();
      if (!bentoViewportEl || !bentoViewportEl.isConnected) return;
      const activeSlide = bentoSlides[bentoActiveIndex];
      if (activeSlide) {
        bentoViewportEl.scrollTo({ left: activeSlide.offsetLeft, behavior: "instant" });
      }
    },
    { passive: true, signal }
  );

  // Pause when browser tab becomes hidden, resume cleanly when visible
  document.addEventListener(
    "visibilitychange",
    () => {
      if (document.visibilityState === "hidden") {
        clearBentoAutoTimer();
      } else if (!shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
        scheduleBentoAutoAdvance(BENTO_DWELL_MS);
      }
    },
    { signal }
  );

  // Initialize starting position, indicators, pause UI, and auto-advance dwell
  viewport.scrollTo({ left: 0, behavior: "instant" });
  syncBentoIndicators(0, { manual: false });
  updateBentoPauseUI();
  scheduleBentoAutoAdvance(BENTO_DWELL_MS);
}

function renderProjects() {
  if (!projectsShowcase) return;
  stopBentoShowcase();

  const filtered = getFilteredProjects();
  updateFilterUI(filtered.length);

  if (filtered.length === 0) {
    projectsShowcase.innerHTML = `
      <div class="bento-stage-wrap is-single-project">
        <div class="not-found-card" style="width: 100%;">
          <p class="not-found-desc" style="margin-top: 0;">No projects matched that filter.</p>
          <button type="button" class="btn btn-outline" data-reset-work-filter>Show all projects</button>
        </div>
      </div>
    `;
    projectsShowcase
      .querySelector("[data-reset-work-filter]")
      ?.addEventListener("click", resetWorkFilters);
    lenisInstance?.resize();
    return;
  }

  if (filtered.length === 1) {
    projectsShowcase.innerHTML = `
      <div class="bento-stage-wrap is-single-project">
        <div class="bento-snap-viewport" role="region" aria-label="Selected project">
          <div class="bento-slide" data-slide-index="0">
            ${buildCardHTML(filtered[0], { cardIdx: 0 })}
          </div>
        </div>
      </div>
    `;
    lenisInstance?.resize();
    return;
  }

  const slidesMarkup = filtered
    .map(
      (project, idx) => `
        <div class="bento-slide" data-slide-index="${idx}">
          ${buildCardHTML(project, { cardIdx: idx })}
        </div>
      `
    )
    .join("");

  const dotsMarkup = filtered
    .map(
      (project, idx) => `
        <button
          type="button"
          class="bento-dot ${idx === 0 ? "is-active" : ""}"
          data-slide-index="${idx}"
          aria-label="Show project ${idx + 1} of ${filtered.length}: ${escapeAttr(project.title)}"
          aria-current="${idx === 0 ? "true" : "false"}"
        ><span class="bento-dot__pill" aria-hidden="true"></span></button>
      `
    )
    .join("");

  projectsShowcase.innerHTML = `
    <div class="bento-stage-wrap">
      <button type="button" class="bento-nav-btn bento-nav-btn--prev" data-bento-prev aria-label="Previous project" title="Previous project (←)">‹</button>
      <div class="bento-snap-viewport" role="region" aria-roledescription="carousel" aria-label="Selected projects">
        ${slidesMarkup}
      </div>
      <button type="button" class="bento-nav-btn bento-nav-btn--next" data-bento-next aria-label="Next project" title="Next project (→)">›</button>
    </div>
    <div class="bento-pagination">
      <div class="bento-dots" role="group" aria-label="Project slides">
        ${dotsMarkup}
      </div>
      <span class="bento-counter" aria-live="off">1 / ${filtered.length}</span>
    </div>
    <div class="marquee-controls-row">
      <button type="button" class="bento-mobile-nav-btn" data-bento-prev aria-label="Previous project" title="Previous project (←)">‹</button>
      <button type="button" class="marquee-pause-pill" data-bento-pause aria-pressed="false"></button>
      <button type="button" class="bento-mobile-nav-btn" data-bento-next aria-label="Next project" title="Next project (→)">›</button>
    </div>
  `;

  initBentoShowcase();
  lenisInstance?.resize();
}

function stripWorkQueryParams() {
  if (window.location.search) {
    try {
      history.replaceState(safeHistoryState(), "", window.location.pathname + window.location.hash);
    } catch {}
    currentSearch = "";
  }
}

function resetWorkFilters() {
  activeFilter = "all";
  activeSkill = null;
  stripWorkQueryParams();
  updateFilterTabs();
  renderProjects();
}

function syncWorkStateFromUrl(url) {
  const params = url.searchParams;
  const skillParam = params.get("skill");
  const catParam = params.get("category");

  activeSkill = skillParam && skillParam.trim() ? skillParam.trim() : null;
  activeFilter =
    !activeSkill &&
    catParam &&
    ["all", "web", "hardware", "ai"].includes(catParam.toLowerCase())
      ? catParam.toLowerCase()
      : "all";

  updateFilterTabs();
  renderProjects();
}

/* ==========================================================================
   7. Page Lifecycle: unmountPage() & mountPage(pageId, url)
   ========================================================================== */

function unmountPage() {
  closeOverlays({ restoreFocus: false, updateHistory: false });
  stopBentoShowcase();

  if (pageAbortController) {
    pageAbortController.abort();
    pageAbortController = null;
  }
  if (revealObserver) {
    revealObserver.disconnect();
    revealObserver = null;
  }

  projectsShowcase = null;
  activeFilterBar = null;
  activeFilterText = null;
  clearFilterBtn = null;
  skillsGrid = null;
  skillStatus = null;
  ledgerWrap = null;
  ledgerRailFill = null;
}

function mountWorkPage(url) {
  if (!mainEl) return;
  const { signal } = pageAbortController;

  projectsShowcase = mainEl.querySelector("#projects-showcase");
  activeFilterBar = mainEl.querySelector("#active-filter-bar");
  activeFilterText = mainEl.querySelector("#active-filter-text");
  clearFilterBtn = mainEl.querySelector("#clear-filter-btn");
  ledgerWrap = mainEl.querySelector("#ledger-wrap");
  ledgerRailFill = mainEl.querySelector("#ledger-rail-fill");

  bentoManualPaused = false;

  mainEl.querySelectorAll(".filter-tab").forEach((tab) => {
    tab.addEventListener(
      "click",
      () => {
        activeFilter = tab.getAttribute("data-filter") || "all";
        activeSkill = null;
        stripWorkQueryParams();
        updateFilterTabs();
        renderProjects();
      },
      { signal }
    );
  });

  clearFilterBtn?.addEventListener("click", resetWorkFilters, { signal });

  syncWorkStateFromUrl(url);
}

function mountAboutPage() {
  if (!mainEl) return;
  const { signal } = pageAbortController;

  skillsGrid = mainEl.querySelector("#skills-grid");
  skillStatus = mainEl.querySelector("#skill-status");

  if (!skillsGrid) return;

  skillsGrid.innerHTML = SKILL_GROUPS.map(
    (group) => `
      <div>
        <h3 class="skill-group-title">${group.title}</h3>
        <div class="skill-pills">
          ${group.skills
            .map(
              (skill) => `
                <button type="button" class="skill-pill" data-skill="${escapeAttr(skill)}">
                  ${skill}
                </button>
              `
            )
            .join("")}
        </div>
      </div>
    `
  ).join("");

  if (skillStatus) {
    skillStatus.textContent = "All skills";
  }

  skillsGrid.addEventListener(
    "click",
    (e) => {
      const btn = e.target instanceof Element ? e.target.closest("[data-skill]") : null;
      if (!btn) return;
      const skill = btn.getAttribute("data-skill");
      if (!skill) return;
      navigateTo(`./work.html?skill=${encodeURIComponent(skill)}`);
    },
    { signal }
  );

  // Warm the work.html cache when user hovers or focuses skills
  skillsGrid.addEventListener("pointerover", () => prefetchUrl("./work.html"), {
    once: true,
    passive: true,
    signal,
  });
  skillsGrid.addEventListener("focusin", () => prefetchUrl("./work.html"), {
    once: true,
    signal,
  });
}

function mountPage(pageId, url) {
  pageAbortController = new AbortController();

  if (pageId === "work") {
    mountWorkPage(url);
  } else if (pageId === "about") {
    mountAboutPage();
  }

  initReveals();
  onScroll();
  lenisInstance?.resize();
}

/* ==========================================================================
   8. Progressive-Enhancement Seamless <main> Swap Router
   ========================================================================== */

const pageCache = new Map();
const inFlightPrefetches = new Set();
let navAbortController = null;
let navToken = 0;
let settleTimerId = null;

function seedInitialPageCache() {
  if (!mainEl || !currentPageId || currentPageId === "404") return;
  const descEl = document.querySelector('meta[name="description"]');
  pageCache.set(currentPageId, {
    pageId: currentPageId,
    html: mainEl.innerHTML,
    title: document.title,
    description: descEl?.getAttribute("content") || "",
  });
}

async function fetchPageDocument(url, signal) {
  const fetchTarget = `${url.origin}${url.pathname}`;
  const response = await fetch(fetchTarget, {
    credentials: "same-origin",
    headers: { Accept: "text/html" },
    signal,
  });
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} fetching ${fetchTarget}`);
  }
  const text = await response.text();
  const parsed = new DOMParser().parseFromString(text, "text/html");
  const parsedMain = parsed.getElementById("main-content");
  if (!parsedMain) {
    throw new Error(`Missing #main-content in ${fetchTarget}`);
  }
  const pageId =
    parsedMain.getAttribute("data-page") || getPageIdForPathname(url.pathname);
  if (!pageId) {
    throw new Error(`Unrecognized pageId for ${fetchTarget}`);
  }
  const payload = {
    pageId,
    html: parsedMain.innerHTML,
    title: parsed.title || document.title,
    description:
      parsed.querySelector('meta[name="description"]')?.getAttribute("content") || "",
  };
  if (pageId !== "404") {
    pageCache.set(pageId, payload);
  }
  return payload;
}

function prefetchUrl(rawHref) {
  if (window.location.protocol === "file:") return;
  if (navigator.connection?.saveData) return;
  let url;
  try {
    url = new URL(rawHref, window.location.href);
  } catch {
    return;
  }
  if (url.origin !== window.location.origin) return;
  if (url.pathname.startsWith("/assets/")) return;

  const pageId = getPageIdForPathname(url.pathname);
  if (!pageId || pageCache.has(pageId) || inFlightPrefetches.has(pageId)) return;

  inFlightPrefetches.add(pageId);
  fetchPageDocument(url)
    .catch(() => {})
    .finally(() => {
      inFlightPrefetches.delete(pageId);
    });
}

// Prefetch canonical internal links on pointer hover or keyboard focus
document.addEventListener(
  "pointerover",
  (e) => {
    const anchor = e.target instanceof Element ? e.target.closest("a[href]") : null;
    if (!anchor || anchor.hasAttribute("download") || anchor.target === "_blank") return;
    prefetchUrl(anchor.href);
  },
  { passive: true }
);

document.addEventListener("focusin", (e) => {
  const anchor = e.target instanceof Element ? e.target.closest("a[href]") : null;
  if (!anchor || anchor.hasAttribute("download") || anchor.target === "_blank") return;
  prefetchUrl(anchor.href);
});

async function navigateTo(
  rawTarget,
  { replaceHistory = false, isPopState = false, restoreScrollY = null, instant = false } = {}
) {
  let targetUrl;
  try {
    targetUrl = new URL(rawTarget, window.location.href);
  } catch {
    return;
  }

  // Fallback natively on file:// or non-canonical URLs
  if (window.location.protocol === "file:") {
    if (!isPopState) {
      if (replaceHistory) window.location.replace(targetUrl.href);
      else window.location.href = targetUrl.href;
    }
    return;
  }

  let targetPageId = getPageIdForPathname(targetUrl.pathname);

  // Resolve legacy single-page hashes targeting home
  if (targetPageId === "home" && targetUrl.hash) {
    const legacyTarget = LEGACY_HASH_REDIRECTS[targetUrl.hash.toLowerCase()];
    if (legacyTarget) {
      targetUrl = new URL(legacyTarget, window.location.href);
      targetPageId = getPageIdForPathname(targetUrl.pathname);
    }
  } else if (targetUrl.hash.toLowerCase() === "#resume" && targetPageId !== "resume") {
    targetUrl = new URL("./resume.html", window.location.href);
    targetPageId = "resume";
  }

  if (!targetPageId || !mainEl) {
    if (!isPopState) {
      window.location.href = targetUrl.href;
    }
    return;
  }

  // Same-page handling without redundant <main> unmount/fade
  if (targetPageId === currentPageId) {
    if (targetUrl.search === currentSearch) {
      if (!targetUrl.hash.startsWith("#project=")) {
        closeOverlays({ restoreFocus: false, updateHistory: false });
      }
      if (!isPopState && targetUrl.href !== window.location.href) {
        try {
          const state = safeHistoryState();
          if (replaceHistory) history.replaceState(state, "", targetUrl.href);
          else history.pushState(state, "", targetUrl.href);
        } catch {}
      }
      if (targetUrl.hash.startsWith("#project=")) {
        syncFromLocationHash();
      } else if (targetUrl.hash) {
        scrollToHashTarget(targetUrl.hash, { instant });
      } else if (typeof restoreScrollY === "number") {
        if (lenisInstance) lenisInstance.scrollTo(restoreScrollY, { immediate: true });
        else window.scrollTo({ top: restoreScrollY, left: 0, behavior: "instant" });
      } else {
        if (lenisInstance) lenisInstance.scrollTo(0);
        else window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" });
      }
      return;
    }

    // Same page with different search query (e.g., work.html?skill=Java -> work.html)
    if (!isPopState) {
      try {
        history.replaceState(safeHistoryState(), "", window.location.href);
        const nextState = { pageId: targetPageId, scrollY: 0 };
        if (replaceHistory) history.replaceState(nextState, "", targetUrl.href);
        else history.pushState(nextState, "", targetUrl.href);
      } catch {}
    }
    currentSearch = targetUrl.search;
    closeOverlays({ restoreFocus: false, updateHistory: false });
    if (targetPageId === "work") {
      syncWorkStateFromUrl(targetUrl);
    }
    if (typeof restoreScrollY === "number") {
      if (lenisInstance) {
        lenisInstance.scrollTo(restoreScrollY, { immediate: true });
        lenisInstance.resize();
      } else {
        window.scrollTo({ top: restoreScrollY, left: 0, behavior: "instant" });
      }
    } else if (targetUrl.hash && !targetUrl.hash.startsWith("#project=")) {
      scrollToHashTarget(targetUrl.hash, { instant });
    } else {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true });
        lenisInstance.resize();
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
    onScroll();
    return;
  }

  // Full seamless <main> swap pipeline
  navToken += 1;
  const myToken = navToken;

  if (navAbortController) {
    navAbortController.abort();
  }
  navAbortController = new AbortController();
  const { signal } = navAbortController;

  const cached = pageCache.get(targetPageId);
  const fetchPromise = cached
    ? Promise.resolve(cached)
    : fetchPageDocument(targetUrl, signal);

  const skipAnimation = prefersReducedMotion() || instant;
  if (settleTimerId) {
    clearTimeout(settleTimerId);
    settleTimerId = null;
  }

  let exitPromise = Promise.resolve();
  if (!skipAnimation) {
    mainEl.classList.remove("is-entering", "is-settling");
    mainEl.classList.add("is-leaving");
    exitPromise = new Promise((resolve) => setTimeout(resolve, 110));
  }

  let payload;
  try {
    [payload] = await Promise.all([fetchPromise, exitPromise]);
  } catch (err) {
    if (err?.name === "AbortError" || myToken !== navToken) return;
    mainEl.classList.remove("is-leaving", "is-entering", "is-settling");
    window.location.href = targetUrl.href;
    return;
  }

  if (myToken !== navToken) return;

  // Update URL & history state BEFORE innerHTML swap so relative ./assets/...
  // inside swapped HTML resolve cleanly even when recovering from nested /foo/bar 404.
  if (!isPopState) {
    try {
      history.replaceState(
        safeHistoryState({ pageId: currentPageId, scrollY: window.scrollY }),
        "",
        window.location.href
      );
      const nextState = { pageId: targetPageId, scrollY: 0 };
      if (replaceHistory) {
        history.replaceState(nextState, "", targetUrl.href);
      } else {
        history.pushState(nextState, "", targetUrl.href);
      }
    } catch {}
  }

  // Teardown outgoing page cleanly
  unmountPage();

  // Swap <main> content & sync page metadata + dock state
  mainEl.innerHTML = payload.html;
  mainEl.setAttribute("data-page", targetPageId);
  document.body.setAttribute("data-active-page", targetPageId);
  currentPageId = targetPageId;
  currentSearch = targetUrl.search;

  document.title = payload.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && payload.description) {
    metaDesc.setAttribute("content", payload.description);
  }

  setActiveDockRoute(targetPageId, { instant: skipAnimation });

  // Mount incoming page widgets BEFORE scroll measurement
  mountPage(targetPageId, targetUrl);

  // Scroll positioning
  if (typeof restoreScrollY === "number") {
    if (lenisInstance) {
      lenisInstance.scrollTo(restoreScrollY, { immediate: true });
      lenisInstance.resize();
    } else {
      window.scrollTo({ top: restoreScrollY, left: 0, behavior: "instant" });
    }
  } else if (targetUrl.hash && !targetUrl.hash.startsWith("#project=")) {
    const scrolled = scrollToHashTarget(targetUrl.hash, { instant: true });
    if (!scrolled) {
      if (lenisInstance) {
        lenisInstance.scrollTo(0, { immediate: true });
        lenisInstance.resize();
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      }
    }
  } else {
    if (lenisInstance) {
      lenisInstance.scrollTo(0, { immediate: true });
      lenisInstance.resize();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }

  onScroll();

  // Entrance transition that strictly removes .is-settling afterward
  // so settled #main-content has transform: none; filter: none; overflow: visible;
  if (skipAnimation) {
    mainEl.classList.remove("is-leaving", "is-entering", "is-settling");
  } else {
    mainEl.classList.remove("is-leaving", "is-settling");
    mainEl.classList.add("is-entering");
    void mainEl.offsetHeight;

    requestAnimationFrame(() => {
      if (myToken !== navToken) return;
      mainEl.classList.add("is-settling");
      mainEl.classList.remove("is-entering");

      const finishSettle = () => {
        if (myToken !== navToken) return;
        if (settleTimerId) {
          clearTimeout(settleTimerId);
          settleTimerId = null;
        }
        mainEl.classList.remove("is-settling", "is-entering", "is-leaving");
      };

      const onTransitionEnd = (e) => {
        if (e.target === mainEl) {
          mainEl.removeEventListener("transitionend", onTransitionEnd);
          finishSettle();
        }
      };

      mainEl.addEventListener("transitionend", onTransitionEnd);
      settleTimerId = setTimeout(() => {
        mainEl.removeEventListener("transitionend", onTransitionEnd);
        finishSettle();
      }, 270);
    });
  }

  // Focus & announce route change for assistive tech
  mainEl.focus({ preventScroll: true });
  if (routeAnnouncer) {
    routeAnnouncer.textContent = "";
    requestAnimationFrame(() => {
      if (routeAnnouncer) routeAnnouncer.textContent = payload.title;
    });
  }

  if (targetUrl.hash.startsWith("#project=")) {
    syncFromLocationHash();
  }
}

function checkLegacyHashRedirect({ instant = false } = {}) {
  const hashKey = window.location.hash.toLowerCase();
  if (!hashKey) return false;

  if (currentPageId === "home" && LEGACY_HASH_REDIRECTS[hashKey]) {
    navigateTo(LEGACY_HASH_REDIRECTS[hashKey], { replaceHistory: true, instant });
    return true;
  }

  if (hashKey === "#resume" && currentPageId !== "resume") {
    navigateTo("./resume.html", { replaceHistory: true, instant });
    return true;
  }

  return false;
}

window.addEventListener("popstate", (e) => {
  const targetUrl = new URL(window.location.href);
  const targetPageId = getPageIdForPathname(targetUrl.pathname);

  // Guard: same pathname & same search -> hash-only back/forward (NO <main> swap or fade)
  if (targetPageId === currentPageId && targetUrl.search === currentSearch) {
    if (checkLegacyHashRedirect()) return;
    syncFromLocationHash();
    if (targetUrl.hash && !targetUrl.hash.startsWith("#project=")) {
      scrollToHashTarget(targetUrl.hash);
    }
    return;
  }

  if (!targetPageId) {
    window.location.reload();
    return;
  }

  const savedScrollY =
    e.state && typeof e.state.scrollY === "number" ? e.state.scrollY : 0;

  navigateTo(targetUrl.href, {
    isPopState: true,
    restoreScrollY: savedScrollY,
  });
});

/* ==========================================================================
   9. Persistent Project Drawer, Photo Lightbox & Accessible Tab Focus Trap
   ========================================================================== */

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled]):not([hidden])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "video[controls]",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

let lastFocusedElement = null;
let lightboxReturnFocus = null;
let currentDrawerProjectId = null;
let currentLightboxPhotos = [];
let currentLightboxIndex = 0;

function getVisibleFocusables(container) {
  return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
    (el) =>
      !el.hidden &&
      el.offsetParent !== null &&
      getComputedStyle(el).visibility !== "hidden"
  );
}

function handleDialogFocusTrap(e, dialogEl) {
  if (e.key !== "Tab" || !dialogEl || dialogEl.hidden) return;
  const focusables = getVisibleFocusables(dialogEl);
  if (!focusables.length) {
    e.preventDefault();
    return;
  }
  const first = focusables[0];
  const last = focusables[focusables.length - 1];
  const active = document.activeElement;

  if (e.shiftKey) {
    if (active === first || !dialogEl.contains(active)) {
      e.preventDefault();
      last.focus();
    }
  } else if (active === last || !dialogEl.contains(active)) {
    e.preventDefault();
    first.focus();
  }
}

function renderLightboxSlide() {
  if (!mediaLightbox || !lightboxImg || currentLightboxPhotos.length === 0) return;
  const item = currentLightboxPhotos[currentLightboxIndex];
  lightboxImg.src = item.src;
  lightboxImg.alt = item.caption || item.label || "Project photo";
  if (lightboxCaption) lightboxCaption.textContent = item.caption || "";
  if (lightboxCounter) {
    lightboxCounter.textContent =
      currentLightboxPhotos.length > 1
        ? `Photo ${currentLightboxIndex + 1} of ${currentLightboxPhotos.length}`
        : "";
  }
  const hasMultiple = currentLightboxPhotos.length > 1;
  if (lightboxPrevBtn) lightboxPrevBtn.hidden = !hasMultiple;
  if (lightboxNextBtn) lightboxNextBtn.hidden = !hasMultiple;
}

function openLightbox(photos, index = 0) {
  if (!mediaLightbox || !photos.length) return;
  lightboxReturnFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;
  currentLightboxPhotos = photos;
  currentLightboxIndex = Math.max(0, Math.min(index, photos.length - 1));
  renderLightboxSlide();
  mediaLightbox.hidden = false;
  clearBentoAutoTimer();
  mediaLightbox.querySelector("[data-close-lightbox]")?.focus({ preventScroll: true });
}

function stepLightbox(delta) {
  if (currentLightboxPhotos.length <= 1) return;
  currentLightboxIndex =
    (currentLightboxIndex + delta + currentLightboxPhotos.length) %
    currentLightboxPhotos.length;
  renderLightboxSlide();
}

function closeLightbox({ restoreFocus = true } = {}) {
  if (!mediaLightbox) return;
  const wasOpen = !mediaLightbox.hidden;
  mediaLightbox.hidden = true;
  if (lightboxImg) lightboxImg.src = "";
  currentLightboxPhotos = [];

  if (wasOpen && restoreFocus && lightboxReturnFocus?.isConnected) {
    lightboxReturnFocus.focus({ preventScroll: true });
  }
  lightboxReturnFocus = null;
}

lightboxPrevBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  stepLightbox(-1);
});

lightboxNextBtn?.addEventListener("click", (e) => {
  e.stopPropagation();
  stepLightbox(1);
});

// Touch swipe navigation inside Photo Lightbox
let lbTouchStartX = 0;
let lbTouchStartY = 0;
mediaLightbox?.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length !== 1) return;
    lbTouchStartX = e.touches[0].clientX;
    lbTouchStartY = e.touches[0].clientY;
  },
  { passive: true }
);
mediaLightbox?.addEventListener(
  "touchend",
  (e) => {
    if (!e.changedTouches.length) return;
    const dx = e.changedTouches[0].clientX - lbTouchStartX;
    const dy = e.changedTouches[0].clientY - lbTouchStartY;
    if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
      stepLightbox(dx < 0 ? 1 : -1);
    }
  },
  { passive: true }
);

function cycleDrawerProject(delta) {
  if (!currentDrawerProjectId) return;
  const pool = PROJECTS.some((p) => p.id === currentDrawerProjectId)
    ? PROJECTS
    : ALL_LOOKUP_PROJECTS;
  const idx = pool.findIndex((p) => p.id === currentDrawerProjectId);
  if (idx === -1) return;
  const nextProject = pool[(idx + delta + pool.length) % pool.length];
  openProjectDrawer(nextProject.id, true, false);
}

drawerPrevBtn?.addEventListener("click", () => cycleDrawerProject(-1));
drawerNextBtn?.addEventListener("click", () => cycleDrawerProject(1));

function openProjectDrawer(projectId, updateHash = true, saveFocus = true) {
  const project = ALL_LOOKUP_PROJECTS.find((p) => p.id === projectId);
  if (!project || !projectDrawer) return;

  projectDrawer.querySelectorAll("video").forEach((v) => v.pause());
  clearBentoAutoTimer();

  if (saveFocus && projectDrawer.hidden) {
    lastFocusedElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
  }
  currentDrawerProjectId = project.id;

  drawerKicker.textContent = project.aiPill
    ? `${project.badge} · ${project.aiPill} · ${project.year}`
    : `${project.badge} · ${project.year}`;
  drawerTitle.textContent = project.title;

  const hasVideo = Boolean(project.mediaGallery?.video);

  const drawerPreviewMarkup = hasVideo
    ? `
      <div class="drawer-video-wrap">
        <video controls playsinline preload="metadata" poster="${project.mediaGallery.video.poster}">
          <source src="${project.mediaGallery.video.src}" type="video/mp4" />
        </video>
        <div class="drawer-video-caption">${project.mediaGallery.video.caption}</div>
      </div>
    `
    : project.preview?.drawerIframe
      ? `<div class="project-preview project-preview--iframe"><iframe src="${project.preview.drawerIframe}" title="${escapeAttr(project.preview.alt)}" loading="lazy" tabindex="-1"></iframe></div>`
      : project.preview?.type === "image"
        ? `<div class="drawer-preview"><img src="${project.preview.src}" alt="${escapeAttr(project.preview.alt)}" /></div>`
        : "";

  const galleryPhotosMarkup = project.mediaGallery?.photos?.length
    ? `
      <div>
        <div class="drawer-label">Event, Award &amp; Prototype Gallery (Click to Enlarge)</div>
        <div class="drawer-photo-grid">
          ${project.mediaGallery.photos
            .map(
              (p, idx) => `
                <button type="button" class="drawer-photo-btn" data-lightbox-idx="${idx}">
                  <img src="${p.src}" alt="${escapeAttr(p.label)}" loading="lazy" />
                  <span>${p.label}</span>
                </button>
              `
            )
            .join("")}
        </div>
      </div>
    `
    : "";

  const pool = PROJECTS.some((p) => p.id === project.id) ? PROJECTS : ALL_LOOKUP_PROJECTS;
  const pIdx = pool.findIndex((p) => p.id === project.id);
  const prevProj = pool[(pIdx - 1 + pool.length) % pool.length];
  const nextProj = pool[(pIdx + 1) % pool.length];

  drawerBody.innerHTML = `
    ${drawerPreviewMarkup}

    <div class="drawer-role-box">
      <strong>My Role &amp; Ownership</strong>
      <span>${project.role}</span>
    </div>

    <p class="project-summary">${project.summary}</p>

    ${galleryPhotosMarkup}

    <div class="drawer-metrics">
      ${project.metrics
        .map(
          (m) => `
            <div class="drawer-metric-box">
              <span>${m.label}</span>
              <strong>${m.value}</strong>
            </div>
          `
        )
        .join("")}
    </div>

    <div>
      <div class="drawer-label">System Flow</div>
      <div class="arch-flow">${project.architecture}</div>
    </div>

    <div>
      <div class="drawer-label">What I Built &amp; Key Highlights</div>
      <ul class="drawer-list">
        ${project.highlights.map((h) => `<li>${h}</li>`).join("")}
      </ul>
    </div>

    <div class="project-stack">
      ${project.stack.map((tech) => `<span>${tech}</span>`).join("")}
    </div>

    <div class="drawer-actions">
      ${project.links
        .map(
          (link) => `
            <a href="${link.url}" target="_blank" rel="noopener noreferrer" class="btn ${link.primary ? "btn-primary" : "btn-outline"}">
              ${link.label}
            </a>
          `
        )
        .join("")}
    </div>

    <div class="drawer-cycle-footer">
      <button type="button" class="text-link text-link-muted" data-drawer-goto="${escapeAttr(prevProj.id)}">← ${prevProj.title}</button>
      <button type="button" class="text-link" data-drawer-goto="${escapeAttr(nextProj.id)}">${nextProj.title} →</button>
    </div>
  `;

  projectDrawer.hidden = false;
  projectDrawer.querySelector(".drawer-panel")?.scrollTo({ top: 0 });
  document.body.style.overflow = "hidden";
  lenisInstance?.stop();

  if (updateHash) {
    try {
      history.replaceState(
        safeHistoryState(),
        "",
        `${window.location.pathname}${window.location.search}#project=${encodeURIComponent(project.id)}`
      );
    } catch {}
  }

  if (saveFocus) {
    drawerCloseBtn?.focus({ preventScroll: true });
  }
}

function closeOverlays({ restoreFocus = true, updateHistory = true } = {}) {
  const wasOpen = Boolean(projectDrawer && !projectDrawer.hidden);

  projectDrawer?.querySelectorAll("video").forEach((v) => v.pause());
  if (projectDrawer) projectDrawer.hidden = true;
  currentDrawerProjectId = null;

  closeLightbox({ restoreFocus: false });

  document.body.style.overflow = "";
  lenisInstance?.start();

  if (updateHistory && window.location.hash.startsWith("#project=")) {
    try {
      history.replaceState(
        safeHistoryState(),
        "",
        window.location.pathname + window.location.search
      );
    } catch {}
  }

  if (wasOpen && restoreFocus && lastFocusedElement?.isConnected) {
    lastFocusedElement.focus({ preventScroll: true });
  }
  if (wasOpen || !restoreFocus) {
    lastFocusedElement = null;
  }

  if (wasOpen && currentPageId === "work" && !shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
    scheduleBentoAutoAdvance(BENTO_DWELL_MS);
  }
}

function syncFromLocationHash() {
  if (window.location.hash.startsWith("#project=")) {
    const targetId = decodeURIComponent(window.location.hash.replace("#project=", ""));
    if (currentDrawerProjectId !== targetId || projectDrawer?.hidden) {
      openProjectDrawer(targetId, false);
    }
  } else if (projectDrawer && !projectDrawer.hidden) {
    closeOverlays({ restoreFocus: true, updateHistory: false });
  }
}

window.addEventListener("hashchange", () => {
  if (checkLegacyHashRedirect()) return;
  syncFromLocationHash();
});

/* ==========================================================================
   10. Global Once-Bound Delegations (Router, Overlays, Utilities, Spotlight, Keys)
   ========================================================================== */

// Cursor-tracked specular glass spotlight
document.addEventListener(
  "pointermove",
  (e) => {
    if (e.pointerType === "touch") return;
    const target =
      e.target instanceof Element
        ? e.target.closest(".project-card, .glass-spotlight")
        : null;
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--mx", `${(e.clientX - rect.left).toFixed(1)}px`);
    target.style.setProperty("--my", `${(e.clientY - rect.top).toFixed(1)}px`);
  },
  { passive: true }
);

// Unified document click delegation (works cleanly across all <main> swaps)
document.addEventListener("click", async (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  // 1. Copy Email utility
  const copyBtn = target.closest("[data-copy-email]");
  if (copyBtn) {
    if (!copyBtn.dataset.originalLabel) {
      copyBtn.dataset.originalLabel = copyBtn.textContent || "Copy Email";
    }
    const originalText = copyBtn.dataset.originalLabel;
    try {
      await navigator.clipboard.writeText(EMAIL);
      copyBtn.textContent = "✓ Copied";
      showToast(`Copied ${EMAIL}`);
      setTimeout(() => {
        if (copyBtn.isConnected) copyBtn.textContent = originalText;
      }, 1800);
    } catch {
      showToast(EMAIL);
    }
    return;
  }

  // 2. Smart Email (mobile mailto: vs desktop Gmail compose + clipboard copy)
  const sendEmailLink = target.closest("[data-send-email]");
  if (sendEmailLink) {
    const isMobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
    if (isMobile) {
      e.preventDefault();
      window.location.href = `mailto:${EMAIL}`;
      return;
    }
    try {
      await navigator.clipboard.writeText(EMAIL);
      showToast(`Opening Gmail · Copied ${EMAIL}`);
    } catch {
      showToast(`Opening Gmail (${EMAIL})`);
    }
    return;
  }

  // 3. Dedicated 1-Page A4 Resume print button
  if (target.closest("#print-resume-btn")) {
    window.print();
    return;
  }

  // 4. Overlay internal actions
  const drawerGoto = target.closest("[data-drawer-goto]");
  if (drawerGoto) {
    openProjectDrawer(drawerGoto.getAttribute("data-drawer-goto"), true, false);
    return;
  }

  const lightboxTrigger = target.closest("[data-lightbox-idx]");
  if (lightboxTrigger && currentDrawerProjectId) {
    const proj = ALL_LOOKUP_PROJECTS.find((p) => p.id === currentDrawerProjectId);
    if (proj?.mediaGallery?.photos?.length) {
      openLightbox(
        proj.mediaGallery.photos,
        Number(lightboxTrigger.getAttribute("data-lightbox-idx") || 0)
      );
    }
    return;
  }

  if (target.closest("[data-close-lightbox]") || target === mediaLightbox) {
    closeLightbox();
    return;
  }

  if (target.closest("[data-close-overlay]") || target === projectDrawer) {
    closeOverlays();
    return;
  }

  // 5. Link handling & Seamless Swap Router eligibility filter
  const anchor = target.closest("a[href]");
  if (anchor) {
    if (
      e.defaultPrevented ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }

    const rawHref = anchor.getAttribute("href") || "";
    if (
      !rawHref ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:") ||
      rawHref.startsWith("javascript:") ||
      anchor.hasAttribute("download") ||
      anchor.hasAttribute("data-no-router") ||
      (anchor.target && anchor.target !== "_self")
    ) {
      return;
    }

    // Local hash-only link (e.g., skip-link #main-content or legacy hash or section anchor)
    if (rawHref.startsWith("#")) {
      if (rawHref === "#main-content") {
        e.preventDefault();
        mainEl?.focus({ preventScroll: false });
        return;
      }
      if (currentPageId === "home" && LEGACY_HASH_REDIRECTS[rawHref.toLowerCase()]) {
        e.preventDefault();
        navigateTo(LEGACY_HASH_REDIRECTS[rawHref.toLowerCase()]);
        return;
      }
      if (rawHref.toLowerCase() === "#resume" && currentPageId !== "resume") {
        e.preventDefault();
        navigateTo("./resume.html");
        return;
      }
      if (!rawHref.startsWith("#project=") && scrollToHashTarget(rawHref)) {
        e.preventDefault();
        try {
          history.pushState(safeHistoryState(), "", rawHref);
        } catch {}
      }
      return;
    }

    if (window.location.protocol === "file:") return;

    let targetUrl;
    try {
      targetUrl = new URL(anchor.href, window.location.href);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname.startsWith("/assets/")) return;

    const targetPageId = getPageIdForPathname(targetUrl.pathname);
    if (!targetPageId) return;

    // Skip router on same-pathname + same-search + hash-only links
    if (
      normalizePathname(targetUrl.pathname) === normalizePathname(window.location.pathname) &&
      targetUrl.search === window.location.search &&
      targetUrl.hash
    ) {
      if (currentPageId === "home" && LEGACY_HASH_REDIRECTS[targetUrl.hash.toLowerCase()]) {
        e.preventDefault();
        navigateTo(LEGACY_HASH_REDIRECTS[targetUrl.hash.toLowerCase()]);
      }
      return;
    }

    e.preventDefault();
    navigateTo(targetUrl.href);
    return;
  }

  // 6. Project Card / Hackathon Ledger Row opening the Project Drawer
  const projectTrigger = target.closest("[data-open-project]");
  if (projectTrigger) {
    if (performance.now() < suppressCardClickUntil) return;
    openProjectDrawer(projectTrigger.getAttribute("data-open-project"));
  }
});

// Unified keyboard navigation, overlay focus trap & theme shortcut
document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") {
    if (mediaLightbox && !mediaLightbox.hidden) {
      handleDialogFocusTrap(e, mediaLightbox);
      return;
    }
    if (projectDrawer && !projectDrawer.hidden) {
      handleDialogFocusTrap(e, projectDrawer);
      return;
    }
  }

  if (e.key === "Escape") {
    if (mediaLightbox && !mediaLightbox.hidden) {
      closeLightbox();
    } else if (projectDrawer && !projectDrawer.hidden) {
      closeOverlays();
    }
    return;
  }

  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
    const delta = e.key === "ArrowLeft" ? -1 : 1;
    if (mediaLightbox && !mediaLightbox.hidden) {
      e.preventDefault();
      stepLightbox(delta);
      return;
    }
    if (projectDrawer && !projectDrawer.hidden) {
      e.preventDefault();
      cycleDrawerProject(delta);
      return;
    }
    if (
      currentPageId === "work" &&
      bentoSlideCount > 1 &&
      bentoViewportEl &&
      bentoViewportEl.isConnected &&
      (bentoHovered || document.activeElement?.closest("#work"))
    ) {
      e.preventDefault();
      goToSlide(bentoActiveIndex + delta, { manual: true });
      return;
    }
  }

  if (
    (e.key === "Enter" || e.key === " ") &&
    document.activeElement instanceof HTMLElement &&
    document.activeElement.hasAttribute("data-open-project") &&
    document.activeElement.tagName !== "BUTTON" &&
    document.activeElement.tagName !== "A"
  ) {
    e.preventDefault();
    openProjectDrawer(document.activeElement.getAttribute("data-open-project"));
    return;
  }

  if (
    e.key.toLowerCase() === "t" &&
    !e.metaKey &&
    !e.ctrlKey &&
    !e.altKey &&
    !(e.target instanceof HTMLInputElement) &&
    !(e.target instanceof HTMLTextAreaElement) &&
    !(e.target instanceof HTMLSelectElement) &&
    !(e.target instanceof HTMLElement && e.target.isContentEditable)
  ) {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
    showToast(next === "dark" ? "Dark mode" : "Light mode");
  }
});

// React cleanly if OS reduced-motion preference changes dynamically
reducedMotionQuery.addEventListener?.("change", () => {
  syncBgMotionButton();
  if (prefersReducedMotion()) {
    destroyLenis();
    clearBentoAutoTimer();
    resetDockMagnification();
  } else {
    initLenis();
    if (currentPageId === "work" && !shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
      scheduleBentoAutoAdvance(BENTO_DWELL_MS);
    }
  }
});

/* ==========================================================================
   11. Boot Sequence
   ========================================================================== */

function boot() {
  // Ensure history.state starts as a non-null structured object
  if (!history.state || typeof history.state !== "object") {
    try {
      history.replaceState(
        { pageId: currentPageId, scrollY: window.scrollY },
        "",
        window.location.href
      );
    } catch {}
  }

  // Capture pristine initial <main> HTML into cache before hydrating dynamic widgets
  seedInitialPageCache();

  initBgMotionControl();
  initLenis();
  initAppleDock();
  setActiveDockRoute(currentPageId, { instant: true });

  // Handle legacy single-page hash redirects cleanly on initial load
  if (checkLegacyHashRedirect({ instant: true })) {
    return;
  }

  mountPage(currentPageId, new URL(window.location.href));
  syncFromLocationHash();

  if (window.location.hash && !window.location.hash.startsWith("#project=")) {
    requestAnimationFrame(() => scrollToHashTarget(window.location.hash, { instant: true }));
  }
}

boot();
