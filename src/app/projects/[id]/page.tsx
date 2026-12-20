import { notFound } from "next/navigation";
import { config } from "@/data/config";
import projects from "@/data/projects";
import ProjectArticle from "./project-article";

type Props = { params: Promise<{id: string}> };

export function generateStaticParams() {
  return projects.map(({id}) => ({ id }));
}

export async function generateMetadata({ params }: Props) {
  const { id } = await params;
  const p = projects.find(item => item.id === id);
  if (!p) notFound();
  const url = config.site + "/projects/" + p.id;
  const title = p.title + " | " + config.author;
  const images = [config.site + "/share/" + p.id + ".jpg"];
  return {
    title, description: p.description, alternates: { canonical: url },
    openGraph: { title, description: p.description, url, images, type: "website" },
    twitter: { card: "summary_large_image", title, description: p.description, images },
  };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!projects.some(item => item.id === id)) notFound();
  return <ProjectArticle id={id}/>;
}
