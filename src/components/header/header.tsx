"use client";

import { HomeAnchor } from "@/components/home-anchor";

import { useState, useEffect } from "react";
import { ArrowUp, ArrowUpRight, Menu, Search, Volume2, VolumeX, Zap } from "lucide-react";
import { usePathname } from "next/navigation";
import ThemeToggle from "../theme/funny-theme-toggle";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";
import { usePreferences } from "../preferences";
import { setMotionPreference, usePerfProfile } from "@/hooks/use-perf-profile";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "../ui/dialog";
import projects from "@/data/projects";
import { SKILLS } from "@/data/constants";
import { viet } from "@/data/studies";

const sections = [
  ["about", "About", "Giới thiệu"],
  ["projects", "Projects", "Dự án"],
  ["skills", "Skills", "Kỹ năng"],
  ["experience", "Experience", "Kinh nghiệm"],
  ["contact", "Contact", "Liên hệ"],
];
const normalize = (s: string) => s.toLowerCase().normalize("NFD")
  .replace(/[\u0300-\u036f]/g, "").replace(/đ/g, "d").replace(/[^a-z0-9]+/g, "");
const groupAliases: Record<string, string[]> = {
  Desktop: ["Desktop", "Máy tính"],
  Web: ["Web"],
  Extensions: ["Extensions", "Tiện ích"],
};
const projectAliases: Record<string, string[]> = {
  "personal-tutor": ["Mobile", "Di động"],
  "module-shadowrocket-ios": ["Mobile", "Di động", "Tools", "Công cụ"],
  "ai-tutor": ["AI"],
  "pdh-cut": ["AI"],
  pdhkey: ["Tools", "Công cụ"],
  pdhconvert: ["Tools", "Công cụ"],
  "pdh-studio": ["Tools", "Công cụ"],
  "studocu-downloader": ["Tools", "Công cụ"],
};
const catalog = projects.map(p => {
  const skillTitles = p.skills.frontend.concat(p.skills.backend).map(s => s.title);
  return {
    name: p.title, href: "/projects/" + p.id,
    tags: [
      p.title,
      ...(groupAliases[p.group] ?? [p.group]),
      ...(projectAliases[p.id] ?? []),
      p.category,
      viet[p.id]?.[0] ?? "",
      ...skillTitles,
      ...(skillTitles.includes("Model Context Protocol") ? ["MCP"] : []),
    ],
  };
});

export default function Header() {
  const { vi, toggleLanguage, sound, toggleSound, setSkill } = usePreferences();
  const home = usePathname() === "/";
  const { reducedMotion } = usePerfProfile();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("");
  useEffect(() => {
    if (!home) return;
    const update = () => {
      const current = sections.filter(([key]) =>
        (document.getElementById(key)?.getBoundingClientRect().top ?? Infinity) <= Math.max(105, innerHeight * .3));
      setActive(innerHeight + scrollY >= document.documentElement.scrollHeight - 2 ? "contact" : current.at(-1)?.[0] ?? "");
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [home]);
  const links = sections.map(([id,en,vn]) => ["/#" + id, vi ? vn : en]);
  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setQuery("");
        setOpen(prev => !prev);
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, []);
  const term = normalize(query);
  const matches = (values: string[]) => values.some(value => normalize(value).includes(term));
  const groups: {title:string; items:{name:string; href:string; skill?:string}[]}[] = [
    { title: vi ? "Các mục" : "Sections", items: sections.filter(row => matches(row))
      .map(([id,en,vn]) => ({name:vi ? vn : en, href:"/#" + id})) },
    { title: vi ? "Dự án" : "Projects", items: catalog.filter(item => matches(item.tags)) },
    { title: vi ? "Công nghệ" : "Technologies", items: term ? SKILLS.filter(k => matches([k.name,k.label]))
      .map(k => ({name:k.label, href:"/#skills", skill:k.name})) : [] },
  ];
  const motion = reducedMotion ? (vi ? "Bật 3D" : "Enable 3D") : (vi ? "Giảm chuyển động" : "Reduce motion");
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-foreground/[.06] bg-background/80 backdrop-blur-xl">
    <div className="wrap flex h-16 items-center justify-between gap-2 md:h-[72px]">
      <HomeAnchor section="hero" className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight" aria-label="Pham Duc Hieu">
        <span className="brand-key">PDH</span><span className="hidden sm:inline">Pham Duc Hieu</span>
      </HomeAnchor>
      <nav className="hidden items-center gap-6 text-sm lg:flex">{links.map(([href,label]) =>
        <a key={href} aria-current={home && href === "/#" + active ? "location" : undefined} className="text-foreground/75 hover:text-foreground" href={href}>{label}</a>)}</nav>
      <div className="flex items-center">
        {home && active && <HomeAnchor section="hero" className="back-top icon-control surface" aria-label={vi ? "Về đầu trang" : "Back to top"}><ArrowUp size={19}/></HomeAnchor>}
        <button onClick={toggleLanguage} className="icon-control text-sm font-bold" aria-label={vi ? "Switch to English" : "Chuyển sang tiếng Việt"}>{vi ? "EN" : "VI"}</button>
        <ThemeToggle/>
        {home && process.env.NEXT_PUBLIC_WS_URL && <><GameTrigger/><OnlineUsers/></>}
        <Dialog open={open} onOpenChange={next => { setOpen(next); setQuery(""); }}>
          <DialogTrigger aria-label={vi ? "Mở menu" : "Open menu"} className="icon-control lg:w-auto lg:gap-2 lg:px-3">
            <Menu size={21} className="lg:hidden"/><Search size={17} className="hidden lg:block"/>
            <kbd className="hidden text-xs text-muted-foreground lg:block">Ctrl K</kbd>
          </DialogTrigger>
          <DialogContent onOpenAutoFocus={e => { if (window.matchMedia("(pointer: coarse)").matches) { e.preventDefault(); document.getElementById("nav-first")?.focus(); } }} data-lenis-prevent className="max-h-[90dvh] grid-rows-[auto_auto_minmax(0,1fr)_auto] w-[calc(100%-2rem)] gap-4 overflow-y-auto rounded-2xl p-5 sm:rounded-2xl">
            <DialogTitle>{vi ? "Điều hướng" : "Navigation"}</DialogTitle>
            <DialogDescription className="sr-only">Ctrl K</DialogDescription>
            <input aria-label={vi ? "Tìm kiếm" : "Search"} placeholder={vi ? "Tìm mục, dự án, công nghệ…" : "Search sections, projects, technologies…"} value={query}
              onChange={e => setQuery(e.target.value)} className="w-full rounded-xl border bg-secondary/50 px-4 py-3"/>
            <nav className="min-h-0 max-h-[48dvh] overflow-y-auto overscroll-contain pr-1" data-lenis-prevent>
              {groups.map(group => group.items.length > 0 && <div key={group.title} className="mb-3">
                <p className="ink mb-1 text-xs font-bold uppercase tracking-wider">{group.title}</p>
                <div className="grid grid-cols-2 gap-1">
                  {group.items.map(item => <DialogClose asChild key={item.name}>
                    <a href={item.href} id={item.href === "/#about" ? "nav-first" : undefined}
                      onClick={() => { if (item.skill) {
                        setSkill(item.skill);
                        if (!home) {
                          try { sessionStorage.setItem("portfolio:next-skill", item.skill); } catch { /* Storage is optional. */ }
                        }
                      } }}
                      className="flex min-h-11 items-center justify-between gap-1 rounded-lg px-1 text-sm sm:px-3 hover:bg-secondary">
                      {item.name}<ArrowUpRight size={16} className="hidden shrink-0 text-muted-foreground sm:block"/>
                    </a>
                  </DialogClose>)}
                </div>
              </div>)}
              {!groups.some(group => group.items.length) && <p className="p-3 text-muted-foreground">{vi ? "Không có kết quả" : "No matches"}</p>}
            </nav>
            <div className="flex flex-wrap gap-3 border-t pt-4">
              <button className="action" onClick={() => setMotionPreference(reducedMotion ? "on" : "off")}><Zap size={16}/>{motion}</button>
              <button className="action" onClick={toggleSound} aria-pressed={sound}>{sound ? <Volume2 size={16}/> : <VolumeX size={16}/>}{vi ? "Âm phím" : "Key sounds"}</button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  </header>;
}
