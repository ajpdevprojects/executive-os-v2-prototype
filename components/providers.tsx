"use client";

import { ThemeProvider } from "./theme-provider";
import { ToastProvider } from "./ui/toast";
import { TooltipProvider } from "./ui/tooltip";
import { CommandPaletteProvider } from "./shell/command-palette";
import { CaptureProvider } from "./shell/capture-modal";

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider>
      <TooltipProvider>
        <ToastProvider>
          <CaptureProvider>
            <CommandPaletteProvider>{children}</CommandPaletteProvider>
          </CaptureProvider>
        </ToastProvider>
      </TooltipProvider>
    </ThemeProvider>
  );
}
