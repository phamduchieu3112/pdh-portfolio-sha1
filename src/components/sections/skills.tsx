"use client";

import Link from "next/link";
import { useEffect } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSceneStatus } from "@/lib/scene-health";
import { SKILLS } from "@/data/constants";
import projects from "@/data/projects";
import { usePreferences } from "../preferences";
import { ArrowUpRight } from "lucide-react";

export default function SkillsSection() {
  const { vi, skill, setSkill } = usePreferences();
  const ready = useSceneStatus() === "ready";
  const selected = SKILLS.find(key => key.name === skill) ?? SKILLS[0];
  const match = skill === "mcp" ? "Model Context Protocol" : selected.label;
  const related = projects.filter(p => [...p.skills.frontend, ...p.skills.backend].some(s => s.title.startsWith(match)));
  useEffect(() => {
    const id = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(id);
  }, [ready, vi]);
  return <section id="skills" className="relative">
    <div className="wrap pb-14 pt-24">
      <h2 className="display text-center">{vi ? "Công nghệ" : "Tech stack"}</h2>
      <p className="mt-3 text-center text-sm text-muted-foreground">{vi ? "Chọn một phím để xem dự án liên quan." : "Select a key to see where I use it."}</p>
      {ready && <div className="h-[max(21rem,59svh)]" />}
      <div className={ready ? "sr-only focus-within:not-sr-only focus-within:flex focus-within:flex-wrap" : "mx-auto my-8 grid max-w-4xl grid-cols-3 gap-2 md:grid-cols-6"}>
        {SKILLS.map(k => <button className="surface flex min-h-16 items-center justify-center gap-2 p-2 text-xs aria-pressed:ring-2 aria-pressed:ring-blue-500 sm:text-sm" key={k.name} aria-pressed={skill === k.name} onClick={() => setSkill(k.name)}>
          <span className="size-2 shrink-0 rounded-full" style={{background:k.color}}/>{k.label}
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
