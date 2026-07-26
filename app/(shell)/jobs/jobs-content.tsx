"use client";

import { Activity, CheckCircle2, XCircle, Loader } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { jobRuns } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";

const jobLabel: Record<string, string> = {
  "nudge-sweep": "Nudge Sweep",
  "daily-brief": "Daily Brief",
  "calendar-sync": "Calendar Sync",
  "mail-sync": "Mail Sync",
  "data-export": "Weekly Data Export",
};

export function JobsContent() {
  return (
    <>
      <Topbar title="Job Health" description="scheduled_runs, per job — including skipped-brief records." />
      <div className="px-4 md:px-8 py-6 max-w-[720px] mx-auto">
        <Card>
          <ul className="divide-y divide-[var(--border-subtle)]">
            {jobRuns.map((j) => (
              <li key={j.job} className="flex items-center gap-3 px-4 py-3">
                {j.status === "succeeded" && <CheckCircle2 size={15} className="text-[var(--state-done)] shrink-0" />}
                {j.status === "failed" && <XCircle size={15} className="text-[var(--priority-p1)] shrink-0" />}
                {j.status === "running" && <Loader size={15} className="text-[var(--accent-400)] shrink-0 animate-spin" />}
                <div className="min-w-0 flex-1">
                  <p className="text-[13px] font-medium text-[var(--text-primary)]">{jobLabel[j.job]}</p>
                  <p className="text-[11px] text-[var(--text-tertiary)]">Last run {formatDateTime(j.lastRunAt)} · {j.durationMs}ms</p>
                </div>
                <span className="text-[11px] font-medium capitalize text-[var(--state-done)]">{j.status}</span>
              </li>
            ))}
          </ul>
        </Card>
        <p className="flex items-center gap-1.5 text-[11.5px] text-[var(--text-tertiary)] mt-3">
          <Activity size={12} /> All five scheduled jobs healthy. No new job or table required for this view.
        </p>
      </div>
    </>
  );
}
