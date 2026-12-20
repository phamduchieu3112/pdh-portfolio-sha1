"use client";

import { Check, Copy, Linkedin, Mail, MapPin } from "lucide-react";
import { useState } from "react";
import { config } from "@/data/config";
import ContactForm from "../ContactForm";
import { usePreferences } from "../preferences";

export default function ContactSection() {
  const { vi } = usePreferences();
  const [copy, setCopy] = useState<"idle" | "done" | "manual">("idle");
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(config.email);
      setCopy("done");
    } catch {
      const node = document.getElementById("contact-address");
      if (node) window.getSelection()?.selectAllChildren(node);
      setCopy("manual");
    }
  }
  return <section id="contact" data-no-custom-cursor="true" className="panel relative py-20 lg:py-28">
    <div className="wrap grid items-start gap-9 lg:grid-cols-[.86fr_1.14fr] lg:gap-20">
      <div>
        <p className="eyebrow">{vi ? "Liên hệ" : "Contact"}</p>
        <h2 className="display">{vi ? "Cùng làm việc" : "Let’s work together"}<span className="ink">.</span></h2>
        <p className="my-6 max-w-sm text-base leading-7 text-muted-foreground">{vi ? "Bạn có ý tưởng dự án hoặc cơ hội hợp tác? Gửi email hoặc để lại lời nhắn cho mình." : "Have a project in mind or a role to discuss? Email me directly or leave a message."}</p>
        <div className="flex flex-wrap items-center gap-x-1">
          <a id="contact-address" href={"mailto:" + config.email} className="break-all text-[14px] min-[375px]:text-[15px] font-semibold underline decoration-blue-400/60 underline-offset-4 sm:text-lg">{config.email}</a>
          <button type="button" onClick={copyEmail} aria-label={vi ? "Sao chép email" : "Copy email"} className="icon-control">{copy === "done" ? <Check size={18}/> : <Copy size={18}/>}</button>
        </div>
        <p className="ink text-sm" role="status">{copy === "done" ? vi ? "Đã sao chép email" : "Email copied" : copy === "manual" ? vi ? "Hãy sao chép địa chỉ đã chọn." : "Copy the selected address." : ""}</p>
        <div className="mt-5 flex flex-wrap items-center gap-4 text-sm">
          <a className="action" href={config.social.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={16}/>LinkedIn</a>
          <span className="flex items-center gap-2 text-muted-foreground"><MapPin size={16}/>{vi ? "Hà Nội" : "Hanoi"} · UTC+7</span>
        </div>
      </div>
      <div className="surface min-w-0 p-5 sm:p-8">
        <h3 className="mb-6 flex items-center gap-3 text-lg font-semibold"><Mail className="ink" size={21}/>{vi ? "Gửi lời nhắn" : "Send a message"}</h3>
        <ContactForm/>
      </div>
    </div>
  </section>;
}
