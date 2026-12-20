"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, ZoomIn, ZoomOut } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "./ui/dialog";
import { usePreferences } from "./preferences";

const galleries: Record<string, string[][]> = {
  pdhkey: [
    ["key-overview", "Aurora V2 · Vietnamese input", "Aurora V2 · Gõ tiếng Việt"],
    ["key-typing", "Typing methods and shortcuts", "Kiểu gõ và phím tắt"],
    ["key-ime", "Multilingual keyboard settings", "Cài đặt bộ gõ đa ngôn ngữ"],
  ],
  "personal-tutor": [
    ["tutor-today", "Lesson check-in · Sample data", "Điểm danh · Dữ liệu mẫu"],
    ["tutor-week", "Weekly schedule · Sample data", "Lịch tuần · Dữ liệu mẫu"],
    ["tutor-income", "Monthly tuition · Sample data", "Học phí tháng · Dữ liệu mẫu"],
  ],
  "gia-lo": [
    ["gia-term", "Terminal · Sample chat", "Terminal · Hội thoại mẫu"],
    ["gia-query", "Offline search · Sample data", "Tìm ngoại tuyến · Dữ liệu mẫu"],
    ["gia-desktop", "Desktop · Release notes and updates", "Máy tính · Xem thay đổi và cập nhật"],
    ["gia-commands", "Quick commands · Ctrl K", "Lệnh nhanh · Ctrl K"],
  ],
  "pdh-cut": [
    ["cut-timeline", "Multitrack editing · Aurora demo", "Dựng nhiều lớp · Demo Aurora"],
    ["cut-captions", "Automatic captions and styles", "Phụ đề tự động và kiểu chữ"],
    ["cut-transitions", "Transition library", "Thư viện chuyển cảnh"],
  ],
};

export function ProjectGallery({ id, title, cover }: { id: string; title: string; cover: string }) {
  const { vi } = usePreferences();
  const [index, setIndex] = useState(0);
  const [zoom, setZoom] = useState(false);
  const touch = useRef<number | null>(null);
  const viewport = useRef<HTMLDivElement>(null);
  function toggleZoom() {
    setZoom(value => !value);
    requestAnimationFrame(() => {
      const el = viewport.current;
      if (!el) return;
      el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
      el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
    });
  }
  const slides = galleries[id];
  if (!slides) return <Image unoptimized src={cover} alt={title} className="my-9 h-auto w-full rounded-2xl border" width={720} height={400}/>;
  const portrait = id === "personal-tutor";
  const src = (i: number) => "/assets/gallery/" + slides[i][0] + ".png";
  const caption = slides[index][vi ? 2 : 1];
  const label = vi ? "Phóng to" : "Enlarge";
  const change = (delta: number) => {
    setZoom(false);
    setIndex(prev => (prev + delta + slides.length) % slides.length);
  };
  const swipe = {
    onTouchStart: (event: React.TouchEvent) => {
      touch.current = event.touches.length === 1 ? event.touches[0].clientX : null;
    },
    onTouchEnd: (event: React.TouchEvent) => {
      if (touch.current === null || zoom) return;
      const distance = touch.current - event.changedTouches[0].clientX;
      if (Math.abs(distance) > 48) change(Math.sign(distance));
      touch.current = null;
    },
  };
  const controls = <div className="flex w-full items-center justify-between gap-2">
    <button className="icon-control shrink-0 border" aria-label={vi ? "Ảnh trước" : "Previous image"} onClick={() => change(-1)}><ChevronLeft size={18}/></button>
    <span aria-live="polite" className="text-center text-sm">{index + 1} / {slides.length} · {caption}</span>
    <button className="icon-control shrink-0 border" aria-label={vi ? "Ảnh sau" : "Next image"} onClick={() => change(1)}><ChevronRight size={18}/></button>
  </div>;
  return <figure className="my-8 min-w-0 space-y-3">
    <Dialog onOpenChange={() => setZoom(false)}>
      <DialogTrigger aria-label={label + " · " + caption} {...swipe}
        className={"relative block w-full cursor-zoom-in touch-pan-y overflow-hidden rounded-2xl border bg-secondary " + (portrait ? "h-[min(62dvh,540px)]" : "aspect-video")}>
        <Image src={src(index)} alt={caption} fill sizes={portrait ? "300px" : "(max-width: 800px) 100vw, 768px"} className="object-contain"/>
        <span className="absolute bottom-3 right-3 rounded-xl bg-black/70 p-2.5 text-white"><Maximize2 size={18}/></span>
      </DialogTrigger>
      <DialogContent data-lenis-prevent className="flex h-[94dvh] w-[96vw] max-w-none flex-col p-3 sm:rounded-2xl"
        onKeyDown={e => { if (e.key === "ArrowLeft") change(-1); if (e.key === "ArrowRight") change(1); }}>
        <DialogTitle className="flex min-h-10 items-center justify-between gap-2 pr-12 text-base">
          {title}
          <button className="icon-control" aria-pressed={zoom} aria-label={vi ? "Thu phóng" : "Zoom"} onClick={toggleZoom}>
            {zoom ? <ZoomOut/> : <ZoomIn/>}
          </button>
        </DialogTitle>
        <DialogDescription className="sr-only">{caption}</DialogDescription>
        <div ref={viewport} key={index} {...swipe} className={"min-h-0 flex-1 overflow-auto overscroll-contain " + (zoom ? "" : "touch-pan-y")}>
          <button onClick={toggleZoom} aria-label={caption}
            className={"relative block " + (zoom ? "min-h-full min-w-full cursor-zoom-out" : "h-full w-full cursor-zoom-in")}
            style={zoom ? portrait ? { height: "200%", aspectRatio: "375 / 812" } : { width: "200%", aspectRatio: "16 / 9" } : undefined}>
            <Image unoptimized fill src={src(index)} alt={caption} className="object-contain"/>
          </button>
        </div>
        {controls}
      </DialogContent>
    </Dialog>
    {controls}
  </figure>;
}
