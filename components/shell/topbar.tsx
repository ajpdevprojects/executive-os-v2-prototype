"use client";

import { Menu, Moon, Sun, Search } from "lucide-react";
import { useTheme } from "@/components/theme-provider";
import { useCommandPalette } from "./command-palette";
import { useMobileNav } from "./app-shell";

export function Topbar({
  title,
  description,
  actions,
}: {
  title: string;
  description?: string;
  actions?: React.ReactNode;
}) {
  const { theme, setTheme } = useTheme();
  const { open } = useCommandPalette();
  const { openMobileNav } = useMobileNav();

  return (
    <header className="flex items-center gap-3 h-[var(--topbar-height)] px-4 md:px-6 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--surface-base)]/80 backdrop-blur-sm sticky top-0 z-20">
      <button
        onClick={openMobileNav}
        className="md:hidden text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
        aria-label="Open navigation"
      >
        <Menu size={18} />
      </button>
      <div className="min-w-0">
        <h1 className="text-[14px] font-semibold text-[var(--text-primary)] truncate leading-tight">{title}</h1>
        {description && <p className="hidden sm:block text-[11.5px] text-[var(--text-tertiary)] truncate">{description}</p>}
      </div>
      <div className="ml-auto flex items-center gap-1.5 shrink-0">
        {actions}
        <button
          onClick={open}
          className="hidden sm:flex items-center justify-center h-7 w-7 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          aria-label="Search"
        >
          <Search size={15} />
        </button>
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex items-center justify-center h-7 w-7 rounded-[var(--radius-sm)] text-[var(--text-tertiary)] hover:bg-[var(--surface-hover)] hover:text-[var(--text-primary)]"
          aria-label="Toggle theme"
        >
          {theme === "dark" ? <Sun size={15} /> : <Moon size={15} />}
        </button>
      </div>
    </header>
  );
}
