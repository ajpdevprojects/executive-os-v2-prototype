"use client";

import * as React from "react";
import { Crown, Mail, Plus } from "lucide-react";
import { Topbar } from "@/components/shell/topbar";
import { Card } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { people, commitments } from "@/lib/mock-data";

export function PeopleContent() {
  return (
    <>
      <Topbar
        title="People"
        description="Owners, requesters, and attendees — with working hours and timezone."
        actions={
          <Button variant="secondary" size="sm">
            <Plus size={13} /> Add person
          </Button>
        }
      />
      <div className="px-4 md:px-8 py-6 max-w-[880px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {people.map((p) => {
            const openCount = commitments.filter((c) => c.ownerPersonId === p.id && ["open", "waiting", "blocked"].includes(c.state)).length;
            return (
              <Card key={p.id} className="p-4">
                <div className="flex items-start gap-3">
                  <Avatar name={p.displayName} seed={p.id} size={36} />
                  <div className="min-w-0 flex-1">
                    <p className="text-[13.5px] font-medium text-[var(--text-primary)] flex items-center gap-1.5">
                      {p.displayName}
                      {p.vipTier === "cto" && <Crown size={12} className="text-[var(--priority-p2)]" />}
                    </p>
                    <p className="text-[11.5px] text-[var(--text-tertiary)]">{p.roleTitle}</p>
                    <div className="flex items-center gap-1.5 mt-1.5 text-[11px] text-[var(--text-tertiary)]">
                      <Mail size={11} /> {p.email}
                    </div>
                  </div>
                  <span
                    className={
                      "shrink-0 rounded-[var(--radius-full)] px-2 py-0.5 text-[10.5px] font-medium " +
                      (p.isInternal ? "bg-[var(--surface-hover)] text-[var(--text-tertiary)]" : "bg-[var(--accent-100)] text-[var(--accent-700)]")
                    }
                  >
                    {p.isInternal ? "Internal" : "External"}
                  </span>
                </div>
                <div className="flex items-center justify-between mt-3 pt-3 border-t border-[var(--border-subtle)] text-[11.5px] text-[var(--text-tertiary)]">
                  <span>{p.timezone.replace("_", " ")}</span>
                  <span>{openCount} open commitment{openCount === 1 ? "" : "s"}</span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </>
  );
}
