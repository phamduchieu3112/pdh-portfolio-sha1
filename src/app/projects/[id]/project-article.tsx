"use client";

import { HomeAnchor } from "@/components/home-anchor";

import { useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowUpRight, Github, Check } from "lucide-react";
import projects from "@/data/projects";
import { studies, viet } from "@/data/studies";
import { usePreferences } from "@/components/preferences";
import { ReleaseInfo } from "@/components/activity";

function TuitionExample() {
  const { vi } = usePreferences();
  const [days, setDays] = useState([true, true, false, true]);
  return <div className="surface my-6 p-6">
    <p className="mb-4 text-sm">{vi ? "Thử điểm danh trên dữ liệu mẫu" : "Try checking in a sample lesson"}</p>
    <div className="flex flex-wrap gap-2">
      {days.map((done, index) => <button key={index} className={done ? "action primary" : "action"} aria-pressed={done}
        onClick={() => setDays(prev => prev.map((value,i) => i === index ? !value : value))}>
        {done && <Check size={14}/>}{vi ? "Buổi" : "Lesson"} {index+1}
      </button>)}
    </div>
    <p aria-live="polite" className="ink mt-5 font-bold">{days.filter(Boolean).length} × 200.000 ₫ = {(days.filter(Boolean).length * 200000).toLocaleString("vi-VN")} ₫</p>
  </div>;
}

export default function ProjectArticle({ id }: { id: string }) {
  const { vi } = usePreferences();
  const p = projects.find(item => item.id === id)!;
  const note = studies.find(item => item.id === id);
  const lang = vi ? 1 : 0;
  const skills = [...new Set([...p.skills.frontend,...p.skills.backend])];
  return <main className="panel relative min-h-screen px-5 pb-24 pt-28">
    <article className="mx-auto max-w-3xl">
      <HomeAnchor section="projects" className="ink mb-10 inline-flex items-center gap-2 text-sm"><ArrowLeft size={16}/>{vi ? "Tất cả dự án" : "All projects"}</HomeAnchor>
      <div className="mb-6 flex items-center gap-3">
        <Image unoptimized src={p.logo} width={48} height={48} alt="" className="size-12 rounded-xl bg-white object-contain"/>
        <span className="font-bold">{note ? p.title : vi ? viet[id][0] : p.category}</span>
      </div>
      <h1 className="display">{note ? note.title[lang] : p.title}</h1>
      <p className="mb-6 mt-6 text-lg leading-8 text-muted-foreground">{vi ? viet[id][1] : p.description}</p>
      <ReleaseInfo id={id}/>
      <div className="flex flex-wrap gap-3">
        {p.live && <a href={p.live} target="_blank" rel="noopener" className="action primary">{p.live.endsWith("/releases") ? (vi ? "Bản phát hành" : "Releases") : vi ? "Xem website" : "Visit site"}<ArrowUpRight size={17}/></a>}
        {p.github && <a href={p.github} target="_blank" rel="noopener" className="action"><Github size={17}/>GitHub</a>}
        {!p.live && !p.github && <span className="action">{vi ? "Dự án riêng" : "Private project"}</span>}
      </div>
      <Image unoptimized priority src={id === "pdhkey" ? "/assets/pdhkey-typing.png" : p.src} alt={id === "pdhkey" ? "PDHKey · Kiểu gõ & Phím tắt" : ""}
        className="my-9 h-auto w-full rounded-2xl border" width={id === "pdhkey" ? 1193 : 720} height={id === "pdhkey" ? 851 : 400}/>
      {note && [note.problem, note.design, note.example].map((text,i) => <section key={i} className="my-9">
        <h2 className="mb-4 text-2xl font-semibold">{(vi ? ["Bài toán","Thiết kế","Ví dụ"] : ["The problem","Design","A worked example"])[i]}</h2>
        <p className="text-lg leading-8 text-foreground/85">{text[lang]}</p>
        {i === 2 && id === "personal-tutor" && <TuitionExample/>}
      </section>)}
      <div className="mt-9 flex flex-wrap gap-2 border-t pt-6">
        {skills.map(s => <span key={s.title} className="rounded-lg bg-secondary px-3 py-2 text-sm">{s.title}</span>)}
      </div>
      <HomeAnchor section="contact" className="action mt-10">{vi ? "Liên hệ" : "Contact me"}<ArrowUpRight size={17}/></HomeAnchor>
    </article>
  </main>;
}
