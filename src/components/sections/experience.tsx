"use client";

import { BriefcaseBusiness, GraduationCap, ArrowUpRight } from "lucide-react";
import { EXPERIENCE } from "@/data/constants";
import { usePreferences } from "../preferences";
import { ActivityCard } from "../activity";
import projects from "@/data/projects";
import { Writing } from "../writing";

export function About() {
  const { vi } = usePreferences();
  return <section id="about" className="panel relative pb-4 pt-24">
    <div className="wrap grid gap-4 md:grid-cols-[1.6fr_1fr] lg:grid-cols-[2.1fr_.8fr_1.1fr]">
      <div className="surface p-6 sm:p-8">
        <p className="eyebrow">{vi ? "Giới thiệu" : "About me"}</p>
        <h2 className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">{vi ? "Từ lớp học đến dòng lệnh" : "From the classroom to the terminal"}</h2>
        <p className="mt-4 leading-7 text-muted-foreground">{vi ? "Mình thích viết phần mềm cho những việc thường ngày. Việc dạy thêm gợi ý cho mình cách kết hợp lịch học và học phí. Việc viết tài liệu song ngữ dẫn mình đến bài toán gõ tiếng Việt xen lẫn mã nguồn." : "I like building software around everyday routines. Tutoring led me to put attendance and tuition in one calendar. Writing bilingual documentation got me interested in switching between Vietnamese and code."}</p>
      </div>
      <a href="#projects" className="flex flex-col justify-between gap-4 rounded-[1.25rem] bg-gradient-to-br from-blue-600 to-indigo-700 p-6 text-white">
        <ArrowUpRight size={26} className="self-end"/>
        <span className="font-display text-6xl font-bold">{projects.length}</span>
        <span>{vi ? "Dự án đã chọn" : "Selected projects"}</span>
      </a>
      <div className="grid md:max-lg:col-span-2"><ActivityCard/></div>
    </div>
  </section>;
}

export default function ExperienceSection() {
  const { vi } = usePreferences();
  return <section id="experience" className="panel relative py-24">
    <div className="wrap">
      <h2 className="display">{vi ? "Học vấn & kinh nghiệm" : "Education & experience"}</h2>
      <div className="relative mt-9 grid gap-5 md:grid-cols-2">
        {EXPERIENCE.map((entry,i) => {
          const Icon = i ? BriefcaseBusiness : GraduationCap;
          return <article key={entry.company} className="surface p-6 md:p-8">
            <div className="eyebrow"><Icon size={20}/>{i ? "Teracom" : "VNU-UET"}{!i && <span className="ml-auto text-xs tracking-normal">2025 – {vi ? "nay" : "Present"}</span>}</div>
            <h3 className="text-xl font-bold">{vi ? i ? "Phát triển phần mềm" : "Kỹ thuật Robot" : entry.title}</h3>
            <p className="mt-2 text-sm">{vi && !i ? "Trường Đại học Công nghệ, ĐHQGHN" : entry.company}</p>
            <p className="mt-4 leading-7 text-muted-foreground">{vi ? i ? "Tham gia phát triển, kiểm thử và bảo trì tính năng phần mềm với TypeScript, Node.js và PostgreSQL." : "Sinh viên ngành Kỹ thuật Robot tại Hà Nội. Mình quan tâm đến AI ứng dụng và phần mềm điều khiển hệ thống vật lý." : entry.description[0]}</p>
          </article>;
        })}
      </div>
      <Writing/>
    </div>
  </section>;
}
