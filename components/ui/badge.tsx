import { cn } from "@/lib/utils";
import type { CommitmentPriority, CommitmentState, SensitivityTier } from "@/lib/types";
import { Lock, ShieldAlert } from "lucide-react";

export function Badge({
  className,
  children,
  color = "neutral",
}: {
  className?: string;
  children: React.ReactNode;
  color?: "neutral" | "accent";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-[var(--radius-full)] px-2 py-0.5 text-[11px] font-medium border",
        color === "neutral"
          ? "bg-[var(--surface-hover)] text-[var(--text-secondary)] border-[var(--border-default)]"
          : "bg-[var(--accent-100)] text-[var(--accent-700)] border-transparent",
        className,
      )}
    >
      {children}
    </span>
  );
}

const priorityLabel: Record<CommitmentPriority, string> = { p1: "P1", p2: "P2", p3: "P3" };
export function PriorityBadge({ priority }: { priority: CommitmentPriority }) {
  return (
    <span
      className="inline-flex items-center gap-1 rounded-[var(--radius-xs)] px-1.5 py-0.5 text-[11px] font-semibold tracking-wide"
      style={{
        color: `var(--priority-${priority})`,
        background: `var(--priority-${priority}-bg)`,
      }}
    >
      {priorityLabel[priority]}
    </span>
  );
}

const stateLabel: Record<CommitmentState, string> = {
  inbox: "Inbox",
  open: "Open",
  waiting: "Waiting",
  blocked: "Blocked",
  done: "Done",
  cancelled: "Cancelled",
  superseded: "Superseded",
};
export function StateDot({ state }: { state: CommitmentState }) {
  const color =
    state === "inbox" ? "var(--state-inbox)"
    : state === "open" ? "var(--state-open)"
    : state === "waiting" ? "var(--state-waiting)"
    : state === "blocked" ? "var(--state-blocked)"
    : state === "done" ? "var(--state-done)"
    : "var(--state-cancelled)";
  return (
    <span className="inline-flex items-center gap-1.5 text-[12px] text-[var(--text-secondary)]">
      <span className="h-1.5 w-1.5 rounded-full shrink-0" style={{ background: color }} />
      {stateLabel[state]}
    </span>
  );
}

export function SensitivityMark({ tier }: { tier: SensitivityTier }) {
  if (tier === "normal") return null;
  const Icon = tier === "restricted" ? ShieldAlert : Lock;
  const color = tier === "restricted" ? "var(--sensitivity-restricted)" : "var(--sensitivity-confidential)";
  return (
    <span title={tier === "restricted" ? "Restricted" : "Confidential"} style={{ color }}>
      <Icon size={12} strokeWidth={2.25} />
    </span>
  );
}
