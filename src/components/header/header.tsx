"use client";

import { HomeAnchor } from "@/components/home-anchor";

import { useState, useEffect } from "react";
import { ArrowUpRight, Menu, Search, Volume2, VolumeX, Zap } from "lucide-react";
import { usePathname } from "next/navigation";
import ThemeToggle from "../theme/funny-theme-toggle";
import OnlineUsers from "../realtime/online-users";
import { GameTrigger } from "../game/game-trigger";
import { usePreferences } from "../preferences";
import { setMotionPreference, usePerfProfile } from "@/hooks/use-perf-profile";
import { Dialog, DialogClose, DialogContent, DialogTitle, DialogDescription, DialogTrigger } from "../ui/dialog";
import { studies } from "@/data/studies";

export default function Header() {
  const { vi, toggleLanguage, sound, toggleSound } = usePreferences();
  const home = usePathname() === "/";
  const { reducedMotion } = usePerfProfile();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const links = [
    ["/#about", vi ? "Giới thiệu" : "About"],
    ["/#projects", vi ? "Dự án" : "Projects"],
    ["/#skills", vi ? "Kỹ năng" : "Skills"],
    ["/#experience", vi ? "Kinh nghiệm" : "Experience"],
    ["/blogs", vi ? "Bài viết" : "Writing"],
    ["/#contact", vi ? "Liên hệ" : "Contact"],
  ];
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
  const results = [...links, ...studies.map(s => ["/projects/" + s.id, s.name])].filter(([, title]) =>
    title.toLowerCase().includes(query.trim().toLowerCase()));
  const motion = reducedMotion ? (vi ? "Bật 3D" : "Enable 3D") : (vi ? "Giảm chuyển động" : "Reduce motion");
  return <header className="fixed inset-x-0 top-0 z-40 border-b border-foreground/[.06] bg-background/80 backdrop-blur-xl">
    <div className="wrap flex h-16 items-center justify-between gap-2 md:h-[72px]">
      <HomeAnchor section="hero" className="flex items-center gap-2.5 font-display text-sm font-bold tracking-tight" aria-label="Pham Duc Hieu">
        <span className="brand-key">PDH</span><span className="hidden sm:inline">Pham Duc Hieu</span>
      </HomeAnchor>
      <nav className="hidden items-center gap-6 text-sm lg:flex">{links.map(([href,label]) =>
        <a key={href} className="text-foreground/75 hover:text-foreground" href={href}>{label}</a>)}</nav>
      <div className="flex items-center">
        <button onClick={toggleLanguage} className="icon-control text-sm font-bold" aria-label={vi ? "Switch to English" : "Chuyển sang tiếng Việt"}>{vi ? "EN" : "VI"}</button>
        <ThemeToggle/>
        {home && process.env.NEXT_PUBLIC_WS_URL && <><GameTrigger/><OnlineUsers/></>}
        <Dialog open={open} onOpenChange={next => { setOpen(next); setQuery(""); }}>
          <DialogTrigger aria-label={vi ? "Mở menu" : "Open menu"} className="icon-control lg:w-auto lg:gap-2 lg:px-3">
            <Menu size={21} className="lg:hidden"/><Search size={17} className="hidden lg:block"/>
            <kbd className="hidden text-xs text-muted-foreground lg:block">Ctrl K</kbd>
          </DialogTrigger>
          <DialogContent onOpenAutoFocus={e => { if (window.matchMedia("(pointer: coarse)").matches) { e.preventDefault(); document.getElementById("nav-first")?.focus(); } }} data-lenis-prevent className="max-h-[90dvh] w-[calc(100%-2rem)] gap-4 overflow-y-auto rounded-2xl p-5 sm:rounded-2xl">
            <DialogTitle>{vi ? "Điều hướng" : "Navigation"}</DialogTitle>
            <DialogDescription className="sr-only">Ctrl K</DialogDescription>
            <input aria-label={vi ? "Tìm kiếm" : "Search"} placeholder={vi ? "Tìm mục hoặc bài viết…" : "Find a section or article…"} value={query}
              onChange={e => setQuery(e.target.value)} className="w-full rounded-xl border bg-secondary/50 px-4 py-3"/>
            <nav className="grid grid-cols-2 gap-1">
              {results.map(([href,label]) => <DialogClose asChild key={href}>
                <a href={href} id={href === "/#about" ? "nav-first" : undefined} className="flex min-h-11 items-center justify-between gap-1 rounded-lg px-1 text-sm sm:px-3 hover:bg-secondary">
                  {label}<ArrowUpRight size={16} className="hidden shrink-0 text-muted-foreground sm:block"/>
                </a>
              </DialogClose>)}
              {!results.length && <p className="p-3 text-muted-foreground">{vi ? "Không có kết quả" : "No matches"}</p>}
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
