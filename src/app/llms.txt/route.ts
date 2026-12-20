import { config } from "@/data/config";
import { EXPERIENCE } from "@/data/constants";
import projects from "@/data/projects";
import { getBlogPosts } from "@/lib/mdx";

export function GET() {
  const projectLines = projects.map((p) => {
    const url = p.live || p.github || config.site + "/projects/" + p.id;
    const title = url ? `[${p.title}](${url})` : p.title;
    const source = p.live && p.github ? ` [Source](${p.github})` : "";
    return `- ${title} (${p.category}): ${p.description}${source}`;
  });

  const experience = EXPERIENCE.flatMap((e) => [
    `### ${e.title}, ${e.company}`,
    e.periods.map((p) => `${p.start} - ${p.end}`).join(", "),
    "",
    ...e.description.map((d) => `- ${d}`),
    "",
  ]);

  const posts = getBlogPosts().map(
    (post) => `- [${post.metadata.title}](${config.site}/blogs/${post.slug})`
  );

  const body = [
    `# ${config.author}`,
    "",
    `> ${config.tagline}`,
    "",
    `Site: ${config.site}`,
    "",
    "## Projects",
    "",
    ...projectLines,
    "",
    "## Experience",
    "",
    ...experience,
    "## Writing",
    "",
    `- [Blog](${config.site}/blogs)`,
    ...posts,
    "",
    "## Contact",
    "",
    `- Email: ${config.email}`,
    `- Contact form: ${config.site}/#contact`,
    `- GitHub: ${config.social.github}`,
    `- LinkedIn: ${config.social.linkedin}`,
    `- X: ${config.social.twitter}`,
    `- Instagram: ${config.social.instagram}`,
    `- Facebook: ${config.social.facebook}`,
    "",
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
