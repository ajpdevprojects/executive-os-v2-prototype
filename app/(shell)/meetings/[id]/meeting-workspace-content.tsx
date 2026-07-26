"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertTriangle, ArrowLeft, Calendar, CheckCircle2, Lock, Plus, Scale, Sparkles,
} from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { PriorityBadge, StateDot } from "@/components/ui/badge";
import { useToast } from "@/components/ui/toast";
import { meetings, commitments as allCommitments, decisions as allDecisions, people, personName, projects } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";

export function MeetingWorkspaceContent({ meetingId }: { meetingId: string }) {
  const meeting = meetings.find((m) => m.id === meetingId)!;
  const linkedCommitments = allCommitments.filter((c) => c.meetingId === meetingId);
  const linkedDecisions = allDecisions.filter((d) => d.meetingId === meetingId);
  const project = projects.find((p) => p.id === meeting.v2_projectId);
  const [notes, setNotes] = React.useState(meeting.notes ?? "");
  const { push } = useToast();

  const missingOwnerOrDue = linkedCommitments.some((c) => !c.ownerPersonId || !c.dueAt);
  const canClose = meeting.state !== "closed" && !missingOwnerOrDue && linkedCommitments.length > 0;

  return (
    <>
      <Topbar
        title={meeting.title}
        description={`${formatDateTime(meeting.startsAt)} → ${formatDateTime(meeting.endsAt)}`}
        actions={
          <Link href="/meetings" className="hidden sm:flex items-center gap-1 text-[11.5px] text-[var(--text-tertiary)] hover:text-[var(--text-primary)] mr-1">
            <ArrowLeft size={12} /> All meetings
          </Link>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] h-[calc(100dvh-var(--topbar-height))] overflow-hidden">
        <div className="overflow-y-auto px-4 md:px-8 py-6">
          <div className="flex items-center justify-between mb-5">
            <div className="flex items-center gap-2">
              <StateLabel state={meeting.state} />
              {project && (
                <Link href="/projects" className="text-[11.5px] text-[var(--accent-400)] hover:underline">
                  {project.name}
                </Link>
              )}
            </div>
            <div className="relative group">
              <Button
                variant="primary"
                size="sm"
                disabled={!canClose}
                onClick={() => push({ title: "Meeting closed out", description: "Summary added to today's Daily Brief.", variant: "success" })}
              >
                <CheckCircle2 size={13} /> Close out
              </Button>
              {!canClose && meeting.state !== "closed" && (
                <div className="absolute right-0 top-full mt-1.5 w-56 rounded-[var(--radius-sm)] border border-[var(--border-default)] bg-[var(--surface-overlay)] p-2 text-[11px] text-[var(--text-tertiary)] opacity-0 shadow-[var(--shadow-md)] transition-opacity group-hover:opacity-100 pointer-events-none z-10">
                  Close-out gate: every captured action needs an owner and a due date before this meeting can close.
                </div>
              )}
            </div>
          </div>

          <Tabs defaultValue="notes">
            <TabsList className="mb-4">
              <TabsTrigger value="notes">Agenda &amp; Notes</TabsTrigger>
              <TabsTrigger value="commitments">Commitments ({linkedCommitments.length})</TabsTrigger>
              <TabsTrigger value="decisions">Decisions ({linkedDecisions.length})</TabsTrigger>
            </TabsList>

            <TabsContent value="notes" className="animate-fade-in">
              {meeting.purpose && (
                <Card className="p-3.5 mb-4 bg-[var(--surface-sunken)]">
                  <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-1">Purpose</p>
                  <p className="text-[13px] text-[var(--text-secondary)]">{meeting.purpose}</p>
                </Card>
              )}
              <textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Capture agenda points and running notes here…"
                rows={10}
                className="w-full resize-y rounded-[var(--radius-md)] border border-[var(--border-default)] bg-[var(--surface-sunken)] px-3.5 py-3 text-[13.5px] leading-relaxed text-[var(--text-primary)] placeholder:text-[var(--text-disabled)] outline-none focus:border-[var(--accent-500)]"
              />
              {meeting.summary && (
                <Card className="p-3.5 mt-4">
                  <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-1 flex items-center gap-1">
                    <Sparkles size={11} /> Summary
                  </p>
                  <p className="text-[13px] text-[var(--text-secondary)]">{meeting.summary}</p>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="commitments" className="animate-fade-in">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11.5px] text-[var(--text-tertiary)]">Actions captured during this meeting.</p>
                <Button variant="secondary" size="sm">
                  <Plus size={12} /> Capture action
                </Button>
              </div>
              {linkedCommitments.length === 0 ? (
                <p className="text-[12.5px] text-[var(--text-tertiary)] py-6 text-center">No actions captured yet.</p>
              ) : (
                <Card>
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {linkedCommitments.map((c) => (
                      <li key={c.id} className="flex items-center gap-3 px-4 py-2.5">
                        <PriorityBadge priority={c.priority} />
                        <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)]">{c.title}</span>
                        {!c.ownerPersonId && (
                          <span className="text-[10.5px] font-medium text-[var(--priority-p2)]">No owner</span>
                        )}
                        {c.ownerPersonId && <Avatar name={personName(c.ownerPersonId)!} seed={c.ownerPersonId} size={17} />}
                        <StateDot state={c.state} />
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </TabsContent>

            <TabsContent value="decisions" className="animate-fade-in">
              <div className="flex items-center justify-between mb-3">
                <p className="text-[11.5px] text-[var(--text-tertiary)]">Decisions raised in this meeting.</p>
                <Button variant="secondary" size="sm">
                  <Plus size={12} /> Raise decision
                </Button>
              </div>
              {linkedDecisions.length === 0 ? (
                <p className="text-[12.5px] text-[var(--text-tertiary)] py-6 text-center">No decisions raised yet.</p>
              ) : (
                <Card>
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {linkedDecisions.map((d) => (
                      <li key={d.id} className="flex items-start gap-3 px-4 py-3">
                        <Scale size={13} className="mt-0.5 text-[var(--text-tertiary)] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[13px] text-[var(--text-primary)]">{d.title}</p>
                          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5 capitalize">{d.state.replace("_", " ")}</p>
                        </div>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}
            </TabsContent>
          </Tabs>
        </div>

        <aside className="hidden lg:flex flex-col gap-5 border-l border-[var(--border-subtle)] bg-[var(--surface-sunken)] px-4 py-6 overflow-y-auto">
          {meeting.readiness.length > 0 && (
            <section>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Readiness</p>
              <div className="flex flex-col gap-2">
                {meeting.readiness.map((r, i) => (
                  <div key={i} className="flex items-start gap-2 rounded-[var(--radius-md)] border border-[var(--priority-p2)]/30 bg-[var(--priority-p2-bg)] p-2.5">
                    <AlertTriangle size={13} className="mt-0.5 shrink-0 text-[var(--priority-p2)]" />
                    <p className="text-[11.5px] text-[var(--text-secondary)] leading-snug">{r.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section>
            <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">
              Attendees ({meeting.attendeePersonIds.length})
            </p>
            <div className="flex flex-col gap-2">
              {meeting.attendeePersonIds.map((id) => {
                const p = people.find((pp) => pp.id === id)!;
                return (
                  <div key={id} className="flex items-center gap-2">
                    <Avatar name={p.displayName} seed={p.id} size={22} />
                    <div className="min-w-0">
                      <p className="text-[12.5px] text-[var(--text-primary)] truncate">{p.displayName}</p>
                      <p className="text-[10.5px] text-[var(--text-tertiary)] truncate">{p.roleTitle}</p>
                    </div>
                    {p.vipTier === "cto" && <Lock size={11} className="ml-auto text-[var(--text-disabled)]" />}
                  </div>
                );
              })}
            </div>
          </section>

          {project && (
            <section>
              <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Related project</p>
              <Link href="/projects">
                <Card className="p-3 hover:border-[var(--border-strong)] transition-colors">
                  <p className="text-[12.5px] font-medium text-[var(--text-primary)]">{project.name}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5 capitalize">{project.status.replace("_", " ")}</p>
                </Card>
              </Link>
            </section>
          )}
        </aside>
      </div>
    </>
  );
}

function StateLabel({ state }: { state: string }) {
  const label = state.replace("_", " ");
  return (
    <span className="inline-flex items-center gap-1.5 rounded-[var(--radius-full)] border border-[var(--border-default)] px-2 py-0.5 text-[11px] font-medium capitalize text-[var(--text-secondary)]">
      <Calendar size={11} /> {label}
    </span>
  );
}
