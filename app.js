/* ==========================================================================
   Arpit Kumar Gupta — Multi-Page Portfolio Router, Floating Dock Pill,
   3D Angled Center-Snap Bento Showcase, Sticky-Note Pinboard & Grid Modal,
   Live GitHub & LeetCode Activity Heatmaps, and Persistent Overlays
   ========================================================================== */

const EMAIL = "arpitkumar81008@gmail.com";

const PROJECTS = [
  {
    id: "meridian-proxy",
    title: "Meridian × Proxy",
    category: "web",
    bentoSize: "wide",
    badge: "1st Place · Unprompted",
    warmBadge: true,
    year: "2026",
    role: "Meridian Burnout Concept & HTML Interface",
    summary:
      "Burnout tracker (Meridian) paired with async meeting summaries (Proxy) for global teams.",
    preview: {
      type: "image",
      src: "./assets/meridian-preview.png",
      drawerIframe: "./assets/meridian-demo/dashboard.html",
      alt: "Meridian Timezone Equity & Burnout Tracker Dashboard",
    },
    leadMetric: "1st Place · Unprompted Hackathon · IEEE GUSB TEMS",
    stack: ["HTML", "CSS", "Tailwind CSS", "JavaScript", "Python", "Antigravity", "Git & GitHub"],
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
      { label: "Module", value: "Meridian Tracker" },
      { label: "Stack", value: "HTML · JS · Python" },
    ],
    archSteps: [
      { title: "Team Calendar Logs", sub: "Timezone & off-hours load", kind: "input" },
      { title: "Meridian Burnout Engine", sub: "Flags overtime & late meetings", kind: "core" },
      {
        branch: [
          { title: "Fair Slot Rotation", sub: "Balances team hours" },
          { title: "Proxy Attendance", sub: "Captures async notes" },
        ],
      },
      { title: "Action & Equity Brief", sub: "Daily decision summary", kind: "output" },
    ],
    highlights: [
      "Flags per-teammate off-hours meeting load and rotates schedules fairly.",
      "Multi-screen dashboard built in HTML, Tailwind CSS, and JavaScript.",
      "1st Place at the Unprompted Hackathon (IEEE GUSB TEMS).",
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
          caption: "Unprompted Hackathon main stage (IEEE GUSB TEMS).",
        },
      ],
    },
  },
  {
    id: "vanshvriksha",
    title: "VanshVriksha (वंश वृक्ष)",
    category: "web",
    bentoSize: "wide",
    badge: "Live App",
    warmBadge: false,
    year: "2026",
    role: "Product Direction, Kinship UX & Deployment",
    summary:
      "Bilingual (EN / हिन्दी) family tree app with Indian kinship resolution and private Firebase sync.",
    preview: {
      type: "image",
      src: "./assets/vanshvriksha.jpg",
      alt: "VanshVriksha Bilingual Family Tree Platform",
    },
    leadMetric: "Live Web App · EN ↔ हिन्दी · Firebase Cloud",
    stack: ["HTML", "React", "Vite", "Firebase", "JavaScript", "CSS", "Web Hosting", "Antigravity", "Git & GitHub"],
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
      { label: "Status", value: "Live" },
      { label: "Language", value: "EN ↔ हिन्दी" },
      { label: "Sync", value: "Firebase Cloud" },
    ],
    archSteps: [
      { title: "Family Graph Data", sub: "Members & parent-spouse links", kind: "input" },
      { title: "Indian Kinship Solver", sub: "Tauji, Chacha, Bua, Mama, Mausi", kind: "core" },
      { title: "Bilingual Tree Layout", sub: "EN ↔ हिन्दी non-overlapping graph", kind: "core" },
      { title: "Firebase Sync & Export", sub: "Private cloud share & posters", kind: "output" },
    ],
    highlights: [
      "Resolves Indian kinship terms across multi-generational graphs.",
      "Built with React, Vite, and Firebase with English ↔ हिन्दी UI.",
      "Private cloud sync, Hindi transliteration, and poster exports.",
    ],
  },
  {
    id: "campus-water-conservation",
    title: "Campus Water Leak Portal",
    category: "web",
    bentoSize: "compact",
    badge: "1st Place · Problem Protocol",
    warmBadge: true,
    year: "2026",
    role: "Leak Reporting Web App & Maps Pinning",
    summary:
      "Campus water leak portal with photo capture, Google Maps location pinning, and crew dispatch.",
    preview: {
      type: "image",
      src: "./assets/campus-water-preview.png",
      alt: "Campus Water Leak Photo Upload & Google Maps API Dispatch Portal",
    },
    leadMetric: "1st Place · The Problem Protocol Hackathon",
    stack: ["HTML", "CSS", "JavaScript", "Google Maps API", "Antigravity", "Git & GitHub"],
    links: [
      {
        label: "GitHub Profile",
        url: "https://github.com/arpitkumar81008-cmd",
        primary: true,
      },
    ],
    metrics: [
      { label: "Result", value: "1st Place" },
      { label: "Maps", value: "Google Maps API" },
      { label: "Routing", value: "Repair Crew" },
    ],
    archSteps: [
      { title: "Leak Photo Capture", sub: "Mobile browser upload", kind: "input" },
      { title: "Google Maps Pinning", sub: "Exact building coordinates", kind: "core" },
      { title: "Ticket Payload", sub: "Photo + pinned location", kind: "core" },
      { title: "Repair Crew Dispatch", sub: "Direct maintenance routing", kind: "output" },
    ],
    highlights: [
      "Browser upload flow for reporting active campus water leaks.",
      "Google Maps API pinning attaches exact coordinates to every ticket.",
      "1st Place at The Problem Protocol Hackathon (IEEE Student Branch).",
    ],
    mediaGallery: {
      photos: [
        {
          src: "./assets/problem-protocol-award.jpg",
          label: "1st Place Award Ceremony",
          caption: "Arpit receiving the 1st Place Certificate from faculty judges at The Problem Protocol Hackathon (IEEE Student Branch).",
        },
        {
          src: "./assets/problem-protocol-stage.jpg",
          label: "The Problem Protocol",
          caption: "The Problem Protocol Hackathon (IEEE Student Branch & WIE).",
        },
      ],
    },
  },
  {
    id: "sih-voice-assistant",
    title: "ESP32-S3 Voice Assistant",
    category: "hardware",
    bentoSize: "wide",
    badge: "6th Place · SIH 2026",
    warmBadge: false,
    year: "2026",
    role: "Hardware Soldering, ESP32-S3 Flashing & Jury Pitch",
    summary:
      "ESP32-S3 + INMP441 voice assistant hardware rig with ~1.5s response latency (SIH 2026).",
    preview: {
      type: "image",
      src: "./assets/sih-voice-assistant.png",
      alt: "ESP32-S3 and INMP441 hardware schematic",
    },
    leadMetric: "6th Place · SIH 2026 Internal · ~1.5s Demo",
    stack: [
      "C",
      "C++",
      "ESP32-S3",
      "INMP441 I2S",
      "Hardware Soldering",
      "Python",
      "FastAPI",
      "Faster-Whisper",
      "Silero VAD",
      "Antigravity",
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
      { label: "Focus", value: "Hardware & Pitch" },
      { label: "Latency", value: "~1.5s Demo" },
      { label: "SIH 2026", value: "6th Place" },
    ],
    archSteps: [
      { title: "INMP441 MEMS Mic", sub: "Soldered 6-pin I2S audio", kind: "input" },
      { title: "ESP32-S3-N16R8", sub: "Flashed C/C++ stream firmware", kind: "core" },
      { title: "FastAPI + Whisper VAD", sub: "Silero VAD & speech-to-text", kind: "core" },
      { title: "Wake-Word Response", sub: "~1.5s live hardware trigger", kind: "output" },
    ],
    highlights: [
      "Soldered 6-pin INMP441 I2S headers and wired the ESP32-S3 breadboard.",
      "Compiled and flashed C/C++ capture firmware onto the ESP32-S3-N16R8.",
      "Delivered the live ~1.5s jury demo at SIH 2026 Internal (6th Place).",
    ],
    mediaGallery: {
      video: {
        src: "./assets/sih-demo.mp4",
        poster: "./assets/sih-jury-pitch.jpg",
        caption: "Live bench demo: wake-word LED trigger and low-latency (~1.5s) voice detection on the ESP32-S3 + INMP441 rig.",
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
    warmBadge: false,
    year: "2026",
    role: "Robotics Build · Techfest IIT Bombay Zonals (SAU Delhi)",
    summary:
      "Autonomous 3D-printed line follower using a 5-channel IR array, Arduino Nano, and L298N driver.",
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
      { label: "Event", value: "Techfest IITB" },
      { label: "Category", value: "Mesmerize" },
      { label: "Venue", value: "SAU, Delhi" },
    ],
    archSteps: [
      { title: "5-Channel IR Array", sub: "Track contrast sensing", kind: "input" },
      { title: "Arduino Nano (C/C++)", sub: "Threshold & turn control", kind: "core" },
      { title: "L298N Motor Driver", sub: "3× 18650 Li-ion power rail", kind: "core" },
      { title: "Differential Chassis", sub: "Dual DC motor steering", kind: "output" },
    ],
    highlights: [
      "Built for Mesmerize at Techfest IIT Bombay Zonals (SAU, Delhi).",
      "3D-printed chassis with 5-sensor IR bar, Arduino Nano, and L298N.",
      "Calibrated IR thresholds and debugged power rails on site.",
    ],
    mediaGallery: {
      photos: [
        {
          src: "./assets/techfest-team-bot.jpg",
          label: "Team with Line Follower",
          caption: "Arpit and teammates holding the Mesmerize line follower robot at Techfest IIT Bombay Zonals (South Asian University, Delhi).",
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
    badge: "Solo Sprint · TechnoJam",
    warmBadge: false,
    year: "2026",
    role: "Solo ~1-Hour Sprint · TechnoJam Club",
    summary:
      "Automated Python research pipeline chaining web extraction, Gemini synthesis, and MD/JSON export.",
    preview: {
      type: "image",
      src: "./assets/researchmesh.png",
      alt: "ResearchMesh web application interface",
    },
    leadMetric: "Solo ~1-Hr Sprint · MD & JSON Exports",
    stack: ["Python", "Google Gemini", "TinyFish SDK", "Pydantic", "Streamlit", "Antigravity", "Git & GitHub"],
    links: [
      {
        label: "GitHub Repository",
        url: "https://github.com/arpitkumar81008-cmd/ResearchMesh",
        primary: true,
      },
    ],
    metrics: [
      { label: "Sprint", value: "Solo (~1 Hr)" },
      { label: "Pipeline", value: "4-Stage Agent" },
      { label: "Export", value: "JSON & MD" },
    ],
    archSteps: [
      { title: "Research Prompt", sub: "Topic query & scope", kind: "input" },
      { title: "TinyFish Extraction", sub: "Web search & page scrape", kind: "core" },
      { title: "Gemini + Pydantic", sub: "Schema-validated synthesis", kind: "core" },
      { title: "Streamlit Report", sub: "Markdown & JSON export", kind: "output" },
    ],
    highlights: [
      "Shipped solo in a ~1-hour online sprint with TechnoJam Club.",
      "Chains web extraction, Gemini fallback synthesis, and Pydantic schemas.",
      "One-click Markdown and JSON exports in Streamlit.",
    ],
  },
];

/* Core Java repository shown when filtering by ?skill=Java */
const SUPPLEMENTAL_SKILL_PROJECTS = [
  {
    id: "java-dsa-suite",
    title: "Java Algorithms & OOP Suite",
    category: "cs",
    bentoSize: "wide",
    badge: "40+ Programs · Java",
    warmBadge: false,
    year: "2025 — 2026",
    role: "Java OOP, Matrices, Recursion & Algorithms",
    summary:
      "40+ standalone Java programs covering 2D matrices, recursion, strings, sorting, and OOP.",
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
      { label: "Programs", value: "40+" },
      { label: "Language", value: "Java" },
      { label: "Scope", value: "ISC → B.Tech" },
    ],
    archSteps: [
      { title: "Problem Spec", sub: "Inputs & edge cases", kind: "input" },
      { title: "Java OOP Design", sub: "Modular classes & methods", kind: "core" },
      { title: "Core Algorithm", sub: "Matrix, string & recursion", kind: "core" },
      { title: "CLI / Swing Suite", sub: "Verified test runs", kind: "output" },
    ],
    highlights: [
      "40+ handwritten Java programs across matrices, recursion, and OOP.",
      "Core CS foundation from CISCE/ISC through B.Tech CSE.",
    ],
  },
];

const ALL_LOOKUP_PROJECTS = [...PROJECTS, ...SUPPLEMENTAL_SKILL_PROJECTS];

/* Strictly ONLY Arpit's 4 real hackathons & competitions */
const HACKATHONS = [
  {
    id: "meridian-proxy",
    rank: "1st Place",
    secondary: false,
    title: "Meridian × Proxy",
    event: "Unprompted Hackathon · IEEE GUSB TEMS · 2026",
    role: "Meridian Burnout Module & Pitch",
    summary:
      "Built the Meridian dashboard tracking overtime and late-night meeting load alongside Proxy async meeting summaries.",
    demoUrl: "./assets/meridian-demo/dashboard.html",
    demoLabel: "Burnout Dashboard Demo ↗",
    proofs: [
      { src: "./assets/unprompted-team.jpg", alt: "Arpit and team at Unprompted Hackathon", label: "Team at Venue" },
      { src: "./assets/unprompted-stage.jpg", alt: "Unprompted Hackathon main screen", label: "Unprompted" },
    ],
  },
  {
    id: "campus-water-conservation",
    rank: "1st Place",
    secondary: false,
    title: "Campus Water Leak Portal",
    event: "The Problem Protocol · IEEE Student Branch · 2026",
    role: "Reporting Web App & Maps Flow",
    summary:
      "Web portal for uploading campus water leak photos pinned with Google Maps API coordinates for maintenance dispatch.",
    demoUrl: "https://github.com/arpitkumar81008-cmd",
    demoLabel: "GitHub ↗",
    proofs: [
      { src: "./assets/problem-protocol-award.jpg", alt: "1st Place certificate at The Problem Protocol", label: "1st Place Award" },
      { src: "./assets/problem-protocol-stage.jpg", alt: "The Problem Protocol stage screen", label: "Event Stage" },
    ],
  },
  {
    id: "sih-voice-assistant",
    rank: "6th Place",
    secondary: true,
    title: "ESP32-S3 Voice Assistant",
    event: "Smart India Hackathon (SIH) 2026 · Internal Round",
    role: "Hardware Soldering, Flashing & Live Pitch",
    summary:
      "Soldered the ESP32-S3 + INMP441 I2S microphone rig, flashed compiled C/C++ firmware, and ran the live ~1.5s latency jury demo.",
    demoUrl: "./assets/sih-voice-assistant.png",
    demoLabel: "EDA Schematic ↗",
    proofs: [
      { src: "./assets/sih-jury-pitch.jpg", alt: "Presenting prototype to SIH 2026 jury", label: "Jury Pitch" },
      { src: "./assets/sih-esp32-bench.jpg", alt: "Soldered ESP32-S3-N16R8 on breadboard", label: "ESP32-S3" },
      { src: "./assets/sih-inmp441-mic.jpg", alt: "Soldered INMP441 I2S MEMS microphone", label: "INMP441 Mic" },
    ],
  },
  {
    id: "techfest-mesmerize",
    rank: "Zonals",
    secondary: true,
    title: "Mesmerize — Autonomous Line Follower",
    event: "Techfest IIT Bombay Zonals · South Asian University, Delhi · 2026",
    role: "Hardware Assembly & Track Debugging",
    summary:
      "Assembled and calibrated a 3D-printed line follower using a 5-channel IR sensor array, Arduino Nano, and L298N motor driver.",
    demoUrl: "",
    demoLabel: "",
    proofs: [
      { src: "./assets/techfest-team-bot.jpg", alt: "Team with Mesmerize line follower robot", label: "Team & Bot" },
      { src: "./assets/techfest-bot-top.jpg", alt: "Top-down robot hardware layout", label: "Hardware Rig" },
      { src: "./assets/techfest-bot-front.jpg", alt: "Front 5-channel IR sensor array", label: "5-Ch IR Array" },
      { src: "./assets/techfest-team-bench.jpg", alt: "SAU Delhi workbench debugging", label: "SAU Workbench" },
    ],
  },
];

const SKILL_GROUPS = [
  {
    title: "Languages",
    skills: ["C", "C++", "Java", "HTML"],
  },
  {
    title: "Hardware & Tools",
    skills: ["ESP32-S3", "Arduino Nano", "INMP441 I2S", "Hardware Soldering", "Antigravity", "Git & GitHub"],
  },
  {
    title: "Cloud & Web",
    skills: [
      "Google Cloud",
      "Cloud Security (IAM)",
      "Web Hosting",
      "Microservices",
      "CSS",
      "Tailwind CSS",
      "JavaScript",
      "React",
      "Vite",
      "Firebase",
      "Google Maps API",
    ],
  },
  {
    title: "Python & ML Tooling",
    skills: ["Python", "FastAPI", "Google Gemini", "Faster-Whisper", "Silero VAD", "Pydantic", "TinyFish SDK", "Streamlit"],
  },
];

/* ==========================================================================
   1. Persistent Shell References, Utilities & Preference Queries
   ========================================================================== */

const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
const desktopDockQuery = window.matchMedia("(min-width: 768px)");
const mobileBentoQuery = window.matchMedia("(max-width: 640px)");

function prefersReducedMotion() {
  return reducedMotionQuery.matches;
}

function escapeAttr(value) {
  return String(value ?? "")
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

const dockTrack = document.querySelector(".dock-track");
const dockPill = document.querySelector(".dock-active-pill");
const dockItems = Array.from(document.querySelectorAll(".dock-track .dock-item"));
const dockResumeBtn = document.querySelector(".dock-resume-btn");
const dockMenuBtn = document.getElementById("dock-menu-btn");
const dockMobileDrawer = document.getElementById("dock-mobile-drawer");
const dockMobileLinks = Array.from(document.querySelectorAll(".dock-mobile-link"));

const hackathonsGridModal = document.getElementById("hackathons-grid-modal");
const hackathonsGridList = document.getElementById("hackathons-grid-list");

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

let toastTimerId = null;

function showToast(message) {
  if (!toastEl) return;
  toastEl.textContent = message;
  toastEl.hidden = false;
  if (toastTimerId) clearTimeout(toastTimerId);
  toastTimerId = setTimeout(() => {
    toastEl.hidden = true;
    toastTimerId = null;
  }, 2400);
}

/* ==========================================================================
   2. Theme & Orthogonal Background Motion Controls
   ========================================================================== */

function getCurrentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  const isDark = theme === "dark";
  if (isDark) {
    document.documentElement.setAttribute("data-theme", "dark");
    if (metaThemeColor) metaThemeColor.setAttribute("content", "#161614");
  } else {
    document.documentElement.removeAttribute("data-theme");
    if (metaThemeColor) metaThemeColor.setAttribute("content", "#dce5df");
  }
  themeToggleBtn?.setAttribute("aria-pressed", String(isDark));
  try {
    localStorage.setItem("arpit-theme", theme);
  } catch {}
}

{
  const initialDark = getCurrentTheme() === "dark";
  if (metaThemeColor) {
    metaThemeColor.setAttribute("content", initialDark ? "#161614" : "#dce5df");
  }
  themeToggleBtn?.setAttribute("aria-pressed", String(initialDark));
}

themeToggleBtn?.addEventListener("click", () => {
  const next = getCurrentTheme() === "dark" ? "light" : "dark";
  applyTheme(next);
  showToast(next === "dark" ? "Dark mode" : "Light mode");
});

const BG_MOTION_STORAGE_KEY = "arpit-bg-motion-v2";

function readStoredBgMotion() {
  try {
    const val = localStorage.getItem(BG_MOTION_STORAGE_KEY);
    return val === "paused" || val === "running" ? val : null;
  } catch {
    return null;
  }
}

function isBgMotionRunning() {
  return document.documentElement.getAttribute("data-bg-motion") !== "paused";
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
  document.documentElement.setAttribute(
    "data-bg-motion",
    stored === "paused" ? "paused" : "running"
  );
  syncBgMotionButton();

  toggleMotionBtn?.addEventListener("click", () => {
    const next = isBgMotionRunning() ? "paused" : "running";
    document.documentElement.setAttribute("data-bg-motion", next);
    try {
      localStorage.setItem(BG_MOTION_STORAGE_KEY, next);
    } catch {}
    syncBgMotionButton();
  });
}

/* ==========================================================================
   3. Lenis Smooth Scroll
   ========================================================================== */

let lenisInstance = null;
let lenisRafId = null;

function initLenis() {
  if (lenisInstance || typeof window.Lenis !== "function" || prefersReducedMotion()) {
    return;
  }

  lenisInstance = new window.Lenis({
    duration: 1.0,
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
   4. Floating Dock Pill Navigation, Hash Active State & Mobile Drawer
   ========================================================================== */

function resolveActiveNavKey(pageId, hash = "") {
  const h = (hash || "").toLowerCase();
  if (pageId === "resume") return "resume";
  if (pageId === "contact") return "contact";
  if (pageId === "work") return h === "#hackathons" ? "hackathons" : "work";
  if (pageId === "about") return h === "#education" ? "education" : "skills";
  return null;
}

let currentActiveDockKey = null;
let scrollSpyLockUntil = 0;

function updateDockPill({ instant = false } = {}) {
  if (!dockTrack || !dockPill) return;
  const activeItem = dockTrack.querySelector('.dock-item[aria-current="page"]');
  if (!activeItem || dockTrack.offsetWidth === 0) {
    dockPill.classList.add("is-hidden");
    return;
  }

  const x = activeItem.offsetLeft;
  const w = activeItem.offsetWidth;
  if (w <= 0) return;

  const wasHidden = dockPill.classList.contains("is-hidden") || parseFloat(dockPill.style.width || "0") <= 0;
  const shouldSnap = instant || !dockTrack.classList.contains("has-pill-ready");

  if (shouldSnap) {
    dockPill.style.transition = "none";
    dockPill.classList.remove("is-hidden");
    dockPill.style.width = `${w}px`;
    dockPill.style.transform = `translate3d(${x}px, 0, 0)`;
    void dockPill.offsetWidth;
    dockTrack.classList.add("has-pill-ready");
    dockPill.style.transition = "";
  } else if (wasHidden) {
    dockPill.style.transition = "none";
    dockPill.style.width = `${w}px`;
    dockPill.style.transform = `translate3d(${x}px, 0, 0)`;
    void dockPill.offsetWidth;
    dockPill.style.transition = "";
    dockPill.classList.remove("is-hidden");
  } else {
    dockPill.classList.remove("is-hidden");
    dockPill.style.width = `${w}px`;
    dockPill.style.transform = `translate3d(${x}px, 0, 0)`;
  }
}

function setActiveDockKey(activeKey, { instant = false } = {}) {
  if (activeKey === currentActiveDockKey && dockTrack?.classList.contains("has-pill-ready")) {
    return;
  }
  currentActiveDockKey = activeKey;

  dockItems.forEach((item) => {
    const isMatch = activeKey !== null && item.getAttribute("data-nav-key") === activeKey;
    item.classList.toggle("is-active", isMatch);
    if (isMatch) item.setAttribute("aria-current", "page");
    else item.removeAttribute("aria-current");
  });

  if (dockResumeBtn) {
    const isResume = activeKey === "resume";
    dockResumeBtn.classList.toggle("is-active", isResume);
    if (isResume) dockResumeBtn.setAttribute("aria-current", "page");
    else dockResumeBtn.removeAttribute("aria-current");
  }

  const mobileKey = currentPageId === "home" && activeKey === null ? "home" : activeKey;
  dockMobileLinks.forEach((link) => {
    const isMatch = mobileKey !== null && link.getAttribute("data-nav-key") === mobileKey;
    link.classList.toggle("is-active", isMatch);
    if (isMatch) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });

  updateDockPill({ instant });
}

function setActiveDockRoute(pageId, hash = "", { instant = false } = {}) {
  const activeKey = resolveActiveNavKey(pageId, hash);
  currentActiveDockKey = "__force__";
  setActiveDockKey(activeKey, { instant });
}

function syncScrollSpyDock() {
  if (performance.now() < scrollSpyLockUntil) return;
  if (isAnyOverlayOpen()) return;
  const nearBottom =
    window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48;

  if (currentPageId === "work") {
    const hackEl = document.getElementById("hackathons");
    if (!hackEl) return;
    const top = hackEl.getBoundingClientRect().top;
    const inHack = top <= window.innerHeight * 0.44 || nearBottom;
    setActiveDockKey(inHack ? "hackathons" : "work", { instant: false });
  } else if (currentPageId === "about") {
    const eduEl = document.getElementById("education");
    if (!eduEl) return;
    const top = eduEl.getBoundingClientRect().top;
    const inEdu = top <= window.innerHeight * 0.44 || nearBottom;
    setActiveDockKey(inEdu ? "education" : "skills", { instant: false });
  }
}

function setMobileDrawerOpen(open) {
  if (!dockMenuBtn || !dockMobileDrawer) return;
  dockMobileDrawer.hidden = !open;
  dockMenuBtn.setAttribute("aria-expanded", String(open));
  dockMenuBtn.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
}

function closeMobileDrawer() {
  setMobileDrawerOpen(false);
}

function initAppleDock() {
  updateDockPill({ instant: true });
  requestAnimationFrame(() => updateDockPill({ instant: true }));

  if (dockTrack && typeof ResizeObserver === "function") {
    const dockRo = new ResizeObserver(() => updateDockPill({ instant: true }));
    dockRo.observe(dockTrack);
  }

  window.addEventListener("resize", () => updateDockPill({ instant: true }), { passive: true });
  document.fonts?.ready?.then(() => updateDockPill({ instant: true }));

  dockMenuBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    const isOpen = dockMenuBtn.getAttribute("aria-expanded") === "true";
    setMobileDrawerOpen(!isOpen);
  });

  desktopDockQuery.addEventListener?.("change", (e) => {
    if (e.matches) closeMobileDrawer();
    updateDockPill({ instant: true });
  });

  document.addEventListener("click", (e) => {
    if (!dockMobileDrawer || dockMobileDrawer.hidden) return;
    if (e.target instanceof Element && !siteHeader?.contains(e.target)) {
      closeMobileDrawer();
    }
  });
}

/* ==========================================================================
   5. Route Normalization, Page State, Scroll Progress & Sticky-Note Tuck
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

let pageAbortController = null;
let revealObserver = null;
let projectsShowcase = null;
let activeFilterBar = null;
let activeFilterText = null;
let clearFilterBtn = null;
let skillsGrid = null;
let skillStatus = null;
let stickyNotes = [];
let stickyTuckRafId = null;

function updateStickyNoteTuckFrame() {
  stickyTuckRafId = null;
  if (!stickyNotes.length) return;
  for (let i = 0; i < stickyNotes.length; i++) {
    const note = stickyNotes[i];
    const next = stickyNotes[i + 1];
    if (!next) {
      note.style.setProperty("--note-tuck", "0");
      continue;
    }
    const r = note.getBoundingClientRect();
    const nr = next.getBoundingClientRect();
    const overlap = Math.max(0, r.bottom - nr.top);
    const ratio = Math.min(1, overlap / Math.max(120, r.height * 0.72));
    note.style.setProperty("--note-tuck", ratio.toFixed(3));
  }
}

function scheduleStickyNoteTuck() {
  if (!stickyNotes.length || stickyTuckRafId) return;
  stickyTuckRafId = requestAnimationFrame(updateStickyNoteTuckFrame);
}

function revealVisibleNodes() {
  if (!mainEl) return;
  const pending = mainEl.querySelectorAll(".reveal:not(.is-visible)");
  if (!pending.length) return;
  const cutoff = window.innerHeight + 24;
  pending.forEach((el) => {
    if (el.getBoundingClientRect().top <= cutoff) {
      el.classList.add("is-visible");
      revealObserver?.unobserve(el);
    }
  });
}

function onScroll() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollRatio = docHeight > 0 ? Math.min(1, scrollTop / docHeight) : 0;

  if (progressBar) progressBar.style.width = `${(scrollRatio * 100).toFixed(2)}%`;
  if (siteHeader) siteHeader.classList.toggle("is-scrolled", scrollTop > 18);
  if (backToTopBtn) backToTopBtn.classList.toggle("is-visible", scrollTop > 520);

  if (stickyNotes.length) {
    scheduleStickyNoteTuck();
  }
  syncScrollSpyDock();
  revealVisibleNodes();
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
        if (entry.isIntersecting || entry.boundingClientRect.top <= window.innerHeight + 24) {
          entry.target.classList.add("is-visible");
          revealObserver?.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.01, rootMargin: "0px 0px 24px 0px" }
  );

  nodes.forEach((el) => revealObserver.observe(el));
  revealVisibleNodes();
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

  scrollSpyLockUntil = performance.now() + 750;
  const headerH = siteHeader?.getBoundingClientRect?.().height || 68;
  const offset = -(Math.round(headerH) + 28);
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
   6. Live GitHub & LeetCode Stats + Inline 26-Week SVG Heatmaps
   ========================================================================== */

const LIVE_STATS_CACHE_KEY = "arpit-live-stats-v1";
const LIVE_STATS_TTL_MS = 15 * 60 * 1000;
const LIVE_FETCH_TIMEOUT_MS = 6000;

const GH_USER_URL = "https://api.github.com/users/arpitkumar81008-cmd";
const GH_CONTRIBS_URL = "https://github-contributions-api.jogruber.de/v4/arpitkumar81008-cmd?y=last";
const LC_ALFA_SOLVED_URL = "https://alfa-leetcode-api.onrender.com/ArpitKumarGupta/solved";
const LC_ALFA_CAL_URL = "https://alfa-leetcode-api.onrender.com/ArpitKumarGupta/calendar";
const LC_FAISAL_FALLBACK_URL = "https://leetcode-api-faisalshohag.vercel.app/ArpitKumarGupta";

function buildDeterministicCells(seedCount, activeDaysTarget, totalCountTarget) {
  const days = 182;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const cells = [];
  let remaining = totalCountTarget;
  let activeLeft = activeDaysTarget;

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(todayUtc - i * 86400000);
    const iso = d.toISOString().slice(0, 10);
    const h = ((i * 37 + seedCount * 13) % 97);
    let count = 0;
    if (activeLeft > 0 && (i <= activeLeft * 2 || h < activeDaysTarget * 0.9)) {
      if (i % 4 === 0 || i < 4 || h % 5 === 0) {
        count = i === 0 ? Math.min(3, remaining) : Math.max(1, (h % 4) + 1);
        count = Math.min(count, Math.max(1, remaining));
        remaining = Math.max(0, remaining - count);
        activeLeft -= 1;
      }
    }
    const level = count === 0 ? 0 : count === 1 ? 1 : count <= 3 ? 2 : count <= 5 ? 3 : 4;
    cells.push({ date: iso, count, level });
  }
  return cells;
}

const DEFAULT_LIVE_STATS = {
  fetchedAt: 0,
  source: "snapshot",
  gh: {
    contribs: 126,
    repos: 7,
    cells: buildDeterministicCells(126, 44, 126),
  },
  lc: {
    total: 18,
    easy: 12,
    med: 5,
    hard: 1,
    streak: 5,
    activeDays: 16,
    cells: buildDeterministicCells(18, 16, 26),
  },
};

let currentLiveStats = DEFAULT_LIVE_STATS;
let liveFetchInFlight = null;

function readCachedLiveStats() {
  try {
    const raw = localStorage.getItem(LIVE_STATS_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || !parsed.gh || !parsed.lc) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeCachedLiveStats(data) {
  try {
    localStorage.setItem(LIVE_STATS_CACHE_KEY, JSON.stringify(data));
  } catch {}
}

function buildCellsFromDateMap(countByIso) {
  const days = 182;
  const now = new Date();
  const todayUtc = Date.UTC(now.getUTCFullYear(), now.getUTCMonth(), now.getUTCDate());
  const counts = [];
  let maxCount = 0;

  for (let i = days - 1; i >= 0; i--) {
    const iso = new Date(todayUtc - i * 86400000).toISOString().slice(0, 10);
    const count = Math.max(0, Number(countByIso.get(iso) || 0));
    if (count > maxCount) maxCount = count;
    counts.push({ date: iso, count });
  }

  return counts.map(({ date, count }) => {
    let level = 0;
    if (count > 0) {
      if (maxCount <= 1) level = 2;
      else {
        const ratio = count / maxCount;
        level = ratio >= 0.75 ? 4 : ratio >= 0.45 ? 3 : ratio >= 0.2 ? 2 : 1;
      }
    }
    return { date, count, level };
  });
}

function parseUnixCalendarMap(rawCalendar) {
  const map = new Map();
  if (!rawCalendar) return map;
  let obj = rawCalendar;
  if (typeof rawCalendar === "string") {
    try {
      obj = JSON.parse(rawCalendar);
    } catch {
      return map;
    }
  }
  if (!obj || typeof obj !== "object") return map;
  for (const [tsKey, val] of Object.entries(obj)) {
    const sec = Number(tsKey);
    const count = Number(val);
    if (!Number.isFinite(sec) || !Number.isFinite(count)) continue;
    const iso = new Date(sec * 1000).toISOString().slice(0, 10);
    map.set(iso, (map.get(iso) || 0) + Math.max(0, count));
  }
  return map;
}

function renderHeatmapSvg(cells, kindLabel) {
  const safeCells = Array.isArray(cells) && cells.length === 182
    ? cells
    : DEFAULT_LIVE_STATS[kindLabel === "GitHub" ? "gh" : "lc"].cells;

  const cellSize = 11;
  const gap = 3;
  const cols = 26;
  const rows = 7;
  const width = cols * (cellSize + gap) - gap;
  const height = rows * (cellSize + gap) - gap;

  const rects = safeCells
    .map((cell, idx) => {
      const col = Math.floor(idx / 7);
      const row = idx % 7;
      const x = col * (cellSize + gap);
      const y = row * (cellSize + gap);
      const lvl = Math.max(0, Math.min(4, Number(cell.level) || 0));
      const tip = `${escapeAttr(cell.date)}: ${Number(cell.count) || 0} ${kindLabel === "GitHub" ? "contributions" : "submissions"}`;
      return `<rect class="hm-cell" data-level="${lvl}" x="${x}" y="${y}" width="${cellSize}" height="${cellSize}" rx="2.5" ry="2.5"><title>${tip}</title></rect>`;
    })
    .join("");

  return `<svg class="hm-svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${kindLabel} activity grid for the last 26 weeks">${rects}</svg>`;
}

function applyLiveStatsToDOM(stats = currentLiveStats) {
  const gh = stats?.gh || DEFAULT_LIVE_STATS.gh;
  const lc = stats?.lc || DEFAULT_LIVE_STATS.lc;

  document.querySelectorAll("[data-live-gh-contribs]").forEach((el) => {
    el.textContent = String(gh.contribs);
  });
  document.querySelectorAll("[data-live-gh-repos]").forEach((el) => {
    el.textContent = String(gh.repos);
  });
  document.querySelectorAll("[data-live-lc-total]").forEach((el) => {
    el.textContent = String(lc.total);
  });
  document.querySelectorAll("[data-live-lc-easy]").forEach((el) => {
    el.textContent = String(lc.easy);
  });
  document.querySelectorAll("[data-live-lc-med]").forEach((el) => {
    el.textContent = String(lc.med);
  });
  document.querySelectorAll("[data-live-lc-hard]").forEach((el) => {
    el.textContent = String(lc.hard);
  });
  document.querySelectorAll("[data-live-lc-streak]").forEach((el) => {
    el.textContent = String(lc.streak);
  });
  document.querySelectorAll("[data-live-lc-active]").forEach((el) => {
    el.textContent = String(lc.activeDays);
  });
  document.querySelectorAll("[data-live-sync-status]").forEach((el) => {
    el.textContent = stats?.source === "live" ? "Live synced" : "Snapshot synced";
  });

  const ghSvg = renderHeatmapSvg(gh.cells, "GitHub");
  const lcSvg = renderHeatmapSvg(lc.cells, "LeetCode");
  document.querySelectorAll("[data-live-gh-heatmap]").forEach((el) => {
    el.innerHTML = ghSvg;
  });
  document.querySelectorAll("[data-live-lc-heatmap]").forEach((el) => {
    el.innerHTML = lcSvg;
  });
}

function clampStat(val, fallback = 0) {
  const n = Number(val);
  if (!Number.isFinite(n)) return fallback;
  return Math.max(0, Math.min(999999, Math.floor(n)));
}

async function fetchJsonWithTimeout(url, timeoutMs = LIVE_FETCH_TIMEOUT_MS) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      referrerPolicy: "no-referrer",
      credentials: "omit",
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function refreshLiveStats({ force = false } = {}) {
  const cached = readCachedLiveStats();
  if (cached) {
    currentLiveStats = cached;
    applyLiveStatsToDOM(currentLiveStats);
    if (!force && Date.now() - Number(cached.fetchedAt || 0) < LIVE_STATS_TTL_MS) {
      return;
    }
  } else {
    applyLiveStatsToDOM(currentLiveStats);
  }

  if (liveFetchInFlight) return liveFetchInFlight;

  liveFetchInFlight = (async () => {
    const [ghUser, ghContribs, lcSolved, lcCal] = await Promise.all([
      fetchJsonWithTimeout(GH_USER_URL),
      fetchJsonWithTimeout(GH_CONTRIBS_URL),
      fetchJsonWithTimeout(LC_ALFA_SOLVED_URL),
      fetchJsonWithTimeout(LC_ALFA_CAL_URL),
    ]);

    let nextGh = { ...currentLiveStats.gh };
    let nextLc = { ...currentLiveStats.lc };
    let gotAnyLive = false;

    if (ghUser && typeof ghUser.public_repos === "number") {
      nextGh.repos = clampStat(ghUser.public_repos, nextGh.repos);
      gotAnyLive = true;
    }

    if (ghContribs && Array.isArray(ghContribs.contributions)) {
      const ghMap = new Map();
      for (const entry of ghContribs.contributions) {
        if (entry?.date) ghMap.set(entry.date, clampStat(entry.count, 0));
      }
      nextGh.cells = buildCellsFromDateMap(ghMap);
      if (typeof ghContribs.total?.lastYear === "number") {
        nextGh.contribs = clampStat(ghContribs.total.lastYear, nextGh.contribs);
      }
      gotAnyLive = true;
    }

    if (lcSolved && typeof lcSolved.solvedProblem === "number") {
      nextLc.total = clampStat(lcSolved.solvedProblem, nextLc.total);
      nextLc.easy = clampStat(lcSolved.easySolved, nextLc.easy);
      nextLc.med = clampStat(lcSolved.mediumSolved, nextLc.med);
      nextLc.hard = clampStat(lcSolved.hardSolved, nextLc.hard);
      gotAnyLive = true;
    } else {
      const faisal = await fetchJsonWithTimeout(LC_FAISAL_FALLBACK_URL);
      if (faisal && typeof faisal.totalSolved === "number") {
        nextLc.total = clampStat(faisal.totalSolved, nextLc.total);
        nextLc.easy = clampStat(faisal.easySolved, nextLc.easy);
        nextLc.med = clampStat(faisal.mediumSolved, nextLc.med);
        nextLc.hard = clampStat(faisal.hardSolved, nextLc.hard);
        if (faisal.submissionCalendar) {
          const calMap = parseUnixCalendarMap(faisal.submissionCalendar);
          if (calMap.size > 0) {
            nextLc.cells = buildCellsFromDateMap(calMap);
            nextLc.activeDays = clampStat(calMap.size, nextLc.activeDays);
          }
        }
        gotAnyLive = true;
      }
    }

    if (lcCal && typeof lcCal === "object") {
      if (typeof lcCal.streak === "number") nextLc.streak = clampStat(lcCal.streak, nextLc.streak);
      if (typeof lcCal.totalActiveDays === "number") nextLc.activeDays = clampStat(lcCal.totalActiveDays, nextLc.activeDays);
      const calMap = parseUnixCalendarMap(lcCal.submissionCalendar);
      if (calMap.size > 0) {
        nextLc.cells = buildCellsFromDateMap(calMap);
      }
      gotAnyLive = true;
    }

    if (gotAnyLive) {
      currentLiveStats = {
        fetchedAt: Date.now(),
        source: "live",
        gh: nextGh,
        lc: nextLc,
      };
      writeCachedLiveStats(currentLiveStats);
      applyLiveStatsToDOM(currentLiveStats);
    }
  })()
    .catch(() => {})
    .finally(() => {
      liveFetchInFlight = null;
    });

  return liveFetchInFlight;
}

/* ==========================================================================
   7. 3D Angled Side-Preview Center-Snap Bento Carousel (CLONE_PAD = 2)
   ========================================================================== */

const BENTO_DWELL_MS = 3800;
const BENTO_MANUAL_GRACE_MS = 3200;
const BENTO_GLIDE_MS = 460;
const BENTO_CLONE_PAD = 2;

let activeFilter = "all";
let activeSkill = null;

let bentoAbortController = null;
let bentoAutoTimerId = null;
let bentoResumeTimeoutId = null;
let bentoProgrammaticTimeoutId = null;
let bentoGlideRafId = null;
let bentoIgnoreScrollUntil = 0;
let bentoCurrentLeft = 0;
let bentoScrollDebounceId = null;
let bentoActiveRealIdx = 0;
let bentoActiveDomIdx = 0;
let bentoRealCount = 0;
let bentoClonePad = 0;
let bentoHovered = false;
let bentoFocusInside = false;
let bentoDragging = false;
let bentoManualPaused = false;
let bentoProgrammaticLock = false;
let bentoPendingTarget = null;
let bentoStageWrapEl = null;
let bentoViewportEl = null;
let bentoSlides = [];
let bentoDots = [];
let bentoCounterEl = null;
let suppressCardClickUntil = 0;

function isAnyOverlayOpen() {
  return Boolean(
    (hackathonsGridModal && !hackathonsGridModal.hidden) ||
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

function cancelBentoGlide() {
  if (bentoGlideRafId) {
    cancelAnimationFrame(bentoGlideRafId);
    bentoGlideRafId = null;
  }
  bentoViewportEl?.classList.remove("is-gliding");
}

function stopBentoShowcase() {
  clearBentoAutoTimer();
  clearBentoResumeTimer();
  cancelBentoGlide();
  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  if (bentoScrollDebounceId) {
    clearTimeout(bentoScrollDebounceId);
    bentoScrollDebounceId = null;
  }
  if (bentoAbortController) {
    bentoAbortController.abort();
    bentoAbortController = null;
  }
  bentoHovered = false;
  bentoFocusInside = false;
  bentoDragging = false;
  bentoProgrammaticLock = false;
  bentoIgnoreScrollUntil = 0;
  bentoCurrentLeft = 0;
  bentoPendingTarget = null;
  bentoStageWrapEl = null;
  bentoViewportEl = null;
  bentoSlides = [];
  bentoDots = [];
  bentoCounterEl = null;
  bentoActiveRealIdx = 0;
  bentoActiveDomIdx = 0;
  bentoRealCount = 0;
  bentoClonePad = 0;
}

function shouldPauseBentoAuto() {
  if (bentoHovered && bentoStageWrapEl && !bentoStageWrapEl.matches(":hover")) {
    bentoHovered = false;
  }
  return (
    bentoRealCount <= 1 ||
    !bentoViewportEl ||
    !bentoViewportEl.isConnected ||
    bentoHovered ||
    bentoFocusInside ||
    bentoDragging ||
    bentoManualPaused ||
    isAnyOverlayOpen() ||
    document.visibilityState === "hidden"
  );
}

function scheduleBentoAutoAdvance(delayMs = BENTO_DWELL_MS) {
  clearBentoAutoTimer();
  if (shouldPauseBentoAuto()) return;
  bentoAutoTimerId = setTimeout(() => {
    bentoAutoTimerId = null;
    if (shouldPauseBentoAuto()) return;
    stepBentoBy(1, { manual: false });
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
  pauseBtn.textContent = bentoManualPaused ? "▶ Resume" : "⏸ Pause";
}

function getSlideCenteredScrollLeft(slide) {
  if (!bentoViewportEl || !slide) return 0;
  return slide.offsetLeft - (bentoViewportEl.clientWidth - slide.offsetWidth) / 2;
}

function findNearestDomIndex() {
  if (!bentoViewportEl || !bentoSlides.length) return 0;
  const vpCenter = bentoViewportEl.scrollLeft + bentoViewportEl.clientWidth / 2;
  let bestIdx = 0;
  let bestDist = Infinity;
  for (let i = 0; i < bentoSlides.length; i++) {
    const s = bentoSlides[i];
    const center = s.offsetLeft + s.offsetWidth / 2;
    const dist = Math.abs(center - vpCenter);
    if (dist < bestDist) {
      bestDist = dist;
      bestIdx = i;
    }
  }
  return bestIdx;
}

function applySlideDepthClasses(activeDomIdx) {
  bentoSlides.forEach((slide, idx) => {
    const diff = idx - activeDomIdx;
    slide.classList.toggle("is-active", diff === 0);
    slide.classList.toggle("is-prev", diff === -1);
    slide.classList.toggle("is-next", diff === 1);
    slide.classList.toggle("is-far-left", diff <= -2);
    slide.classList.toggle("is-far-right", diff >= 2);
  });
}

function syncBentoIndicators(domIdx, { manual = false, updateCounter = true } = {}) {
  const slide = bentoSlides[domIdx];
  const realIdx = slide
    ? Number(slide.getAttribute("data-slide-index") || 0)
    : ((domIdx - bentoClonePad) % Math.max(1, bentoRealCount) + Math.max(1, bentoRealCount)) % Math.max(1, bentoRealCount);

  bentoActiveDomIdx = domIdx;
  bentoActiveRealIdx = realIdx;
  applySlideDepthClasses(domIdx);

  bentoDots.forEach((dot, i) => {
    const isCurrent = i === realIdx;
    dot.classList.toggle("is-active", isCurrent);
    dot.setAttribute("aria-current", isCurrent ? "true" : "false");
  });

  if (updateCounter && bentoCounterEl) {
    bentoCounterEl.setAttribute(
      "aria-live",
      manual || bentoManualPaused ? "polite" : "off"
    );
    bentoCounterEl.textContent = `${realIdx + 1} / ${bentoRealCount}`;
  }
}

function getBentoCyclePeriodPx() {
  if (!bentoViewportEl || bentoClonePad <= 0 || bentoRealCount <= 1) return 0;
  const a = bentoSlides[bentoClonePad];
  const b = bentoSlides[bentoClonePad + bentoRealCount];
  return a && b ? b.offsetLeft - a.offsetLeft : 0;
}

function teleportIfClone(domIdx) {
  if (!bentoViewportEl || bentoClonePad <= 0 || bentoRealCount <= 1) return domIdx;
  let canonical = domIdx;
  if (domIdx < bentoClonePad) {
    canonical = domIdx + bentoRealCount;
  } else if (domIdx >= bentoClonePad + bentoRealCount) {
    canonical = domIdx - bentoRealCount;
  }
  if (canonical === domIdx) return domIdx;

  const targetSlide = bentoSlides[canonical];
  if (!targetSlide) return domIdx;

  const targetLeft = getSlideCenteredScrollLeft(targetSlide);
  bentoIgnoreScrollUntil = performance.now() + 260;
  bentoViewportEl.classList.add("is-teleporting");
  bentoCurrentLeft = targetLeft;
  bentoViewportEl.scrollLeft = targetLeft;
  syncBentoIndicators(canonical, { manual: false, updateCounter: false });
  void bentoViewportEl.offsetHeight;
  bentoViewportEl.classList.remove("is-teleporting");
  return canonical;
}

function flushPendingBentoTarget() {
  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  bentoProgrammaticLock = false;
  bentoIgnoreScrollUntil = performance.now() + 260;
  if (bentoPendingTarget) {
    const { domIdx, realIdx, manual } = bentoPendingTarget;
    bentoPendingTarget = null;
    if (bentoCounterEl) {
      bentoCounterEl.setAttribute(
        "aria-live",
        manual || bentoManualPaused ? "polite" : "off"
      );
      bentoCounterEl.textContent = `${realIdx + 1} / ${bentoRealCount}`;
    }
    teleportIfClone(domIdx);
    if (!manual && !shouldPauseBentoAuto() && !bentoResumeTimeoutId && !bentoAutoTimerId) {
      scheduleBentoAutoAdvance(BENTO_DWELL_MS);
    }
  }
}

function goToDomSlide(targetDomIdx, { manual = false, instant = false } = {}) {
  if (!bentoViewportEl || !bentoViewportEl.isConnected || bentoRealCount <= 1) return;

  const wasGliding = Boolean(bentoGlideRafId);
  let startLeft = wasGliding ? bentoCurrentLeft : bentoViewportEl.scrollLeft;

  // Pre-step periodic wrap: even mid-glide under rapid clicks, never hit clone walls (0 or len-1)
  if (bentoClonePad > 0 && bentoRealCount > 1) {
    const periodPx = getBentoCyclePeriodPx();
    if (periodPx > 0) {
      let shifted = false;
      while (
        targetDomIdx >= bentoSlides.length - 1 ||
        (bentoActiveDomIdx >= bentoClonePad + bentoRealCount && targetDomIdx > bentoActiveDomIdx)
      ) {
        bentoActiveDomIdx -= bentoRealCount;
        targetDomIdx -= bentoRealCount;
        startLeft -= periodPx;
        shifted = true;
      }
      while (
        targetDomIdx <= 0 ||
        (bentoActiveDomIdx < bentoClonePad && targetDomIdx < bentoActiveDomIdx)
      ) {
        bentoActiveDomIdx += bentoRealCount;
        targetDomIdx += bentoRealCount;
        startLeft += periodPx;
        shifted = true;
      }
      if (shifted) {
        bentoIgnoreScrollUntil = performance.now() + 260;
        bentoViewportEl.classList.add("is-teleporting");
        bentoCurrentLeft = startLeft;
        bentoViewportEl.scrollLeft = startLeft;
        applySlideDepthClasses(bentoActiveDomIdx);
        void bentoViewportEl.offsetHeight;
        bentoViewportEl.classList.remove("is-teleporting");
      }
    }
  }

  const clampedDom = Math.max(0, Math.min(bentoSlides.length - 1, targetDomIdx));
  const targetSlide = bentoSlides[clampedDom];
  if (!targetSlide) return;

  const realIdx = Number(targetSlide.getAttribute("data-slide-index") || 0);
  const targetLeft = getSlideCenteredScrollLeft(targetSlide);
  const useInstant = Boolean(instant);
  const alreadySettled = Math.abs(startLeft - targetLeft) <= 1.5;

  cancelBentoGlide();
  if (bentoProgrammaticTimeoutId) {
    clearTimeout(bentoProgrammaticTimeoutId);
    bentoProgrammaticTimeoutId = null;
  }
  bentoPendingTarget = null;

  if (useInstant || alreadySettled) {
    bentoProgrammaticLock = false;
    bentoIgnoreScrollUntil = performance.now() + 260;
    bentoCurrentLeft = targetLeft;
    bentoViewportEl.scrollTo({ left: targetLeft, behavior: "instant" });
    syncBentoIndicators(clampedDom, { manual, updateCounter: true });
    teleportIfClone(clampedDom);
  } else {
    bentoProgrammaticLock = true;
    bentoIgnoreScrollUntil = performance.now() + BENTO_GLIDE_MS + 260;
    syncBentoIndicators(clampedDom, { manual, updateCounter: true });
    bentoPendingTarget = { domIdx: clampedDom, realIdx, manual, targetLeft };

    const dist = targetLeft - startLeft;
    const startTs = performance.now();
    bentoViewportEl.classList.add("is-gliding");

    const stepGlide = (now) => {
      if (!bentoViewportEl || !bentoViewportEl.isConnected) {
        bentoGlideRafId = null;
        return;
      }
      const elapsed = now - startTs;
      const t = Math.min(1, elapsed / BENTO_GLIDE_MS);
      const eased = 1 - Math.pow(1 - t, 3);
      bentoIgnoreScrollUntil = performance.now() + 260;
      bentoCurrentLeft = startLeft + dist * eased;
      bentoViewportEl.scrollLeft = bentoCurrentLeft;

      if (t < 1) {
        bentoGlideRafId = requestAnimationFrame(stepGlide);
      } else {
        bentoGlideRafId = null;
        bentoIgnoreScrollUntil = performance.now() + 260;
        bentoCurrentLeft = targetLeft;
        bentoViewportEl.scrollLeft = targetLeft;
        bentoViewportEl.classList.remove("is-gliding");
        flushPendingBentoTarget();
      }
    };

    bentoGlideRafId = requestAnimationFrame(stepGlide);

    bentoProgrammaticTimeoutId = setTimeout(() => {
      bentoProgrammaticTimeoutId = null;
      if (bentoGlideRafId) {
        cancelBentoGlide();
        if (bentoViewportEl?.isConnected) {
          bentoCurrentLeft = targetLeft;
          bentoViewportEl.scrollLeft = targetLeft;
        }
        flushPendingBentoTarget();
      }
    }, BENTO_GLIDE_MS + 350);
  }

  if (manual) {
    pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
  }
}

function stepBentoBy(delta, { manual = false } = {}) {
  goToDomSlide(bentoActiveDomIdx + delta, { manual, instant: false });
}

function goToRealSlide(realIdx, { manual = false, instant = false } = {}) {
  const normalized = ((realIdx % bentoRealCount) + bentoRealCount) % bentoRealCount;
  goToDomSlide(bentoClonePad + normalized, { manual, instant });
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

function buildCardHTML(project, { cardIdx = 0, isClone = false } = {}) {
  const primaryLink = project.links[0];
  const badgeClass = project.warmBadge ? "project-badge is-warm" : "project-badge";
  const sizeClass =
    project.bentoSize === "wide" ? "project-card--wide" : "project-card--compact";
  const tabIdx = isClone ? "-1" : "0";
  const linkTabAttr = isClone ? ' tabindex="-1"' : "";

  const previewMarkup =
    project.preview?.type === "image"
      ? `<div class="project-preview"><img src="${project.preview.src}" alt="${escapeAttr(project.preview.alt)}" loading="eager" decoding="async" draggable="false" /></div>`
      : "";

  return `
    <article
      class="project-card ${sizeClass}"
      style="--card-idx: ${cardIdx}"
      data-open-project="${escapeAttr(project.id)}"
      tabindex="${tabIdx}"
      role="button"
      aria-label="Open ${escapeAttr(project.title)} details"
    >
      <div>
        ${previewMarkup}
        <div class="project-top">
          <div class="project-badges-left">
            <span class="${badgeClass}">${project.badge}</span>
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
        <a href="${primaryLink.url}" target="_blank" rel="noopener noreferrer" class="text-link"${linkTabAttr}>
          ${primaryLink.label}
        </a>
        <span class="text-link text-link-muted">Details →</span>
      </div>
    </article>
  `;
}

function updateFilterUI(filteredCount) {
  if (!activeFilterBar || !activeFilterText) return;

  if (activeSkill) {
    activeFilterBar.hidden = false;
    activeFilterText.textContent = `Showing ${filteredCount} project${filteredCount === 1 ? "" : "s"} using ${activeSkill}`;
  } else if (activeFilter !== "all") {
    const labelMap = { web: "Web", hardware: "Hardware", ai: "AI Systems" };
    activeFilterBar.hidden = false;
    activeFilterText.textContent = `${labelMap[activeFilter] || activeFilter} — ${filteredCount} project${filteredCount === 1 ? "" : "s"}`;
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

function initBentoShowcase(realCount, clonePad) {
  stopBentoShowcase();
  if (!projectsShowcase) return;

  const stageWrap = projectsShowcase.querySelector(".bento-stage-wrap");
  const viewport = projectsShowcase.querySelector(".bento-snap-viewport");
  const slides = Array.from(viewport?.querySelectorAll(":scope > .bento-slide") || []);
  if (!stageWrap || !viewport || realCount <= 1 || slides.length <= 1) return;

  bentoStageWrapEl = stageWrap;
  bentoViewportEl = viewport;
  bentoSlides = slides;
  bentoRealCount = realCount;
  bentoClonePad = clonePad;
  bentoDots = Array.from(projectsShowcase.querySelectorAll(".bento-dot"));
  bentoCounterEl = projectsShowcase.querySelector(".bento-counter");

  bentoAbortController = new AbortController();
  const { signal } = bentoAbortController;

  let lastShowcasePointerDownTs = 0;

  projectsShowcase.addEventListener(
    "pointerdown",
    () => {
      lastShowcasePointerDownTs = performance.now();
    },
    { capture: true, signal }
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
    () => {
      if (performance.now() - lastShowcasePointerDownTs < 300) return;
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

  projectsShowcase.querySelectorAll("[data-bento-prev]").forEach((btn) => {
    btn.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        stepBentoBy(-1, { manual: true });
      },
      { signal }
    );
  });

  projectsShowcase.querySelectorAll("[data-bento-next]").forEach((btn) => {
    btn.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        stepBentoBy(1, { manual: true });
      },
      { signal }
    );
  });

  bentoDots.forEach((dot) => {
    dot.addEventListener(
      "click",
      (e) => {
        e.stopPropagation();
        const idx = Number(dot.getAttribute("data-slide-index") || 0);
        goToRealSlide(idx, { manual: true });
      },
      { signal }
    );
  });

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

  // Clicking an angled side preview centers it WITHOUT opening the drawer
  viewport.addEventListener(
    "click",
    (e) => {
      if (performance.now() < suppressCardClickUntil) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      const clickedSlide =
        e.target instanceof Element ? e.target.closest(".bento-slide") : null;
      if (clickedSlide && !clickedSlide.classList.contains("is-active")) {
        e.preventDefault();
        e.stopPropagation();
        const domIdx = Number(clickedSlide.getAttribute("data-dom-index"));
        if (!Number.isNaN(domIdx)) {
          goToDomSlide(domIdx, { manual: true });
        }
      }
    },
    { capture: true, signal }
  );

  viewport.addEventListener(
    "touchstart",
    () => {
      bentoDragging = true;
      bentoIgnoreScrollUntil = 0;
      cancelBentoGlide();
      bentoProgrammaticLock = false;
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
  viewport.addEventListener("dragstart", (e) => e.preventDefault(), { signal });

  let isMouseDown = false;
  let hasDragged = false;
  let dragStartX = 0;
  let dragStartScrollLeft = 0;
  let dragStartDomIdx = 0;

  viewport.addEventListener(
    "pointerdown",
    (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (e.target instanceof Element && e.target.closest("a, button")) return;
      isMouseDown = true;
      hasDragged = false;
      cancelBentoGlide();
      bentoProgrammaticLock = false;
      dragStartX = e.clientX;
      dragStartScrollLeft = viewport.scrollLeft;
      dragStartDomIdx = bentoActiveDomIdx;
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
        bentoIgnoreScrollUntil = 0;
        viewport.classList.add("is-dragging");
        window.getSelection?.()?.removeAllRanges?.();
      }
      if (hasDragged) {
        const maxScroll = Math.max(0, viewport.scrollWidth - viewport.clientWidth);
        viewport.scrollLeft = Math.max(0, Math.min(maxScroll, dragStartScrollLeft - dx));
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
    const activeW = Math.max(1, bentoSlides[dragStartDomIdx]?.offsetWidth || viewport.clientWidth);
    let targetDom = findNearestDomIndex();

    if (targetDom === dragStartDomIdx && Math.abs(totalDx) > activeW * 0.22) {
      targetDom = dragStartDomIdx + (totalDx < 0 ? 1 : -1);
    }

    goToDomSlide(targetDom, { manual: true, instant: false });
  }

  window.addEventListener("pointerup", finishMouseDrag, { signal });
  window.addEventListener("pointercancel", finishMouseDrag, { signal });

  viewport.addEventListener(
    "scrollend",
    () => {
      if (bentoProgrammaticLock) {
        if (bentoGlideRafId) return;
        if (
          bentoPendingTarget &&
          Math.abs(viewport.scrollLeft - bentoPendingTarget.targetLeft) > 1
        ) {
          viewport.scrollLeft = bentoPendingTarget.targetLeft;
        }
        flushPendingBentoTarget();
        return;
      }
      if (!bentoDragging && performance.now() < bentoIgnoreScrollUntil) return;
      if (!bentoDragging) {
        const nearest = findNearestDomIndex();
        syncBentoIndicators(nearest, { manual: true });
        teleportIfClone(nearest);
        pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
      }
    },
    { signal }
  );

  viewport.addEventListener(
    "scroll",
    () => {
      if (bentoProgrammaticLock) {
        if (bentoGlideRafId) return;
        if (
          bentoPendingTarget &&
          Math.abs(viewport.scrollLeft - bentoPendingTarget.targetLeft) <= 1.5
        ) {
          flushPendingBentoTarget();
        }
        return;
      }
      if (!bentoDragging && performance.now() < bentoIgnoreScrollUntil) return;
      if (bentoDragging) return;
      if (bentoScrollDebounceId) clearTimeout(bentoScrollDebounceId);
      bentoScrollDebounceId = setTimeout(() => {
        bentoScrollDebounceId = null;
        if (bentoProgrammaticLock || bentoDragging) return;
        const nearest = findNearestDomIndex();
        if (nearest !== bentoActiveDomIdx) {
          syncBentoIndicators(nearest, { manual: true });
          teleportIfClone(nearest);
          pauseBentoWithGrace(BENTO_MANUAL_GRACE_MS);
        }
      }, 150);
    },
    { passive: true, signal }
  );

  window.addEventListener(
    "resize",
    () => {
      if (!bentoViewportEl || !bentoViewportEl.isConnected) return;
      if (bentoGlideRafId) {
        cancelBentoGlide();
        flushPendingBentoTarget();
      }
      const activeSlide = bentoSlides[bentoActiveDomIdx];
      if (activeSlide) {
        const centeredLeft = getSlideCenteredScrollLeft(activeSlide);
        bentoIgnoreScrollUntil = performance.now() + 260;
        bentoCurrentLeft = centeredLeft;
        bentoViewportEl.scrollTo({
          left: centeredLeft,
          behavior: "instant",
        });
      }
    },
    { passive: true, signal }
  );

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

  // Start cleanly centered on Real Slide 0 (DOM index = clonePad)
  const startDom = clonePad;
  const startSlide = slides[startDom];
  bentoIgnoreScrollUntil = performance.now() + 300;
  viewport.classList.add("is-teleporting");
  if (startSlide) {
    const startLeft = getSlideCenteredScrollLeft(startSlide);
    bentoCurrentLeft = startLeft;
    viewport.scrollTo({ left: startLeft, behavior: "instant" });
  }
  syncBentoIndicators(startDom, { manual: false });
  void viewport.offsetHeight;
  viewport.classList.remove("is-teleporting");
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
          <div class="bento-slide is-active" data-dom-index="0" data-slide-index="0">
            ${buildCardHTML(filtered[0], { cardIdx: 0, isClone: false })}
          </div>
        </div>
      </div>
    `;
    lenisInstance?.resize();
    return;
  }

  const realCount = filtered.length;
  const clonePad = BENTO_CLONE_PAD;
  const domEntries = [];

  for (let i = clonePad; i >= 1; i--) {
    const rIdx = ((realCount - i) % realCount + realCount) % realCount;
    domEntries.push({ project: filtered[rIdx], realIdx: rIdx, isClone: true });
  }
  filtered.forEach((project, rIdx) => {
    domEntries.push({ project, realIdx: rIdx, isClone: false });
  });
  for (let i = 0; i < clonePad; i++) {
    const rIdx = i % realCount;
    domEntries.push({ project: filtered[rIdx], realIdx: rIdx, isClone: true });
  }

  const slidesMarkup = domEntries
    .map(({ project, realIdx, isClone }, domIdx) => {
      const cloneAttrs = isClone ? ' data-clone="true" aria-hidden="true"' : "";
      const initCls =
        domIdx === clonePad
          ? "is-active"
          : domIdx === clonePad - 1
            ? "is-prev"
            : domIdx === clonePad + 1
              ? "is-next"
              : domIdx < clonePad - 1
                ? "is-far-left"
                : "is-far-right";
      return `
        <div class="bento-slide ${initCls}" data-dom-index="${domIdx}" data-slide-index="${realIdx}"${cloneAttrs}>
          ${buildCardHTML(project, { cardIdx: realIdx, isClone })}
        </div>
      `;
    })
    .join("");

  const dotsMarkup = filtered
    .map(
      (project, idx) => `
        <button
          type="button"
          class="bento-dot ${idx === 0 ? "is-active" : ""}"
          data-slide-index="${idx}"
          aria-label="Show project ${idx + 1} of ${realCount}: ${escapeAttr(project.title)}"
          aria-current="${idx === 0 ? "true" : "false"}"
        ></button>
      `
    )
    .join("");

  projectsShowcase.innerHTML = `
    <div class="bento-stage-wrap">
      <div class="bento-snap-viewport" role="region" aria-roledescription="carousel" aria-label="Selected projects">
        ${slidesMarkup}
      </div>
    </div>
    <div class="bento-pagination">
      <div class="bento-dots" role="group" aria-label="Project slides">
        ${dotsMarkup}
      </div>
      <span class="bento-counter" aria-live="off">1 / ${realCount}</span>
    </div>
    <div class="marquee-controls-row">
      <button type="button" class="bento-mobile-nav-btn" data-bento-prev aria-label="Previous project">‹</button>
      <button type="button" class="marquee-pause-pill" data-bento-pause aria-pressed="false">⏸ Pause</button>
      <button type="button" class="bento-mobile-nav-btn" data-bento-next aria-label="Next project">›</button>
    </div>
  `;

  initBentoShowcase(realCount, clonePad);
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
   8. Page Lifecycle: unmountPage() & mountPage(pageId, url)
   ========================================================================== */

let skillsPulseTimerId = null;
let skillsHighlightTimerId = null;
let skillsPulseCursor = 0;
let skillsGridHovered = false;

function stopSkillsPulse() {
  if (skillsPulseTimerId) {
    clearInterval(skillsPulseTimerId);
    skillsPulseTimerId = null;
  }
  if (skillsHighlightTimerId) {
    clearTimeout(skillsHighlightTimerId);
    skillsHighlightTimerId = null;
  }
  skillsGridHovered = false;
  skillsGrid?.querySelectorAll(".skill-pill.is-pulsing").forEach((el) => {
    el.classList.remove("is-pulsing");
  });
}

function unmountPage() {
  closeAllOverlays({ restoreFocus: false, updateHistory: false });
  stopBentoShowcase();
  stopSkillsPulse();

  if (stickyTuckRafId) {
    cancelAnimationFrame(stickyTuckRafId);
    stickyTuckRafId = null;
  }
  stickyNotes = [];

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
}

function mountWorkPage(url) {
  if (!mainEl) return;
  const { signal } = pageAbortController;

  projectsShowcase = mainEl.querySelector("#projects-showcase");
  activeFilterBar = mainEl.querySelector("#active-filter-bar");
  activeFilterText = mainEl.querySelector("#active-filter-text");
  clearFilterBtn = mainEl.querySelector("#clear-filter-btn");
  stickyNotes = Array.from(mainEl.querySelectorAll("#hackathons .sticky-note"));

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
  scheduleStickyNoteTuck();
}

function mountAboutPage() {
  if (!mainEl) return;
  const { signal } = pageAbortController;

  skillsGrid = mainEl.querySelector("#skills-grid");
  skillStatus = mainEl.querySelector("#skill-status");

  if (skillsGrid) {
    let pillCounter = 0;
    skillsGrid.innerHTML = SKILL_GROUPS.map(
      (group, gIdx) => `
        <div class="skill-group" style="--group-idx: ${gIdx}">
          <h3 class="skill-group-title">${group.title}</h3>
          <div class="skill-pills">
            ${group.skills
              .map((skill) => {
                const idx = pillCounter++;
                return `
                  <button type="button" class="skill-pill" style="--pill-idx: ${idx}" data-skill="${escapeAttr(skill)}">
                    ${skill}
                  </button>
                `;
              })
              .join("")}
          </div>
        </div>
      `
    ).join("");

    if (skillStatus) skillStatus.textContent = "All skills";

    const allPills = Array.from(skillsGrid.querySelectorAll(".skill-pill"));
    const stepPulse = () => {
      if (!skillsGrid || !skillsGrid.isConnected || skillsGridHovered || prefersReducedMotion()) return;
      allPills.forEach((p) => p.classList.remove("is-pulsing"));
      if (allPills.length > 0) {
        allPills[skillsPulseCursor % allPills.length].classList.add("is-pulsing");
        allPills[(skillsPulseCursor + Math.floor(allPills.length / 2)) % allPills.length].classList.add("is-pulsing");
        skillsPulseCursor = (skillsPulseCursor + 1) % allPills.length;
      }
    };

    if (!prefersReducedMotion() && allPills.length > 0) {
      stepPulse();
      skillsPulseTimerId = setInterval(stepPulse, 1650);
    }

    skillsGrid.addEventListener(
      "pointerenter",
      () => {
        skillsGridHovered = true;
        allPills.forEach((p) => p.classList.remove("is-pulsing"));
      },
      { signal }
    );
    skillsGrid.addEventListener(
      "pointerleave",
      () => {
        skillsGridHovered = false;
      },
      { signal }
    );

    const CERT_ONLY_SKILLS = new Set([
      "google cloud",
      "cloud security (iam)",
      "microservices",
    ]);

    skillsGrid.addEventListener(
      "click",
      (e) => {
        const btn = e.target instanceof Element ? e.target.closest("[data-skill]") : null;
        if (!btn) return;
        const skill = btn.getAttribute("data-skill");
        if (!skill) return;

        const hasMatch = ALL_LOOKUP_PROJECTS.some((proj) =>
          proj.stack.some((s) => s.toLowerCase() === skill.toLowerCase())
        );
        if (!hasMatch && CERT_ONLY_SKILLS.has(skill.toLowerCase())) {
          const certsEl = document.getElementById("certifications");
          if (certsEl) {
            scrollToHashTarget("#certifications");
            certsEl.classList.remove("is-highlighted");
            void certsEl.offsetWidth;
            certsEl.classList.add("is-highlighted");
            if (skillsHighlightTimerId) clearTimeout(skillsHighlightTimerId);
            skillsHighlightTimerId = setTimeout(() => {
              certsEl.classList.remove("is-highlighted");
              skillsHighlightTimerId = null;
            }, 2200);
          }
          showToast(`Certified in ${skill} — see Certifications`);
          return;
        }

        navigateTo(`./work.html?skill=${encodeURIComponent(skill)}`);
      },
      { signal }
    );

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
}

function mountHomePage() {
  if (!mainEl) return;
  const { signal } = pageAbortController;

  const portraitCard = mainEl.querySelector(".hero-portrait-card");
  if (portraitCard) {
    const state = { rx: 0, ry: 0, trx: 0, try: 0, gx: 50, gy: 25 };
    let pRaf = null;

    const tickPortrait = () => {
      if (!portraitCard.isConnected) {
        pRaf = null;
        return;
      }
      state.rx += (state.trx - state.rx) * 0.14;
      state.ry += (state.try - state.ry) * 0.14;
      portraitCard.style.setProperty("--p-rx", `${state.rx.toFixed(2)}deg`);
      portraitCard.style.setProperty("--p-ry", `${state.ry.toFixed(2)}deg`);
      portraitCard.style.setProperty("--p-bg-x", `${(-state.ry * 1.1).toFixed(1)}px`);
      portraitCard.style.setProperty("--p-bg-y", `${(state.rx * 1.1).toFixed(1)}px`);
      portraitCard.style.setProperty("--p-fg-x", `${(state.ry * 0.65).toFixed(1)}px`);
      portraitCard.style.setProperty("--p-fg-y", `${(-state.rx * 0.55).toFixed(1)}px`);
      portraitCard.style.setProperty("--p-sh-x", `${(-state.ry * 1.4).toFixed(1)}px`);
      portraitCard.style.setProperty("--gx", `${state.gx.toFixed(1)}%`);
      portraitCard.style.setProperty("--gy", `${state.gy.toFixed(1)}%`);

      if (Math.abs(state.trx - state.rx) > 0.03 || Math.abs(state.try - state.ry) > 0.03) {
        pRaf = requestAnimationFrame(tickPortrait);
      } else {
        pRaf = null;
      }
    };

    portraitCard.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !isBgMotionRunning()) return;
        const r = portraitCard.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        state.trx = -ny * 15;
        state.try = nx * 16;
        state.gx = (nx + 0.5) * 100;
        state.gy = (ny + 0.5) * 100;
        if (!pRaf) pRaf = requestAnimationFrame(tickPortrait);
      },
      { passive: true, signal }
    );

    portraitCard.addEventListener(
      "pointerleave",
      () => {
        state.trx = 0;
        state.try = 0;
        state.gx = 50;
        state.gy = 25;
        if (!pRaf) pRaf = requestAnimationFrame(tickPortrait);
      },
      { passive: true, signal }
    );
  }

  const factsStrip = mainEl.querySelector(".facts-strip");
  if (factsStrip) {
    factsStrip.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !isBgMotionRunning()) return;
        const r = factsStrip.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        factsStrip.style.setProperty("--f-rx", `${(-ny * 4.2).toFixed(2)}deg`);
        factsStrip.style.setProperty("--f-ry", `${(nx * 4.5).toFixed(2)}deg`);
      },
      { passive: true, signal }
    );
    factsStrip.addEventListener(
      "pointerleave",
      () => {
        factsStrip.style.setProperty("--f-rx", "0deg");
        factsStrip.style.setProperty("--f-ry", "0deg");
      },
      { passive: true, signal }
    );
  }

  mainEl.querySelectorAll(".doorway-card").forEach((card) => {
    card.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !isBgMotionRunning()) return;
        const r = card.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        card.style.setProperty("--d-rx", `${(-ny * 10).toFixed(2)}deg`);
        card.style.setProperty("--d-ry", `${(nx * 12).toFixed(2)}deg`);
      },
      { passive: true, signal }
    );
    card.addEventListener(
      "pointerleave",
      () => {
        card.style.setProperty("--d-rx", "0deg");
        card.style.setProperty("--d-ry", "0deg");
      },
      { passive: true, signal }
    );
  });

  mainEl.querySelectorAll(".hero-actions .btn-primary, .hero-actions .btn-outline").forEach((btn) => {
    btn.addEventListener(
      "pointermove",
      (e) => {
        if (e.pointerType === "touch" || !isBgMotionRunning()) return;
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - r.left) / r.width - 0.5) * 9;
        const dy = ((e.clientY - r.top) / r.height - 0.5) * 7;
        btn.style.setProperty("--mag-x", `${dx.toFixed(1)}px`);
        btn.style.setProperty("--mag-y", `${dy.toFixed(1)}px`);
      },
      { passive: true, signal }
    );
    btn.addEventListener(
      "pointerleave",
      () => {
        btn.style.setProperty("--mag-x", "0px");
        btn.style.setProperty("--mag-y", "0px");
      },
      { passive: true, signal }
    );
  });
}

function mountPage(pageId, url) {
  pageAbortController = new AbortController();

  if (pageId === "home") {
    mountHomePage();
  } else if (pageId === "work") {
    mountWorkPage(url);
  } else if (pageId === "about") {
    mountAboutPage();
  }

  applyLiveStatsToDOM(currentLiveStats);
  if (pageId === "home" || pageId === "about" || pageId === "resume") {
    refreshLiveStats();
  }

  initReveals();
  onScroll();
  lenisInstance?.resize();
}

/* ==========================================================================
   9. Seamless <main> Swap Router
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

  closeMobileDrawer();

  if (window.location.protocol === "file:") {
    if (!isPopState) {
      if (replaceHistory) window.location.replace(targetUrl.href);
      else window.location.href = targetUrl.href;
    }
    return;
  }

  let targetPageId = getPageIdForPathname(targetUrl.pathname);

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

  // Same-page navigation (never fades or swaps <main>)
  if (targetPageId === currentPageId) {
    if (targetUrl.search === currentSearch) {
      if (!targetUrl.hash.startsWith("#project=")) {
        closeAllOverlays({ restoreFocus: false, updateHistory: false });
      }
      if (!isPopState && targetUrl.href !== window.location.href) {
        try {
          const state = safeHistoryState();
          if (replaceHistory) history.replaceState(state, "", targetUrl.href);
          else history.pushState(state, "", targetUrl.href);
        } catch {}
      }
      setActiveDockRoute(targetPageId, targetUrl.hash);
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

    if (!isPopState) {
      try {
        history.replaceState(safeHistoryState(), "", window.location.href);
        const nextState = { pageId: targetPageId, scrollY: 0 };
        if (replaceHistory) history.replaceState(nextState, "", targetUrl.href);
        else history.pushState(nextState, "", targetUrl.href);
      } catch {}
    }
    currentSearch = targetUrl.search;
    closeAllOverlays({ restoreFocus: false, updateHistory: false });
    if (targetPageId === "work") {
      syncWorkStateFromUrl(targetUrl);
    }
    setActiveDockRoute(targetPageId, targetUrl.hash);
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

  navToken += 1;
  const myToken = navToken;

  if (navAbortController) navAbortController.abort();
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

  if (!isPopState) {
    try {
      history.replaceState(
        safeHistoryState({ pageId: currentPageId, scrollY: window.scrollY }),
        "",
        window.location.href
      );
      const nextState = { pageId: targetPageId, scrollY: 0 };
      if (replaceHistory) history.replaceState(nextState, "", targetUrl.href);
      else history.pushState(nextState, "", targetUrl.href);
    } catch {}
  }

  unmountPage();

  mainEl.innerHTML = payload.html;
  const deferRouteAttrs = Boolean(replaceHistory && instant);
  if (!deferRouteAttrs) {
    mainEl.setAttribute("data-page", targetPageId);
    document.body.setAttribute("data-active-page", targetPageId);
  }
  currentPageId = targetPageId;
  currentSearch = targetUrl.search;

  document.title = payload.title;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && payload.description) {
    metaDesc.setAttribute("content", payload.description);
  }

  setActiveDockRoute(targetPageId, targetUrl.hash, { instant: Boolean(instant) });
  mountPage(targetPageId, targetUrl);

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

  if (deferRouteAttrs) {
    const pendingImgs = Array.from(mainEl.querySelectorAll("img")).filter(
      (img) => !img.complete
    );
    if (pendingImgs.length > 0) {
      await Promise.race([
        Promise.all(
          pendingImgs.map(
            (img) =>
              new Promise((resolve) => {
                img.addEventListener("load", resolve, { once: true });
                img.addEventListener("error", resolve, { once: true });
              })
          )
        ),
        new Promise((resolve) => setTimeout(resolve, 800)),
      ]);
      if (myToken !== navToken) return;
    }
    mainEl.setAttribute("data-page", targetPageId);
    document.body.setAttribute("data-active-page", targetPageId);
  }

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

  if (targetPageId === currentPageId && targetUrl.search === currentSearch) {
    if (checkLegacyHashRedirect()) return;
    setActiveDockRoute(currentPageId, targetUrl.hash);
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
   10. 3-Level Overlays: Grid Modal (75) < Project Drawer (80) < Lightbox (95)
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

let gridModalReturnFocus = null;
let lastFocusedElement = null;
let lightboxReturnFocus = null;
let currentDrawerProjectId = null;
let currentLightboxPhotos = [];
let currentLightboxIndex = 0;

function syncScrollLock() {
  if (isAnyOverlayOpen()) {
    document.body.style.overflow = "hidden";
    lenisInstance?.stop();
  } else {
    document.body.style.overflow = "";
    lenisInstance?.start();
  }
}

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

/* --- Hackathons Grid Modal (z-index: 75) --- */
function renderHackathonsGridCards() {
  if (!hackathonsGridList) return;
  hackathonsGridList.innerHTML = HACKATHONS.map(
    (item) => `
      <article class="hackathon-grid-card" data-open-project="${escapeAttr(item.id)}" tabindex="0" role="button" aria-label="Inspect ${escapeAttr(item.title)}">
        <div>
          <div class="hackathon-grid-card__top">
            <span class="sticky-note__rank${item.secondary ? " is-secondary" : ""}">${item.rank}</span>
            <span class="hackathon-grid-card__meta">${item.event}</span>
          </div>
          <h3 class="hackathon-grid-card__title">${item.title}</h3>
          <p class="hackathon-grid-card__role">${item.role}</p>
          <p class="hackathon-grid-card__summary">${item.summary}</p>
          <div class="hackathon-grid-card__proofs">
            ${item.proofs
              .map(
                (p, idx) => `
                  <button type="button" class="proof-thumb" data-proof-project="${escapeAttr(item.id)}" data-proof-idx="${idx}" aria-label="Enlarge ${escapeAttr(p.label)}">
                    <img src="${p.src}" alt="${escapeAttr(p.alt)}" loading="eager" decoding="async" />
                    <span class="proof-caption">${p.label}</span>
                  </button>
                `
              )
              .join("")}
          </div>
        </div>
        <div class="hackathon-grid-card__actions">
          ${
            item.demoUrl
              ? `<a href="${item.demoUrl}" target="_blank" rel="noopener noreferrer" class="text-link">${item.demoLabel}</a>`
              : `<span class="text-link text-link-muted">Robotics record</span>`
          }
          <span class="text-link text-link-muted">Open details →</span>
        </div>
      </article>
    `
  ).join("");
}

function openHackathonsGridModal() {
  if (!hackathonsGridModal) return;
  closeMobileDrawer();
  gridModalReturnFocus =
    document.activeElement instanceof HTMLElement ? document.activeElement : null;
  renderHackathonsGridCards();
  hackathonsGridModal.hidden = false;
  clearBentoAutoTimer();
  syncScrollLock();
  hackathonsGridModal.querySelector("[data-close-hackathons-grid]")?.focus({ preventScroll: true });
}

function closeHackathonsGridModal({ restoreFocus = true } = {}) {
  if (!hackathonsGridModal) return;
  const wasOpen = !hackathonsGridModal.hidden;
  hackathonsGridModal.hidden = true;
  syncScrollLock();

  if (wasOpen && restoreFocus && gridModalReturnFocus?.isConnected) {
    gridModalReturnFocus.focus({ preventScroll: true });
  }
  if (wasOpen || !restoreFocus) {
    gridModalReturnFocus = null;
  }
  if (wasOpen && currentPageId === "work" && !shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
    scheduleBentoAutoAdvance(BENTO_DWELL_MS);
  }
}

/* --- Photo Lightbox (z-index: 95) --- */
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
  syncScrollLock();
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
  syncScrollLock();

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

/* --- Right-Side Project Drawer (z-index: 80) --- */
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

function renderArchSvg(project) {
  const steps = Array.isArray(project.archSteps) ? project.archSteps : [];
  if (!steps.length) return "";

  const safeId = escapeAttr(project.id).replace(/[^a-zA-Z0-9_-]/g, "");
  const markerId = `arch-arrow-${safeId}`;
  const W = 440;
  const cx = 220;
  const nodeH = 54;
  const gapY = 24;
  const padY = 12;
  let y = padY;
  const shapes = [];
  const connectors = [];

  const drawNode = (x, top, w, step, idxLabel) => {
    const isCore = step.kind === "core";
    const isOut = step.kind === "output";
    const stroke = isCore
      ? "var(--accent)"
      : isOut
        ? "var(--accent-warm)"
        : "var(--border-strong)";
    const accentBar = isCore
      ? `<rect x="${x}" y="${top + 10}" width="3.5" height="${nodeH - 20}" rx="1.75" fill="var(--accent)" />`
      : isOut
        ? `<rect x="${x}" y="${top + 10}" width="3.5" height="${nodeH - 20}" rx="1.75" fill="var(--accent-warm)" />`
        : "";
    const stepBadge = idxLabel
      ? `<text x="${x + w - 12}" y="${top + 22}" text-anchor="end" class="arch-svg__idx">${escapeAttr(idxLabel)}</text>`
      : "";
    shapes.push(`
      <g class="arch-svg__node">
        <rect x="${x}" y="${top}" width="${w}" height="${nodeH}" rx="9" ry="9" fill="var(--bg-surface-solid)" stroke="${stroke}" stroke-width="${isCore || isOut ? "1.4" : "1.1"}" />
        ${accentBar}
        <text x="${x + 14}" y="${top + 22}" class="arch-svg__title">${escapeAttr(step.title)}</text>
        <text x="${x + 14}" y="${top + 40}" class="arch-svg__sub">${escapeAttr(step.sub || "")}</text>
        ${stepBadge}
      </g>
    `);
  };

  let stepNum = 1;
  for (let i = 0; i < steps.length; i++) {
    const step = steps[i];
    const nextIsBranch = i < steps.length - 1 && Array.isArray(steps[i + 1].branch);

    if (Array.isArray(step.branch) && step.branch.length === 2) {
      const bw = 196;
      const lx = 16;
      const rx = W - 16 - bw;
      const lcx = lx + bw / 2;
      const rcx = rx + bw / 2;
      drawNode(lx, y, bw, { ...step.branch[0], kind: "core" }, `${stepNum}A`);
      drawNode(rx, y, bw, { ...step.branch[1], kind: "core" }, `${stepNum}B`);
      stepNum += 1;

      if (i < steps.length - 1) {
        const yBot = y + nodeH;
        const yMid = yBot + gapY / 2;
        const yNext = yBot + gapY;
        connectors.push(`
          <path d="M ${lcx} ${yBot} V ${yMid} H ${cx}" class="arch-svg__wire" />
          <path d="M ${rcx} ${yBot} V ${yMid} H ${cx}" class="arch-svg__wire" />
          <path d="M ${cx} ${yMid} V ${yNext - 3}" class="arch-svg__wire" marker-end="url(#${markerId})" />
          <circle cx="${cx}" cy="${yMid}" r="2.8" class="arch-svg__pad" />
        `);
      }
    } else {
      const nw = 376;
      const nx = (W - nw) / 2;
      drawNode(nx, y, nw, step, `0${stepNum}`);
      stepNum += 1;

      if (nextIsBranch) {
        const bw = 196;
        const lcx = 16 + bw / 2;
        const rcx = W - 16 - bw + bw / 2;
        const yBot = y + nodeH;
        const yMid = yBot + gapY / 2;
        const yNext = yBot + gapY;
        connectors.push(`
          <path d="M ${cx} ${yBot} V ${yMid}" class="arch-svg__wire" />
          <path d="M ${cx} ${yMid} H ${lcx} V ${yNext - 3}" class="arch-svg__wire" marker-end="url(#${markerId})" />
          <path d="M ${cx} ${yMid} H ${rcx} V ${yNext - 3}" class="arch-svg__wire" marker-end="url(#${markerId})" />
          <circle cx="${cx}" cy="${yMid}" r="2.8" class="arch-svg__pad" />
        `);
      } else if (i < steps.length - 1) {
        const yBot = y + nodeH;
        const yNext = yBot + gapY;
        connectors.push(`
          <path d="M ${cx} ${yBot} V ${yNext - 3}" class="arch-svg__wire" marker-end="url(#${markerId})" />
          <circle cx="${cx}" cy="${yBot}" r="2.4" class="arch-svg__pad" />
        `);
      }
    }
    y += nodeH + (i < steps.length - 1 ? gapY : 0);
  }

  const flowDesc = steps
    .map((s) =>
      Array.isArray(s.branch)
        ? `(${s.branch.map((b) => b.title).join(" / ")})`
        : s.title
    )
    .join(" → ");
  const totalH = y + padY;
  return `
    <svg class="arch-svg" viewBox="0 0 ${W} ${totalH}" role="img" aria-label="${escapeAttr(`${project.title} architecture: ${flowDesc}`)}">
      <defs>
        <marker id="${markerId}" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 1 1.5 L 8.5 5 L 1 8.5 z" fill="var(--accent)" />
        </marker>
      </defs>
      ${connectors.join("")}
      ${shapes.join("")}
    </svg>
  `;
}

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

  drawerKicker.textContent = `${project.badge} · ${project.year}`;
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
      ? `<div class="project-preview project-preview--iframe"><iframe src="${project.preview.drawerIframe}" title="${escapeAttr(project.preview.alt)}" sandbox="allow-scripts" referrerpolicy="no-referrer" loading="lazy" tabindex="-1"></iframe></div>`
      : project.preview?.type === "image"
        ? `<div class="drawer-preview"><img src="${project.preview.src}" alt="${escapeAttr(project.preview.alt)}" /></div>`
        : "";

  const galleryPhotosMarkup = project.mediaGallery?.photos?.length
    ? `
      <div>
        <div class="drawer-label">Gallery</div>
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
      <strong>Role</strong>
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
      <div class="arch-flow">${renderArchSvg(project)}</div>
    </div>

    <div>
      <div class="drawer-label">Highlights</div>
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
  syncScrollLock();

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
  syncScrollLock();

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

function closeAllOverlays({ restoreFocus = false, updateHistory = false } = {}) {
  closeOverlays({ restoreFocus, updateHistory });
  closeHackathonsGridModal({ restoreFocus });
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
  setActiveDockRoute(currentPageId, window.location.hash);
  syncFromLocationHash();
});

/* ==========================================================================
   11. Global Event Delegations (Spotlight, Utilities, Router, Overlays, Keys)
   ========================================================================== */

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

document.addEventListener("click", async (e) => {
  const target = e.target;
  if (!(target instanceof Element)) return;

  // 1. Copy Email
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

  // 2. Smart Email (mobile mailto vs desktop Gmail compose + copy)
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

  // 3. Resume Print
  if (target.closest("#print-resume-btn")) {
    window.print();
    return;
  }

  // 4. Open / Close Hackathons Grid Modal
  if (target.closest("#open-hackathons-grid-btn")) {
    openHackathonsGridModal();
    return;
  }
  if (target.closest("[data-close-hackathons-grid]") || target === hackathonsGridModal) {
    closeHackathonsGridModal();
    return;
  }

  // 5. Proof thumb direct Lightbox (on sticky notes and grid modal)
  const proofBtn = target.closest("[data-proof-project]");
  if (proofBtn) {
    e.preventDefault();
    e.stopPropagation();
    const pId = proofBtn.getAttribute("data-proof-project");
    const idx = Number(proofBtn.getAttribute("data-proof-idx") || 0);
    const proj = ALL_LOOKUP_PROJECTS.find((p) => p.id === pId);
    if (proj?.mediaGallery?.photos?.length) {
      openLightbox(proj.mediaGallery.photos, idx);
    }
    return;
  }

  // 6. Drawer / Lightbox internal actions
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

  // 7. Links & Seamless Swap Router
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
        closeMobileDrawer();
        try {
          history.pushState(safeHistoryState(), "", rawHref);
        } catch {}
        setActiveDockRoute(currentPageId, rawHref);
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

    e.preventDefault();
    if (anchor.closest("nav.apple-dock")) {
      const clickedKey = resolveActiveNavKey(targetPageId, targetUrl.hash);
      scrollSpyLockUntil = performance.now() + 750;
      setActiveDockKey(clickedKey, { instant: false });
    }
    navigateTo(targetUrl.href);
    return;
  }

  // 8. Project Card / Sticky Note / Grid Card opening the Project Drawer
  const projectTrigger = target.closest("[data-open-project]");
  if (projectTrigger) {
    if (performance.now() < suppressCardClickUntil) return;
    openProjectDrawer(projectTrigger.getAttribute("data-open-project"));
  }
});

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
    if (hackathonsGridModal && !hackathonsGridModal.hidden) {
      handleDialogFocusTrap(e, hackathonsGridModal);
      return;
    }
  }

  if (e.key === "Escape") {
    if (mediaLightbox && !mediaLightbox.hidden) {
      closeLightbox();
    } else if (projectDrawer && !projectDrawer.hidden) {
      closeOverlays();
    } else if (hackathonsGridModal && !hackathonsGridModal.hidden) {
      closeHackathonsGridModal();
    } else if (dockMobileDrawer && !dockMobileDrawer.hidden) {
      closeMobileDrawer();
      dockMenuBtn?.focus({ preventScroll: true });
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
      bentoRealCount > 1 &&
      bentoViewportEl &&
      bentoViewportEl.isConnected &&
      (bentoHovered || document.activeElement?.closest("#work"))
    ) {
      e.preventDefault();
      stepBentoBy(delta, { manual: true });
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

reducedMotionQuery.addEventListener?.("change", () => {
  syncBgMotionButton();
  if (prefersReducedMotion()) {
    destroyLenis();
  } else {
    initLenis();
    if (currentPageId === "work" && !shouldPauseBentoAuto() && !bentoResumeTimeoutId) {
      scheduleBentoAutoAdvance(BENTO_DWELL_MS);
    }
  }
});

/* ==========================================================================
   12. Boot Sequence
   ========================================================================== */

function initPcb3DParallax() {
  const bgTree = document.getElementById("bg-tech-tree");
  const halo = document.querySelector(".pcb-cursor-halo");
  if (!bgTree) return;

  let targetNx = 0;
  let targetNy = 0;
  let curNx = 0;
  let curNy = 0;
  let pcbRaf = null;

  const tickPcb = () => {
    curNx += (targetNx - curNx) * 0.08;
    curNy += (targetNy - curNy) * 0.08;
    bgTree.style.setProperty("--pcb-rx", `${(2.0 - curNy * 3.0).toFixed(2)}deg`);
    bgTree.style.setProperty("--pcb-ry", `${(curNx * 3.4).toFixed(2)}deg`);
    bgTree.style.setProperty("--pcb-gx", `${(-curNx * 8).toFixed(1)}px`);
    bgTree.style.setProperty("--pcb-gy", `${(-curNy * 6).toFixed(1)}px`);
    bgTree.style.setProperty("--pcb-wx", `${(-curNx * 16).toFixed(1)}px`);
    bgTree.style.setProperty("--pcb-wy", `${(-curNy * 11).toFixed(1)}px`);
    if (Math.abs(targetNx - curNx) > 0.002 || Math.abs(targetNy - curNy) > 0.002) {
      pcbRaf = requestAnimationFrame(tickPcb);
    } else {
      pcbRaf = null;
    }
  };

  window.addEventListener(
    "pointermove",
    (e) => {
      if (e.pointerType === "touch" || !isBgMotionRunning()) return;
      const nx = e.clientX / Math.max(1, window.innerWidth) - 0.5;
      const ny = e.clientY / Math.max(1, window.innerHeight) - 0.5;
      targetNx = nx;
      targetNy = ny;
      if (halo) {
        halo.style.setProperty("--cx", `${e.clientX.toFixed(0)}px`);
        halo.style.setProperty("--cy", `${e.clientY.toFixed(0)}px`);
      }
      const heroTitle = mainEl?.querySelector(".hero-title");
      if (heroTitle) {
        heroTitle.style.setProperty("--sheen-pos", `${((nx + 0.5) * 100).toFixed(1)}%`);
      }
      if (!pcbRaf) pcbRaf = requestAnimationFrame(tickPcb);
    },
    { passive: true }
  );
}

function boot() {
  if (!history.state || typeof history.state !== "object") {
    try {
      history.replaceState(
        { pageId: currentPageId, scrollY: window.scrollY },
        "",
        window.location.href
      );
    } catch {}
  }

  seedInitialPageCache();
  initBgMotionControl();
  initPcb3DParallax();
  initLenis();
  initAppleDock();
  setActiveDockRoute(currentPageId, window.location.hash, { instant: true });

  if (checkLegacyHashRedirect({ instant: true })) {
    return;
  }

  if (window.location.hash && !window.location.hash.startsWith("#project=")) {
    scrollSpyLockUntil = performance.now() + 750;
  }

  mountPage(currentPageId, new URL(window.location.href));
  syncFromLocationHash();

  if (window.location.hash && !window.location.hash.startsWith("#project=")) {
    requestAnimationFrame(() => scrollToHashTarget(window.location.hash, { instant: true }));
  }
}

boot();
