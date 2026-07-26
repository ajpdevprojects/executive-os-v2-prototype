"use client";

import { BookMarked, Scale, CalendarCheck, Mail, Search, ShieldQuestion } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { decisions, meetings, proposals } from "@/lib/mock-data";
import { formatDate } from "@/lib/utils";

export function ExecutiveReferenceContent() {
  const decidedItems = decisions.filter((d) => d.state === "decided");
  const closedMeetings = meetings.filter((m) => m.summary);
  const referenceMail = proposals.filter((p) => p.v2_category === "reference");

  return (
    <>
      <Topbar title="Executive Reference" description="A searchable reference index — not a wiki or document editor." />
      <div className="px-4 md:px-8 py-6 max-w-[820px] mx-auto flex flex-col gap-6">
        <div className="flex items-start gap-2.5 rounded-[var(--radius-md)] border border-[var(--priority-p2)]/30 bg-[var(--priority-p2-bg)] p-3.5 text-[11.5px] text-[var(--text-secondary)] leading-relaxed">
          <ShieldQuestion size={15} className="mt-0.5 shrink-0 text-[var(--priority-p2)]" />
          <span>
            Scope-constrained by design: <code className="text-[var(--priority-p2)]">SPECIFICATION.md</code> §2.4 names &ldquo;not a document
            editor or a wiki&rdquo; as a locked non-goal. This page only indexes decisions, meeting summaries, and reference-tagged mail
            already captured elsewhere — it has no authoring surface. Expanding it into notes/pages requires a Change Request against
            the locked spec, a pending decision for the Founder — see the Design Review document.
          </span>
        </div>

        <div className="relative">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-disabled)]" />
          <input
            placeholder="Search decisions, meeting notes, reference mail…"
            className="w-full rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-sunken)] py-2.5 pl-9 pr-3 text-[13px] text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none focus:border-[var(--accent-500)]"
          />
        </div>

        <section>
          <h3 className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
            <Scale size={12} /> Decided
          </h3>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {decidedItems.map((d) => (
                <li key={d.id} className="px-4 py-2.5 text-[13px] text-[var(--text-primary)]">{d.title}</li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <h3 className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
            <CalendarCheck size={12} /> Meeting summaries
          </h3>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {closedMeetings.map((m) => (
                <li key={m.id} className="px-4 py-2.5">
                  <p className="text-[13px] text-[var(--text-primary)]">{m.title}</p>
                  <p className="text-[11.5px] text-[var(--text-tertiary)] mt-0.5">{m.summary}</p>
                  <p className="text-[10.5px] text-[var(--text-disabled)] mt-1">{formatDate(m.startsAt)}</p>
                </li>
              ))}
            </ul>
          </Card>
        </section>

        <section>
          <h3 className="flex items-center gap-1.5 text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
            <Mail size={12} /> Reference mail
          </h3>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {referenceMail.map((p) => (
                <li key={p.id} className="px-4 py-2.5 flex items-center gap-2">
                  <BookMarked size={12} className="text-[var(--text-tertiary)]" />
                  <span className="text-[13px] text-[var(--text-primary)] truncate">{p.subject}</span>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </div>
    </>
  );
}
