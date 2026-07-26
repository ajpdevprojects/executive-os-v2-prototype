"use client";

import Link from "next/link";
import { AlertTriangle, Calendar, Users } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { meetings, people, NOW } from "@/lib/mock-data";
import { formatRelative, formatDateTime, cn } from "@/lib/utils";
import type { MeetingState } from "@/lib/types";

const stateLabel: Record<MeetingState, string> = {
  scheduled: "Scheduled",
  prepped: "Prepped",
  in_progress: "In progress",
  notes_captured: "Notes captured",
  closed: "Closed",
};
const stateColor: Record<MeetingState, string> = {
  scheduled: "var(--state-open)",
  prepped: "var(--accent-400)",
  in_progress: "var(--priority-p2)",
  notes_captured: "var(--priority-p2)",
  closed: "var(--state-done)",
};

export function MeetingsContent() {
  const upcoming = meetings.filter((m) => m.startsAt > NOW).sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime());
  const past = meetings.filter((m) => m.startsAt <= NOW).sort((a, b) => b.startsAt.getTime() - a.startsAt.getTime());

  return (
    <>
      <Topbar title="Meetings" description="Meeting → Agenda → Notes → Decisions → Commitments → Owners → Deadlines → Follow-up." />
      <div className="px-4 md:px-8 py-6 max-w-[880px] mx-auto flex flex-col gap-8">
        <section>
          <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">Upcoming</h2>
          <div className="flex flex-col gap-2">
            {upcoming.map((m) => (
              <Link key={m.id} href={`/meetings/${m.id}`}>
                <Card className="p-4 hover:border-[var(--border-strong)] transition-colors cursor-pointer">
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <Calendar size={13} className="text-[var(--text-tertiary)] shrink-0" />
                        <p className="text-[13.5px] font-medium text-[var(--text-primary)] truncate">{m.title}</p>
                      </div>
                      {m.purpose && <p className="text-[12px] text-[var(--text-tertiary)] mt-1 ml-[21px] line-clamp-1">{m.purpose}</p>}
                      <div className="flex items-center gap-3 mt-2 ml-[21px]">
                        <span className="text-[11.5px] text-[var(--text-tertiary)]">{formatDateTime(m.startsAt)}</span>
                        <span className="flex items-center -space-x-1.5">
                          {m.attendeePersonIds.slice(0, 4).map((id) => (
                            <Avatar key={id} name={people.find((p) => p.id === id)!.displayName} seed={id} size={17} className="ring-2 ring-[var(--surface-raised)]" />
                          ))}
                        </span>
                        {m.readiness.length > 0 && (
                          <span className="flex items-center gap-1 text-[11px] font-medium text-[var(--priority-p2)]">
                            <AlertTriangle size={11} /> {m.readiness.length} finding{m.readiness.length > 1 ? "s" : ""}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-medium" style={{ color: stateColor[m.state] }}>
                        {stateLabel[m.state]}
                      </span>
                      <span className="text-[12px] font-medium text-[var(--accent-400)] tabular-nums">{formatRelative(m.startsAt, NOW)}</span>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-3">Past</h2>
          <Card>
            <ul className="divide-y divide-[var(--border-subtle)]">
              {past.map((m) => (
                <li key={m.id}>
                  <Link href={`/meetings/${m.id}`} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--surface-hover)] transition-colors">
                    <span className={cn("h-1.5 w-1.5 rounded-full shrink-0")} style={{ background: stateColor[m.state] }} />
                    <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)]">{m.title}</span>
                    <span className="flex items-center gap-1 text-[11px] text-[var(--text-tertiary)] shrink-0">
                      <Users size={11} /> {m.attendeePersonIds.length}
                    </span>
                    <span className="text-[11.5px] text-[var(--text-tertiary)] shrink-0 w-16 text-right">{formatRelative(m.startsAt, NOW)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        </section>
      </div>
    </>
  );
}
