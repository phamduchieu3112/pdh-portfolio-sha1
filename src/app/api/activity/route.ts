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
    const [latest, details] = await Promise.all([github(base + "/releases/latest"), github(base)]);
    if (!latest?.tag_name || !latest?.published_at || !Array.isArray(latest.assets)) return null;
    return {
      id, version: latest.tag_name, date: latest.published_at.slice(0, 10),
      downloads: latest.assets.reduce((sum: number, asset: {download_count: number}) => sum + asset.download_count, 0),
      stars: details?.stargazers_count,
    };
  }));
  const events = await github("users/" + user + "/events/public?per_page=100");
  const today = Date.now();
  const days = Array.from({ length: 84 }, (_, i) => ({
    day: new Date(today - (83 - i) * 86400000).toISOString().slice(0, 10), count: 0,
  }));
  if (Array.isArray(events)) {
    for (const event of events) {
      const day = days.find(d => event.created_at?.startsWith(d.day));
      if (day) day.count++;
    }
  }
  return { days: days.some(d => d.count) ? days : [], releases: releases.filter(Boolean) };
}

export async function GET() {
  return Response.json(await getActivity(), { headers: { "Cache-Control": "public, max-age=900" } });
}
