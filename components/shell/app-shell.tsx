"use client";

import * as React from "react";
import { Sidebar } from "./sidebar";
import { KeyboardShortcutsOverlay } from "./keyboard-shortcuts-overlay";
import { PreviewBanner } from "./preview-banner";
import { X } from "lucide-react";

type MobileNavCtx = { openMobileNav: () => void };
const Ctx = React.createContext<MobileNavCtx | null>(null);
export function useMobileNav() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useMobileNav must be used within AppShell");
  return ctx;
}

export function AppShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <Ctx.Provider value={{ openMobileNav: () => setMobileOpen(true) }}>
      <div className="flex h-dvh w-full flex-col overflow-hidden bg-[var(--surface-base)]">
        <PreviewBanner />
        <div className="flex flex-1 min-h-0 w-full overflow-hidden">
        <div className="hidden md:block h-full">
          <Sidebar />
        </div>

        {mobileOpen && (
          <div className="fixed inset-0 z-50 md:hidden">
            <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={() => setMobileOpen(false)} />
            <div className="absolute left-0 top-0 h-full animate-slide-up">
              <Sidebar />
            </div>
            <button
              onClick={() => setMobileOpen(false)}
              className="absolute top-3 right-3 text-white/70 hover:text-white"
              aria-label="Close navigation"
            >
              <X size={20} />
            </button>
          </div>
        )}

        <main className="flex-1 min-w-0 h-full overflow-y-auto">{children}</main>
        </div>
      </div>
      <KeyboardShortcutsOverlay />
    </Ctx.Provider>
  );
}
