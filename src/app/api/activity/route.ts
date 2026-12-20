import { cacheLife } from "next/cache";
import { config } from "@/data/config";

async function github(path: string) {
  try {
    const res = await fetch("https://api.github.com/" + path, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "pdh-portfolio" },
      signal: AbortSignal.timeout(4000),
    });
    if (res.ok) return await res.json();
  } catch { /* The portfolio works without GitHub. */ }
}

async function getActivity() {
  "use cache";
  cacheLife({ stale: 1800, revalidate: 3600, expire: 86400 });
  const user = config.githubUsername;
  const apps = { pdhkey: "pdh-key-releases", "gia-lo": "hz", "pdh-cut": "pdh-cut" };
  const releases = await Promise.all(Object.entries(apps).map(async ([id, repo]) => {
    const base = "repos/" + user + "/" + repo;
    const latest = await github(base + "/releases/latest");
    if (!latest?.tag_name || !latest?.published_at) return null;
    return { id, version: latest.tag_name, date: latest.published_at.slice(0, 10) };
  }));
  const pages = await Promise.all([1, 2, 3].map(page =>
    github("users/" + user + "/events/public?per_page=100&page=" + page)));
  const events = new Map<string,string>(pages.flatMap(page => Array.isArray(page) ? page : [])
    .map(event => [event.id, event.created_at] as const));
  const today = Date.now();
  const days = Array.from({ length: 28 }, (_, i) => ({
    day: new Date(today - (27 - i) * 86400000).toISOString().slice(0, 10), count: 0,
  }));
  for (const timestamp of events.values()) {
    const day = days.find(d => timestamp?.startsWith(d.day));
    if (day) day.count++;
  }
  return { days: days.some(d => d.count) ? days : [], releases: releases.filter(Boolean) };
}

export async function GET() {
  return Response.json(await getActivity(), { headers: { "Cache-Control": "public, max-age=900" } });
}
