import type { MetadataRoute } from "next";
import projects from "@/data/projects";
import { config } from "@/data/config";
import { getBlogPosts } from "@/lib/mdx";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getBlogPosts().map((post) => ({
    url: `${config.site}/blogs/${post.slug}`,
    lastModified: new Date(post.metadata.publishedAt),
    changeFrequency: "yearly" as const,
    priority: 0.5,
  }));

  return [
    {
      url: config.site,
      changeFrequency: "monthly",
      priority: 1,
    },
    ...(posts.length ? [{
      url: `${config.site}/blogs`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
    }] : []),
    ...projects.map(p => ({ url: config.site + "/projects/" + p.id })),
    ...posts,
  ];
}
