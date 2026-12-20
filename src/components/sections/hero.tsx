"use client";

import { ArrowDown, ArrowUpRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { usePreferences } from "../preferences";
import { config } from "@/data/config";
import { SKILLS } from "@/data/constants";
import { useMediaQuery } from "@/hooks/use-media-query";
import { useSceneStatus } from "@/lib/scene-health";

export default function HeroSection() {
  const { vi } = usePreferences();
  const shortPhone = useMediaQuery("(max-width: 767px) and (max-height: 809px)");
  const ready = useSceneStatus() === "ready" && !shortPhone;
  return <section id="hero" className="hero relative">
    <div className="wrap hero-layout">
      <div className="hero-copy">
        <p className="eyebrow"><span className="size-2 rounded-full bg-teal-400 ring-4 ring-teal-400/15" />{vi ? "Hà Nội, Việt Nam" : "Hanoi, Vietnam"}</p>
        <h1 className="hero-name">{vi ? "Phạm" : "Pham"}<br/><span>{vi ? "Đức Hiếu" : "Duc Hieu"}</span></h1>
        <p className="mt-5 text-lg font-semibold tracking-tight md:text-2xl">{vi ? "Kỹ sư phần mềm & AI" : "AI & Software Engineer"}</p>
        <p className="mt-3 max-w-[28rem] text-balance leading-relaxed text-muted-foreground md:text-lg">
          {vi ? "Mình học Kỹ thuật Robot tại VNU-UET và phát triển bộ gõ, ứng dụng máy tính và công cụ AI chạy trên thiết bị." : "I build native apps, developer tools and on-device AI while studying Robotics Engineering at VNU-UET."}
        </p>
        <div className="mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="action primary">{vi ? "Xem dự án" : "Explore projects"}<ArrowUpRight size={17}/></a>
          <a className="action" href="/Pham-Duc-Hieu-CV.pdf" download><Download size={16}/>{vi ? "Tải CV" : "Download CV"}</a>
        </div>
        <div className="mt-4 flex items-center gap-1">
          <a href="#contact" className="mr-2 flex min-h-11 items-center gap-2 text-sm hover:underline"><Mail size={17}/>{vi ? "Liên hệ" : "Contact me"}</a>
          <a href={config.social.github} className="icon-control" aria-label="GitHub" target="_blank" rel="noopener"><Github size={19}/></a>
          <a href={config.social.linkedin} className="icon-control" aria-label="LinkedIn" target="_blank" rel="noopener"><Linkedin size={19}/></a>
        </div>
      </div>
      {!ready && <div aria-hidden="true" className="still-board">
        {SKILLS.map(key => <i key={key.name} style={{ backgroundColor:key.keyboardColor }}><i style={{maskImage:"url(" + key.icon + ")"}}/></i>)}
      </div>}
    </div>
    <a className="icon-control absolute bottom-4 left-1/2 -translate-x-1/2" href="#about" aria-label={vi ? "Giới thiệu" : "About"}><ArrowDown size={20}/></a>
  </section>;
}
