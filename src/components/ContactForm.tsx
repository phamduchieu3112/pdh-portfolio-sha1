"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { z } from "zod";
import { config } from "@/data/config";
import { usePreferences } from "./preferences";

type Field = "fullName" | "email" | "message";

export default function ContactForm() {
  const { vi } = usePreferences();
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [errors, setErrors] = useState<Partial<Record<Field,boolean>>>({});
  const fields = {
    fullName: [vi ? "Họ tên" : "Full name", vi ? "Tên của bạn" : "Your name", vi ? "Nhập ít nhất 2 ký tự." : "Enter at least 2 characters."],
    email: ["Email", "you@example.com", vi ? "Kiểm tra lại email." : "Enter a valid email."],
    message: [vi ? "Lời nhắn" : "Message", vi ? "Bạn muốn trao đổi điều gì?" : "Tell me about your project", vi ? "Nhập ít nhất 10 ký tự." : "Enter at least 10 characters."],
  };
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === "sending") return;
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const result = z.object({ fullName: z.string().trim().min(2), email: z.string().trim().email(), message: z.string().trim().min(10) }).safeParse(data);
    if (!result.success) {
      setErrors(Object.fromEntries(result.error.issues.map(issue => [issue.path[0], true])));
      form.querySelector<HTMLElement>('[name="' + result.error.issues[0].path[0] + '"]')?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("/api/send", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(result.data) });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus("sent");
    } catch { setStatus("error"); }
  }
  function field(name: Field) {
    const [label, placeholder, error] = fields[name];
    const props = {
      name, id: name, placeholder, required: true,
      "aria-invalid": !!errors[name], "aria-describedby": errors[name] ? name + "-error" : undefined,
      className: "mt-2 block w-full rounded-xl border border-foreground/15 bg-background/70 px-4 py-3 text-base text-foreground outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/25",
      onChange: () => {
        if (errors[name]) setErrors(prev => ({...prev, [name]: false}));
        if (status !== "idle") setStatus("idle");
      },
    };
    return <div className="min-w-0 text-sm">
      <label htmlFor={name}>{label}</label>
      {name === "message" ? <textarea {...props} rows={5} maxLength={5000}/> :
        <input {...props} type={name === "email" ? "email" : "text"} autoComplete={name === "email" ? "email" : "name"} maxLength={name === "email" ? 254 : 120}/>}
      {errors[name] && <p role="alert" id={name + "-error"} className="mt-1 text-red-600 dark:text-red-300">{error}</p>}
    </div>;
  }
  return <form onSubmit={submit} noValidate aria-busy={status === "sending"}>
    <fieldset disabled={status === "sending"} className="min-w-0 space-y-5">
      <div className="grid gap-4 sm:grid-cols-2">{field("fullName")}{field("email")}</div>
      {field("message")}
      <button className="action primary w-full disabled:opacity-60" type="submit">
        {status === "sending" ? (vi ? "Đang gửi…" : "Sending…") : vi ? "Gửi tin nhắn" : "Send message"}<ArrowUpRight size={17}/>
      </button>
    </fieldset>
    <div role="status" className="text-sm">
      {status === "sent" && <p className="mt-4 flex items-center gap-2"><CheckCircle2 size={18}/>{vi ? "Đã gửi lời nhắn. Cảm ơn bạn!" : "Message sent. Thank you!"}</p>}
      {status === "error" && <p className="mt-4">{vi ? "Chưa gửi được. Hãy thử lại hoặc " : "Couldn’t send. Try again or "}<a className="underline" href={"mailto:" + config.email}>{vi ? "gửi email trực tiếp." : "email me directly."}</a></p>}
    </div>
  </form>;
}
