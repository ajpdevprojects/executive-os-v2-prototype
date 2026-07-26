"use client";

import * as RadixDropdown from "@radix-ui/react-dropdown-menu";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

export const DropdownMenu = RadixDropdown.Root;
export const DropdownMenuTrigger = RadixDropdown.Trigger;

export function DropdownMenuContent({
  className,
  children,
  align = "start",
}: {
  className?: string;
  children: React.ReactNode;
  align?: "start" | "end" | "center";
}) {
  return (
    <RadixDropdown.Portal>
      <RadixDropdown.Content
        align={align}
        sideOffset={6}
        className={cn(
          "z-50 min-w-[180px] overflow-hidden rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-overlay)] p-1 shadow-[var(--shadow-md)] data-[state=open]:animate-scale-in",
          className,
        )}
      >
        {children}
      </RadixDropdown.Content>
    </RadixDropdown.Portal>
  );
}

export function DropdownMenuItem({
  className,
  children,
  onSelect,
  selected,
}: {
  className?: string;
  children: React.ReactNode;
  onSelect?: () => void;
  selected?: boolean;
}) {
  return (
    <RadixDropdown.Item
      onSelect={onSelect}
      className={cn(
        "flex cursor-pointer items-center justify-between gap-2 rounded-[var(--radius-sm)] px-2 py-1.5 text-[13px] text-[var(--text-primary)] outline-none data-[highlighted]:bg-[var(--surface-hover)]",
        className,
      )}
    >
      {children}
      {selected && <Check size={13} className="text-[var(--accent-400)]" />}
    </RadixDropdown.Item>
  );
}

export const DropdownMenuSeparator = () => (
  <RadixDropdown.Separator className="my-1 h-px bg-[var(--border-subtle)]" />
);
export const DropdownMenuLabel = ({ children }: { children: React.ReactNode }) => (
  <RadixDropdown.Label className="px-2 py-1 text-[11px] font-medium uppercase tracking-wide text-[var(--text-tertiary)]">
    {children}
  </RadixDropdown.Label>
);
