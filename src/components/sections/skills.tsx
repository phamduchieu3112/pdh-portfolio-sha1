"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSceneStatus } from "@/lib/scene-health";
import { SKILLS } from "@/data/constants";
import projects from "@/data/projects";
import { usePreferences } from "../preferences";
import { ArrowUpRight } from "lucide-react";

export default function SkillsSection() {
  const { vi, skill, setSkill } = usePreferences();
  const available = useSceneStatus() === "ready";
  const [grid, setGrid] = useState(false);
  const ready = available && !grid;
  const selected = SKILLS.find(key => key.name === skill) ?? SKILLS[0];
  const match = skill === "mcp" ? "Model Context Protocol" : selected.label;
  const related = projects.filter(p => [...p.skills.frontend, ...p.skills.backend].some(s => s.title.startsWith(match)));
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [ready, vi]);
  return <section id="skills" className={ready ? "relative" : "panel relative"}>
    <div className="wrap pb-14 pt-24">
      <h2 className="display text-center">{vi ? "Công nghệ" : "Tech stack"}</h2>
      <p className="mt-3 text-center text-sm text-muted-foreground">{vi ? "Chọn công nghệ để xem dự án liên quan." : "Select a technology to see where I use it."}</p>
      {available && <div role="group" aria-label={vi ? "Kiểu hiển thị" : "View mode"} className="mx-auto mt-4 flex w-fit rounded-2xl border bg-background p-1">
        {[false,true].map(value => <button key={String(value)} aria-pressed={grid === value} onClick={() => setGrid(value)}
          className="min-h-11 rounded-xl px-5 text-sm font-semibold aria-pressed:bg-foreground aria-pressed:text-background">
          {value ? vi ? "Dạng lưới" : "Grid view" : vi ? "Dạng 3D" : "3D view"}</button>)}
      </div>}
      {ready && <div className="h-[max(18rem,51svh)] md:h-[max(21rem,53svh)]" />}
      <div className={ready ? "sr-only focus-within:not-sr-only focus-within:flex focus-within:flex-wrap" : "mx-auto my-6 grid max-w-4xl grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6"}>
        {SKILLS.map(k => <button className="surface flex min-h-16 flex-col items-center justify-center gap-1 p-1 text-xs lg:flex-row aria-pressed:ring-2 aria-pressed:ring-blue-500 sm:text-sm" key={k.name} aria-pressed={skill === k.name} onClick={() => setSkill(k.name)}>
          <span className="size-5 shrink-0" style={{background:k.color,mask:"url(" + k.icon + ") center / contain no-repeat"}}/>{k.label}
        </button>)}
      </div>
      <div className="surface relative mx-auto flex min-h-24 max-w-4xl flex-wrap items-center justify-center gap-3 p-5" aria-live="polite">
        <strong className="mr-2 text-lg">{selected.label}</strong>
        {related.map(p => <Link className="action" key={p.id} href={"/projects/" + p.id}>{p.title}<ArrowUpRight size={14}/></Link>)}
        {!related.length && <span className="text-muted-foreground">{skill === "git" ? (vi ? "Quản lý phiên bản mã nguồn" : "Source control") : (vi ? "Đóng gói môi trường phát triển" : "Containerized development environments")}</span>}
      </div>
    </div>
  </section>;
}
