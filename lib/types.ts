/**
 * Prototype domain types. Deliberately mirror the real backend's plain
 * types 1:1 (src/core/*\/types.ts, src/db/queries/*.ts in the production
 * repo) so every screen in this prototype maps directly onto an existing
 * query/engine — see docs/V2_PROTOTYPE_SCREEN_MAP.md for the mapping.
 * Fields prefixed `v2_` do not exist in the production schema today; they
 * are prototype-only, Track B placeholders and are called out explicitly.
 */

export type CommitmentKind = "task" | "waiting_on" | "follow_up" | "escalation" | "cto_promise";
export type CommitmentState = "inbox" | "open" | "waiting" | "blocked" | "done" | "cancelled" | "superseded";
export type CommitmentPriority = "p1" | "p2" | "p3";
export type SensitivityTier = "normal" | "confidential" | "restricted";

export type Person = {
  id: string;
  displayName: string;
  email: string;
  isInternal: boolean;
  roleTitle: string | null;
  vipTier: "cto" | "standard" | null;
  timezone: string;
};

export type Commitment = {
  id: string;
  kind: CommitmentKind;
  state: CommitmentState;
  priority: CommitmentPriority;
  title: string;
  detail: string | null;
  ownerPersonId: string | null;
  requesterPersonId: string | null;
  dueAt: Date | null;
  nextNudgeAt: Date | null;
  completedAt: Date | null;
  sensitivity: SensitivityTier;
  meetingId: string | null;
  /** Track B — not in production schema. */
  v2_projectId: string | null;
};

export type MeetingState = "scheduled" | "prepped" | "in_progress" | "notes_captured" | "closed";

export type ReadinessFinding =
  | { kind: "conflict"; detail: string }
  | { kind: "travel_gap"; detail: string }
  | { kind: "prep_deficit"; detail: string };

export type Meeting = {
  id: string;
  title: string;
  purpose: string | null;
  state: MeetingState;
  startsAt: Date;
  endsAt: Date;
  closedAt: Date | null;
  attendeePersonIds: string[];
  notes: string | null;
  summary: string | null;
  readiness: ReadinessFinding[];
  /** Track B — not in production schema. */
  v2_projectId: string | null;
};

export type DecisionState = "draft" | "pending_input" | "decided" | "superseded" | "reversed";

export type Decision = {
  id: string;
  title: string;
  detail: string | null;
  state: DecisionState;
  urgent: boolean;
  decidedAt: Date | null;
  meetingId: string | null;
  sensitivity: SensitivityTier;
  supersedesId: string | null;
};

export type ProposalState = "pending" | "accepted" | "edited_accepted" | "rejected" | "expired";

/** Track B: `v2_category` is a prototype-only categorization layer over
 * the existing `proposals` table for the CTO Inbox — see screen map. */
export type Proposal = {
  id: string;
  state: ProposalState;
  sourceKind: "email";
  fromName: string;
  fromEmail: string;
  subject: string;
  snippet: string;
  receivedAt: Date;
  sensitivity: SensitivityTier;
  v2_category: "waiting_on_cto" | "delegated" | "reference" | "needs_triage";
};

export type BriefItemKind = "commitment" | "escalation" | "meeting";
export type BriefItem = {
  id: string;
  kind: BriefItemKind;
  title: string;
  owner: string | null;
  detail: string | null;
  dueAt: Date | null;
  sensitivity: SensitivityTier;
};

/** Track B — not in production schema. Minimal, additive shape only
 * (a grouping/context table + nullable FKs elsewhere), per the V2 plan's
 * explicit recommendation against a parallel Jira-like entity graph. */
export type Project = {
  id: string;
  name: string;
  client: string | null;
  status: "on_track" | "at_risk" | "blocked";
  summary: string;
  stakeholderPersonIds: string[];
  openCommitmentCount: number;
  openDecisionCount: number;
};

export type JobName = "nudge-sweep" | "daily-brief" | "calendar-sync" | "mail-sync" | "data-export";
export type JobRun = {
  job: JobName;
  status: "succeeded" | "failed" | "running";
  lastRunAt: Date;
  durationMs: number;
  error: string | null;
};
