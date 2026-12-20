"use client";

import { HomeAnchor } from "@/components/home-anchor";
import { ArrowUp } from "lucide-react";
import { usePreferences } from "../preferences";
import SocialMediaButtons from "../social/social-media-icons";

export default function Footer() {
  const { vi } = usePreferences();
  return <footer className="relative border-t bg-background">
    <div className="wrap flex flex-col items-center gap-4 py-6 md:grid md:grid-cols-[1fr_auto_1fr]">
      <p className="text-sm text-muted-foreground">© 2026 Pham Duc Hieu · {vi ? "Hà Nội" : "Hanoi"}</p>
      <SocialMediaButtons />
      <HomeAnchor section="hero" className="action md:justify-self-end">{vi ? "Trang chủ" : "Home"}<ArrowUp size={16}/></HomeAnchor>
    </div>
  </footer>;
}
