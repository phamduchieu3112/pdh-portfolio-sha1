"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { studies } from "@/data/studies";
import { usePreferences } from "./preferences";

export function Writing({ standalone = false }: { standalone?: boolean }) {
  const { vi } = usePreferences();
  const Heading = standalone ? "h1" : "h2";
  return <div className={standalone ? "" : "mt-24"}>
    <Heading className="display">{vi ? "Ghi chép kỹ thuật" : "Engineering notes"}</Heading>
    <div className="mt-9 border-t">
      {studies.map(note => <Link key={note.id} href={"/projects/" + note.id} className="grid items-center gap-2 border-b py-6 hover:text-blue-500 sm:grid-cols-[12rem_1fr_auto]">
        <span className="ink text-sm font-semibold">{note.name}</span>
        <span className="text-lg font-semibold sm:text-xl">{note.title[vi ? 1 : 0]}</span>
        <ArrowUpRight className="hidden sm:block"/>
      </Link>)}
    </div>
  </div>;
}
