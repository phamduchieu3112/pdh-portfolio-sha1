"use client";

import Image from "next/image";
import { usePerfProfile } from "@/hooks/use-perf-profile";
import { cn } from "@/lib/utils";

export default function ScrollingPreview({ src }: { src: string }) {
  const { reducedMotion } = usePerfProfile();

  return (
    <Image
      src={src}
      alt=""
      fill
      unoptimized
      className={cn(
        "object-cover",
        !reducedMotion && "transition-transform duration-500 ease-out group-hover:scale-105 group-focus-visible:scale-105",
      )}
    />
  );
}
