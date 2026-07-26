"use client";

import Link from "next/link";
import {
  AlertTriangle, ArrowUpRight, CalendarClock, CheckCircle2, Clock, Flame,
  ShieldCheck, Scale, TrendingUp, Users,
} from "lucide-react";
import { PageContainer, SectionHeading } from "@/components/ui/page";
import { Card } from "@/components/ui/card";
import { PriorityBadge, SensitivityMark } from "@/components/ui/badge";
import { Avatar } from "@/components/ui/avatar";
import { Topbar } from "@/components/shell/topbar";
import { commitments, decisions, meetings, people, personName, NOW } from "@/lib/mock-data";
import { formatRelative, formatDateTime, cn } from "@/lib/utils";

export function MissionControlContent() {
  const overdue = commitments.filter((c) => c.dueAt && c.dueAt < NOW && !["done", "cancelled", "superseded"].includes(c.state));
  const today = commitments.filter(
    (c) => c.dueAt && c.dueAt >= NOW && c.dueAt.toDateString() === NOW.toDateString() && !["done", "cancelled"].includes(c.state),
  );
  const waitingOn = commitments.filter((c) => c.state === "waiting");
  const escalations = commitments.filter((c) => c.kind === "escalation" && !["done", "cancelled"].includes(c.state));
  const upcomingMeetings = meetings
    .filter((m) => m.startsAt > NOW && m.state !== "closed")
    .sort((a, b) => a.startsAt.getTime() - b.startsAt.getTime())
    .slice(0, 4);
  const pendingDecisions = decisions.filter((dcn) => dcn.state === "pending_input");
  const risks = meetings.flatMap((m) => m.readiness.map((r) => ({ meeting: m, finding: r })));

  const stats = [
    { label: "Due today", value: today.length, icon: Clock, tone: "accent" as const, href: "/execution" },
    { label: "Overdue", value: overdue.length, icon: Flame, tone: "danger" as const, href: "/execution" },
    { label: "Waiting on", value: waitingOn.length, icon: Users, tone: "neutral" as const, href: "/execution" },
    { label: "Decisions pending", value: pendingDecisions.length, icon: Scale, tone: "warn" as const, href: "/decisions" },
  ];

  return (
    <>
      <Topbar title="Mission Control" description={formatDateTime(NOW)} />
      <PageContainer className="flex flex-col gap-8 animate-fade-in">
        <div>
          <h1 className="text-[22px] font-semibold text-[var(--text-primary)] tracking-[var(--tracking-tight)]">
            Good morning, Arvin
          </h1>
          <p className="text-[13px] text-[var(--text-tertiary)] mt-0.5">
            {escalations.length} escalation{escalations.length === 1 ? "" : "s"} need attention · {upcomingMeetings.length} meeting
            {upcomingMeetings.length === 1 ? "" : "s"} ahead today
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {stats.map((s) => (
            <Link key={s.label} href={s.href}>
              <Card className="p-4 hover:border-[var(--border-strong)] transition-colors cursor-pointer group">
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)]",
                      s.tone === "danger" && "bg-[var(--priority-p1-bg)] text-[var(--priority-p1)]",
                      s.tone === "warn" && "bg-[var(--priority-p2-bg)] text-[var(--priority-p2)]",
                      s.tone === "accent" && "bg-[var(--accent-100)] text-[var(--accent-700)]",
                      s.tone === "neutral" && "bg-[var(--surface-hover)] text-[var(--text-tertiary)]",
                    )}
                  >
                    <s.icon size={14} />
                  </span>
                  <ArrowUpRight size={13} className="text-[var(--text-disabled)] opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                <p className="mt-3 text-[26px] font-semibold text-[var(--text-primary)] tabular-nums leading-none">{s.value}</p>
                <p className="mt-1 text-[12px] text-[var(--text-tertiary)]">{s.label}</p>
              </Card>
            </Link>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 flex flex-col gap-6">
            <section>
              <SectionHeading action={<Link href="/execution" className="text-[11.5px] text-[var(--accent-400)] hover:underline">View all</Link>}>
                What needs you today
              </SectionHeading>
              <Card>
                {[...today, ...overdue].length === 0 ? (
                  <p className="p-4 text-[12.5px] text-[var(--text-tertiary)]">Nothing due today. Clean slate.</p>
                ) : (
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {[...overdue, ...today].slice(0, 6).map((c) => (
                      <li key={c.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-[var(--surface-hover)] transition-colors">
                        <PriorityBadge priority={c.priority} />
                        <div className="min-w-0 flex-1">
                          <p className="text-[13px] text-[var(--text-primary)] truncate flex items-center gap-1.5">
                            {c.title}
                            <SensitivityMark tier={c.sensitivity} />
                          </p>
                        </div>
                        {c.ownerPersonId && <Avatar name={personName(c.ownerPersonId)!} seed={c.ownerPersonId} size={18} />}
                        <span className={cn("text-[11.5px] tabular-nums shrink-0", overdue.includes(c) ? "text-[var(--priority-p1)] font-medium" : "text-[var(--text-tertiary)]")}>
                          {formatRelative(c.dueAt, NOW)}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </section>

            <section>
              <SectionHeading>Risks &amp; readiness</SectionHeading>
              <Card>
                {risks.length === 0 ? (
                  <div className="p-4 flex items-center gap-2 text-[12.5px] text-[var(--text-tertiary)]">
                    <ShieldCheck size={14} className="text-[var(--state-done)]" /> No risks detected on upcoming meetings.
                  </div>
                ) : (
                  <ul className="divide-y divide-[var(--border-subtle)]">
                    {risks.map(({ meeting, finding }, i) => (
                      <li key={i} className="flex items-start gap-3 px-4 py-2.5">
                        <AlertTriangle size={14} className="mt-0.5 text-[var(--priority-p2)] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[12.5px] text-[var(--text-primary)]">{finding.detail}</p>
                          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">
                            {meeting.title} · {formatRelative(meeting.startsAt, NOW)}
                          </p>
                        </div>
                      </li>
                    ))}
                  </ul>
                )}
              </Card>
            </section>

            <section>
              <SectionHeading action={<Link href="/execution" className="text-[11.5px] text-[var(--accent-400)] hover:underline">View ledger</Link>}>
                Waiting on others
              </SectionHeading>
              <Card>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {waitingOn.map((c) => (
                    <li key={c.id} className="flex items-center gap-3 px-4 py-2.5">
                      <div className="min-w-0 flex-1">
                        <p className="text-[13px] text-[var(--text-primary)] truncate">{c.title}</p>
                      </div>
                      {c.ownerPersonId && (
                        <span className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-tertiary)]">
                          <Avatar name={personName(c.ownerPersonId)!} seed={c.ownerPersonId!} size={16} />
                          {personName(c.ownerPersonId)}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </Card>
            </section>
          </div>

          <div className="flex flex-col gap-6">
            <section>
              <SectionHeading action={<Link href="/meetings" className="text-[11.5px] text-[var(--accent-400)] hover:underline">Calendar</Link>}>
                Upcoming meetings
              </SectionHeading>
              <Card>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {upcomingMeetings.map((m) => (
                    <li key={m.id}>
                      <Link href={`/meetings/${m.id}`} className="flex items-start gap-3 px-4 py-3 hover:bg-[var(--surface-hover)] transition-colors">
                        <CalendarClock size={14} className="mt-0.5 text-[var(--text-tertiary)] shrink-0" />
                        <div className="min-w-0">
                          <p className="text-[12.5px] font-medium text-[var(--text-primary)] truncate">{m.title}</p>
                          <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{formatRelative(m.startsAt, NOW)}</p>
                          {m.readiness.length > 0 && (
                            <span className="inline-flex items-center gap-1 mt-1 text-[10.5px] font-medium text-[var(--priority-p2)]">
                              <AlertTriangle size={10} /> {m.readiness.length} finding{m.readiness.length > 1 ? "s" : ""}
                            </span>
                          )}
                        </div>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>

            <section>
              <SectionHeading action={<Link href="/decisions" className="text-[11.5px] text-[var(--accent-400)] hover:underline">All decisions</Link>}>
                Needs a decision
              </SectionHeading>
              <Card>
                <ul className="divide-y divide-[var(--border-subtle)]">
                  {pendingDecisions.map((dcn) => (
                    <li key={dcn.id} className="px-4 py-2.5">
                      <p className="text-[12.5px] text-[var(--text-primary)] flex items-start gap-1.5">
                        {dcn.urgent && <span className="mt-1 h-1.5 w-1.5 rounded-full bg-[var(--priority-p1)] shrink-0" />}
                        <span>{dcn.title}</span>
                      </p>
                    </li>
                  ))}
                </ul>
              </Card>
            </section>

            <section>
              <Card className="p-4 bg-[var(--surface-sunken)]">
                <div className="flex items-center gap-2 text-[12px] font-medium text-[var(--text-primary)]">
                  <TrendingUp size={13} className="text-[var(--state-done)]" />
                  System confidence
                </div>
                <p className="text-[11.5px] text-[var(--text-tertiary)] mt-1.5 leading-relaxed">
                  17 items verified in the last 48h. 2 items — Priya hiring req follow-up, onboarding doc — have not been touched in 9+
                  days.
                </p>
                <div className="flex items-center gap-1.5 mt-2 text-[11px] text-[var(--text-tertiary)]">
                  <CheckCircle2 size={12} className="text-[var(--state-done)]" />
                  All five scheduled jobs healthy — <Link href="/jobs" className="text-[var(--accent-400)] hover:underline">Job Health</Link>
                </div>
              </Card>
            </section>
          </div>
        </div>
      </PageContainer>
    </>
  );
}
