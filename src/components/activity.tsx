"use client";

import { useEffect, useState } from "react";
import { usePreferences } from "./preferences";
import { ArrowUpRight, Github } from "lucide-react";
import { config } from "@/data/config";

type Activity = {
  days: { day: string; count: number }[];
  releases: { id: string; version: string; date: string; downloads: number; stars?: number }[];
};

let request: Promise<Activity> | undefined;

function useActivity() {
  const [data, setData] = useState<Activity>();
  useEffect(() => {
    request ??= fetch("/api/activity").then(r => r.json());
    request.then(setData).catch(() => { request = undefined; });
  }, []);
  return data;
}

export function ActivityCard() {
  const data = useActivity();
  const { vi } = usePreferences();
  return <a href={config.social.github} target="_blank" rel="noopener" className="surface flex min-h-[216px] flex-col justify-between gap-4 p-6 hover:border-blue-500">
    <span className="flex items-center gap-2 font-bold"><Github size={18}/> GitHub <ArrowUpRight size={18} className="ml-auto"/></span>
    {data?.days?.length ? <>
      <span className="grid w-full max-w-xs grid-flow-col grid-rows-7 gap-1" style={{gridTemplateRows:"repeat(7, 1fr)"}} aria-hidden="true">
        {data.days.map(d => <span key={d.day} title={d.day + " · " + d.count} className="h-2.5 rounded-sm bg-blue-500" style={{opacity: d.count ? Math.min(.32 + d.count * .15, 1) : .12}}/>)}
      </span>
      <span className="text-xs text-muted-foreground">{vi ? "Hoạt động công khai gần đây · tối đa 100 sự kiện" : "Recent public activity · up to 100 events"}</span>
    </> : <span className="ink">@{config.githubUsername}</span>}
  </a>;
}
export function ReleaseInfo({ id }: { id: string }) {
  const { vi } = usePreferences();
  const release = useActivity()?.releases?.find(item => item.id === id);
  if (!release) return null;
  return <p className="mb-5 text-sm leading-6 text-muted-foreground">
    <b className="ink">{release.version}</b> · {release.date} · {release.downloads} {vi ? "lượt tải bản này" : "release downloads"}
    {typeof release.stars === "number" && " · ★ " + release.stars}
  </p>;
}
