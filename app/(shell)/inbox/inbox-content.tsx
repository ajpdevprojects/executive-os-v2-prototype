"use client";

import * as React from "react";
import { Clock, HandCoins, Inbox as InboxIcon, Users, BookMarked, Check, X, ArrowUpRight } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { SensitivityMark } from "@/components/ui/badge";
import { EmptyState } from "@/components/ui/empty-state";
import { SidePanel, SidePanelContent } from "@/components/ui/side-panel";
import { useToast } from "@/components/ui/toast";
import { proposals as seedProposals } from "@/lib/mock-data";
import type { Proposal } from "@/lib/types";
import { formatRelative } from "@/lib/utils";
import { NOW } from "@/lib/mock-data";

const categoryMeta = {
  waiting_on_cto: { label: "Waiting on CTO", icon: Clock, color: "var(--priority-p1)" },
  delegated: { label: "Delegated", icon: HandCoins, color: "var(--priority-p2)" },
  reference: { label: "Reference", icon: BookMarked, color: "var(--text-tertiary)" },
  needs_triage: { label: "Needs triage", icon: InboxIcon, color: "var(--accent-400)" },
} as const;

export function InboxContent() {
  const [items, setItems] = React.useState<Proposal[]>(seedProposals);
  const [selected, setSelected] = React.useState<Proposal | null>(null);
  const { push } = useToast();

  function resolve(id: string, action: "accepted" | "rejected") {
    setItems((cur) => cur.map((p) => (p.id === id ? { ...p, state: action } : p)));
    setSelected(null);
    push({
      title: action === "accepted" ? "Accepted into Execution" : "Dismissed",
      description: action === "accepted" ? "A commitment was created and linked back to this email." : undefined,
      variant: "success",
    });
  }

  const pending = items.filter((p) => p.state === "pending");
  const grouped = (Object.keys(categoryMeta) as (keyof typeof categoryMeta)[]).map((key) => ({
    key,
    meta: categoryMeta[key],
    items: pending.filter((p) => p.v2_category === key),
  }));

  return (
    <>
      <Topbar title="CTO Inbox" description="Email becomes workflow — every labeled message triaged into a category." />
      <Tabs defaultValue="all" className="flex flex-col h-[calc(100dvh-var(--topbar-height))]">
        <div className="px-4 md:px-8 pt-4">
          <TabsList>
            <TabsTrigger value="all">All ({pending.length})</TabsTrigger>
            {grouped.map((g) => (
              <TabsTrigger key={g.key} value={g.key}>
                {g.meta.label} ({g.items.length})
              </TabsTrigger>
            ))}
          </TabsList>
        </div>

        <TabsContent value="all" className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
          <InboxGroups groups={grouped} onSelect={setSelected} />
        </TabsContent>
        {grouped.map((g) => (
          <TabsContent key={g.key} value={g.key} className="flex-1 overflow-y-auto px-4 md:px-8 py-4">
            <InboxList proposals={g.items} onSelect={setSelected} />
          </TabsContent>
        ))}
      </Tabs>

      <SidePanel open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <SidePanelContent title={selected.subject} eyebrow={categoryMeta[selected.v2_category].label}>
            <div className="p-4 flex flex-col gap-4">
              <div className="flex items-center gap-2 text-[12.5px]">
                <span className="font-medium text-[var(--text-primary)]">{selected.fromName}</span>
                <span className="text-[var(--text-tertiary)]">{selected.fromEmail}</span>
                <SensitivityMark tier={selected.sensitivity} />
              </div>
              <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{selected.snippet}</p>
              <p className="text-[11px] text-[var(--text-tertiary)]">Received {formatRelative(selected.receivedAt, NOW)}</p>
              <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <Button variant="primary" size="sm" onClick={() => resolve(selected.id, "accepted")}>
                  <Check size={13} /> Accept → create commitment
                </Button>
                <Button variant="ghost" size="sm" onClick={() => resolve(selected.id, "rejected")}>
                  <X size={13} /> Dismiss
                </Button>
              </div>
            </div>
          </SidePanelContent>
        )}
      </SidePanel>
    </>
  );
}

function InboxGroups({
  groups,
  onSelect,
}: {
  groups: { key: string; meta: (typeof categoryMeta)[keyof typeof categoryMeta]; items: Proposal[] }[];
  onSelect: (p: Proposal) => void;
}) {
  const any = groups.some((g) => g.items.length > 0);
  if (!any) return <EmptyState icon={InboxIcon} title="Inbox zero" description="Nothing waiting on you." />;
  return (
    <div className="flex flex-col gap-6">
      {groups.map(
        (g) =>
          g.items.length > 0 && (
            <section key={g.key}>
              <p className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
                <g.meta.icon size={12} style={{ color: g.meta.color }} /> {g.meta.label}
              </p>
              <InboxList proposals={g.items} onSelect={onSelect} />
            </section>
          ),
      )}
    </div>
  );
}

function InboxList({ proposals, onSelect }: { proposals: Proposal[]; onSelect: (p: Proposal) => void }) {
  if (proposals.length === 0) return <EmptyState icon={Users} title="Nothing here" />;
  return (
    <div className="rounded-[var(--radius-lg)] border border-[var(--border-subtle)] overflow-hidden">
      <ul className="divide-y divide-[var(--border-subtle)]">
        {proposals.map((p) => (
          <li key={p.id}>
            <button
              onClick={() => onSelect(p)}
              className="flex w-full items-center gap-3 px-4 py-2.5 text-left hover:bg-[var(--surface-hover)] transition-colors group"
            >
              <span className="w-28 shrink-0 truncate text-[12px] text-[var(--text-secondary)]">{p.fromName}</span>
              <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)] flex items-center gap-1.5">
                {p.subject}
                <SensitivityMark tier={p.sensitivity} />
              </span>
              <span className="text-[11px] text-[var(--text-tertiary)] shrink-0">{formatRelative(p.receivedAt, NOW)}</span>
              <ArrowUpRight size={13} className="text-[var(--text-disabled)] opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
