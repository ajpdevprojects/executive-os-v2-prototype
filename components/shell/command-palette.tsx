"use client";

import * as React from "react";
import { Command } from "cmdk";
import * as RadixDialog from "@radix-ui/react-dialog";
import { useRouter } from "next/navigation";
import {
  Search, SquarePen, Sun, Moon, LayoutGrid, Inbox, CalendarDays, CheckSquare,
  Scale, FolderKanban, Users, BookOpen, BarChart3, Settings as SettingsIcon, User, ArrowRight,
} from "lucide-react";
import { commitments, meetings, decisions, people, projects } from "@/lib/mock-data";
import { useTheme } from "@/components/theme-provider";
import { useCapture } from "./capture-modal";
import { Kbd } from "@/components/ui/tooltip";

type CtxValue = { open: () => void; close: () => void; isOpen: boolean };
const Ctx = React.createContext<CtxValue | null>(null);
export function useCommandPalette() {
  const ctx = React.useContext(Ctx);
  if (!ctx) throw new Error("useCommandPalette must be used within CommandPaletteProvider");
  return ctx;
}

export function CommandPaletteProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const inputRef = React.useRef<HTMLInputElement>(null);
  const router = useRouter();
  const { theme, setTheme } = useTheme();
  const { openCapture } = useCapture();

  const open = React.useCallback(() => setOpen(true), []);
  const close = React.useCallback(() => {
    setOpen(false);
    setQuery("");
  }, []);

  React.useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const target = e.target as HTMLElement;
      const typing = ["INPUT", "TEXTAREA"].includes(target?.tagName) || target?.isContentEditable;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      } else if (!typing && !isOpen && e.key.toLowerCase() === "c") {
        e.preventDefault();
        openCapture();
      }
      // Escape-to-close is handled by Radix Dialog itself once open — no
      // manual handling needed here (avoids a redundant double-close).
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isOpen, openCapture]);

  const go = (href: string) => {
    router.push(href);
    close();
  };

  return (
    <Ctx.Provider value={{ open, close, isOpen }}>
      {children}
      <RadixDialog.Root open={isOpen} onOpenChange={(o) => !o && close()}>
        <RadixDialog.Portal>
          {/* Radix owns focus trapping, Escape-to-close, and dialog ARIA
              semantics here — the palette previously used a hand-rolled
              <div> overlay with none of that (V2_SELF_REVIEW.md finding #2). */}
          <RadixDialog.Overlay className="fixed inset-0 z-50 flex items-start justify-center bg-black/50 pt-[14vh] backdrop-blur-[2px] data-[state=open]:animate-fade-in">
            <RadixDialog.Content
              onOpenAutoFocus={(e) => {
                // cmdk's own Input manages focus; let it, not Radix's default target.
                e.preventDefault();
                inputRef.current?.focus();
              }}
              className="w-[92vw] max-w-[600px] overflow-hidden rounded-[var(--radius-lg)] border border-[var(--border-default)] bg-[var(--surface-overlay)] shadow-[var(--shadow-overlay)] data-[state=open]:animate-scale-in focus:outline-none"
            >
              <RadixDialog.Title className="sr-only">Command Palette</RadixDialog.Title>
              <RadixDialog.Description className="sr-only">
                Search commitments, meetings, people, and decisions, or jump to a page.
              </RadixDialog.Description>
              <Command shouldFilter className="contents">
                <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] px-3">
                  <Search size={15} className="text-[var(--text-tertiary)] shrink-0" />
                  <Command.Input
                    ref={inputRef}
                    value={query}
                    onValueChange={setQuery}
                    placeholder="Search commitments, meetings, people, decisions… or jump to a page"
                    className="h-11 w-full bg-transparent text-[13.5px] text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none"
                  />
                  <Kbd>esc</Kbd>
                </div>
            <Command.List className="max-h-[420px] overflow-y-auto p-2">
              <Command.Empty className="py-8 text-center text-[13px] text-[var(--text-tertiary)]">
                No results for &ldquo;{query}&rdquo;
              </Command.Empty>

              <Command.Group heading="Navigate" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {[
                  { href: "/dashboard", label: "Mission Control", icon: LayoutGrid },
                  { href: "/inbox", label: "CTO Inbox", icon: Inbox },
                  { href: "/meetings", label: "Meetings", icon: CalendarDays },
                  { href: "/execution", label: "Execution", icon: CheckSquare },
                  { href: "/decisions", label: "Decisions", icon: Scale },
                  { href: "/projects", label: "Projects", icon: FolderKanban },
                  { href: "/people", label: "People", icon: Users },
                  { href: "/reference", label: "Executive Reference", icon: BookOpen },
                  { href: "/reports", label: "Reports", icon: BarChart3 },
                  { href: "/settings", label: "Settings", icon: SettingsIcon },
                ].map((i) => (
                  <Item key={i.href} onSelect={() => go(i.href)} icon={<i.icon size={14} />}>
                    {i.label}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Actions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                <Item
                  onSelect={() => {
                    close();
                    openCapture();
                  }}
                  icon={<SquarePen size={14} />}
                  shortcut="C"
                >
                  New capture
                </Item>
                <Item
                  onSelect={() => setTheme(theme === "dark" ? "light" : "dark")}
                  icon={theme === "dark" ? <Sun size={14} /> : <Moon size={14} />}
                >
                  Switch to {theme === "dark" ? "light" : "dark"} mode
                </Item>
              </Command.Group>

              <Command.Group heading="Commitments" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {commitments.slice(0, 8).map((c) => (
                  <Item key={c.id} onSelect={() => go("/execution")} icon={<CheckSquare size={14} />}>
                    {c.title}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Meetings" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {meetings.map((m) => (
                  <Item key={m.id} onSelect={() => go(`/meetings/${m.id}`)} icon={<CalendarDays size={14} />}>
                    {m.title}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Decisions" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {decisions.slice(0, 5).map((dcn) => (
                  <Item key={dcn.id} onSelect={() => go("/decisions")} icon={<Scale size={14} />}>
                    {dcn.title}
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="People" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {people.map((p) => (
                  <Item key={p.id} onSelect={() => go("/people")} icon={<User size={14} />}>
                    {p.displayName}
                    <span className="ml-1.5 text-[var(--text-disabled)] text-[11.5px]">{p.roleTitle}</span>
                  </Item>
                ))}
              </Command.Group>

              <Command.Group heading="Projects" className="[&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-[11px] [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-wide [&_[cmdk-group-heading]]:text-[var(--text-tertiary)]">
                {projects.map((pr) => (
                  <Item key={pr.id} onSelect={() => go("/projects")} icon={<FolderKanban size={14} />}>
                    {pr.name}
                  </Item>
                ))}
              </Command.Group>
            </Command.List>
              </Command>
            </RadixDialog.Content>
          </RadixDialog.Overlay>
        </RadixDialog.Portal>
      </RadixDialog.Root>
    </Ctx.Provider>
  );
}

function Item({
  children,
  icon,
  onSelect,
  shortcut,
}: {
  children: React.ReactNode;
  icon: React.ReactNode;
  onSelect: () => void;
  shortcut?: string;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      className="flex cursor-pointer items-center gap-2.5 rounded-[var(--radius-sm)] px-2 py-2 text-[13px] text-[var(--text-primary)] aria-selected:bg-[var(--surface-hover)] outline-none truncate"
    >
      <span className="text-[var(--text-tertiary)] shrink-0">{icon}</span>
      <span className="truncate">{children}</span>
      {shortcut && (
        <span className="ml-auto">
          <Kbd>{shortcut}</Kbd>
        </span>
      )}
      {!shortcut && <ArrowRight size={12} className="ml-auto text-[var(--text-disabled)] opacity-0 group-aria-selected:opacity-100" />}
    </Command.Item>
  );
}
