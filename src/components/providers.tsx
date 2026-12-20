import SocketContextProvider from "@/contexts/socketio";
import { Preferences } from "./preferences";
import { ThemeProvider } from "./theme-provider";
import { Toaster } from "./ui/toaster";

import { TooltipProvider } from "./ui/tooltip";

import { GameContextProvider } from "@/contexts/game-context";
import MotionPreferences from "./motion-preferences";

export const Providers = ({ children }: { children: React.ReactNode }) => {
  return <ThemeProvider
    attribute="class"
    defaultTheme="dark"
    disableTransitionOnChange
  >
    <MotionPreferences>
      <Preferences>
        <SocketContextProvider>
          <GameContextProvider>
            <TooltipProvider>
              {children}
            </TooltipProvider>
          </GameContextProvider>
          <Toaster />
        </SocketContextProvider>
      </Preferences>
    </MotionPreferences>
  </ThemeProvider>;
};
