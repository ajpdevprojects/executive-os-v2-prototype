"use client";

import * as RadixDialog from "@radix-ui/react-dialog";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export const SidePanel = RadixDialog.Root;
export const SidePanelTrigger = RadixDialog.Trigger;

export function SidePanelContent({
  className,
  children,
  title,
  eyebrow,
}: {
  className?: string;
  children: React.ReactNode;
  title: string;
  eyebrow?: string;
}) {
  return (
    <RadixDialog.Portal>
      <RadixDialog.Overlay className="fixed inset-0 z-40 bg-black/40 data-[state=open]:animate-fade-in md:bg-transparent" />
      <RadixDialog.Content
        className={cn(
          "fixed right-0 top-0 z-50 h-dvh w-[92vw] max-w-[var(--panel-width-detail)] overflow-y-auto border-l border-[var(--border-default)] bg-[var(--surface-raised)] shadow-[var(--shadow-overlay)] focus:outline-none data-[state=open]:animate-[slide-in-right_var(--duration-slow)_var(--ease-decelerate)]",
          className,
        )}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-2 border-b border-[var(--border-subtle)] bg-[var(--surface-raised)] px-4 py-3">
          <div className="min-w-0">
            {eyebrow && <p className="text-[10.5px] font-medium uppercase tracking-wide text-[var(--text-tertiary)]">{eyebrow}</p>}
            <RadixDialog.Title className="text-[14px] font-semibold text-[var(--text-primary)] leading-snug">{title}</RadixDialog.Title>
          </div>
          <RadixDialog.Close className="shrink-0 rounded-[var(--radius-sm)] p-1 text-[var(--text-tertiary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]">
            <X size={15} />
          </RadixDialog.Close>
        </div>
        {children}
      </RadixDialog.Content>
    </RadixDialog.Portal>
  );
}
