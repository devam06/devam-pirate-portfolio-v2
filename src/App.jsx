import React, { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useScroll, useTransform } from "framer-motion";

const RESUME_FILE = "/devam-resume.pdf";
const PIRATE_PORTRAIT = "/devam-pirate.jpg";
const EMAIL = "studentdevam2004@gmail.com";
const GMAIL_COMPOSE = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Portfolio%20Contact%20-%20Devam%20Dubey`;

const nav = [
  { id: "captain", label: "Captain's Quarters" },
  { id: "arsenal", label: "Armory" },
  { id: "voyages", label: "Sunken Builds" },
  { id: "treasure", label: "Treasure" },
  { id: "resume", label: "Scroll" },
  { id: "logbook", label: "Logbook" },
];

const skills = [
  { name: "Python", group: "Blackpowder Logic", level: 86, rune: "PY" },
  { name: "JavaScript", group: "Storm Script", level: 78, rune: "JS" },
  { name: "HTML / CSS", group: "Shipwright Craft", level: 82, rune: "UI" },
  { name: "SQL", group: "Vault Mapping", level: 74, rune: "DB" },
  { name: "React", group: "Deck Machinery", level: 72, rune: "RX" },
  { name: "MySQL", group: "Buried Records", level: 70, rune: "MY" },
  { name: "Git", group: "Crew Ledger", level: 76, rune: "GT" },
  { name: "VS Code", group: "Captain's Toolkit", level: 80, rune: "VS" },
  { name: "AI / ML", group: "Forbidden Waters", level: 75, rune: "AI" },
];

const projects = [
  {
    title: "Finance Bot",
    subtitle: "The Merchant's Oracle",
    type: "AI-powered finance assistant",
    symbol: "₿",
    copy:
      "A Python + Streamlit finance assistant with third-party APIs for real-time financial data, budget tracking and stock-info retrieval. Built, versioned and deployed through GitHub.",
    loot: ["Python", "Streamlit", "Finance APIs", "GitHub"],
    coordinates: "13°N / API Sea",
    details: {
      problem: "Created to make finance tracking easier by combining budget tracking and live financial data in one simple assistant.",
      role: "Worked on the Python workflow, Streamlit interface, third-party API integration, GitHub version control and deployment flow.",
      features: ["Real-time financial data", "Budget tracking", "Stock-info retrieval", "Streamlit UI", "GitHub deployment"],
      learning: "Improved practical understanding of API integration, data handling and building a usable finance-focused tool from start to finish.",
    },
  },
  {
    title: "AI Study & Summary Bot",
    subtitle: "The Scholar's Kraken",
    type: "NLP study companion",
    symbol: "Ψ",
    copy:
      "An AI-powered note and summary generator using natural language processing techniques, external APIs and a clean Streamlit interface for fast study revision.",
    loot: ["NLP", "Python", "Streamlit", "External APIs"],
    coordinates: "NLP Trench / Summary Reef",
    details: {
      problem: "Created to help students convert long study content into clear notes and quick summaries for revision.",
      role: "Built the Python and Streamlit workflow, connected external APIs and shaped the interface for easy use.",
      features: ["Study-note generation", "Summary generation", "NLP-based processing", "External API integration", "User-friendly interface"],
      learning: "Learned how to use natural language processing in a practical study-support project with a simple front end.",
    },
  },
];

const achievements = [
  {
    title: "TKR SmartBridge Hackathon",
    result: "1st Place",
    detail: "Gen AI theme — recognized for building an AI-powered finance bot with real-time data capabilities.",
  },
  {
    title: "CodeKurukshetra Hackathon",
    result: "2nd Place",
    detail: "Gen AI theme — runner-up for an enhanced AI finance assistant outperforming multiple teams.",
  },
];

const routes = ["Software Developer", "AI & ML Engineer", "Full Stack Developer", "Application Support / Technical Role"];

function assertPortfolioData() {
  console.assert(nav.length === 6, "Expected six navigation sections.");
  console.assert(projects.length >= 2, "Expected at least two resume projects.");
  console.assert(skills.every((s) => s.level >= 0 && s.level <= 100), "Skill levels must be 0-100.");
  console.assert(achievements.every((a) => a.title && a.result), "Every achievement requires title and result.");
  console.assert(RESUME_FILE.endsWith(".pdf"), "Resume file should be a PDF.");
  console.assert(PIRATE_PORTRAIT.startsWith("/"), "Portrait should load from public folder.");
}
if (typeof window !== "undefined") assertPortfolioData();

function scrollTo(id) {
  if (typeof document === "undefined") return;
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function Glyph({ type = "spark", size = 24, className = "" }) {
  const paths = {
    anchor: ["M12 3v17", "M8 7a4 4 0 1 1 8 0", "M5 13H2l3 3", "M19 13h3l-3 3", "M4 13a8 8 0 0 0 16 0"],
    compass: ["M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18z", "m15.5 8.5-2.2 5-4.8 2 2.2-5 4.8-2z"],
    download: ["M12 3v12", "m7 10 5 5 5-5", "M4 20h16"],
    mail: ["M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z", "m4 7 8 6 8-6"],
    menu: ["M4 7h16", "M4 12h16", "M4 17h16"],
    skull: ["M12 3C7.6 3 4 6.4 4 10.6c0 2.7 1.5 5 3.7 6.4V21h8.6v-4c2.2-1.4 3.7-3.7 3.7-6.4C20 6.4 16.4 3 12 3z", "M9 11h.01", "M15 11h.01", "M12 13.5v2", "M9 19v2", "M12 19v2", "M15 19v2"],
    spark: ["M12 2 9 9l-7 3 7 3 3 7 3-7 7-3-7-3-3-7z"],
    swords: ["M14 4 4 14", "m5 13 6 6", "m3 21 4-4", "M10 4l10 10", "m19 13-6 6", "m21 21-4-4"],
    trophy: ["M8 4h8v5a4 4 0 0 1-8 0V4z", "M8 6H4v2a4 4 0 0 0 4 4", "M16 6h4v2a4 4 0 0 1-4 4", "M12 13v5", "M8 21h8", "M10 18h4"],
    x: ["M6 6l12 12", "M18 6 6 18"],
  };

  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" className={`inline-block shrink-0 fill-none stroke-current stroke-2 [stroke-linecap:round] [stroke-linejoin:round] ${className}`}>
      {(paths[type] || paths.spark).map((d) => <path key={d} d={d} />)}
    </svg>
  );
}

function PirateCursor() {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const move = (e) => {
      x.set(e.clientX - 16);
      y.set(e.clientY - 16);
    };
    window.addEventListener("mousemove", move);
    return () => window.removeEventListener("mousemove", move);
  }, [x, y]);

  return (
    <motion.div style={{ x, y }} className="pointer-events-none fixed left-0 top-0 z-[110] hidden h-8 w-8 place-items-center rounded-full border border-amber-200/60 bg-amber-200/10 text-amber-100 shadow-[0_0_25px_rgba(251,191,36,.35)] backdrop-blur md:grid">
      <span className="text-xs">✦</span>
    </motion.div>
  );
}

function TornEdge({ top = false }) {
  const d = top
    ? "M0 34 L28 18 L55 31 L88 10 L124 26 L162 7 L205 29 L247 14 L280 31 L322 9 L365 28 L402 15 L442 34 L500 14 L542 29 L585 10 L626 27 L668 9 L706 30 L748 16 L800 34 V0 H0 Z"
    : "M0 0 L28 16 L55 3 L88 24 L124 8 L162 27 L205 5 L247 20 L280 3 L322 25 L365 6 L402 19 L442 0 L500 20 L542 5 L585 24 L626 7 L668 25 L706 4 L748 18 L800 0 V38 H0 Z";
  return (
    <svg className={`absolute left-0 right-0 ${top ? "top-0" : "bottom-0"} h-10 w-full text-[#160d08]`} viewBox="0 0 800 40" preserveAspectRatio="none">
      <path d={d} fill="currentColor" />
    </svg>
  );
}

function OceanLayer() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden bg-[#020607]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_18%,rgba(251,191,36,.17),transparent_25%),radial-gradient(circle_at_76%_20%,rgba(34,211,238,.16),transparent_26%),linear-gradient(180deg,#03070a_0%,#071014_35%,#100704_74%,#020202_100%)]" />
      <div className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(115deg,transparent_0%,transparent_47%,rgba(255,255,255,.7)_50%,transparent_53%,transparent_100%)] [background-size:90px_90px]" />
      <motion.div className="absolute -bottom-24 left-1/2 h-72 w-[160vw] -translate-x-1/2 rounded-[45%] bg-cyan-950/65 blur-2xl" animate={{ y: [0, -20, 0], scaleX: [1, 1.05, 1] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }} />
      <motion.div className="absolute -bottom-36 left-1/2 h-72 w-[170vw] -translate-x-1/2 rounded-[42%] bg-black/70 blur-xl" animate={{ y: [0, -10, 0], scaleX: [1.02, 1, 1.02] }} transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut" }} />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(0,0,0,.25)_55%,rgba(0,0,0,.78)_100%)]" />
    </div>
  );
}

function RainAndFog() {
  const drops = useMemo(() => Array.from({ length: 52 }, (_, i) => ({
    left: `${(i * 19) % 100}%`,
    delay: (i % 9) * 0.23,
    duration: 0.75 + (i % 6) * 0.09,
    top: `${-12 - (i % 20)}%`,
  })), []);

  return (
    <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {drops.map((drop, i) => (
        <motion.span
          key={i}
          className="absolute h-24 w-px rotate-[16deg] bg-gradient-to-b from-cyan-100/0 via-cyan-100/35 to-cyan-100/0"
          style={{ left: drop.left, top: drop.top }}
          animate={{ y: [0, 950], opacity: [0, 0.55, 0] }}
          transition={{ duration: drop.duration, delay: drop.delay, repeat: Infinity, ease: "linear" }}
        />
      ))}
      <motion.div className="absolute left-[-20%] top-[18%] h-36 w-[140%] bg-gradient-to-r from-transparent via-slate-300/8 to-transparent blur-2xl" animate={{ x: [0, 80, 0], opacity: [0.16, 0.28, 0.16] }} transition={{ duration: 9, repeat: Infinity }} />
    </div>
  );
}

function PirateShip({ progress }) {
  const bob = useTransform(progress, [0, 1], [0, -26]);
  const drift = useTransform(progress, [0, 1], [0, 54]);

  return (
    <motion.div style={{ y: bob, x: drift }} className="pointer-events-none absolute right-[-4rem] top-[9rem] hidden w-[48vw] max-w-[720px] opacity-95 lg:block">
      <motion.svg viewBox="0 0 920 620" className="h-full w-full drop-shadow-[0_35px_35px_rgba(0,0,0,.75)]" animate={{ rotate: [-1.4, 1.3, -1.4] }} transition={{ duration: 5.5, repeat: Infinity, ease: "easeInOut" }}>
        <defs>
          <linearGradient id="sail" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stopColor="#f6d98b" stopOpacity="0.92" /><stop offset="1" stopColor="#6b3416" stopOpacity="0.86" /></linearGradient>
          <linearGradient id="wood" x1="0" x2="1"><stop offset="0" stopColor="#2a1208" /><stop offset="0.5" stopColor="#7a3a16" /><stop offset="1" stopColor="#160806" /></linearGradient>
          <filter id="glow"><feGaussianBlur stdDeviation="5" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <path d="M96 414 C170 470 306 494 514 486 C664 480 785 438 846 382 C752 415 685 412 605 401 C450 380 285 383 96 414Z" fill="url(#wood)" stroke="#d7a64a" strokeWidth="5" />
        <path d="M176 430 C280 462 617 458 760 408" fill="none" stroke="#110604" strokeWidth="18" strokeLinecap="round" opacity=".8" />
        {[230, 305, 385, 465, 545, 625].map((x) => <circle key={x} cx={x} cy="425" r="14" fill="#050505" stroke="#c58b38" strokeWidth="4" />)}
        <path d="M450 88 L450 408" stroke="#1a0904" strokeWidth="16" strokeLinecap="round" />
        <path d="M328 120 L584 120" stroke="#1a0904" strokeWidth="12" strokeLinecap="round" />
        <path d="M292 250 L630 250" stroke="#1a0904" strokeWidth="12" strokeLinecap="round" />
        <path d="M455 113 C380 150 345 206 324 298 C388 265 482 259 598 302 C557 225 517 161 455 113Z" fill="url(#sail)" stroke="#2a1208" strokeWidth="7" />
        <path d="M448 83 L575 83 L548 124 L448 124Z" fill="#050505" stroke="#d7a64a" strokeWidth="4" />
        <path d="M497 91 C481 91 468 103 468 117 C468 131 483 141 497 141 C511 141 526 131 526 117 C526 103 513 91 497 91Z" fill="#f6d98b" opacity=".88" />
        <circle cx="487" cy="115" r="5" fill="#050505" /><circle cx="508" cy="115" r="5" fill="#050505" />
        <path d="M488 130 C496 135 506 135 514 130" stroke="#050505" strokeWidth="4" fill="none" strokeLinecap="round" />
        <path d="M356 255 C290 287 254 333 230 407" fill="none" stroke="#d7a64a" strokeWidth="5" strokeDasharray="8 11" />
        <path d="M585 255 C666 290 711 335 740 400" fill="none" stroke="#d7a64a" strokeWidth="5" strokeDasharray="8 11" />
        <motion.circle cx="805" cy="352" r="12" fill="#fb923c" filter="url(#glow)" animate={{ opacity: [0.35, 1, 0.35], scale: [0.9, 1.25, 0.9] }} transition={{ duration: 1.7, repeat: Infinity }} />
        <path d="M94 461 C189 503 316 529 474 520 C638 511 764 472 854 414" fill="none" stroke="#67e8f9" strokeOpacity=".23" strokeWidth="12" strokeLinecap="round" />
      </motion.svg>
    </motion.div>
  );
}

function HeroCompass() {
  return (
    <motion.div className="relative mx-auto grid aspect-square max-w-[560px] place-items-center rounded-full border border-amber-200/20 bg-black/25 shadow-[0_0_100px_rgba(251,191,36,.13)] backdrop-blur" animate={{ y: [0, -12, 0] }} transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}>
      <div className="absolute inset-8 rounded-full border border-dashed border-amber-200/25" />
      <motion.div className="absolute inset-16 rounded-full border border-cyan-200/15" animate={{ rotate: 360 }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }} />
      <svg viewBox="0 0 500 500" className="absolute inset-0 h-full w-full p-16 text-amber-200/80">
        <path d="M250 35 295 205 465 250 295 295 250 465 205 295 35 250 205 205Z" fill="currentColor" opacity=".17" />
        <path d="M250 58 278 222 442 250 278 278 250 442 222 278 58 250 222 222Z" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M250 87 270 250 250 413 230 250Z" fill="currentColor" opacity=".8" />
        <path d="M87 250 250 230 413 250 250 270Z" fill="currentColor" opacity=".34" />
      </svg>
      <div className="relative z-10 grid h-52 w-52 place-items-center rounded-full border border-amber-200/30 bg-[#160c07]/85 p-6 text-center shadow-2xl shadow-black/50">
        <div>
          <p className="text-[10px] font-black uppercase tracking-[0.45em] text-cyan-100/60">Wanted</p>
          <h2 className="mt-2 text-4xl font-black leading-none text-amber-100">Devam<br />Dubey</h2>
          <p className="mt-3 text-xs uppercase tracking-[0.25em] text-stone-300">CSE AI & ML</p>
        </div>
      </div>
    </motion.div>
  );
}

function SectionTitle({ eyebrow, title, children }) {
  return (
    <div className="relative mx-auto mb-14 max-w-4xl text-center">
      <p className="text-xs font-black uppercase tracking-[0.55em] text-cyan-100/60">{eyebrow}</p>
      <h2 className="mt-4 text-5xl font-black tracking-[-0.06em] text-amber-100 md:text-7xl">{title}</h2>
      {children && <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-stone-300">{children}</p>}
    </div>
  );
}

function ParchmentCard({ children, className = "" }) {
  return (
    <div className={`relative overflow-hidden rounded-[2rem] border border-amber-200/25 bg-[#2a1609]/75 p-[1px] shadow-2xl shadow-black/45 ${className}`}>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(251,191,36,.25),transparent_24%),radial-gradient(circle_at_80%_80%,rgba(120,53,15,.55),transparent_25%)]" />
      <div className="relative h-full rounded-[1.95rem] bg-[linear-gradient(135deg,rgba(66,32,12,.92),rgba(18,8,4,.96)_60%,rgba(6,4,3,.98))] p-7">
        <TornEdge top />
        <div className="relative z-10">{children}</div>
        <TornEdge />
      </div>
    </div>
  );
}

function TreasureMap() {
  const islands = useMemo(() => [
    { top: "17%", left: "19%", label: "Hyderabad", note: "Home port" },
    { top: "31%", left: "70%", label: "TKR CSE", note: "AI & ML degree" },
    { top: "57%", left: "29%", label: "Vishwam AI", note: "Internship" },
    { top: "73%", left: "67%", label: "Gen AI Wins", note: "Hackathon loot" },
  ], []);

  return (
    <div className="relative min-h-[520px] overflow-hidden rounded-[2.5rem] border border-amber-200/25 bg-[#1d1007] shadow-2xl shadow-black/60">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_20%,rgba(251,191,36,.22),transparent_20%),radial-gradient(circle_at_75%_65%,rgba(14,116,144,.20),transparent_22%),linear-gradient(135deg,#2f1a0c,#120804_60%,#050303)]" />
      <div className="absolute inset-0 opacity-[0.22] [background-image:linear-gradient(90deg,rgba(255,255,255,.12)_1px,transparent_1px),linear-gradient(rgba(255,255,255,.12)_1px,transparent_1px)] [background-size:42px_42px]" />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 900 620" preserveAspectRatio="none">
        <path d="M84 124 C186 28 327 217 446 134 C594 30 633 372 807 300" fill="none" stroke="rgba(245,211,122,.55)" strokeWidth="5" strokeDasharray="14 16" />
        <path d="M122 471 C286 337 401 555 544 412 C667 292 715 455 823 376" fill="none" stroke="rgba(125,211,252,.20)" strokeWidth="4" strokeDasharray="9 18" />
        <path d="M52 526 C180 563 330 592 492 570 C647 548 775 500 869 435" fill="none" stroke="rgba(103,232,249,.16)" strokeWidth="20" strokeLinecap="round" />
      </svg>
      <motion.div className="absolute left-[6%] top-[6%] text-amber-100/55" animate={{ rotate: 360 }} transition={{ duration: 32, repeat: Infinity, ease: "linear" }}><Glyph type="compass" size={116} /></motion.div>
      <motion.div className="absolute right-8 top-12 text-cyan-100/10" animate={{ y: [0, -12, 0] }} transition={{ duration: 4.8, repeat: Infinity }}><Glyph type="skull" size={190} /></motion.div>
      {islands.map((dot, index) => (
        <motion.button key={dot.label} className="group absolute z-10 -translate-x-1/2 -translate-y-1/2 rounded-full border border-amber-200/45 bg-black/70 px-4 py-3 text-left backdrop-blur transition hover:border-amber-100 hover:bg-amber-200 hover:text-black" style={{ top: dot.top, left: dot.left }} initial={{ opacity: 0, scale: 0.45, rotate: -9 }} whileInView={{ opacity: 1, scale: 1, rotate: 0 }} viewport={{ once: true }} transition={{ delay: 0.12 + index * 0.12 }}>
          <span className="block text-[10px] font-black uppercase tracking-[0.28em] text-cyan-100/60 group-hover:text-black/60">{dot.note}</span>
          <span className="block text-sm font-black uppercase tracking-[0.18em] text-amber-100 group-hover:text-black">✕ {dot.label}</span>
        </motion.button>
      ))}
      <div className="absolute bottom-7 left-7 right-7 rounded-[2rem] border border-amber-200/20 bg-[linear-gradient(135deg,rgba(0,0,0,.72),rgba(28,14,7,.78))] p-6 backdrop-blur-xl shadow-2xl shadow-black/50">
        <p className="text-[10px] font-black uppercase tracking-[0.45em] text-cyan-100/55">Marked Waters</p>
        <h3 className="mt-2 text-3xl font-black text-amber-100 md:text-4xl">The chart of known waters.</h3>
        <p className="mt-3 max-w-2xl leading-7 text-stone-300">Each mark records a real stop along the route — Hyderabad, TKR College, Vishwam AI, and the hackathons where the strongest wins were claimed.</p>
      </div>
    </div>
  );
}

function WantedPoster() {
  return (
    <ParchmentCard>
      <div className="grid gap-6 md:grid-cols-[.55fr_1fr] md:items-center">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-[260px] overflow-hidden rounded-[1.5rem] border-4 border-black/45 bg-[#d9a85e] p-4 text-center text-black shadow-2xl shadow-black/45">
          <div className="absolute inset-0 opacity-[0.18] [background-image:radial-gradient(circle_at_1px_1px,#000_1px,transparent_0)] [background-size:10px_10px]" />
          <div className="relative z-10 flex h-full flex-col justify-between border-2 border-black/45 p-4">
            <p className="text-3xl font-black tracking-[0.18em]">WANTED</p>
            <div className="mx-auto h-28 w-28 overflow-hidden rounded-full border-4 border-black bg-[#241005] shadow-[0_0_20px_rgba(0,0,0,.45)]">
              <img src={PIRATE_PORTRAIT} alt="Devam Dubey pirate portrait" className="h-full w-full scale-110 object-cover object-[center_38%] sepia-[.18] contrast-110 saturate-90" draggable="false" />
            </div>
            <div>
              <p className="text-xl font-black">DEVAM DUBEY</p>
              <p className="mt-2 text-xs font-black uppercase tracking-[0.2em]">Code Corsair</p>
            </div>
            <p className="text-xs font-black">Bounty: Entry-Level Software Role</p>
          </div>
        </div>
        <div>
          <p className="text-xs font-black uppercase tracking-[0.45em] text-cyan-100/55">Captain's Manifest</p>
          <h3 className="mt-4 text-4xl font-black tracking-[-0.04em] text-amber-100 md:text-6xl">A fresher profile with actual build scars.</h3>
          <p className="mt-5 text-lg leading-8 text-stone-300">Final-year B.Tech CSE AI & ML student expected to graduate in June 2026 from TKR College of Engineering and Technology, Hyderabad. Hands-on with Python, HTML, CSS, JavaScript, SQL, React and MySQL, with a practical focus on software development, web development and AI/ML.</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">{routes.map((route) => <span key={route} className="rounded-2xl border border-amber-200/20 bg-black/35 px-4 py-3 text-sm font-black text-stone-200">☠ {route}</span>)}</div>
        </div>
      </div>
    </ParchmentCard>
  );
}

function SkillWheel() {
  return (
    <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <motion.div key={skill.name} initial={{ opacity: 0, y: 24, rotateX: 12 }} whileInView={{ opacity: 1, y: 0, rotateX: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.045 }} whileHover={{ y: -10, rotate: index % 2 ? 1.5 : -1.5 }} className="group relative overflow-hidden rounded-[2rem] border border-amber-200/20 bg-[#120905]/80 p-6 shadow-2xl shadow-black/35">
          <div className="absolute -right-12 -top-12 h-32 w-32 rounded-full bg-amber-200/10 blur-2xl transition group-hover:bg-cyan-200/15" />
          <div className="relative flex items-start justify-between gap-4">
            <div><p className="text-[10px] font-black uppercase tracking-[0.35em] text-cyan-100/45">{skill.group}</p><h3 className="mt-3 text-3xl font-black text-amber-100">{skill.name}</h3></div>
            <div className="grid h-14 w-14 place-items-center rounded-2xl border border-amber-200/30 bg-amber-200/10 font-black text-amber-100">{skill.rune}</div>
          </div>
          <div className="relative mt-6 h-4 overflow-hidden rounded-full border border-black/40 bg-black/45"><motion.div className="h-full rounded-full bg-[linear-gradient(90deg,#7c2d12,#fbbf24,#67e8f9)]" initial={{ width: 0 }} whileInView={{ width: `${skill.level}%` }} viewport={{ once: true }} transition={{ duration: 1.1, delay: 0.1 }} /></div>
          <div className="mt-3 flex justify-between text-xs font-black uppercase tracking-[0.24em] text-stone-400"><span>Powder</span><span>{skill.level}%</span></div>
        </motion.div>
      ))}
    </div>
  );
}

function ProjectWreck({ project, index, onOpen }) {
  return (
    <motion.article onClick={() => onOpen(project)} initial={{ opacity: 0, x: index % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.65 }} className="group relative grid cursor-pointer gap-7 overflow-hidden rounded-[2.5rem] border border-amber-200/20 bg-[#0c0705] p-6 shadow-2xl shadow-black/45 lg:grid-cols-[.75fr_1.25fr]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_15%_15%,rgba(251,191,36,.18),transparent_22%),radial-gradient(circle_at_80%_60%,rgba(8,145,178,.16),transparent_26%)]" />
      <div className="relative min-h-[260px] overflow-hidden rounded-[2rem] border border-white/10 bg-[#160a06]">
        <svg viewBox="0 0 420 320" className="absolute inset-0 h-full w-full">
          <path d="M30 230 C90 252 170 266 250 253 C322 241 374 215 410 188" fill="none" stroke="rgba(103,232,249,.25)" strokeWidth="16" strokeLinecap="round" />
          <path d="M58 201 C103 229 187 239 277 222 C325 213 362 195 390 170 C308 188 229 178 145 169 C100 164 72 176 58 201Z" fill="#3b1608" stroke="#d5a149" strokeWidth="5" />
          <path d="M168 60 L168 190" stroke="#160804" strokeWidth="12" strokeLinecap="round" />
          <path d="M168 74 C134 103 116 135 104 190 C145 173 198 171 252 194 C232 140 207 100 168 74Z" fill="#d6a85c" opacity=".8" stroke="#160804" strokeWidth="5" />
          <path d="M172 55 L262 55 L241 88 L172 88Z" fill="#050505" stroke="#d5a149" strokeWidth="3" />
          <text x="210" y="158" textAnchor="middle" fill="#0b0503" fontSize="70" fontWeight="900">{project.symbol}</text>
        </svg>
      </div>
      <div className="relative self-center">
        <p className="text-[10px] font-black uppercase tracking-[0.42em] text-cyan-100/50">{project.coordinates}</p>
        <h3 className="mt-3 text-5xl font-black tracking-[-0.05em] text-amber-100">{project.subtitle}</h3>
        <p className="mt-2 text-lg font-black text-cyan-100/70">{project.title} — {project.type}</p>
        <p className="mt-5 text-lg leading-8 text-stone-300">{project.copy}</p>
        <div className="mt-6 flex flex-wrap gap-2">{project.loot.map((item) => <span key={item} className="rounded-full border border-amber-200/20 bg-black/40 px-4 py-2 text-xs font-black uppercase tracking-[0.18em] text-stone-200">{item}</span>)}</div>
        <p className="mt-5 text-xs font-black uppercase tracking-[0.3em] text-amber-100/70 group-hover:text-amber-100">Click to open wreck report →</p>
      </div>
    </motion.article>
  );
}

function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div className="fixed inset-0 z-[100] grid place-items-center bg-black/75 p-5 backdrop-blur-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
          <motion.div className="relative max-h-[88vh] w-full max-w-4xl overflow-auto rounded-[2.5rem] border border-amber-200/25 bg-[#100704] p-7 shadow-2xl shadow-black" initial={{ scale: 0.92, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.92, y: 20 }}>
            <button onClick={onClose} className="absolute right-5 top-5 rounded-full border border-white/10 p-3 text-stone-200 hover:bg-white/10" aria-label="Close wreck report"><Glyph type="x" /></button>
            <p className="text-xs font-black uppercase tracking-[0.45em] text-cyan-100/55">Wreck Report</p>
            <h2 className="mt-3 pr-12 text-5xl font-black tracking-[-0.05em] text-amber-100">{project.subtitle}</h2>
            <p className="mt-2 text-lg font-bold text-cyan-100/70">{project.title} — {project.type}</p>
            <div className="mt-7 grid gap-5 md:grid-cols-2">
              <div className="rounded-3xl border border-amber-200/15 bg-black/30 p-5"><h3 className="font-black text-amber-100">Problem</h3><p className="mt-2 leading-7 text-stone-300">{project.details.problem}</p></div>
              <div className="rounded-3xl border border-amber-200/15 bg-black/30 p-5"><h3 className="font-black text-amber-100">My Role</h3><p className="mt-2 leading-7 text-stone-300">{project.details.role}</p></div>
              <div className="rounded-3xl border border-amber-200/15 bg-black/30 p-5"><h3 className="font-black text-amber-100">Features</h3><ul className="mt-2 space-y-2 text-stone-300">{project.details.features.map((f) => <li key={f}>☠ {f}</li>)}</ul></div>
              <div className="rounded-3xl border border-amber-200/15 bg-black/30 p-5"><h3 className="font-black text-amber-100">Learning</h3><p className="mt-2 leading-7 text-stone-300">{project.details.learning}</p></div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

function AchievementChest() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {achievements.map((item, index) => (
        <motion.div key={item.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: index * 0.12 }} className="group relative overflow-hidden rounded-[2.25rem] border border-amber-200/25 bg-[#170b05] p-7 shadow-2xl shadow-black/45">
          <div className="absolute inset-x-10 top-0 h-2 rounded-b-full bg-amber-200/60 blur-sm" />
          <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-amber-300/10 blur-2xl transition group-hover:bg-amber-300/20" />
          <div className="grid h-16 w-16 place-items-center rounded-2xl border border-amber-200/30 bg-amber-200/10 text-amber-100"><Glyph type="trophy" size={34} /></div>
          <p className="mt-6 text-sm font-black uppercase tracking-[0.35em] text-cyan-100/55">{item.result}</p>
          <h3 className="mt-3 text-3xl font-black text-amber-100">{item.title}</h3>
          <p className="mt-4 leading-7 text-stone-300">{item.detail}</p>
        </motion.div>
      ))}
    </div>
  );
}

function ResumeScroll() {
  return (
    <section id="resume" className="mx-auto max-w-7xl px-5 py-24">
      <SectionTitle eyebrow="Captain's Scroll" title="Open the Captain's Sealed Scroll.">A compact record of the voyage, ready to inspect or carry away.</SectionTitle>
      <div className="grid gap-6 lg:grid-cols-[.7fr_1.3fr]">
        <ParchmentCard>
          <h3 className="text-3xl font-black text-amber-100">Quick Summary</h3>
          <div className="mt-5 space-y-3 text-stone-300">
            <p>☠ Final-year B.Tech CSE AI & ML student, expected June 2026.</p>
            <p>☠ Python, JavaScript, SQL, React, MySQL, Git and VS Code.</p>
            <p>☠ Internship at Vishwam AI Swecha from Aug 2025 to Oct 2025.</p>
            <p>☠ Hackathon winner and runner-up in Gen AI themed competitions.</p>
          </div>
          <a href={RESUME_FILE} download className="mt-7 inline-flex items-center gap-2 rounded-full bg-amber-200 px-6 py-3 font-black text-black"><Glyph type="download" size={18} /> Download resume</a>
        </ParchmentCard>
        <div className="min-h-[620px] overflow-hidden rounded-[2rem] border border-amber-200/20 bg-black/40 shadow-2xl shadow-black/50">
          <iframe src={RESUME_FILE} title="Devam Dubey Resume" className="h-[620px] w-full bg-white" />
        </div>
      </div>
    </section>
  );
}

export default function PortfolioPirateTheme() {
  const [open, setOpen] = useState(false);
  const [activeProject, setActiveProject] = useState(null);
  const { scrollYProgress } = useScroll();
  const ropeProgress = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div className="relative min-h-screen overflow-x-hidden text-stone-100 selection:bg-amber-300 selection:text-black">
      <PirateCursor />
      <OceanLayer />
      <RainAndFog />
      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
      <motion.div className="fixed left-0 top-0 z-[90] h-1 bg-gradient-to-r from-amber-900 via-amber-200 to-cyan-200" style={{ width: ropeProgress }} />

      <nav className="fixed left-0 right-0 top-0 z-50 border-b border-amber-200/15 bg-[#050302]/65 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <button onClick={() => scrollTo("top")} className="flex items-center gap-3" aria-label="Go to top">
            <span className="grid h-12 w-12 place-items-center rounded-full border border-amber-200/30 bg-amber-200/10 text-amber-100 shadow-[0_0_30px_rgba(251,191,36,.12)]"><Glyph type="anchor" size={23} /></span>
            <span className="text-left"><span className="block text-sm font-black uppercase tracking-[0.35em] text-amber-100">Devam Dubey</span><span className="block text-[10px] uppercase tracking-[0.42em] text-cyan-100/60">AI/ML Code Corsair</span></span>
          </button>
          <div className="hidden items-center gap-1 xl:flex">
            {nav.map((item) => <button key={item.id} onClick={() => scrollTo(item.id)} className="rounded-full px-3 py-2 text-[10px] font-black uppercase tracking-[0.18em] text-stone-300 transition hover:bg-amber-200/10 hover:text-amber-100">{item.label}</button>)}
          </div>
          <a href={RESUME_FILE} download className="hidden items-center gap-2 rounded-full border border-amber-200/35 bg-amber-200/10 px-5 py-2.5 text-sm font-black text-amber-100 transition hover:-translate-y-0.5 hover:bg-amber-200 hover:text-black md:flex"><Glyph type="download" size={16} /> Resume</a>
          <button onClick={() => setOpen(true)} className="rounded-2xl border border-white/10 p-3 xl:hidden" aria-label="Open menu"><Glyph type="menu" size={24} /></button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-[95] bg-[#070302]/90 p-5 backdrop-blur-xl xl:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="flex justify-end"><button onClick={() => setOpen(false)} className="rounded-2xl border border-white/10 p-3" aria-label="Close menu"><Glyph type="x" size={24} /></button></div>
            <div className="mt-10 grid gap-3">{nav.map((item) => <button key={item.id} onClick={() => { setOpen(false); scrollTo(item.id); }} className="rounded-[2rem] border border-amber-200/20 bg-amber-200/10 p-5 text-left text-2xl font-black text-amber-100">{item.label}</button>)}</div>
          </motion.div>
        )}
      </AnimatePresence>

      <header id="top" className="relative min-h-screen overflow-hidden px-5 pt-28">
        <PirateShip progress={scrollYProgress} />
        <div className="mx-auto grid min-h-[calc(100vh-7rem)] max-w-7xl items-center gap-10 lg:grid-cols-[1.05fr_.95fr]">
          <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="relative z-10">
            <motion.div className="inline-flex items-center gap-2 rounded-full border border-cyan-200/20 bg-cyan-200/5 px-4 py-2 text-xs font-black uppercase tracking-[0.28em] text-cyan-100/75" animate={{ boxShadow: ["0 0 0 rgba(103,232,249,0)", "0 0 35px rgba(103,232,249,.12)", "0 0 0 rgba(103,232,249,0)"] }} transition={{ duration: 3, repeat: Infinity }}><Glyph type="anchor" size={16} /> Hyderabad-based CSE AI & ML student</motion.div>
            <h1 className="mt-7 max-w-4xl text-[4.4rem] font-black leading-[0.82] tracking-[-0.085em] text-amber-100 md:text-8xl xl:text-[8.8rem]">The Code Corsair of the Digital Seas.</h1>
            <p className="mt-7 max-w-2xl text-xl leading-9 text-stone-300">Wanted pirate Devam Dubey — a final-year B.Tech CSE (AI & ML) student navigating Python, Streamlit, React and real-time APIs in search of the next great build.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <button onClick={() => scrollTo("voyages")} className="group inline-flex items-center gap-2 rounded-full bg-amber-200 px-7 py-4 font-black text-black shadow-xl shadow-amber-900/30 transition hover:-translate-y-1">Open the treasure map <Glyph type="swords" size={18} className="transition group-hover:rotate-12" /></button>
              <a href={GMAIL_COMPOSE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-7 py-4 font-black text-stone-100 backdrop-blur transition hover:border-cyan-100/50 hover:bg-cyan-100/10"><Glyph type="mail" size={18} /> Signal the ship</a>
              <a href={RESUME_FILE} download className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-7 py-4 font-black text-stone-100 backdrop-blur transition hover:border-amber-100/50 hover:bg-amber-100/10"><Glyph type="download" size={18} /> Resume scroll</a>
            </div>
            <div className="mt-8 grid max-w-3xl gap-3 text-sm text-stone-300 sm:grid-cols-3">
              {[["Port", "Hyderabad, India"], ["Mail", EMAIL], ["Target", "Software / AI Role"]].map(([k, v]) => <span key={k} className="min-w-0 rounded-2xl border border-amber-200/15 bg-black/35 px-4 py-3 leading-5 backdrop-blur"><b className="text-amber-100">{k}:</b> <span className={k === "Mail" ? "break-all text-xs sm:text-sm" : ""}>{v}</span></span>)}
            </div>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.15 }} className="relative z-10"><HeroCompass /></motion.div>
        </div>
      </header>

      <main className="relative z-10">
        <section id="captain" className="mx-auto max-w-7xl px-5 py-24"><SectionTitle eyebrow="Captain's Quarters" title="A fresher profile staged like a pirate legend.">A weathered notice from the captain’s desk — part introduction, part reputation, and part invitation to join the voyage.</SectionTitle><WantedPoster /></section>
        <section className="mx-auto max-w-7xl px-5 py-10"><TreasureMap /></section>
        <section id="arsenal" className="mx-auto max-w-7xl px-5 py-24"><SectionTitle eyebrow="The Armory" title="Skills loaded like cannons.">Every skill from the resume is turned into a weapon slot, with progress bars behaving like lit fuse lines.</SectionTitle><SkillWheel /></section>
        <section id="voyages" className="mx-auto max-w-7xl px-5 py-24"><SectionTitle eyebrow="Sunken Builds" title="Projects as shipwrecks worth diving for.">Click a wreck to open its field report.</SectionTitle><div className="space-y-7">{projects.map((project, index) => <ProjectWreck key={project.title} project={project} index={index} onOpen={setActiveProject} />)}</div></section>
        <section id="treasure" className="mx-auto max-w-7xl px-5 py-24"><SectionTitle eyebrow="Treasure Chest" title="Hackathon loot with proof of battle." /><AchievementChest /></section>
        <ResumeScroll />
        <section id="logbook" className="mx-auto max-w-7xl px-5 py-24">
          <div className="relative overflow-hidden rounded-[3rem] border border-amber-200/20 bg-[#0e0704] shadow-2xl shadow-black/55">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_10%_10%,rgba(251,191,36,.16),transparent_24%),radial-gradient(circle_at_80%_70%,rgba(14,116,144,.15),transparent_25%)]" />
            <div className="relative grid gap-0 lg:grid-cols-[.9fr_1.1fr]">
              <div className="min-h-[450px] border-b border-amber-200/15 p-8 lg:border-b-0 lg:border-r">
                <p className="text-xs font-black uppercase tracking-[0.45em] text-cyan-100/50">Ship Log</p>
                <h2 className="mt-4 text-5xl font-black tracking-[-0.05em] text-amber-100 md:text-6xl">Education, internship and battle route.</h2>
                <div className="mt-8 space-y-5">
                  <div className="rounded-3xl border border-amber-200/15 bg-black/35 p-5"><p className="font-black text-amber-100">B.Tech in Computer Science and Engineering — AI & ML</p><p className="mt-1 text-stone-300">TKR College of Engineering and Technology, Hyderabad</p><p className="mt-1 text-sm font-black uppercase tracking-[0.2em] text-cyan-100/55">Expected June 2026</p></div>
                  <div className="rounded-3xl border border-amber-200/15 bg-black/35 p-5"><p className="font-black text-amber-100">Intern — Vishwam AI Swecha</p><p className="mt-1 text-stone-300">Worked on an AI chatbot, participated in workshops and presentations, and contributed to an open-source project.</p><p className="mt-1 text-sm font-black uppercase tracking-[0.2em] text-cyan-100/55">Aug 2025 – Oct 2025</p></div>
                </div>
              </div>
              <div className="p-8">
                <p className="text-xs font-black uppercase tracking-[0.45em] text-cyan-100/50">Final Signal Fire</p>
                <h2 className="mt-4 text-5xl font-black tracking-[-0.05em] text-amber-100 md:text-6xl">Hire the captain before another crew does.</h2>
                <p className="mt-5 max-w-xl text-lg leading-8 text-stone-300">Open to entry-level roles where software development, AI/ML, web technology and problem-solving meet real business impact.</p>
                <div className="mt-8 flex flex-wrap gap-3"><a href={GMAIL_COMPOSE} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-amber-200 px-7 py-4 font-black text-black transition hover:-translate-y-1"><Glyph type="spark" size={18} /> Send message</a><a href={RESUME_FILE} download className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-7 py-4 font-black text-stone-100 transition hover:border-amber-100/50 hover:bg-amber-100/10"><Glyph type="download" size={18} /> Download resume</a></div>
                <div className="mt-8 rounded-3xl border border-amber-200/15 bg-black/35 p-5 text-sm leading-7 text-stone-300"><b className="text-amber-100">Languages:</b> English fluent, Hindi fluent, Telugu conversational.<br /><b className="text-amber-100">Courses:</b> Digital Edify Full Stack Development with Python and DevOps Fundamentals.</div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="relative z-10 border-t border-amber-200/15 px-5 py-12 text-center text-sm text-stone-400"><p>© {new Date().getFullYear()} Devam Dubey — a pirate portfolio forged with storm, shipwrecks, parchment and treasure maps.</p></footer>
    </div>
  );
}
