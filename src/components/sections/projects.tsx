"use client";
import React, { useState } from "react";
import {
  ResponsiveDialog,
  ResponsiveDialogContent,
  ResponsiveDialogDescription,
  ResponsiveDialogTitle,
  ResponsiveDialogTrigger,
} from "../ui/responsive-dialog";
import { Button } from "../ui/button";
import { FloatingDock } from "../ui/floating-dock";
import { ScrollArea } from "../ui/scroll-area";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { motion } from "motion/react";

import projects, { Project } from "@/data/projects";
import { cn } from "@/lib/utils";
import { SectionHeader } from "./section-header";

import SectionWrapper from "../ui/section-wrapper";
import ScrollingPreview from "../scrolling-preview";

const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="max-w-7xl mx-auto md:min-h-[130vh] px-4">
      <SectionHeader id="projects" title="Projects" />
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </SectionWrapper>
  );
};

const ProjectsLinks = ({ live, github }: Pick<Project, "live" | "github">) => {
  if (!live && !github) return null;

  return (
    <div className="flex shrink-0 items-center gap-2">
      {github && (
        <Button asChild variant="ghost" size="sm">
          <Link href={github} target="_blank" rel="noopener">GitHub</Link>
        </Button>
      )}
      {live && (
        <Button asChild size="sm">
          <Link href={live} target="_blank" rel="noopener" className="gap-2">
            Visit
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </Button>
      )}
    </div>
  );
};

const ProjectLogo = ({ project, compact = false }: { project: Project; compact?: boolean }) => {
  const lightSurface = project.id === "happy-land" || project.id === "pdh-studio";

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center shadow-xl ring-1 ring-white/25 backdrop-blur-md",
        lightSurface ? "bg-white/95" : "bg-slate-950/60 dark:bg-slate-950/70",
        compact
          ? "h-11 w-11 rounded-xl p-1 md:h-12 md:w-12"
          : "h-16 w-16 rounded-2xl p-2 transition-transform duration-300 motion-safe:group-hover:scale-105 md:h-20 md:w-20 md:p-2.5",
      )}
    >
      {/* App marks are already sized for display and include local SVGs. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={project.logo}
        alt={`${project.title} logo`}
        className="h-full w-full object-contain"
        loading={compact ? "eager" : "lazy"}
      />
    </div>
  );
};

const ProjectCard = ({ project }: { project: Project }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="flex items-center justify-center">
      <ResponsiveDialog>
        <ResponsiveDialogTrigger aria-label={project.title} className="bg-transparent flex justify-center w-full">
          <div
            className="group relative h-auto min-h-52 w-full max-w-[400px] overflow-hidden rounded-lg ring-1 ring-white/5"
            style={{ aspectRatio: "3/2" }}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            onFocus={() => setIsHovered(true)}
            onBlur={() => setIsHovered(false)}
          >
            <ScrollingPreview
              src={project.src}
              alt={project.title}
              isHovered={isHovered}
            />
            <div className="pointer-events-none absolute inset-x-0 bottom-24 top-5 flex items-center justify-center">
              <ProjectLogo project={project} />
            </div>
            <div className="absolute w-full h-24 bottom-0 left-0 bg-gradient-to-t from-background via-background/80 to-transparent pointer-events-none z-10">
              <div className="flex flex-col h-full items-start justify-end p-4">
                <div className="text-lg text-left [text-shadow:0_1px_4px_rgba(0,0,0,0.6)]">
                  {project.title}
                </div>
                <div className="text-xs bg-primary text-primary-foreground rounded-lg w-fit px-2">
                  {project.category}
                </div>
              </div>
            </div>
          </div>
        </ResponsiveDialogTrigger>

        <ResponsiveDialogContent className="md:max-w-4xl md:h-[85vh] md:!flex md:flex-col md:overflow-hidden md:p-0 md:gap-0">
          {/* Sticky header */}
          <div className="shrink-0 border-b border-border bg-background/80 backdrop-blur-sm px-4 py-5 md:px-8">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-3.5">
                <ProjectLogo project={project} compact />
                <div className="min-w-0">
                  <ResponsiveDialogTitle className="font-display text-xl md:text-2xl font-bold text-foreground tracking-tight">
                    {project.title}
                  </ResponsiveDialogTitle>
                  <span className="mt-2 inline-block text-[11px] uppercase tracking-widest text-muted-foreground border border-border rounded-full px-3 py-0.5">
                    {project.category}
                  </span>
                </div>
              </div>
              <ProjectsLinks live={project.live} github={project.github} />
            </div>
          </div>

          {/* Scrollable content */}
          <ScrollArea className="flex-1" type="always" data-lenis-prevent>
            <div className="px-8 py-8">
              {/* Tech stack */}
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 }}
                className="flex flex-col md:flex-row gap-6 md:gap-10 mb-10"
              >
                {project.skills.frontend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Frontend
                    </span>
                    <FloatingDock items={project.skills.frontend} />
                  </div>
                )}
                {project.skills.backend?.length > 0 && (
                  <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground font-medium">
                      Backend
                    </span>
                    <FloatingDock items={project.skills.backend} />
                  </div>
                )}
              </motion.div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-border to-transparent mb-10" />

              {/* Project content */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ResponsiveDialogDescription className="text-base leading-relaxed">
                  {project.description}
                </ResponsiveDialogDescription>
              </motion.div>
            </div>
          </ScrollArea>

        </ResponsiveDialogContent>
      </ResponsiveDialog>
    </div>
  );
};

export default ProjectsSection;
