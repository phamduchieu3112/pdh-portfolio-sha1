"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { usePreferences } from "../preferences";
import { cn } from "@/lib/utils";

export default function ThemeToggle({ className }: { className?: string }) {
  const { vi } = usePreferences();
  const { resolvedTheme, setTheme } = useTheme();
  return <button className={cn("icon-control", className)} aria-label={vi ? "Đổi giao diện" : "Toggle theme"}
    onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}>
    <Sun className="hidden dark:block" size={19}/><Moon className="dark:hidden" size={19}/>
  </button>;
}
