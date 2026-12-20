"use client";

import Link from "next/link";
import { usePreferences } from "../preferences";
import { ReleaseInfo } from "../activity";
import { studies, viet } from "@/data/studies";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, Download, Github, X } from "lucide-react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import projects, { type Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { Button } from "../ui/button";
import {
  ResponsiveDialog,
  ResponsiveDialogClose,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import ScrollingPreview from "../scrolling-preview";

const filters = ["All", "Desktop", "Web", "Mobile", "AI", "Tools", "Extensions"] as const;
type Filter = (typeof filters)[number];

export default function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const { vi } = usePreferences();
  const labels: Record<Filter, string> = { All: "Tất cả", Desktop: "Máy tính", Web: "Web", Mobile: "Di động", AI: "AI", Tools: "Công cụ", Extensions: "Tiện ích" };
  const tags = {
    Mobile: ["personal-tutor", "module-shadowrocket-ios"],
    AI: ["ai-tutor", "pdh-cut"],
    Tools: ["pdhkey", "pdhconvert", "pdh-studio", "studocu-downloader", "module-shadowrocket-ios"],
  };
  const visible = projects.filter(p => filter === "All" || p.group === filter ||
    ((filter === "Mobile" || filter === "AI" || filter === "Tools") && tags[filter].includes(p.id)));
  const featured = visible.filter((project) => project.highlight);
  const others = visible.filter((project) => !project.highlight);

  // Filtering changes the scroll position at which the keyboard moves to Contact.
  useEffect(() => {
    const frame = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => cancelAnimationFrame(frame);
  }, [filter]);

  return (
    <section id="projects" aria-labelledby="projects-heading" className="relative isolate pb-24 pt-24">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 panel" />
      <div className="wrap">
        <div className="mb-7 flex flex-col gap-5 md:mb-10 xl:flex-row xl:items-end xl:justify-between">
          <h2 id="projects-heading" className="display flex items-start gap-3">
            {vi ? "Dự án" : "Projects"}
            <span aria-hidden="true" className="mt-1 font-sans text-base font-medium tracking-normal text-muted-foreground md:text-xl">
              ({visible.length})
            </span>
          </h2>
          <div role="group" aria-label="Filter projects" className="project-filters flex w-fit max-w-full flex-wrap rounded-3xl border bg-background/90 p-1 backdrop-blur-md">
            {filters.map((group) => (
              <button
                key={group}
                type="button"
                aria-pressed={filter === group}
                onClick={() => setFilter(group)}
                className={cn(
                  "min-h-11 min-w-11 rounded-full px-2.5 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 sm:px-4",
                  filter === group
                    ? "bg-foreground text-background"
                    : "text-muted-foreground hover:bg-secondary hover:text-foreground",
                )}
              >
                {vi ? labels[group] : group}
              </button>
            ))}
          </div>
          <span role="status" className="sr-only">{visible.length} {vi ? "dự án" : "projects shown"}</span>
        </div>

        {featured.length > 0 && (
          <div className={cn("mb-6 grid gap-5", featured.length >= 3 && "md:grid-cols-3", featured.length === 2 && "sm:grid-cols-2")}>
            {featured.map((project) => <ProjectCard key={project.id} project={project} wide={featured.length === 1} />)}
          </div>
        )}
        <div className="grid gap-3 md:grid-cols-2 md:gap-x-5 md:gap-y-4">
          {others.map((project) => <ProjectCard key={project.id} project={project} />)}
        </div>
      </div>
    </section>
  );
}

function ProjectLogo({ project }: { project: Project }) {
  return (
    <Image
      src={project.logo}
      alt=""
      width={44}
      height={44}
      unoptimized
      className={cn(
        "size-10 shrink-0 rounded-xl object-contain",
        project.lightLogoSurface && "bg-white p-1",
      )}
    />
  );
}

function ProjectCard({ project, wide }: { project: Project; wide?: boolean }) {
  const { vi } = usePreferences();
  const { title, src } = project;
  const highlight = vi ? viet[project.id]?.[2] : project.highlight;
  const category = vi ? viet[project.id]?.[0] : project.category;

  return (
    <ResponsiveDialog>
      <ResponsiveDialogTrigger
        aria-label={title}
        className={cn(
          "group flex min-w-0 overflow-hidden rounded-2xl border border-foreground/10 bg-card text-left shadow-sm transition-colors hover:border-foreground/40 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 dark:bg-[#101622]",
          highlight ? "flex-col" : "items-center gap-3 p-3 sm:gap-5 sm:pr-5",
          wide && "sm:flex-row sm:items-center",
        )}
      >
        <span className={cn(
          "relative block shrink-0 overflow-hidden bg-secondary",
          highlight ? "aspect-[9/5] w-full" : "grid h-16 w-20 place-items-center rounded-xl sm:h-20 sm:w-32",
          wide && "sm:w-2/5",
        )}>
          <ScrollingPreview src={src} />
          {!highlight && (
            <span className="relative rounded-xl bg-slate-950/65 shadow-lg ring-1 ring-white/25 backdrop-blur-sm">
              <ProjectLogo project={project} />
            </span>
          )}
        </span>
        <span className={cn("flex min-w-0 flex-1 flex-col justify-start", highlight && "w-full p-5 md:p-4 lg:p-5 xl:p-6")}>
          <span className="flex items-center gap-3 md:gap-2 lg:gap-3">
            {highlight && <ProjectLogo project={project} />}
            <span className="min-w-0 flex-1">
              <span className={cn("block text-balance font-bold leading-tight", highlight ? "text-xl md:text-base lg:text-xl xl:text-2xl" : "text-base sm:text-lg")}>
                {title}
              </span>
              {!highlight && <span className="mt-1 block text-sm text-muted-foreground">{category}</span>}
            </span>
            <ArrowUpRight aria-hidden="true" className="size-5 shrink-0 text-muted-foreground group-hover:text-foreground md:max-lg:hidden" />
          </span>
          {highlight && <span className="mt-4 block text-[15px] leading-relaxed text-muted-foreground">{highlight}</span>}
        </span>
      </ResponsiveDialogTrigger>
      <ProjectDetails project={project} />
    </ResponsiveDialog>
  );
}

function ProjectDetails({ project }: { project: Project }) {
  const { vi } = usePreferences();
  const { title, skills, github, live } = project;
  const [category, description] = vi ? viet[project.id] : [project.category, project.description];
  const study = studies.some(note => note.id === project.id);
  const download = live.endsWith("/releases");
  const technologies = Array.from(new Set([...skills.frontend, ...skills.backend]));

  return (
    <ResponsiveDialogContent className="md:block md:max-h-[85dvh] md:max-w-xl md:overflow-y-auto md:rounded-3xl md:p-8" data-lenis-prevent>
      <div className="flex items-center gap-3 pb-5 pt-4 md:pr-6 md:pt-0">
        <ProjectLogo project={project} />
        <div className="min-w-0 flex-1">
          <ResponsiveDialogTitle className="text-lg font-bold md:text-2xl">{title}</ResponsiveDialogTitle>
          <p className="mt-1 text-sm text-muted-foreground">{category}</p>
          <p className="ink mt-1 text-xs">{live.endsWith("/releases") ? (vi ? "Có bản tải về" : "Download available") : live ? (vi ? "Đang hoạt động" : "Live") : github ? (vi ? "Mã nguồn công khai" : "Public source") : (vi ? "Dự án riêng" : "Private project")}</p>
        </div>
        <ResponsiveDialogClose aria-label="Close" className="grid size-11 shrink-0 place-items-center rounded-full bg-muted md:hidden">
          <X aria-hidden="true" className="size-5" />
        </ResponsiveDialogClose>
      </div>
      <ResponsiveDialogDescription className="border-t pt-5 text-base leading-relaxed text-foreground/85">
        {description}
      </ResponsiveDialogDescription>
      <ul aria-label="Technologies" className="my-6 flex flex-wrap gap-2">
        {technologies.map(({ title, icon }) => (
          <li key={title} className="flex items-center gap-2 rounded-lg bg-secondary px-3 py-2 text-sm">
            {icon && <span aria-hidden="true" className="flex">{icon}</span>}
            {title}
          </li>
        ))}
      </ul>
      <ReleaseInfo id={project.id}/>
      <ResponsiveDialogClose asChild>
        <Link href={"/projects/" + project.id} className="action mb-3">
        {study ? vi ? "Đọc bài kỹ thuật" : "Read case study" : vi ? "Trang dự án" : "Project page"}<ArrowUpRight size={16}/>
        </Link>
      </ResponsiveDialogClose>
      {(github || live) && (
        <div className="flex flex-wrap gap-3 pb-2 md:pb-0">
          {live && (
            <Button asChild size="lg" className="gap-2 rounded-xl">
              <a href={live} target="_blank" rel="noopener noreferrer">
                {download ? vi ? "Bản phát hành" : "Releases" : vi ? "Mở trang" : "Visit site"}
                {download ? <Download className="size-4" aria-hidden="true" /> : <ArrowUpRight className="size-4" aria-hidden="true" />}
              </a>
            </Button>
          )}
          {github && (
            <Button asChild size="lg" variant="outline" className="gap-2 rounded-xl hover:bg-secondary">
              <a href={github} target="_blank" rel="noopener noreferrer">
                <Github className="size-4" aria-hidden="true" /> GitHub
              </a>
            </Button>
          )}
        </div>
      )}
    </ResponsiveDialogContent>
  );
}
