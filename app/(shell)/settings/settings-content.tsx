"use client";

import * as React from "react";
import { Topbar } from "@/components/shell/topbar";
import { Card, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";
import { useTheme } from "@/components/theme-provider";

export function SettingsContent() {
  const { theme, setTheme } = useTheme();
  const { push } = useToast();

  return (
    <>
      <Topbar title="Settings" description="Daily Brief timing, cadence, quiet hours, decision batching window." />
      <div className="px-4 md:px-8 py-6 max-w-[640px] mx-auto flex flex-col gap-5">
        <Card>
          <CardHeader>
            <CardTitle>Appearance</CardTitle>
          </CardHeader>
          <div className="p-4 flex items-center justify-between">
            <div>
              <p className="text-[13px] text-[var(--text-primary)]">Theme</p>
              <p className="text-[11.5px] text-[var(--text-tertiary)]">Dark-first by design; light is a full second theme.</p>
            </div>
            <div className="flex rounded-[var(--radius-sm)] border border-[var(--border-default)] p-0.5">
              {(["dark", "light"] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setTheme(t)}
                  className={
                    "px-3 py-1 text-[12px] rounded-[4px] capitalize transition-colors " +
                    (theme === t ? "bg-[var(--accent-500)] text-white" : "text-[var(--text-tertiary)] hover:text-[var(--text-primary)]")
                  }
                >
                  {t}
                </button>
              ))}
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Daily Brief</CardTitle>
          </CardHeader>
          <div className="p-4 grid grid-cols-2 gap-4">
            <Field label="Send time" value="7:00 AM" />
            <Field label="Cutoff hour" value="11:00 AM" />
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Cadence &amp; nudges</CardTitle>
          </CardHeader>
          <div className="p-4 grid grid-cols-2 gap-4">
            <Field label="Base interval" value="2 days" />
            <Field label="Quiet hours" value="Not set" />
          </div>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Decision digest</CardTitle>
          </CardHeader>
          <div className="p-4">
            <Field label="Batching window" value="4:00 PM local" />
          </div>
        </Card>

        <div className="flex justify-end">
          <Button variant="primary" size="sm" onClick={() => push({ title: "Settings saved", variant: "success" })}>
            Save changes
          </Button>
        </div>
      </div>
    </>
  );
}

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-[10.5px] uppercase tracking-wide text-[var(--text-tertiary)] mb-1">{label}</p>
      <p className="text-[13px] text-[var(--text-primary)]">{value}</p>
    </div>
  );
}
