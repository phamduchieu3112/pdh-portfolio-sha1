import type { ReactNode } from "react";

const MaskIcon = ({ src, title }: { src: string; title?: string }) => (
  <span
    role="img"
    aria-label={title}
    className="block bg-current"
    style={{
      width: "1em",
      height: "1em",
      WebkitMaskImage: `url(${src})`,
      maskImage: `url(${src})`,
      WebkitMaskRepeat: "no-repeat",
      maskRepeat: "no-repeat",
      WebkitMaskPosition: "center",
      maskPosition: "center",
      WebkitMaskSize: "contain",
      maskSize: "contain",
    }}
  />
);

export type Skill = {
  title: string;
  bg: string;
  fg: string;
  icon: ReactNode;
};

const brand = (title: string, file: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <MaskIcon src={`/assets/logos/${file}`} title={title} />,
});

const badge = (title: string, label: string): Skill => ({
  title,
  bg: "black",
  fg: "white",
  icon: <span className="text-[10px] font-bold">{label}</span>,
});

const PROJECT_SKILLS = {
  ts: brand("TypeScript", "typescript-mono.svg"),
  mcp: badge("Model Context Protocol", "MCP"),
  node: brand("Node.js", "nodedotjs-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React", "react-mono.svg"),
  tailwind: brand("Tailwind CSS", "tailwind-css-mono.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  rust: badge("Rust", "Rs"),
  slint: badge("Slint", "Slint"),
  onnx: badge("ONNX Runtime", "ONNX"),
  egui: badge("egui", "egui"),
  ratatui: badge("ratatui", "TUI"),
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  htmlCss: badge("HTML / CSS", "HTML"),
  katex: badge("KaTeX", "TeX"),
  redis: brand("Redis", "redis-mono.svg"),
  vercel: brand("Vercel", "vercel-mono.svg"),
  firebase: brand("Firebase Auth & Firestore", "firebase-mono.svg"),
  maplibre: badge("MapLibre GL JS", "Map"),
  cloudflare: brand("Cloudflare Workers", "cloudflare-mono.svg"),
  d1: badge("Cloudflare D1", "D1"),
  sepay: badge("SePay", "QR"),
  chrome: badge("Chrome Manifest V3", "MV3"),
  shadowrocket: badge("Shadowrocket for iOS", "iOS"),
  sgmodule: badge("Shadowrocket .sgmodule", "SG"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
  three: badge("Three.js", "3D"),
  resend: badge("Resend", "Mail"),
  socketIo: brand("Socket.IO", "socketdotio-mono.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  logo: string;
  lightLogoSurface?: boolean;
  screenshots: string[];
  skills: { frontend: Skill[]; backend: Skill[] };
  description: string;
  github: string;
  live: string;
};

const projects: Project[] = [
  {
    id: "pdh-cut",
    title: "PDH Cut",
    category: "Cross-Platform Video Editor",
    src: "/assets/backgrounds/pdh-cut.jpg",
    logo: "/assets/project-logos/pdh-cut.svg",
    live: "https://github.com/phamduchieu3112/pdh-cut/releases",
    github: "https://github.com/phamduchieu3112/pdh-cut",
    description: "Offline-first video editor for Windows, macOS, and Linux, built with Rust, Slint, and FFmpeg. It offers multi-track keyframe editing, on-device captions and voice isolation, 4K export, and automation through a built-in MCP server and JSON-RPC API.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.rust, PROJECT_SKILLS.slint],
      backend: [PROJECT_SKILLS.ffmpeg, PROJECT_SKILLS.onnx, PROJECT_SKILLS.mcp],
    },
  },
  {
    id: "matchmate",
    title: "MatchMate",
    category: "Sports Club Booking",
    src: "/assets/backgrounds/matchmate.jpg",
    logo: "/assets/project-logos/matchmate.png",
    live: "https://match-mate.phamduchieu.site",
    github: "https://github.com/phamduchieu3112/MatchMate",
    description: "Bilingual booking app for badminton and pickleball clubs with accountless joining via six-character codes, live scoring, and post-match split billing. Supabase and PostgreSQL manage booking and settlement, with SePay webhooks reconciling VietQR deposits and top-ups.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres, PROJECT_SKILLS.sepay],
    },
  },
  {
    id: "hz",
    title: "Hz (Hiếu's Zalo)",
    category: "Desktop & Terminal Client",
    src: "/assets/backgrounds/hz.jpg",
    logo: "/assets/project-logos/hz.png",
    live: "https://github.com/phamduchieu3112/hz/releases",
    github: "https://github.com/phamduchieu3112/hz",
    description: "Native Rust client for Zalo with an egui desktop interface, a ratatui terminal interface, and per-account SQLite history with offline search. Its local REST API and MCP server support automation alongside scheduled messages, auto-replies, and a Telegram bridge.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.rust, PROJECT_SKILLS.egui, PROJECT_SKILLS.ratatui],
      backend: [PROJECT_SKILLS.sqlite, PROJECT_SKILLS.mcp, PROJECT_SKILLS.ffmpeg],
    },
  },
  {
    id: "ai-tutor",
    title: "AI Tutor",
    category: "AI Learning Platform",
    src: "/assets/backgrounds/ai-tutor.jpg",
    logo: "/assets/project-logos/ai-tutor.svg",
    live: "https://ai-tutor.phamduchieu.site/",
    github: "https://github.com/phamduchieu3112/ai-tutor",
    description: "Learning platform for timed practice exams, flashcards, and review of missed questions. Creator Studio shares assignments via access codes, and AI Converter turns documents into quizzes through a multi-provider AI API on Vercel.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.htmlCss, PROJECT_SKILLS.katex],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.vercel, PROJECT_SKILLS.redis, PROJECT_SKILLS.supabase],
    },
  },
  {
    id: "vocab-studio",
    title: "Minimalist Vocab Studio",
    category: "Vocabulary Learning Studio",
    src: "/assets/backgrounds/vocab-studio.jpg",
    logo: "/assets/project-logos/vocab-studio.svg",
    lightLogoSurface: true,
    live: "https://vocab.phamduchieu.site/",
    github: "",
    description: "Local-first English–Vietnamese vocabulary studio with custom word sets, 3D flashcards scheduled by SM-2, quizzes, dictionary lookup, and study statistics. The vanilla JavaScript app stores progress in the browser and offers optional Google sign-in and Firestore sync.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.htmlCss, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.firebase, PROJECT_SKILLS.vercel],
    },
  },
  {
    id: "happy-land",
    title: "Happy Land Gia Lai",
    category: "Interactive 3D Property Site",
    src: "/assets/backgrounds/happy-land.jpg",
    logo: "/assets/project-logos/happy-land.webp",
    lightLogoSurface: true,
    live: "https://happylandfarm.vn",
    github: "",
    description: "Bilingual site for an orchard development in Ia Pa, Gia Lai, with an interactive MapLibre 3D master plan, an investment calculator, and a legal and operations document library. Cloudflare Workers and D1 power visit inquiries.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.htmlCss, PROJECT_SKILLS.maplibre],
      backend: [PROJECT_SKILLS.cloudflare, PROJECT_SKILLS.d1, PROJECT_SKILLS.resend],
    },
  },
  {
    id: "pdhconvert",
    title: "PDHConvert",
    category: "Windows Desktop Utility",
    src: "/assets/backgrounds/pdhconvert.jpg",
    logo: "/assets/project-logos/pdhconvert.png",
    live: "",
    github: "",
    description: "Local-first Windows 10/11 file conversion suite with a Fluent Design GUI (PySide6) and CLI. Converts Office documents, PDFs, images (PNG/JPG/WebP/HEIC), spreadsheets (XLSX/CSV/JSON), Markdown, HTML, and Jupyter Notebooks, with a full PDF toolkit and Vietnamese OCR.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.python],
      backend: [PROJECT_SKILLS.python],
    },
  },
  {
    id: "pdh-studio",
    title: "PDH Studio",
    category: "Desktop Media & Automation Suite",
    src: "/assets/backgrounds/pdh-studio.jpg",
    logo: "/assets/project-logos/pdh-studio.png",
    lightLogoSurface: true,
    live: "",
    github: "",
    description: "Cross-platform Electron desktop studio (Windows & macOS) for media caption overlays, automated video rendering pipelines, and document conversion workflows built on a modular TypeScript monorepo.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.electron, PROJECT_SKILLS.vite, PROJECT_SKILLS.react],
      backend: [PROJECT_SKILLS.node],
    },
  },
  {
    id: "studocu-downloader",
    title: "Studocu + Scribd Helper",
    category: "Chrome Extension (MV3)",
    src: "/assets/backgrounds/studocu-downloader.jpg",
    logo: "/assets/project-logos/studocu-downloader.svg",
    live: "",
    github: "https://github.com/phamduchieu3112/studocu_downloader",
    description: "Manifest V3 extension that prepares Studocu and Scribd document pages for local PDF export. It uses the browser’s native print engine to retain selectable text, with adjustable auto-scroll, per-page sizing, and restoration of the original page layout.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.chrome, PROJECT_SKILLS.js, PROJECT_SKILLS.htmlCss],
      backend: [],
    },
  },
  {
    id: "module-shadowrocket-ios",
    title: "Shadowrocket iOS Modules",
    category: "iOS Proxy Modules",
    src: "/assets/backgrounds/module-shadowrocket-ios.jpg",
    logo: "/assets/project-logos/module-shadowrocket-ios.svg",
    live: "",
    github: "https://github.com/phamduchieu3112/Module-Shadowrocket-IOS",
    description: "Collection of Shadowrocket .sgmodule configurations and JavaScript HTTP rewrite scripts for iOS. The modules cover ad blocking, picture-in-picture and background playback, dual subtitles, and Sub-Store proxy subscription management.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.shadowrocket, PROJECT_SKILLS.sgmodule, PROJECT_SKILLS.js],
      backend: [],
    },
  },
  {
    id: "pdh-portfolio",
    title: "PDH 3D Portfolio",
    category: "Interactive 3D Portfolio",
    src: "/assets/backgrounds/pdh-portfolio.jpg",
    logo: "/assets/project-logos/pdh-portfolio.svg",
    live: "https://www.phamduchieu.site",
    github: "https://github.com/phamduchieu3112/pdh-portfolio-sha1",
    description: "Interactive portfolio built with Next.js and React, featuring a real-time 3D mechanical keyboard, GSAP scroll sequences, and Motion transitions. It includes responsive project dialogs, MDX writing, live cursors and chat via Socket.IO, and a Resend-powered contact form.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.three, PROJECT_SKILLS.gsap, PROJECT_SKILLS.motion],
      backend: [PROJECT_SKILLS.socketIo, PROJECT_SKILLS.resend],
    },
  },
];

export default projects;
