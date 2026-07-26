"use client";

import Link from "next/link";
import { AlertTriangle, Calendar, CheckCircle2, Mail, Scale, TrendingUp } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { PriorityBadge, SensitivityMark } from "@/components/ui/badge";
import { commitments, decisions, meetings, NOW } from "@/lib/mock-data";
import { formatDate, formatRelative } from "@/lib/utils";

export function ReportsContent() {
  const briefItems = [
    ...commitments.filter((c) => c.kind === "escalation" && !["done", "cancelled"].includes(c.state)).map((c) => ({ kind: "escalation" as const, c })),
    ...commitments.filter((c) => c.dueAt && c.dueAt.toDateString() === NOW.toDateString() && !["done", "cancelled"].includes(c.state)).map((c) => ({ kind: "commitment" as const, c })),
  ];
  const upcomingMeetings = meetings.filter((m) => m.startsAt > NOW).slice(0, 3);
  const completedThisWeek = commitments.filter((c) => c.state === "done");
  const outstanding = commitments.filter((c) => ["open", "waiting", "blocked"].includes(c.state));
  const risks = meetings.flatMap((m) => m.readiness);
  const pendingDecisions = decisions.filter((d) => d.state === "pending_input");

  return (
    <>
      <Topbar title="Reports" description="Daily Brief and Weekly Executive Review — zero manual assembly." />
      <Tabs defaultValue="daily" className="px-4 md:px-8 py-6 max-w-[820px] mx-auto flex flex-col gap-6">
        <TabsList>
          <TabsTrigger value="daily">Daily Brief</TabsTrigger>
          <TabsTrigger value="weekly">Weekly Review</TabsTrigger>
        </TabsList>

        <TabsContent value="daily" className="animate-fade-in flex flex-col gap-5">
          <Card className="p-4 flex items-center gap-3">
            <Mail size={16} className="text-[var(--accent-400)]" />
            <div>
              <p className="text-[12.5px] font-medium text-[var(--text-primary)]">Sent today at 7:00 AM</p>
              <p className="text-[11px] text-[var(--text-tertiary)]">Delivered via email · also viewable here at any time</p>
            </div>
          </Card>

          <section>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Needs attention today</h3>
            <Card>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {briefItems.map(({ kind, c }, i) => (
                  <li key={i} className="flex items-center gap-3 px-4 py-2.5">
                    <PriorityBadge priority={c.priority} />
                    <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)] flex items-center gap-1.5">
                      {c.title}
                      <SensitivityMark tier={c.sensitivity} />
                    </span>
                    <span className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)]">{kind}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Meetings today</h3>
            <Card>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {upcomingMeetings.map((m) => (
                  <li key={m.id} className="flex items-center gap-3 px-4 py-2.5">
                    <Calendar size={13} className="text-[var(--text-tertiary)]" />
                    <span className="min-w-0 flex-1 truncate text-[13px] text-[var(--text-primary)]">{m.title}</span>
                    <span className="text-[11.5px] text-[var(--text-tertiary)]">{formatRelative(m.startsAt, NOW)}</span>
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <Card className="p-4 bg-[var(--surface-sunken)]">
            <p className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-primary)]">
              <TrendingUp size={13} className="text-[var(--state-done)]" /> Confidence
            </p>
            <p className="text-[11.5px] text-[var(--text-tertiary)] mt-1">
              17 items verified in the last 48h; 2 items have not been touched in 9+ days.
            </p>
          </Card>
        </TabsContent>

        <TabsContent value="weekly" className="animate-fade-in flex flex-col gap-5">
          <Card className="p-4">
            <p className="text-[13px] font-semibold text-[var(--text-primary)]">Week of {formatDate(NOW)}</p>
            <p className="text-[11.5px] text-[var(--text-tertiary)] mt-0.5">
              Auto-generated executive summary — no manual assembly.{" "}
              <span className="text-[var(--priority-p2)] font-medium">Track B — draft aggregation, not yet a certified engine.</span>
            </p>
          </Card>

          <div className="grid grid-cols-2 gap-3">
            <Stat icon={CheckCircle2} label="Completed" value={completedThisWeek.length} color="var(--state-done)" />
            <Stat icon={AlertTriangle} label="Outstanding" value={outstanding.length} color="var(--priority-p2)" />
            <Stat icon={Scale} label="Risks flagged" value={risks.length} color="var(--priority-p1)" />
            <Stat icon={Calendar} label="Decisions pending" value={pendingDecisions.length} color="var(--accent-400)" />
          </div>

          <section>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Completed this week</h3>
            <Card>
              <ul className="divide-y divide-[var(--border-subtle)]">
                {completedThisWeek.map((c) => (
                  <li key={c.id} className="flex items-center gap-2 px-4 py-2 text-[13px] text-[var(--text-secondary)]">
                    <CheckCircle2 size={12} className="text-[var(--state-done)]" /> {c.title}
                  </li>
                ))}
              </ul>
            </Card>
          </section>

          <section>
            <h3 className="text-[11.5px] font-semibold uppercase tracking-wide text-[var(--text-tertiary)] mb-2">Next week&rsquo;s priorities</h3>
            <Card className="p-4">
              <ul className="list-disc list-inside text-[13px] text-[var(--text-secondary)] space-y-1.5">
                <li>Close out VendorCo renewal — pending security review sign-off</li>
                <li>Payments cutover Friday 6pm PT, contingent on rollback runbook review</li>
                <li>Finalize platform hiring req once Q3 budget is confirmed</li>
              </ul>
            </Card>
          </section>

          <p className="text-[11px] text-[var(--text-tertiary)] text-center">
            See <Link href="/decisions" className="text-[var(--accent-400)] hover:underline">Decisions</Link> for the full pending queue.
          </p>
        </TabsContent>
      </Tabs>
    </>
  );
}

function Stat({ icon: Icon, label, value, color }: { icon: React.ElementType; label: string; value: number; color: string }) {
  return (
    <Card className="p-3.5">
      <div className="flex items-center gap-2">
        <Icon size={14} style={{ color }} />
        <span className="text-[20px] font-semibold text-[var(--text-primary)] tabular-nums">{value}</span>
      </div>
      <p className="text-[11px] text-[var(--text-tertiary)] mt-0.5">{label}</p>
    </Card>
  );
}
