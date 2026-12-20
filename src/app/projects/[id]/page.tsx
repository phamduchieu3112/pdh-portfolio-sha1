import { notFound } from "next/navigation";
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
  return { title: p.title + " | Pham Duc Hieu", description: p.description, alternates: { canonical: "/projects/" + p.id } };
}

export default async function Page({ params }: Props) {
  const { id } = await params;
  if (!projects.some(item => item.id === id)) notFound();
  return <ProjectArticle id={id}/>;
}
