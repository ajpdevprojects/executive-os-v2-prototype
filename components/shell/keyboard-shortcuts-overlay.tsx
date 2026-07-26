"use client";

import * as React from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/tooltip";

const groups: { title: string; shortcuts: { keys: string; label: string }[] }[] = [
  {
    title: "Global",
    shortcuts: [
      { keys: "⌘K", label: "Open command palette / search" },
      { keys: "C", label: "Quick capture" },
      { keys: "?", label: "Show this shortcut sheet" },
      { keys: "Esc", label: "Close dialog / panel" },
    ],
  },
  {
    title: "Navigation",
    shortcuts: [
      { keys: "G then M", label: "Go to Mission Control" },
      { keys: "G then I", label: "Go to CTO Inbox" },
      { keys: "G then E", label: "Go to Execution" },
      { keys: "G then C", label: "Go to Meetings (Calendar)" },
    ],
  },
  {
    title: "Lists",
    shortcuts: [
      { keys: "J / K", label: "Move selection down / up" },
      { keys: "Enter", label: "Open selected item" },
      { keys: "E", label: "Triage / edit selected item" },
    ],
  },
];

export function KeyboardShortcutsOverlay() {
  const [open, setOpen] = React.useState(false);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing = ["INPUT", "TEXTAREA"].includes(target?.tagName) || target?.isContentEditable;
      if (!typing && e.key === "?") setOpen(true);
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent title="Keyboard shortcuts" width={460}>
        <div className="p-4 flex flex-col gap-4 max-h-[60vh] overflow-y-auto">
          {groups.map((g) => (
            <div key={g.title}>
              <p className="text-[11px] font-medium uppercase tracking-wide text-[var(--text-tertiary)] mb-1.5">{g.title}</p>
              <div className="flex flex-col gap-1.5">
                {g.shortcuts.map((s) => (
                  <div key={s.label} className="flex items-center justify-between text-[13px]">
                    <span className="text-[var(--text-secondary)]">{s.label}</span>
                    <Kbd>{s.keys}</Kbd>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
