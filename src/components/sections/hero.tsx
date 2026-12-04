import { cn } from "@/lib/utils";
import Link from "next/link";
import React from "react";
import { Button } from "../ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { usePreloader } from "../preloader";
import { BlurIn } from "../reveal-animations";
import ScrollDownIcon from "../scroll-down-icon";
import { SiGithub, SiLinkedin, SiX } from "react-icons/si";
import { config } from "@/data/config";

import SectionWrapper from "../ui/section-wrapper";

// preloader overlay covers hero while loading -> render plain so server html carries the text,
// then swap to the animated wrappers at the same moment they used to mount
const Blur = ({ animate, delay, children }: { animate: boolean; delay: number; children: React.ReactNode }) =>
  animate ? <BlurIn delay={delay}>{children}</BlurIn> : <div>{children}</div>;
const HeroSection = () => {
  const { isLoading } = usePreloader();
  const firstSpace = config.author.indexOf(" ");

  return (
    <SectionWrapper id="hero" className={cn("relative w-full h-screen")}>
      <div className="grid md:grid-cols-2">
        <div
          className={cn(
            "h-[calc(100dvh-3rem)] md:h-[calc(100dvh-4rem)] z-[2]",
            "col-span-1",
            "flex flex-col justify-start md:justify-center items-center md:items-start",
            "px-4 pt-28 sm:pb-16 md:p-20 lg:p-24 xl:p-28"
          )}
        >
          <div className="flex flex-col">
            <div>
              <Blur animate={!isLoading} delay={0.7}>
                <p
                  className={cn(
                    "md:self-start mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  Hi, I am
                  <br className="md:hidden" />
                </p>
              </Blur>

              <Blur animate={!isLoading} delay={1}>
                <Tooltip delayDuration={300}>
                  <TooltipTrigger asChild>
                    <h1
                      className={cn(
                        "leading-none text-left text-foreground",
                        "font-bold text-[clamp(1.75rem,9.5vw,4.5rem)] md:text-[clamp(2rem,4.5vw,5.5rem)]",
                        "cursor-default font-display"
                      )}
                    >
                      {config.author.slice(0, firstSpace)}{" "}
                      <br />
                      <span className="whitespace-nowrap">{config.author.slice(firstSpace + 1)}</span>
                    </h1>
                  </TooltipTrigger>
                  <TooltipContent
                    side="top"
                    className="dark:bg-white dark:text-black"
                  >
                    Look for Hieu in the developer console.
                  </TooltipContent>
                </Tooltip>
              </Blur>
              <Blur animate={!isLoading} delay={1.2}>
                <p
                  className={cn(
                    "md:self-start md:mt-4 font-medium text-md text-slate-500 dark:text-zinc-400",
                    "cursor-default sm:text-xl md:text-xl whitespace-nowrap bg-clip-text "
                  )}
                >
                  {config.tagline}
                </p>
              </Blur>
            </div>
            <div className="mt-8 flex flex-wrap items-center gap-2">
              <Button asChild variant="outline">
                <Link href="#contact">Hire Me</Link>
              </Button>
              <Button asChild variant="outline" size="icon">
                <Link href={config.social.twitter} target="_blank" rel="noopener" aria-label="X">
                  <SiX size={24} aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="icon">
                <Link href={config.social.github} target="_blank" rel="noopener" aria-label="GitHub">
                  <SiGithub size={24} aria-hidden="true" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="icon">
                <Link href={config.social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <SiLinkedin size={24} aria-hidden="true" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
        <div className="grid col-span-1"></div>
      </div>
      <div className="absolute bottom-10 left-[50%] translate-x-[-50%]">
        <ScrollDownIcon />
      </div>
    </SectionWrapper>
  );
};

export default HeroSection;
