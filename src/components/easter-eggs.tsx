"use client";

import { useDevToolsOpen } from "@/hooks/use-devtools-open";
import { useEffect } from "react";
import NyanCat from "./nyan-cat";

const EasterEggs = () => {
  const { isDevToolsOpen } = useDevToolsOpen();

  useEffect(() => {
    if (!isDevToolsOpen) return;

    console.log("Type Hieu and press Enter to follow the hint.");
    const names = ["hieu", "Hieu", "HIEU"].filter((name) => !Object.hasOwn(window, name));

    for (const name of names) {
      Object.defineProperty(window, name, {
        configurable: true,
        get() {
          console.log("You found Hieu's Easter egg! Press H on the page to see what happens.");
          return "";
        },
      });
    }

    return () => {
      for (const name of names) Reflect.deleteProperty(window, name);
    };
  }, [isDevToolsOpen]);

  return <NyanCat />;
};

export default EasterEggs;
