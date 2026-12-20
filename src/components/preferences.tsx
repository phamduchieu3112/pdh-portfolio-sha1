"use client";

import { createContext, useContext, useEffect, useState, useSyncExternalStore, type ReactNode } from "react";

const Context = createContext({
  vi: false, sound: false, skill: "rust",
  setSkill: (_name: string) => {},
  toggleLanguage: () => {},
  toggleSound: () => {},
});

const subscribe = (notify: () => void) => {
  window.addEventListener("storage", notify);
  window.addEventListener("pdh-settings", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("pdh-settings", notify);
  };
};
const defaults = () => false;
const session = new Map<string, boolean>();

function useSetting(key: string) {
  const value = useSyncExternalStore(subscribe, () => {
    try { return localStorage.getItem(key) === "1"; }
    catch { return session.get(key) ?? false; }
  }, defaults);
  return [value, () => {
    session.set(key, !value);
    try { localStorage.setItem(key, value ? "0" : "1"); } catch {}
    window.dispatchEvent(new Event("pdh-settings"));
  }] as const;
}

export function Preferences({ children }: { children: ReactNode }) {
  const [vi, toggleLanguage] = useSetting("portfolio:vi");
  const [sound, toggleSound] = useSetting("portfolio:sound");
  const [skill, setSkill] = useState("rust");
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      try {
        const requested = sessionStorage.getItem("portfolio:next-skill");
        if (requested && location.hash === "#skills") setSkill(requested);
        sessionStorage.removeItem("portfolio:next-skill");
      } catch { /* Storage is optional. */ }
    });
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => { document.documentElement.lang = vi ? "vi" : "en"; }, [vi]);
  return <Context.Provider value={{ vi, toggleLanguage, sound, toggleSound, skill, setSkill }}>
    {children}
  </Context.Provider>;
}

export const usePreferences = () => useContext(Context);
