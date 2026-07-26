"use client";

import * as React from "react";
import { AlertOctagon, CheckCircle2, FolderKanban, Scale, ShieldAlert, CircleDot } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { SidePanel, SidePanelContent } from "@/components/ui/side-panel";
import { projects as seedProjects, people, commitments, decisions } from "@/lib/mock-data";
import type { Project } from "@/lib/types";
import { cn } from "@/lib/utils";

const statusMeta = {
  on_track: { label: "On track", icon: CheckCircle2, color: "var(--state-done)" },
  at_risk: { label: "At risk", icon: AlertOctagon, color: "var(--priority-p2)" },
  blocked: { label: "Blocked", icon: ShieldAlert, color: "var(--priority-p1)" },
} as const;

export function ProjectsContent() {
  const [selected, setSelected] = React.useState<Project | null>(null);

  return (
    <>
      <Topbar
        title="Projects"
        description="Executive execution around software delivery — complements Jira, doesn't replace it. Track B — additive schema."
      />
      <div className="px-4 md:px-8 py-6 max-w-[880px] mx-auto">
        <div className="mb-4 flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--accent-500)]/30 bg-[var(--accent-100)]/10 p-3 text-[11.5px] text-[var(--text-secondary)]">
          <CircleDot size={13} className="mt-0.5 shrink-0 text-[var(--accent-400)]" />
          Project Intelligence is Version 2 Track B scope — a minimal additive <code className="text-[var(--accent-400)]">projects</code> table
          plus nullable links from existing commitments/decisions/meetings, not a parallel Jira-style entity graph.
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {seedProjects.map((p) => {
            const meta = statusMeta[p.status];
            return (
              <button key={p.id} onClick={() => setSelected(p)} className="text-left">
                <Card className="p-4 h-full hover:border-[var(--border-strong)] transition-colors">
                  <div className="flex items-center justify-between">
                    <FolderKanban size={16} className="text-[var(--text-tertiary)]" />
                    <span className="flex items-center gap-1 text-[10.5px] font-medium" style={{ color: meta.color }}>
                      <meta.icon size={11} /> {meta.label}
                    </span>
                  </div>
                  <p className="text-[13.5px] font-medium text-[var(--text-primary)] mt-3">{p.name}</p>
                  {p.client && <p className="text-[11px] text-[var(--text-tertiary)]">{p.client}</p>}
                  <p className="text-[12px] text-[var(--text-secondary)] mt-2 line-clamp-2">{p.summary}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)]">
                    <span className="flex -space-x-1.5">
                      {p.stakeholderPersonIds.slice(0, 3).map((id) => (
                        <Avatar key={id} name={people.find((pp) => pp.id === id)!.displayName} seed={id} size={18} className="ring-2 ring-[var(--surface-raised)]" />
                      ))}
                    </span>
                    <span className="text-[10.5px] text-[var(--text-tertiary)]">
                      {p.openCommitmentCount} open · {p.openDecisionCount} decisions
                    </span>
                  </div>
                </Card>
              </button>
            );
          })}
        </div>
      </div>

      <SidePanel open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <SidePanelContent title={selected.name} eyebrow={selected.client ?? "Internal"}>
            <div className="p-4 flex flex-col gap-4">
              <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{selected.summary}</p>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Stakeholders</p>
                <div className="flex flex-col gap-1.5">
                  {selected.stakeholderPersonIds.map((id) => {
                    const p = people.find((pp) => pp.id === id)!;
                    return (
                      <div key={id} className="flex items-center gap-2">
                        <Avatar name={p.displayName} seed={p.id} size={20} />
                        <span className="text-[12.5px] text-[var(--text-primary)]">{p.displayName}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
              <div>
                <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Open commitments</p>
                <ul className="flex flex-col gap-1.5">
                  {commitments.filter((c) => c.v2_projectId === selected.id && !["done", "cancelled"].includes(c.state)).map((c) => (
                    <li key={c.id} className="text-[12.5px] text-[var(--text-secondary)] truncate">
                      {c.title}
                    </li>
                  ))}
                </ul>
              </div>
              {decisions.some((d) => commitments.some((c) => c.v2_projectId === selected.id)) && (
                <div>
                  <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-2 flex items-center gap-1">
                    <Scale size={11} /> Related decisions
                  </p>
                  <p className="text-[12.5px] text-[var(--text-tertiary)]">
                    {selected.openDecisionCount} decision{selected.openDecisionCount === 1 ? "" : "s"} pending — see Decisions.
                  </p>
                </div>
              )}
            </div>
          </SidePanelContent>
        )}
      </SidePanel>
    </>
  );
}
