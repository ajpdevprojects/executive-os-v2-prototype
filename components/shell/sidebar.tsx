"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, SquarePen, PanelLeftClose, PanelLeft } from "lucide-react";
import * as React from "react";
import { primaryNav, utilityNav } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/avatar";
import { currentOperator } from "@/lib/mock-data";
import { useCommandPalette } from "./command-palette";
import { useCapture } from "./capture-modal";
import { Kbd } from "@/components/ui/tooltip";

export function Sidebar() {
  const pathname = usePathname();
  const { open: openPalette } = useCommandPalette();
  const { openCapture } = useCapture();
  const [collapsed, setCollapsed] = React.useState(false);

  return (
    <aside
      className={cn(
        "flex h-full flex-col border-r border-[var(--border-subtle)] bg-[var(--surface-sunken)] shrink-0 transition-[width] duration-[var(--duration-base)] ease-[var(--ease-standard)]",
        collapsed ? "w-[var(--sidebar-width-collapsed)]" : "w-[var(--sidebar-width)]",
      )}
    >
      <div className="flex items-center gap-2 px-3 h-[var(--topbar-height)] shrink-0">
        <div className="flex h-6 w-6 items-center justify-center rounded-[var(--radius-sm)] bg-[var(--accent-500)] text-white text-[11px] font-bold shrink-0">
          E
        </div>
        {!collapsed && <span className="text-[13px] font-semibold text-[var(--text-primary)]">Executive OS</span>}
        <button
          onClick={() => setCollapsed((c) => !c)}
          className="ml-auto text-[var(--text-disabled)] hover:text-[var(--text-primary)] p-1 rounded"
          aria-label="Toggle sidebar"
        >
          {collapsed ? <PanelLeft size={14} /> : <PanelLeftClose size={14} />}
        </button>
      </div>

      <div className="px-2 pt-1 pb-2 flex flex-col gap-1">
        <button
          onClick={openPalette}
          className={cn(
            "flex items-center gap-2 rounded-[var(--radius-sm)] px-2 h-7 text-[12.5px] text-[var(--text-tertiary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)] transition-colors",
            collapsed && "justify-center px-0",
          )}
        >
          <Search size={14} />
          {!collapsed && (
            <>
              <span>Search</span>
              <Kbd>⌘K</Kbd>
            </>
          )}
        </button>
        <button
          onClick={() => openCapture()}
          className={cn(
            "flex items-center gap-2 rounded-[var(--radius-sm)] px-2 h-7 text-[12.5px] font-medium bg-[var(--accent-500)] text-white hover:bg-[var(--accent-600)] transition-colors",
            collapsed && "justify-center px-0",
          )}
        >
          <SquarePen size={14} />
          {!collapsed && (
            <>
              <span>Quick Capture</span>
              <Kbd>C</Kbd>
            </>
          )}
        </button>
      </div>

      <nav className="flex-1 overflow-y-auto px-2 py-1 flex flex-col gap-0.5">
        {primaryNav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "group flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2 h-7 text-[13px] transition-colors",
                active
                  ? "bg-[var(--surface-active)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon size={15} strokeWidth={active ? 2.25 : 1.9} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
              {!collapsed && !!item.badgeCount && (
                <span className="ml-auto text-[10.5px] font-semibold text-[var(--text-tertiary)] tabular-nums">
                  {item.badgeCount}
                </span>
              )}
            </Link>
          );
        })}

        <div className="my-2 h-px bg-[var(--border-subtle)] mx-2" />

        {utilityNav.map((item) => {
          const active = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-2.5 rounded-[var(--radius-sm)] px-2 h-7 text-[13px] transition-colors",
                active
                  ? "bg-[var(--surface-active)] text-[var(--text-primary)] font-medium"
                  : "text-[var(--text-secondary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]",
                collapsed && "justify-center px-0",
              )}
            >
              <Icon size={15} strokeWidth={active ? 2.25 : 1.9} className="shrink-0" />
              {!collapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className={cn("flex items-center gap-2 px-3 py-2.5 border-t border-[var(--border-subtle)]", collapsed && "justify-center px-0")}>
        <Avatar name={currentOperator.displayName} seed={currentOperator.id} size={22} />
        {!collapsed && (
          <div className="min-w-0">
            <p className="text-[12px] font-medium text-[var(--text-primary)] truncate">{currentOperator.displayName}</p>
            <p className="text-[10.5px] text-[var(--text-tertiary)] truncate">{currentOperator.roleTitle}</p>
          </div>
        )}
      </div>
    </aside>
  );
}
