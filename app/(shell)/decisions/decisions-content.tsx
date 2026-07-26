"use client";

import * as React from "react";
import { CheckCircle2, FileStack, Flame, Scale, Send } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { SensitivityMark } from "@/components/ui/badge";
import { SidePanel, SidePanelContent } from "@/components/ui/side-panel";
import { useToast } from "@/components/ui/toast";
import { decisions as seedDecisions, meetings } from "@/lib/mock-data";
import type { Decision } from "@/lib/types";

export function DecisionsContent() {
  const [items, setItems] = React.useState<Decision[]>(seedDecisions);
  const [selected, setSelected] = React.useState<Decision | null>(null);
  const { push } = useToast();

  const pending = items.filter((d) => d.state === "pending_input");
  const decided = items.filter((d) => d.state === "decided");
  const historical = items.filter((d) => ["superseded", "reversed"].includes(d.state));

  function decide(id: string) {
    setItems((cur) => cur.map((d) => (d.id === id ? { ...d, state: "decided", decidedAt: new Date() } : d)));
    setSelected(null);
    push({ title: "Decision recorded", description: "Added to the immutable Decision Log.", variant: "success" });
  }

  return (
    <>
      <Topbar
        title="Decisions"
        description="Queue, batching window, formatted digest, immutable log, supersession chain."
        actions={
          <Button
            variant="secondary"
            size="sm"
            onClick={() => push({ title: "Digest prepared", description: `${pending.length} pending decisions batched for Dana.`, variant: "success" })}
          >
            <Send size={13} /> Prepare digest
          </Button>
        }
      />
      <div className="px-4 md:px-8 py-6 max-w-[820px] mx-auto flex flex-col gap-8">
        <section>
          <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">
            Pending input ({pending.length})
          </h2>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {pending.map((d) => (
                <li key={d.id}>
                  <button onClick={() => setSelected(d)} className="flex w-full items-start gap-3 px-4 py-3 text-left hover:bg-[var(--surface-hover)] transition-colors">
                    {d.urgent ? (
                      <Flame size={14} className="mt-0.5 shrink-0 text-[var(--priority-p1)]" />
                    ) : (
                      <Scale size={14} className="mt-0.5 shrink-0 text-[var(--text-tertiary)]" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="text-[13px] text-[var(--text-primary)] flex items-center gap-1.5">
                        {d.title}
                        <SensitivityMark tier={d.sensitivity} />
                      </p>
                      {d.detail && <p className="text-[11.5px] text-[var(--text-tertiary)] mt-0.5">{d.detail}</p>}
                      {d.meetingId && (
                        <p className="text-[10.5px] text-[var(--accent-400)] mt-1">
                          from {meetings.find((m) => m.id === d.meetingId)?.title}
                        </p>
                      )}
                    </div>
                    {d.urgent && (
                      <span className="shrink-0 rounded-[var(--radius-full)] bg-[var(--priority-p1-bg)] px-2 py-0.5 text-[10px] font-semibold text-[var(--priority-p1)]">
                        URGENT
                      </span>
                    )}
                  </button>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">Decided</h2>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {decided.map((d) => (
                <li key={d.id} className="flex items-start gap-3 px-4 py-3">
                  <CheckCircle2 size={14} className="mt-0.5 shrink-0 text-[var(--state-done)]" />
                  <p className="text-[13px] text-[var(--text-secondary)]">{d.title}</p>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">Log &amp; supersession chain</h2>
          <Card className="opacity-75">
            <ul className="divide-y divide-[var(--border-subtle)]">
              {historical.map((d) => (
                <li key={d.id} className="flex items-start gap-3 px-4 py-3">
                  <FileStack size={14} className="mt-0.5 shrink-0 text-[var(--text-disabled)]" />
                  <p className="text-[13px] text-[var(--text-tertiary)] line-through decoration-[var(--border-strong)]">{d.title}</p>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </div>

      <SidePanel open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        {selected && (
          <SidePanelContent title={selected.title} eyebrow={selected.urgent ? "Urgent decision" : "Decision"}>
            <div className="p-4 flex flex-col gap-4">
              {selected.detail && <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">{selected.detail}</p>}
              {selected.meetingId && (
                <p className="text-[11.5px] text-[var(--text-tertiary)]">
                  Raised in <span className="text-[var(--accent-400)]">{meetings.find((m) => m.id === selected.meetingId)?.title}</span>
                </p>
              )}
              <div className="flex items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <Button variant="primary" size="sm" onClick={() => decide(selected.id)}>
                  <CheckCircle2 size={13} /> Record decision
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setSelected(null)}>
                  Not yet
                </Button>
              </div>
            </div>
          </SidePanelContent>
        )}
      </SidePanel>
    </>
  );
}
