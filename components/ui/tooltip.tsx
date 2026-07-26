"use client";

import * as RadixTooltip from "@radix-ui/react-tooltip";

export function TooltipProvider({ children }: { children: React.ReactNode }) {
  return (
    <RadixTooltip.Provider delayDuration={400} skipDelayDuration={200}>
      {children}
    </RadixTooltip.Provider>
  );
}

export function Tooltip({ label, children, kbd }: { label: string; children: React.ReactNode; kbd?: string }) {
  return (
    <RadixTooltip.Root>
      <RadixTooltip.Trigger asChild>{children}</RadixTooltip.Trigger>
      <RadixTooltip.Portal>
        <RadixTooltip.Content
          sideOffset={6}
          className="z-50 flex items-center gap-2 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--surface-overlay)] px-2 py-1 text-[11px] font-medium text-[var(--text-primary)] shadow-[var(--shadow-md)] data-[state=delayed-open]:animate-fade-in"
        >
          {label}
          {kbd && <Kbd>{kbd}</Kbd>}
        </RadixTooltip.Content>
      </RadixTooltip.Portal>
    </RadixTooltip.Root>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return (
    <kbd className="rounded-[4px] border border-[var(--border-strong)] bg-[var(--surface-hover)] px-1.5 py-0.5 text-[10px] font-mono text-[var(--text-tertiary)]">
      {children}
    </kbd>
  );
}
