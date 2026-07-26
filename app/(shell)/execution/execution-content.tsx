"use client";

import * as React from "react";
import { Inbox, Flag, MessageSquareDot, ArrowUpRight, Repeat, Crown, ChevronRight } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PriorityBadge, StateDot, SensitivityMark } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/ui/empty-state";
import { SidePanel, SidePanelContent } from "@/components/ui/side-panel";
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel } from "@/components/ui/dropdown";
import { useToast } from "@/components/ui/toast";
import { commitments as seedCommitments, people, personName } from "@/lib/mock-data";
import type { Commitment, CommitmentKind } from "@/lib/types";
import { formatRelative, cn } from "@/lib/utils";
import { NOW } from "@/lib/mock-data";

const kindMeta: Record<CommitmentKind, { label: string; icon: React.ElementType }> = {
  task: { label: "Task", icon: Flag },
  waiting_on: { label: "Waiting On", icon: MessageSquareDot },
  follow_up: { label: "Follow-up", icon: Repeat },
  escalation: { label: "Escalation", icon: ArrowUpRight },
  cto_promise: { label: "CTO Promise", icon: Crown },
};

export function ExecutionContent() {
  const [items, setItems] = React.useState<Commitment[]>(seedCommitments);
  const [selected, setSelected] = React.useState<Commitment | null>(null);
  const { push } = useToast();

  const inbox = items.filter((c) => c.state === "inbox");
  const active = items.filter((c) => ["open", "waiting", "blocked"].includes(c.state));
  const done = items.filter((c) => ["done", "cancelled", "superseded"].includes(c.state));

  function triage(id: string, ownerPersonId: string) {
    setItems((cur) => cur.map((c) => (c.id === id ? { ...c, ownerPersonId, state: "open" } : c)));
    push({ title: "Triaged", description: "Moved to Active with an owner and next nudge scheduled.", variant: "success" });
  }

  function complete(id: string) {
    setItems((cur) => cur.map((c) => (c.id === id ? { ...c, state: "done", completedAt: NOW } : c)));
    setSelected(null);
    push({ title: "Marked done", variant: "success" });
  }

  return (
    <>
      <Topbar
        title="Execution"
        description="The Commitment Ledger — every task, waiting-on, follow-up, escalation, and CTO promise in one primitive."
      />
      <Tabs defaultValue="active" className="flex flex-col h-[calc(100dvh-var(--topbar-height))]">
        <div className="px-4 md:px-8 pt-4">
          <TabsList>
            <TabsTrigger value="inbox">Inbox ({inbox.length})</TabsTrigger>
            <TabsTrigger value="active">Active ({active.length})</TabsTrigger>
            <TabsTrigger value="done">Done ({done.length})</TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="inbox" className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
          {inbox.length === 0 ? (
            <EmptyState icon={Inbox} title="Inbox zero" description="Everything captured has been triaged." />
          ) : (
            <ul className="flex flex-col gap-2">
              {inbox.map((c) => (
                <li key={c.id} className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] bg-[var(--surface-raised)] p-3.5 animate-fade-in">
                  <p className="text-[13.5px] text-[var(--text-primary)]">{c.title}</p>
                  {c.detail && <p className="text-[12px] text-[var(--text-tertiary)] mt-0.5">{c.detail}</p>}
                  <div className="mt-2.5 flex items-center gap-2">
                    <span className="text-[11.5px] text-[var(--text-tertiary)]">Assign to</span>
                    {people.slice(0, 4).map((p) => (
                      <button
                        key={p.id}
                        onClick={() => triage(c.id, p.id)}
                        className="flex items-center gap-1 rounded-[var(--radius-full)] border border-[var(--border-default)] pl-1 pr-2 py-0.5 text-[11.5px] text-[var(--text-secondary)] hover:border-[var(--accent-500)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        <Avatar name={p.displayName} seed={p.id} size={16} />
                        {p.displayName.split(" ")[0]}
                      </button>
                    ))}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </TabsContent>

        <TabsContent value="active" className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] overflow-hidden">
            <ul className="divide-y divide-[var(--border-subtle)]">
              {active
                .sort((a, b) => (a.dueAt?.getTime() ?? Infinity) - (b.dueAt?.getTime() ?? Infinity))
                .map((c) => {
                  const overdue = c.dueAt && c.dueAt < NOW;
                  const Icon = kindMeta[c.kind].icon;
                  return (
                    <li key={c.id}>
                      <button
                        onClick={() => setSelected(c)}
                        className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-[var(--surface-hover)] transition-colors group"
                      >
                        <PriorityBadge priority={c.priority} />
                        <Icon size={13} className="text-[var(--text-tertiary)] shrink-0" />
                        <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)] flex items-center gap-1.5">
                          {c.title}
                          <SensitivityMark tier={c.sensitivity} />
                        </span>
                        <span className="hidden sm:block shrink-0">
                          <StateDot state={c.state} />
                        </span>
                        {c.ownerPersonId && <Avatar name={personName(c.ownerPersonId)!} seed={c.ownerPersonId} size={18} />}
                        <span className={cn("w-14 shrink-0 text-right text-[11.5px] tabular-nums", overdue ? "text-[var(--priority-p1)] font-medium" : "text-[var(--text-tertiary)]")}>
                          {formatRelative(c.dueAt, NOW)}
                        </span>
                        <ChevronRight size={14} className="text-[var(--text-disabled)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                      </button>
                    </li>
                  );
                })}
            </ul>
          </div>
        </TabsContent>

        <TabsContent value="done" className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
          <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] overflow-hidden opacity-80">
            <ul className="divide-y divide-[var(--border-subtle)]">
              {done.map((c) => (
                <li key={c.id} className="flex items-center gap-3 px-4 py-2.5">
                  <StateDot state={c.state} />
                  <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-secondary)] line-through decoration-[var(--border-strong)]">{c.title}</span>
                  <span className="text-[11px] text-[var(--text-disabled)]">{formatRelative(c.completedAt, NOW)}</span>
                </li>
              ))}
            </ul>
          </div>
        </TabsContent>
      </Tabs>

      <SidePanel open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <SidePanelContent title={selected.title} eyebrow={kindMeta[selected.kind].label}>
            <div className="p-4 flex flex-col gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <PriorityBadge priority={selected.priority} />
                <StateDot state={selected.state} />
                <SensitivityMark tier={selected.sensitivity} />
              </div>
              {selected.detail && <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{selected.detail}</p>}

              <div className="grid grid-cols-2 gap-3 text-[12.5px]">
                <Field label="Owner">{selected.ownerPersonId ? personName(selected.ownerPersonId) : "Unassigned"}</Field>
                <Field label="Requested by">{selected.requesterPersonId ? personName(selected.requesterPersonId) : "—"}</Field>
                <Field label="Due">{formatRelative(selected.dueAt, NOW)}</Field>
                <Field label="Next nudge">{formatRelative(selected.nextNudgeAt, NOW)}</Field>
              </div>

              <div className="flex items-center gap-2 pt-2 border-t border-[var(--border-subtle)]">
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="secondary" size="sm">Change priority</Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent>
                    <DropdownMenuLabel>Priority</DropdownMenuLabel>
                    {(["p1", "p2", "p3"] as const).map((p) => (
                      <DropdownMenuItem key={p} selected={selected.priority === p} onSelect={() => setItems((cur) => cur.map((c) => (c.id === selected.id ? { ...c, priority: p } : c)))}>
                        {p.toUpperCase()}
                      </DropdownMenuItem>
                    ))}
                  </DropdownMenuContent>
                </DropdownMenu>
                <Button variant="primary" size="sm" onClick={() => complete(selected.id)}>
                  Mark done
                </Button>
              </div>
            </div>
          </SidePanelContent>
        )}
      </SidePanel>
    </>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-0.5">{label}</p>
      <p className="text-[var(--text-primary)]">{children}</p>
    </div>
  );
}
