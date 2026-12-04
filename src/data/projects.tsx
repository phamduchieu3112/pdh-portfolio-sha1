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

const PROJECT_SKILLS = {
  ts: brand("TypeScript", "typescript-mono.svg"),
  mcp: {
    title: "MCP",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">MCP</span>,
  },
  node: brand("Node.js", "nodedotjs-mono.svg"),
  ffmpeg: brand("FFmpeg", "ffmpeg-mono.svg"),
  next: brand("Next.js", "nextdotjs-mono.svg"),
  react: brand("React.js", "react-mono.svg"),
  tailwind: brand("Tailwind", "tailwind-css-mono.svg"),
  supabase: brand("Supabase", "supabase-mono.svg"),
  postgres: brand("PostgreSQL", "postgresql-mono.svg"),
  rust: {
    title: "Rust",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">Rs</span>,
  },
  sqlite: brand("SQLite", "sqlite-mono.svg"),
  python: brand("Python", "python-mono.svg"),
  js: brand("JavaScript", "javascript-mono.svg"),
  nextIntl: {
    title: "next-intl",
    bg: "black",
    fg: "white",
    icon: <span className="text-xs font-bold">i18n</span>,
  },
  cloudflare: brand("Cloudflare", "cloudflare-mono.svg"),
  electron: brand("Electron", "electron-mono.svg"),
  vite: brand("Vite", "vite-mono.svg"),
  gsap: brand("GSAP", "gsap-mono.svg"),
  motion: brand("Motion", "motion.svg"),
};

export type Project = {
  id: string;
  category: string;
  title: string;
  src: string;
  logo: string;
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
    description: "Free, open-source, offline-first cross-platform video editor for Windows, macOS, and Linux featuring on-device AI auto-captions, voice isolation, text-to-speech, background removal, multi-track keyframe editing, 4K export, and a built-in MCP server & JSON-RPC API for AI agents.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.ts, PROJECT_SKILLS.mcp],
      backend: [PROJECT_SKILLS.node, PROJECT_SKILLS.ffmpeg],
    },
  },
  {
    id: "matchmate",
    title: "MatchMate",
    category: "Sports Club Web App",
    src: "/assets/backgrounds/matchmate.jpg",
    logo: "/assets/project-logos/matchmate.png",
    live: "https://match-mate.phamduchieu.site",
    github: "https://github.com/phamduchieu3112/MatchMate",
    description: "Mobile-first web application for Badminton & Pickleball clubs featuring zero-friction 6-character match joining, automated SePay VietQR deposit reconciliation, live on-court scoring, bilingual VI/EN UI, and instant post-match split billing.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind],
      backend: [PROJECT_SKILLS.supabase, PROJECT_SKILLS.postgres],
    },
  },
  {
    id: "hz",
    title: "Hz (Hiếu's Zalo)",
    category: "Native Rust Desktop & TUI Client",
    src: "/assets/backgrounds/hz.jpg",
    logo: "/assets/project-logos/hz.png",
    live: "https://github.com/phamduchieu3112/hz",
    github: "https://github.com/phamduchieu3112/hz",
    description: "Lightweight native Rust desktop GUI (egui) and terminal (ratatui) client for Zalo with local per-account SQLite offline history and full-text search, zero Electron overhead, local REST API, MCP JSON-RPC 2.0 automation, auto-reply, scheduler, Rhai scripting, and Telegram bridge.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.rust, PROJECT_SKILLS.mcp],
      backend: [PROJECT_SKILLS.sqlite, PROJECT_SKILLS.ffmpeg],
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
    id: "happy-land",
    title: "Happy Land Gia Lai",
    category: "Interactive 3D Real Estate Web",
    src: "/assets/backgrounds/happy-land.jpg",
    logo: "/assets/project-logos/happy-land.webp",
    live: "https://happylandfarm.vn",
    github: "",
    description: "Interactive web platform for the Happy Land project in Ia Pa, Gia Lai, featuring an interactive 3D masterplan (Sa bàn 3D), investment calculator, legal & operational documentation portal, bilingual support, and Cloudflare Workers backend.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.js, PROJECT_SKILLS.nextIntl],
      backend: [PROJECT_SKILLS.cloudflare],
    },
  },
  {
    id: "pdh-studio",
    title: "PDH Studio",
    category: "Desktop Media & Automation Suite",
    src: "/assets/backgrounds/pdh-studio.jpg",
    logo: "/assets/project-logos/pdh-studio.png",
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
    id: "pdh-portfolio",
    title: "PDH 3D Portfolio",
    category: "Interactive 3D Portfolio",
    src: "/assets/backgrounds/pdh-portfolio.jpg",
    logo: "/assets/project-logos/pdh-portfolio.svg",
    live: "https://www.phamduchieu.site",
    github: "https://github.com/phamduchieu3112/pdh-portfolio",
    description: "Personal interactive 3D portfolio featuring an interactive mechanical keyboard scene, smooth scroll choreography, responsive dark/light design, and project case studies.",
    screenshots: [],
    skills: {
      frontend: [PROJECT_SKILLS.next, PROJECT_SKILLS.ts, PROJECT_SKILLS.react, PROJECT_SKILLS.tailwind, PROJECT_SKILLS.gsap, PROJECT_SKILLS.motion],
      backend: [],
    },
  },
];

export default projects;
