"use client";

import { HomeAnchor } from "@/components/home-anchor";
import type { ReactNode } from "react";
import { ArrowUp } from "lucide-react";
import { usePreferences } from "../preferences";
import SocialMediaButtons from "../social/social-media-icons";

export default function Footer({ githubStars }: { githubStars?: ReactNode }) {
  const { vi } = usePreferences();
  return <footer className="relative border-t bg-background">
    <div className="wrap flex flex-col items-center justify-between gap-4 py-6 md:flex-row">
      <p className="text-sm text-muted-foreground">© 2026 Pham Duc Hieu · {vi ? "Hà Nội" : "Hanoi"}</p>
      <SocialMediaButtons />
      <div className="flex items-center">{githubStars}
        <HomeAnchor section="hero" className="action">{vi ? "Trang chủ" : "Home"}<ArrowUp size={16}/></HomeAnchor>
      </div>
    </div>
  </footer>;
}
