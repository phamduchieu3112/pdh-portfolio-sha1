"use client";
import {
  useState,
  useEffect,
  createContext,
  ReactNode,
  useContext,
  useRef,
  useCallback,
} from "react";
import { AnimatePresence } from "motion/react";

import Loader from "./loader";
import gsap from "gsap";
import { usePerfProfile } from "@/hooks/use-perf-profile";

type PreloaderContextType = {
  isLoading: boolean;
  loadingPercent: number;
  bypassLoading: () => void;
};
const INITIAL: PreloaderContextType = {
  isLoading: true,
  loadingPercent: 0,
  bypassLoading: () => {},
};
export const preloaderContext = createContext<PreloaderContextType>(INITIAL);

type PreloaderProps = {
  children: ReactNode;
  disabled?: boolean;
};

export const usePreloader = () => {
  const context = useContext(preloaderContext);
  if (!context) {
    throw new Error("usePreloader must be used within a PreloaderProvider");
  }
  return context;
};
const LOADING_TIME = 2.5;
function Preloader({ children, disabled = false }: PreloaderProps) {
  const [isLoading, setIsLoading] = useState(!disabled);
  const [loadingPercent, setLoadingPercent] = useState(disabled ? 100 : 0);
  const loadingTween = useRef<gsap.core.Tween>(null);

  // The splash exists only to mask the Chibi 3D scene loading. On low-end /
  // reduced-motion devices that scene is never loaded, so its onLoad (which
  // normally dismisses the splash) never fires — bypass immediately instead of
  // leaving the page stuck behind the loader.
  const { disable3D, ready: perfReady } = usePerfProfile();

  const bypassLoading = useCallback(() => {
    loadingTween.current?.progress(0.99).kill();
    setLoadingPercent(100);
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (perfReady && disable3D) bypassLoading();
  }, [perfReady, disable3D, bypassLoading]);
  const loadingPercentRef = useRef<{ value: number }>({ value: 0 });
  useEffect(() => {
    if (disabled) return;
    loadingTween.current = gsap.to(loadingPercentRef.current, {
      value: 100,
      duration: LOADING_TIME,
      ease: "slow(0.7,0.7,false)",
      onUpdate: () => {
        setLoadingPercent(loadingPercentRef.current.value);
      },
      onComplete: () => {
        setIsLoading(false);
      },
    });
    return () => {
      loadingTween.current?.kill();
    };
  }, [disabled]);

  return (
    <preloaderContext.Provider
      value={{ isLoading, bypassLoading, loadingPercent }}
    >
      <AnimatePresence mode="wait">{isLoading && <Loader />}</AnimatePresence>
      {children}
    </preloaderContext.Provider>
  );
}

export default Preloader;
